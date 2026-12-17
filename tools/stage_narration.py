"""Stage original owner-provided narration for review without modifying production."""
import argparse
import hashlib
import json
import math
from pathlib import Path
import shutil
import subprocess
import tempfile

from pramaankatha_learning import safe_path

ROOT = Path(__file__).resolve().parents[1]


def stage(root, audio, manifest, timing):
    manifest = safe_path(root, manifest)
    timing = safe_path(root, timing)
    episode = json.loads(manifest.read_text(encoding="utf-8-sig"))
    cues = json.loads(timing.read_text(encoding="utf-8-sig"))
    if episode.get("production_id") != cues.get("production_id"):
        raise ValueError("Production identity mismatch")
    if episode.get("format") == "music-only":
        raise ValueError("Music-only episode does not require staged narration")
    script = episode.get("narration", {}).get("text", "")
    script = " ".join(script.split())
    if not script or hashlib.sha256(script.encode()).hexdigest() != cues.get("script_sha256"):
        raise ValueError("Reviewed script digest differs")
    if audio.suffix.lower() not in {".wav", ".mp3", ".m4a", ".flac"}:
        raise ValueError("Unsupported narration extension")
    archive = safe_path(root, "review/skill-learning/narration-staging")
    archive.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".pk-narration-", dir=archive) as temp:
        directory = Path(temp)
        original = directory / ("original" + audio.suffix.lower())
        shutil.copyfile(audio, original)
        probe = subprocess.run(["ffprobe", "-v", "error", "-protocol_whitelist", "file",
                                "-show_entries", "stream=codec_type:format=duration,format_name",
                                "-of", "json", str(original)],
                               capture_output=True, timeout=20)
        if probe.returncode:
            raise ValueError("Narration cannot be probed")
        data = json.loads(probe.stdout)
        formats = {"wav": "wav", "mp3": "mp3", "flac": "flac", "m4a": "m4a"}
        expected_format = formats[audio.suffix.lower()[1:]]
        if ([x["codec_type"] for x in data["streams"]] != ["audio"]
                or expected_format not in data["format"]["format_name"].split(",")):
            raise ValueError("Expected a single audio stream of the declared format")
        duration = float(data["format"]["duration"])
        claimed = float(cues["duration_seconds"])
        if not math.isfinite(duration) or not math.isfinite(claimed) or duration <= 0 or abs(duration - claimed) > 0.05:
            raise ValueError("Timing duration does not match decoded source")
        if not cues.get("segments"):
            raise ValueError("Reviewed timing segments are required")
        previous = 0.0
        for segment in cues["segments"]:
            start, end = float(segment["start_seconds"]), float(segment["end_seconds"])
            if not previous <= start < end <= duration + 0.05:
                raise ValueError("Invalid or overlapping narration segments")
            previous = end
        def sha(path):
            with path.open("rb") as stream:
                return hashlib.file_digest(stream, "sha256").hexdigest()
        content = sha(original)
        if content != sha(audio):
            raise ValueError("Owner input changed while copying")
        meta = {"production_id": episode["production_id"], "manifest_sha256": sha(manifest),
                "timing_sha256": sha(timing), "script_sha256": cues["script_sha256"],
                "original_sha256": content, "file": original.name, "duration_seconds": duration,
                "voice_approved": False, "publish_approved": False, "review_state": "PENDING_OWNER_REVIEW"}
        result = directory / "record.json"
        result.write_text(json.dumps(meta, indent=2), encoding="utf-8")
        version = safe_path(root, "review/skill-learning/narration-staging/" + sha(result))
        if version.exists():
            if (safe_path(root, version.relative_to(root)/original.name).is_file()
                    and sha(safe_path(root, version.relative_to(root)/original.name)) == content
                    and safe_path(root, version.relative_to(root)/result.name).read_bytes() == result.read_bytes()):
                return meta
            raise ValueError("Staged version already exists with different content")
        version.mkdir()
        moved = []
        try:
            for item in (original, result):
                target = version/item.name
                with target.open("xb") as dest, item.open("rb") as source:
                    shutil.copyfileobj(source, dest)
                moved.append(target)
                if sha(target) != sha(item):
                    raise ValueError("Staged copy mismatch")
        except Exception:
            for target in moved:
                if sha(target) == sha(directory/target.name):
                    target.unlink()
            if not any(version.iterdir()):
                version.rmdir()
            raise
    return meta


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("audio", type=Path)
    cli.add_argument("manifest", type=Path, help="Project-relative production manifest")
    cli.add_argument("timing", type=Path, help="Project-relative reviewed timing JSON")
    args = cli.parse_args()
    try:
        print(json.dumps(stage(ROOT, args.audio, args.manifest, args.timing), indent=2))
    except (OSError, ValueError, KeyError, subprocess.SubprocessError) as error:
        cli.exit(1, f"BLOCKED: {type(error).__name__}\n")
