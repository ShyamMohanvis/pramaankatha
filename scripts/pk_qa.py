#!/usr/bin/env python3
"""Automated Video/Audio QA, Contact Sheet Generator, and Bounded Repair Loop for PramaanKatha."""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from fractions import Fraction
from pathlib import Path
from typing import Any

from PIL import Image, ImageChops, ImageDraw, ImageStat

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))


def _ffprobe(video_path: Path) -> dict[str, Any]:
    proc = subprocess.run(
        ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(video_path)],
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(proc.stdout)


def _extract_frame(video_path: Path, timestamp_s: float, out_png: Path) -> Image.Image:
    out_png.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-ss",
            f"{timestamp_s:.3f}",
            "-i",
            str(video_path),
            "-frames:v",
            "1",
            "-q:v",
            "2",
            str(out_png),
        ],
        capture_output=True,
        check=True,
    )
    return Image.open(out_png).convert("RGB")


def _analyze_audio(video_path: Path) -> dict[str, Any]:
    proc = subprocess.run(
        [
            "ffmpeg",
            "-nostdin",
            "-hide_banner",
            "-i",
            str(video_path),
            "-vn",
            "-af",
            "ebur128=peak=true,volumedetect",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    stderr = proc.stderr
    lufs_m = re.findall(r"\bI:\s+(-?[\d.]+)\s+LUFS", stderr)
    peak_m = re.findall(r"\bPeak:\s+(-?[\d.]+)\s+dBFS", stderr)
    max_vol_m = re.search(r"max_volume:\s*([-\d.]+)\s*dB", stderr)
    integrated_lufs = float(lufs_m[-1]) if lufs_m else None
    true_peak_db = float(peak_m[-1]) if peak_m else None
    max_vol_db = float(max_vol_m.group(1)) if max_vol_m else None
    clipping = (max_vol_db is not None and max_vol_db >= -0.05) or (
        true_peak_db is not None and true_peak_db >= -0.05
    )
    return {
        "integrated_lufs": integrated_lufs,
        "true_peak_dbfs": true_peak_db,
        "max_volume_db": max_vol_db,
        "clipping_detected": clipping,
    }


def run_qa(
    video_path: Path,
    storyboard_path: Path,
    out_dir: Path,
    *,
    expected_width: int | None = None,
    expected_height: int | None = None,
    expected_fps: int | None = None,
) -> dict[str, Any]:
    if not video_path.is_file():
        raise FileNotFoundError(f"Video not found: {video_path}")
    sb = json.loads(storyboard_path.read_text(encoding="utf-8"))
    exp_w = expected_width or int(sb.get("width", 1080))
    exp_h = expected_height or int(sb.get("height", 1920))
    exp_fps = expected_fps or int(sb.get("fps", 30))

    out_dir.mkdir(parents=True, exist_ok=True)
    frames_dir = out_dir / "qa_frames"
    probe = _ffprobe(video_path)
    video_stream = next((s for s in probe["streams"] if s["codec_type"] == "video"), None)
    audio_stream = next((s for s in probe["streams"] if s["codec_type"] == "audio"), None)

    defects: list[dict[str, Any]] = []
    if not video_stream:
        defects.append({"scene": "global", "type": "missing_video_stream", "detail": "No video stream"})
        return {"status": "FAIL", "defects": defects}

    actual_w = int(video_stream["width"])
    actual_h = int(video_stream["height"])
    actual_fps = float(Fraction(video_stream["avg_frame_rate"]))
    codec = video_stream.get("codec_name")
    if actual_w != exp_w or actual_h != exp_h:
        defects.append({"scene": "global", "type": "resolution_mismatch", "detail": f"{actual_w}x{actual_h} != {exp_w}x{exp_h}"})
    if abs(actual_fps - exp_fps) > 0.2:
        defects.append({"scene": "global", "type": "fps_mismatch", "detail": f"{actual_fps} != {exp_fps}"})
    if codec != "h264":
        defects.append({"scene": "global", "type": "codec_mismatch", "detail": f"{codec} != h264"})

    audio_report: dict[str, Any] = {"present": audio_stream is not None}
    if not audio_stream:
        defects.append({"scene": "global", "type": "missing_audio_stream", "detail": "No audio stream"})
    else:
        a_stats = _analyze_audio(video_path)
        audio_report.update(a_stats)
        if a_stats["clipping_detected"]:
            defects.append({"scene": "global", "type": "audio_clipping", "detail": str(a_stats)})
        if a_stats["integrated_lufs"] is not None and a_stats["integrated_lufs"] < -35.0:
            defects.append({"scene": "global", "type": "audio_too_quiet", "detail": str(a_stats["integrated_lufs"])})

    # Sample 2 frames per scene (midpoint + 0.5s later) for black/blank/motion checks + contact sheet
    scene_reports: list[dict[str, Any]] = []
    sheet_images: list[tuple[str, Image.Image]] = []
    for sc in sb["scenes"]:
        sid = sc["id"]
        t_mid = float(sc["start_s"]) + float(sc["duration_s"]) * 0.5
        t_next = min(float(sc["start_s"]) + float(sc["duration_s"]) - 0.1, t_mid + 0.5)
        img1 = _extract_frame(video_path, t_mid, frames_dir / f"{sid}_a.png")
        img2 = _extract_frame(video_path, t_next, frames_dir / f"{sid}_b.png")

        stat1 = ImageStat.Stat(img1.convert("L"))
        mean_luma = round(stat1.mean[0], 2)
        std_luma = round(stat1.stddev[0], 2)
        diff = ImageStat.Stat(ImageChops.difference(img1, img2)).mean
        motion_delta = round(sum(diff) / len(diff), 3)

        if mean_luma < 4.0 or std_luma < 2.0:
            defects.append({"scene": sid, "type": "blank_or_black_frame", "detail": f"mean={mean_luma}, std={std_luma}"})
        if motion_delta == 0.0 and not sc.get("intentional_hold", False):
            defects.append({"scene": sid, "type": "static_scene", "detail": "zero RGB delta between sampled frames"})

        scene_reports.append({
            "scene_id": sid,
            "t_mid_s": round(t_mid, 2),
            "mean_luma": mean_luma,
            "std_luma": std_luma,
            "motion_delta": motion_delta,
        })
        sheet_images.append((f"{sid} ({t_mid:.1f}s)", img1))

    # Build 3x2 (or Nx3) contact sheet
    cols = 3
    rows = max(1, (len(sheet_images) + cols - 1) // cols)
    thumb_w, thumb_h = 360, 640
    sheet = Image.new("RGB", (cols * thumb_w, rows * thumb_h), (10, 10, 14))
    draw = ImageDraw.Draw(sheet)
    for idx, (label, im) in enumerate(sheet_images):
        r, c = divmod(idx, cols)
        resized = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        sheet.paste(resized, (c * thumb_w, r * thumb_h))
        draw.rectangle([c * thumb_w + 8, r * thumb_h + 8, c * thumb_w + 180, r * thumb_h + 36], fill=(0, 0, 0))
        draw.text((c * thumb_w + 14, r * thumb_h + 14), label, fill=(255, 224, 130))
    contact_sheet_path = out_dir / "contact_sheet.jpg"
    sheet.save(contact_sheet_path, quality=90)

    report = {
        "status": "PASS" if len(defects) == 0 else "FAIL",
        "video_path": str(video_path),
        "resolution": f"{actual_w}x{actual_h}",
        "fps": round(actual_fps, 3),
        "codec": codec,
        "duration_s": round(float(probe["format"]["duration"]), 3),
        "audio": audio_report,
        "scenes": scene_reports,
        "defects": defects,
        "contact_sheet": str(contact_sheet_path),
    }
    (out_dir / "qa_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


def repair_loop(
    storyboard_path: Path,
    entry_ts: Path,
    out_mp4: Path,
    qa_dir: Path,
    *,
    max_retries: int = 2,
    preview: bool = False,
) -> dict[str, Any]:
    from scripts.pk_render import render_episode

    history: list[dict[str, Any]] = []
    exp_w = 540 if preview else None
    exp_h = 960 if preview else None
    exp_fps = 15 if preview else None

    for attempt in range(max_retries + 1):
        if not out_mp4.is_file():
            render_episode(storyboard_path, entry_ts, out_mp4, preview=preview)
        qa_res = run_qa(
            out_mp4,
            storyboard_path,
            qa_dir,
            expected_width=exp_w,
            expected_height=exp_h,
            expected_fps=exp_fps,
        )
        history.append({"attempt": attempt, "status": qa_res["status"], "defects": qa_res["defects"]})
        if qa_res["status"] == "PASS" or attempt >= max_retries:
            return {"final_status": qa_res["status"], "attempts": attempt + 1, "history": history, "qa": qa_res}

        bad_scenes = {d["scene"] for d in qa_res["defects"] if d["scene"] != "global"}
        render_episode(
            storyboard_path,
            entry_ts,
            out_mp4,
            preview=preview,
            only_scenes=bad_scenes if bad_scenes else None,
            use_cache=False if not bad_scenes else True,
        )
    return {"final_status": "FAIL", "attempts": max_retries + 1, "history": history}


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Automated QA & Bounded Repair")
    parser.add_argument("video", type=Path)
    parser.add_argument("--storyboard", type=Path, default=REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json")
    parser.add_argument("--out-dir", type=Path, default=REPO_ROOT / "renders" / "qa")
    parser.add_argument("--preview", action="store_true")
    args = parser.parse_args(argv)

    rep = run_qa(
        args.video,
        args.storyboard,
        args.out_dir,
        expected_width=540 if args.preview else None,
        expected_height=960 if args.preview else None,
        expected_fps=15 if args.preview else None,
    )
    print(json.dumps(rep, indent=2))
    return 0 if rep["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
