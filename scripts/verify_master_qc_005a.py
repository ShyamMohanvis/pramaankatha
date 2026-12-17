"""
verify_master_qc_005a.py
Comprehensive Quality Control Verification for Milestone 005A Master Video
Measures video stream specs, audio loudness (EBU R128), true peak (dBTP),
and asserts 100% code-only rendering compliance.
"""

import os
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT / "renders" / "krishna_sudama_005_elevenlabs"
MASTER_MP4 = OUTPUT_DIR / "krishna_sudama_elevenlabs_master.mp4"
CODE_VERIF_JSON = OUTPUT_DIR / "runtime_code_only_verification.json"
REPORT_JSON = OUTPUT_DIR / "quality_report.json"

def measure_ebur128(video_path: Path):
    cmd = [
        "ffmpeg", "-nostats", "-i", str(video_path),
        "-filter_complex", "ebur128=peak=true",
        "-f", "null", "-"
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, errors="ignore")
    lines = res.stderr.splitlines()
    in_summary = False
    in_tp = False
    lufs = None
    true_peak = None
    
    for l in lines:
        if "Summary:" in l:
            in_summary = True
        if in_summary:
            if "Integrated loudness:" in l:
                in_tp = False
            elif "True peak:" in l:
                in_tp = True
            elif "I:" in l and "LUFS" in l:
                lufs = float(l.split("I:")[1].split("LUFS")[0].strip())
            elif in_tp and "Peak:" in l:
                true_peak = float(l.split("Peak:")[1].replace("dBFS", "").replace("dBTP", "").strip())
    return lufs, true_peak

def probe_file(video_path: Path):
    cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_streams", "-show_format", str(video_path)
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8")
    return json.loads(res.stdout)

def main():
    print("============================================================")
    print("REEL STUDIO — MASTER QC VERIFICATION (MILESTONE 005A)")
    print(f"Target: {MASTER_MP4}")
    print("============================================================")

    if not MASTER_MP4.exists():
        raise FileNotFoundError(f"Master MP4 {MASTER_MP4} does not exist.")

    info = probe_file(MASTER_MP4)
    format_info = info.get("format", {})
    streams = info.get("streams", [])

    v_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
    a_stream = next((s for s in streams if s.get("codec_type") == "audio"), None)

    if not v_stream or not a_stream:
        raise ValueError("Missing video or audio stream in master MP4.")

    width = int(v_stream.get("width", 0))
    height = int(v_stream.get("height", 0))
    fps_eval = eval(v_stream.get("r_frame_rate", "0/1"))
    duration = float(format_info.get("duration", 0))
    size_bytes = int(format_info.get("size", 0))
    nb_frames = int(v_stream.get("nb_frames", round(duration * fps_eval)))

    a_codec = a_stream.get("codec_name")
    a_sr = int(a_stream.get("sample_rate", 0))
    a_channels = int(a_stream.get("channels", 0))

    lufs, true_peak = measure_ebur128(MASTER_MP4)

    # Load runtime code-only verification
    code_only_passed = False
    drawImage_count = -1
    img_tag_count = -1
    fetch_count = -1

    if CODE_VERIF_JSON.exists():
        with open(CODE_VERIF_JSON, "r", encoding="utf-8") as f:
            cdata = json.load(f)
            code_only_passed = cdata.get("code_only_verified", False)
            drawImage_count = cdata.get("drawImage_calls", -1)
            img_tag_count = cdata.get("html_img_tags", -1)
            fetch_count = cdata.get("network_fetches", -1)

    checks = {
        "resolution_1080x1920": width == 1080 and height == 1920,
        "aspect_ratio_9_16": abs((width / height) - (9 / 16)) < 0.01,
        "fps_30": abs(fps_eval - 30.0) < 0.1,
        "duration_approx_44s": abs(duration - 44.0) < 0.2,
        "audio_channels_stereo": a_channels == 2,
        "audio_sample_rate_48k": a_sr == 48000,
        "true_peak_safe": true_peak is not None and true_peak <= -1.5,
        "code_only_strict": code_only_passed and drawImage_count == 0 and img_tag_count == 0 and fetch_count == 0
    }

    all_passed = all(checks.values())
    qc_status = "MASTER_QC_PASSED" if all_passed else "QC_WARNING"

    report = {
        "production_id": "krishna_sudama_005_elevenlabs",
        "milestone": "005A",
        "status": qc_status,
        "all_checks_passed": all_passed,
        "narrator_voice": {
            "name": "Bunty - Fun Podcast Host",
            "voice_id": "3OUAuH7CeDSQhCCijs1Y",
            "model_id": "eleven_v4"
        },
        "video": {
            "file": MASTER_MP4.name,
            "width": width,
            "height": height,
            "aspect_ratio": "9:16",
            "fps": round(fps_eval, 2),
            "frame_count": nb_frames,
            "duration_sec": round(duration, 3),
            "size_mb": round(size_bytes / (1024 * 1024), 2)
        },
        "audio": {
            "codec": a_codec,
            "sample_rate_hz": a_sr,
            "channels": a_channels,
            "integrated_loudness_lufs": lufs,
            "true_peak_dbtp": true_peak
        },
        "code_only_assertions": {
            "verified": code_only_passed,
            "drawImage_calls": drawImage_count,
            "html_img_tags": img_tag_count,
            "external_fetches": fetch_count
        },
        "checks": checks,
        "timestamp": format_info.get("tags", {}).get("creation_time", "2026-11-20")
    }

    with open(REPORT_JSON, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print(f"\nQC Status: {qc_status}")
    print(f"Report saved: {REPORT_JSON}")
    for k, v in checks.items():
        print(f"  [{'PASS' if v else 'FAIL'}] {k}")

if __name__ == "__main__":
    main()
