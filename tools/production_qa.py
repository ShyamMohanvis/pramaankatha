"""Inspect a local candidate against an explicit episode review plan."""
import argparse
from array import array
from fractions import Fraction
import json
import math
from pathlib import Path
import re
import subprocess

from PIL import Image, ImageChops, ImageStat


def run(binary, path, *options):
    return subprocess.run([binary, "-v", "info", "-protocol_whitelist", "file",
                           "-i", str(path), *options], capture_output=True, check=True, timeout=120)


def sample_frames(start, end):
    return sorted({start + (end - start - 1) * quarter // 4 for quarter in range(5)})


def motion(before, after):
    difference = ImageChops.difference(before, after)
    return round(sum(ImageStat.Stat(difference).mean) / len(before.getbands()), 3)


def offset_ms(frame, fps, audio_seconds):
    return round(1000 * (audio_seconds - frame / float(fps)), 3)


def inspect(candidate, plan, output):
    candidate = candidate.resolve(strict=True)
    data = json.loads(run("ffprobe", candidate, "-show_streams", "-of", "json").stdout)
    video = next(x for x in data["streams"] if x["codec_type"] == "video")
    actual = [video["width"], video["height"], Fraction(video["avg_frame_rate"])]
    expected = [plan["width"], plan["height"], Fraction(str(plan["fps"]))]
    if actual != expected:
        raise ValueError(f"Delivery profile mismatch: {actual} != {expected}")
    output.mkdir()
    reports = []
    for scene in plan["scenes"]:
        start, end = scene["start"], scene["end"]
        if not 0 <= start < end or end - start > 1800:
            raise ValueError("Each review window must contain 1 to 1800 frames")
        low, high = max(0, start - 2), end + 2
        chosen = set(sample_frames(start, end)) | {f for f in range(low, high) if f < start or f >= end}
        image_size = (180, 320)
        payload = run("ffmpeg", candidate, "-an", "-vf",
                      f"trim=start_frame={low}:end_frame={high},scale=180:320,format=rgb24",
                      "-fps_mode", "passthrough", "-f", "rawvideo", "-").stdout
        size = math.prod(image_size) * 3
        if len(payload) // size < end - low or len(payload) % size:
            raise ValueError("Incomplete frame decode for requested scene")
        changes = []
        previous = None
        samples = []
        for frame, index in enumerate(range(0, len(payload), size), low):
            image = Image.frombytes("RGB", image_size, payload[index:index + size])
            if previous is not None and start < frame < end:
                changes.append(motion(previous, image))
            if frame in chosen:
                name = f"scene{len(reports):02}-frame{frame:06}.png"
                image.save(output / name)
                samples.append({"frame": frame, "image": name})
            previous = image
        reports.append({"scene": scene["id"], "intentional_hold": scene.get("intentional_hold"),
                        "samples": samples, "adjacent_rgb_delta": changes,
                        "static_pairs": changes.count(0), "largest_delta": max(changes, default=0),
                        "visual_review": "NOT_VERIFIED"})
    audio = next((x for x in data["streams"] if x["codec_type"] == "audio"), None)
    sound = {"status": "BLOCKED", "reason": "No audio stream" if audio is None else "Approved cue evidence required"}
    if audio:
        decoded = run("ffmpeg", candidate, "-vn", "-xerror", "-af",
                      "ebur128=peak=true,silencedetect=n=-45dB:d=0.2,astats=metadata=0:reset=0",
                      "-f", "null", "-").stderr.decode(errors="replace")
        loudness = re.findall(r"\bI:\s+(-?[\d.]+) LUFS", decoded)
        peak = re.findall(r"\bPeak:\s+(-?(?:[\d.]+|inf)) dBFS", decoded)
        samples = array("f")
        samples.frombytes(run("ffmpeg", candidate, "-vn", "-ac", "1", "-ar", "8000",
                              "-f", "f32le", "-").stdout)
        hop = 160
        energy = [math.sqrt(sum(x*x for x in samples[i:i+hop]) / hop)
                  for i in range(0, len(samples)-hop+1, hop)]
        rises = [(energy[i] - energy[i-1], i / 50) for i in range(1, len(energy))
                 if energy[i] - energy[i-1] > 0.012]
        onsets = []
        for strength, time in sorted(rises, reverse=True):
            if all(abs(time - picked["seconds"]) >= .12 for picked in onsets):
                onsets.append({"seconds": time, "rms_rise": round(strength, 5)})
            if len(onsets) == 30:
                break
        sound.update({"duration": audio.get("duration"), "stream_offset_seconds":
                      float(audio.get("start_time", 0)) - float(video.get("start_time", 0)),
                      "integrated_lufs": loudness[-1] if loudness else None,
                      "true_peak_dbtp": peak[-1] if peak else None,
                      "sample_peak_dbfs": re.findall(r"Peak level dB:\s+(-?(?:[\d.]+|inf))", decoded)[-1:],
                      "onset_candidates": sorted(onsets, key=lambda row: row["seconds"]),
                      "silence_events": re.findall(r"silence_(?:start|end):\s+[\d.]+", decoded),
                      "cue_offsets_ms": [offset_ms(c["video_frame"], actual[2], c["decoded_audio_seconds"])
                                         for c in plan.get("reviewed_cues", [])]})
    result = {"profile": "PASS", "scenes": reports, "audio": sound, "creative_release": "NOT_VERIFIED"}
    (output / "qa.json").write_text(json.dumps(result, indent=2), encoding="utf-8")
    return result


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    for name in ("candidate", "plan", "output"):
        cli.add_argument(name, type=Path)
    args = cli.parse_args()
    inspect(args.candidate, json.loads(args.plan.read_text(encoding="utf-8-sig")), args.output)
