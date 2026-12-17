"""PramaanKatha's scoped Studio narration client. Provider keys stay in the Worker."""

import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from urllib.error import HTTPError, URLError
from urllib.request import Request, build_opener

ROOT = Path(__file__).resolve().parents[1]
CLOUD = ROOT / "distribution/cloud"
sys.path.insert(0, str(CLOUD))
from enroll_youtube import dpapi
from cli import NoRedirect, USER_AGENT
from studio_handoff import write_atomic
from tools.elevenlabs_client import ExternalActionBlockedError, convert_to_master_wav

PRODUCTION = "https://pramaankatha-distribution-production.shyamdecode.workers.dev"
STAGING = "https://pramaankatha-distribution-staging.shyamdecode.workers.dev"


def credential_path(staging):
    return Path(os.environ["LOCALAPPDATA"]) / "PramaanKatha/Studio" / (
        "voice-executor-staging.dpapi" if staging else "voice-executor.dpapi"
    )


def request(action, data=None, *, staging=False, method=None, extra_headers=None, binary=False):
    try:
        token = dpapi(credential_path(staging).read_bytes(), decrypt=True).decode("ascii")
        if not re.fullmatch(r"[a-f0-9]{64}", token):
            raise ValueError
    except (OSError, ValueError):
        raise ExternalActionBlockedError("Studio narration executor credential unavailable.") from None
    route = (STAGING if staging else PRODUCTION) + "/studio/api/voice/" + action
    body = data if isinstance(data, bytes) else json.dumps(data, ensure_ascii=False).encode() if data is not None else None
    try:
        with build_opener(NoRedirect()).open(Request(route, data=body, method=method, headers={
            "Authorization": "Bearer " + token, "Content-Type": "application/json", "User-Agent": USER_AGENT,
            **(extra_headers or {}),
        }), timeout=65) as response:
            return response.read(1500001) if binary else json.loads(response.read(1000000))
    except HTTPError as exc:
        try:
            code = json.loads(exc.read(2048))["error"]
        except (ValueError, KeyError, TypeError):
            code = None
        message = code if isinstance(code, str) and re.fullmatch(r"[a-z_]{1,100}", code) else str(exc.code)
        raise ExternalActionBlockedError(f"Studio narration rejected the request ({message}).") from None
    except (URLError, TimeoutError, ValueError):
        raise ExternalActionBlockedError("Studio narration could not confirm the result. No automatic retry.") from None


def script(episode):
    if not re.fullmatch(r"pk_[a-z0-9_]{1,72}", episode):
        raise ExternalActionBlockedError("Provide an exact PK episode ID.")
    directory = (ROOT / "productions" / episode).resolve(strict=True)
    if directory.parent != (ROOT / "productions").resolve():
        raise ExternalActionBlockedError("Episode is outside the production workspace.")
    source = json.loads((directory / "script.json").read_text(encoding="utf-8"))
    if source["production_id"] != episode or not str(source.get("idea_id", "")).startswith("PK|"):
        raise ExternalActionBlockedError("Script identity must match the PramaanKatha production.")
    text = " ".join(shot["narration"].strip() for shot in source["shots"])
    if not 1 <= len(text) <= 800:
        raise ExternalActionBlockedError("The narration must contain 1–800 characters.")
    return directory, text, hashlib.sha256(text.encode()).hexdigest()


def render_narration(episode):
    directory, text, sha = script(episode)
    audio = directory / "audio"
    audio.mkdir(exist_ok=True)
    wav = audio / "narration_studio.wav"
    mp3 = audio / "narration_studio.mp3"
    timing = audio / "narration_studio_alignment.json"
    record = audio / "narration_studio_receipt.json"
    if record.exists():
        saved = json.loads(record.read_text(encoding="utf-8"))
        if saved["scriptSha"] == sha and all(
            p.is_file() and hashlib.sha256(p.read_bytes()).hexdigest() == saved[field]
            for p, field in ((wav,"audioSha256"),(mp3,"providerAudioSha256"),(timing,"alignmentSha256"))
        ):
            return {**saved,"reused": True}
        raise ExternalActionBlockedError("An existing Studio narration receipt disagrees with the script or audio.")
    if any(p.exists() for p in (wav,mp3,timing)):
        raise ExternalActionBlockedError("Preserve the partial Studio narration files before recovery.")
    result = request("generate", {"episode":episode,"text":text})
    if result["scriptSha"] != sha:
        raise ExternalActionBlockedError("Studio returned a different script checksum.")
    if result.get("license", "commercial_production") != "commercial_production" or result.get("productionEligible") is False:
        raise ExternalActionBlockedError("Studio narration lacks commercial production clearance.")
    raw = base64.b64decode(result["audio_base64"], validate=True)
    info = convert_to_master_wav(raw,wav)
    subprocess.run(["ffmpeg","-v","error","-xerror","-i",str(wav),"-f","null","-"],check=True)
    mp3.write_bytes(raw)
    write_atomic(timing,json.dumps(result["alignment"],ensure_ascii=False))
    receipt = {k:result[k] for k in ("voice","model","scriptSha","rights","usage","reused")}
    receipt.update(license=result.get("license", "commercial_production"), productionEligible=True)
    receipt.update(audioSha256=hashlib.sha256(wav.read_bytes()).hexdigest(),duration=info["duration_seconds"],
                   providerAudioSha256=hashlib.sha256(mp3.read_bytes()).hexdigest(),
                   alignmentSha256=hashlib.sha256(timing.read_bytes()).hexdigest(),path=str(wav))
    write_atomic(record,json.dumps(receipt,ensure_ascii=False,indent=2))
    return receipt


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    operations = parser.add_mutually_exclusive_group(required=True)
    operations.add_argument("--status",action="store_true")
    operations.add_argument("--describe",metavar="EPISODE")
    parser.add_argument("--staging",action="store_true")
    args = parser.parse_args()
    try:
        if args.describe:
            _, text, sha = script(args.describe)
            result = {"episode":args.describe,"scriptSha":sha,"maxChars":len(text)}
        else:
            result = request("executor-status",staging=args.staging)
        print(json.dumps(result,indent=2))
    except ExternalActionBlockedError as exc:
        parser.exit(2,f"{exc}\n")


if __name__ == "__main__":
    main()
