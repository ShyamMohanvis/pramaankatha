"""
motion_analyzer.py - Quantitative Motion Velocity & Activity Curve Analyzer
Part of Reel Studio Reanimate Skill (reel-reanimate).
Adapted from Niaz Morshed's reanimate framework.

Features:
- Calculates per-frame Motion Activity Curve: A(k) = mean(|I_k - I_{k-1}|)
- Detects exact motion window: Start Frame, Peak Velocity Frame, and Settle Frame.
- Identifies holds, accelerations, and deceleration phases.
- Compares two animations (Reference vs Rendered Clone) for temporal timing error.
- Produces ASCII activity curve diagram for immediate terminal visibility.
"""

import os
import sys
import glob
import json
import math
import argparse
from typing import List, Dict, Any, Tuple
from PIL import Image, ImageChops, ImageStat

def list_frame_files(directory: str) -> List[str]:
    """Finds sorted PNG frames in directory."""
    files = sorted(glob.glob(os.path.join(directory, "*.png")))
    return files

def compute_activity_curve(frame_paths: List[str], max_dimension: int = 480) -> List[float]:
    """
    Computes consecutive frame difference (Activity Curve).
    Downscales frames to max_dimension for rapid, deterministic computation.
    """
    if len(frame_paths) < 2:
        return []

    activity = []
    prev_img = None

    for p in frame_paths:
        curr = Image.open(p).convert("L") # Grayscale
        if max_dimension and max(curr.size) > max_dimension:
            scale = max_dimension / max(curr.size)
            new_size = (int(curr.width * scale), int(curr.height * scale))
            curr = curr.resize(new_size, Image.Resampling.BILINEAR)

        if prev_img is not None:
            diff = ImageChops.difference(curr, prev_img)
            stat = ImageStat.Stat(diff)
            mean_diff = stat.mean[0] / 255.0 # Normalized 0.0 to 1.0
            activity.append(mean_diff)
        prev_img = curr

    return activity

def analyze_motion_window(activity: List[float], fps: float = 30.0) -> Dict[str, Any]:
    """
    Extracts start frame, peak frame, end frame, and duration from an activity curve.
    """
    if not activity:
        return {}

    max_act = max(activity)
    threshold = max(0.003, max_act * 0.05) # 5% of peak activity or 0.003 floor

    first_active = next((i for i, a in enumerate(activity) if a > threshold), 0)
    last_active = next((len(activity) - 1 - i for i, a in enumerate(reversed(activity)) if a > threshold), len(activity) - 1)
    peak_frame = activity.index(max_act)

    duration_frames = max(1, last_active - first_active + 1)
    duration_sec = duration_frames / fps
    start_sec = first_active / fps
    peak_sec = peak_frame / fps
    settle_sec = last_active / fps

    # Generate ASCII Sparkline (height 8)
    sparkline = render_ascii_activity_chart(activity, width=50)

    return {
        "total_frames_analyzed": len(activity) + 1,
        "fps": fps,
        "start_frame": first_active,
        "start_sec": round(start_sec, 3),
        "peak_frame": peak_frame,
        "peak_sec": round(peak_sec, 3),
        "peak_activity_score": round(max_act, 4),
        "settle_frame": last_active,
        "settle_sec": round(settle_sec, 3),
        "motion_duration_sec": round(duration_sec, 3),
        "ascii_activity_envelope": sparkline
    }

def render_ascii_activity_chart(activity: List[float], width: int = 50) -> str:
    """Renders a compact ASCII representation of the activity curve."""
    if not activity:
        return ""
    
    # Resample activity into 'width' buckets
    step = len(activity) / width
    buckets = []
    for i in range(width):
        idx_start = int(i * step)
        idx_end = max(idx_start + 1, int((i + 1) * step))
        chunk = activity[idx_start:idx_end]
        buckets.append(sum(chunk) / len(chunk) if chunk else 0.0)

    max_val = max(buckets) if max(buckets) > 0 else 1.0
    bars = [" ", " ", "▂", "▃", "▄", "▅", "▆", "▇", "█"]
    chart = ""
    for b in buckets:
        bar_idx = min(len(bars) - 1, int((b / max_val) * (len(bars) - 1)))
        chart += bars[bar_idx]
    return chart

def compare_animations(ref_dir: str, clone_dir: str, fps: float = 30.0) -> Dict[str, Any]:
    """
    Compares reference animation frames against clone animation frames.
    """
    ref_files = list_frame_files(ref_dir)
    clone_files = list_frame_files(clone_dir)

    if not ref_files or not clone_files:
        return {"error": "Missing frame files in one or both directories"}

    ref_act = compute_activity_curve(ref_files)
    clone_act = compute_activity_curve(clone_files)

    ref_meta = analyze_motion_window(ref_act, fps)
    clone_meta = analyze_motion_window(clone_act, fps)

    # Compute Timing Errors
    start_err = clone_meta["start_sec"] - ref_meta["start_sec"]
    peak_err = clone_meta["peak_sec"] - ref_meta["peak_sec"]
    settle_err = clone_meta["settle_sec"] - ref_meta["settle_sec"]
    dur_err = clone_meta["motion_duration_sec"] - ref_meta["motion_duration_sec"]

    passed_timing = max(abs(start_err), abs(dur_err)) <= 0.08 # Pass threshold 0.08s (2.4 frames @ 30fps)

    return {
        "status": "COMPARISON_COMPLETE",
        "fps": fps,
        "reference": {
            "frames_count": len(ref_files),
            "start_sec": ref_meta["start_sec"],
            "peak_sec": ref_meta["peak_sec"],
            "settle_sec": ref_meta["settle_sec"],
            "duration_sec": ref_meta["motion_duration_sec"],
            "activity_chart": ref_meta["ascii_activity_envelope"]
        },
        "clone": {
            "frames_count": len(clone_files),
            "start_sec": clone_meta["start_sec"],
            "peak_sec": clone_meta["peak_sec"],
            "settle_sec": clone_meta["settle_sec"],
            "duration_sec": clone_meta["motion_duration_sec"],
            "activity_chart": clone_meta["ascii_activity_envelope"]
        },
        "timing_discrepancy": {
            "start_error_sec": round(start_err, 3),
            "peak_error_sec": round(peak_err, 3),
            "settle_error_sec": round(settle_err, 3),
            "duration_error_sec": round(dur_err, 3),
            "pass_criteria_met": passed_timing,
            "threshold_sec": 0.08
        }
    }

def main():
    parser = argparse.ArgumentParser(description="Reel Studio Motion Velocity & Activity Curve Analyzer")
    parser.add_argument("--frames", type=str, help="Directory of single animation frame sequence")
    parser.add_argument("--ref", type=str, help="Directory of reference animation frames")
    parser.add_argument("--clone", type=str, help="Directory of clone animation frames")
    parser.add_argument("--fps", type=float, default=30.0, help="Frames per second (default: 30.0)")
    args = parser.parse_args()

    if args.ref and args.clone:
        res = compare_animations(args.ref, args.clone, args.fps)
        print(json.dumps(res, indent=2))
    elif args.frames:
        files = list_frame_files(args.frames)
        act = compute_activity_curve(files)
        res = analyze_motion_window(act, args.fps)
        print(json.dumps(res, indent=2))
        print("\nActivity Velocity Envelope:")
        print(f"[{res['ascii_activity_envelope']}]")
    else:
        parser.print_help()

if __name__ == "__main__":
    main()
