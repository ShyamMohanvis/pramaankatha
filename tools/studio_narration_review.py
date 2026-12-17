"""Stage the verified Surasa mix and read exact approved narration from Studio."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile

from tools.studio_voice_client import ExternalActionBlockedError, request, script

SURASA = "pk_surasa_20261202"
MIX_SHA = "aa3aabb03dfffb41bbc978bafd5c11edc27a88dfc7e1370da5a3348b37306344"


def upload_surasa(staging):
    directory, _, _ = script(SURASA)
    mix = directory / "audio" / "surasa_mix_v1.wav"
    with mix.open("rb") as source:
        if hashlib.file_digest(source,"sha256").hexdigest()!=MIX_SHA:
            raise ExternalActionBlockedError("Surasa preview mix differs from the reviewed source.")
    duration = subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration",
        "-of","default=nw=1:nk=1",str(mix)], text=True).strip()
    with tempfile.TemporaryDirectory(prefix="pk-narration-preview-") as tmp:
        preview = Path(tmp) / "preview.mp3"
        subprocess.run(["ffmpeg","-v","error","-i",str(mix),"-map","0:a:0","-c:a","libmp3lame",
                        "-b:a","160k",str(preview)],check=True)
        subprocess.run(["ffmpeg","-v","error","-xerror","-i",str(preview),"-f","null","-"],check=True)
        media = preview.read_bytes()
    digest = hashlib.sha256(media).hexdigest()
    route = f"narration/{SURASA}"
    receipt = request(route+"/upload",media,staging=staging,method="PUT",extra_headers={
        "Content-Type":"audio/mpeg","X-PK-Audio-SHA256":digest,"X-PK-Audio-Duration":duration,
        "X-PK-Audio-Source-SHA256":MIX_SHA,"X-PK-Audio-Voice":"male",
        "X-PK-Audio-Review-Flag":"Listen for Hanuman, Surasa and Sita, natural pauses and the music balance. Automated transcription flagged name pronunciation."
    })
    returned = request(route+"/audio?hash="+digest,staging=staging,binary=True)
    if hashlib.sha256(returned).hexdigest() != digest or receipt["hash"] != digest or receipt["sourceSha"] != MIX_SHA:
        raise ExternalActionBlockedError("The hosted narration readback did not match the submitted audio.")
    return receipt


def approved_narration(episode, staging=False):
    directory, _, _ = script(episode)
    route = "narration/" + episode
    review = request(route,staging=staging)
    if review["state"] != "approved" or review["selection"] == "not_permitted":
        raise ExternalActionBlockedError("Studio narration approval or provider selection is pending.")
    actual = request(route+"/audio?hash="+review["hash"],staging=staging,binary=True)
    if hashlib.sha256(actual).hexdigest() != review["hash"]:
        raise ExternalActionBlockedError("Approved narration differs from the cloud receipt.")
    again = request(route,staging=staging)
    if (again["hash"],again["updated"],again["selection"]) != (review["hash"],review["updated"],review["selection"]):
        raise ExternalActionBlockedError("The narration review or provider choice changed during retrieval.")
    if episode == SURASA and review["provider"] == "offline" and review["sourceSha"] == MIX_SHA:
        source = directory / "audio" / "surasa_mix_v1.wav"
        if hashlib.sha256(source.read_bytes()).hexdigest() == MIX_SHA:
            return {**review,"localMaster":str(source)}
    suffix = {"audio/mpeg":".mp3","audio/mp4":".m4a","audio/wav":".wav"}[review["type"]]
    source = directory / "audio" / ("studio-approved-"+review["hash"]+suffix)
    if source.exists():
        if hashlib.sha256(source.read_bytes()).hexdigest() != review["hash"]:
            raise ExternalActionBlockedError("The local approved narration copy has changed.")
    else:
        with source.open("xb") as file:
            file.write(actual)
    subprocess.run(["ffmpeg","-v","error","-xerror","-i",str(source),"-f","null","-"],check=True)
    return {**review,"localMaster":str(source)}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    group=parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--stage-surasa",action="store_true")
    group.add_argument("--approved",metavar="EPISODE")
    parser.add_argument("--staging",action="store_true")
    args=parser.parse_args()
    try:
        receipt=upload_surasa(args.staging) if args.stage_surasa else approved_narration(args.approved,args.staging)
        print(json.dumps(receipt,indent=2))
    except ExternalActionBlockedError as error:
        parser.exit(2,f"{error}\n")


if __name__=="__main__":
    main()
