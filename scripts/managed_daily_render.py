"""Owned full-render jobs for the existing PramaanKatha Canvas renderer."""
import json
from pathlib import Path
import os
import runpy
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[1]
MANAGER = ROOT.parent / ".agents/skills/video-storage-manager/scripts/managed_job.py"
FRAME_COUNTS = {"daily01_ramayana_hanuman": 919, "daily02_mahabharata_nakula": 1051,
                "daily03_upanishad_salt": 1068, "daily04_heritage_konark": 1049}


def find_esbuild():
    executable = shutil.which("esbuild")
    if executable:
        return executable
    cache = Path(os.environ["LOCALAPPDATA"]) / "npm-cache/_npx"
    matches = sorted(cache.glob("*/node_modules/@esbuild/win32-x64/esbuild.exe"))
    if not matches:
        raise RuntimeError("Installed esbuild is required.")
    return str(matches[0])


def render_episode(episode, audio, target, *, require_delivery=False, delivery_receipt=None):
    return _render_bound_episode(episode, audio, target, FRAME_COUNTS[episode],
                                 require_delivery=require_delivery, delivery_receipt=delivery_receipt)


def _render_bound_episode(episode, audio, target, frames, *, require_delivery=False,
                          delivery_receipt=None, before_export=None):
    audio = audio.resolve(strict=True)
    target = target.absolute()
    if audio.suffix.lower() != ".wav" or target.suffix.lower() != ".mp4":
        raise ValueError("Provide a local WAV and a new MP4 destination.")
    open_job = runpy.run_path(str(MANAGER))["managed_render"]
    with open_job(target, require_delivery=require_delivery, delivery_receipt=delivery_receipt) as scratch:
        stage = scratch / "stage.html"
        shutil.copyfile(ROOT / "renders/daily_full_episodes/stage.html", stage)
        subprocess.run([find_esbuild(), "src/renderer/entry_daily_full_episodes.ts",
                        "--bundle", "--format=iife", "--platform=browser",
                        f"--outfile={scratch / 'daily_full_bundle.js'}"], cwd=ROOT, check=True, timeout=45)
        mp4 = scratch / "result.mp4"
        config = scratch / "render.json"
        config.write_text(json.dumps({"episode":episode, "audio":str(audio), "stage":str(stage),
                                      "output":str(mp4), "frames":frames}), encoding="utf8")
        subprocess.run(["node", str(ROOT/"scripts/render_daily_full_episodes.mjs"), str(config)],
                       cwd=ROOT, check=True, timeout=900)
        probe = subprocess.check_output(["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(mp4)])
        streams = json.loads(probe)["streams"]
        video = next(row for row in streams if row["codec_type"] == "video")
        sound = next(row for row in streams if row["codec_type"] == "audio")
        if (int(video["nb_frames"]), video["width"], video["height"], video["avg_frame_rate"],
                sound["sample_rate"]) != (frames, 1080, 1920, "30/1", "48000"):
            raise RuntimeError("Unexpected frame count, dimensions, cadence or audio rate.")
        if before_export is not None:
            before_export()
        target.parent.mkdir(parents=True, exist_ok=True)
        mp4.rename(target)
    return target


PREVIEW_SHOTS = {"daily01_ramayana_hanuman": "01_05", "daily02_mahabharata_nakula": "02_05",
                 "daily03_upanishad_salt": "03_04", "daily04_heritage_konark": "04_02"}


def preview_episode(episode, audio, target):
    audio = audio.resolve(strict=True)
    target = target.absolute()
    companions = [target.parent / f"key_frame_{i}.png" for i in range(1, 6)]
    if any(file.exists() for file in companions):
        raise FileExistsError("Choose a new preview working directory.")
    open_job = runpy.run_path(str(MANAGER))["managed_render"]
    with open_job(target) as scratch:
        stage = scratch / "stage.html"
        shutil.copyfile(ROOT / "renders/daily_previews/stage.html", stage)
        subprocess.run([find_esbuild(), "src/renderer/entry_daily_previews.ts", "--bundle",
                        "--format=iife", "--platform=browser",
                        f"--outfile={scratch / 'daily_previews_bundle.js'}"], cwd=ROOT, check=True, timeout=45)
        config = scratch / "render.json"
        config.write_text(json.dumps({"episode": episode,"audio": str(audio),"stage": str(stage)}),encoding="utf8")
        subprocess.run(["node", str(ROOT/"scripts/render_daily_previews.mjs"),str(config)],
                       cwd=ROOT,check=True,timeout=300)
        result = scratch / "preview.mp4"
        streams = json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-of","json",str(result)]))["streams"]
        video = next(x for x in streams if x["codec_type"] == "video")
        if video["nb_frames"] != "150" or not any(x["codec_type"]=="audio" for x in streams):
            raise RuntimeError("Preview cadence or audio is invalid.")
        target.parent.mkdir(parents=True,exist_ok=True)
        for file in companions:
            (scratch/file.name).rename(file)
        result.rename(target)
    return target
