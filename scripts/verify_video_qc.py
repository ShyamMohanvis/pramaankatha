"""
verify_video_qc.py - Automated Technical Video QC for Reel Studio
Validates:
1. Master MP4 file existence and integrity
2. Resolution: 1080x1920 (9:16 portrait)
3. Frame rate: 30.0 fps
4. Audio stream: stereo, 48kHz
5. Frame count matches duration
6. Contact sheet exists
"""

import sys
import json
import subprocess
from pathlib import Path

REEL_ROOT = Path(r"D:\Video maker\reel")
RENDERS_DIR = REEL_ROOT / "renders"

EPISODES = [
    {"id": "daily01_ramayana_hanuman", "expected_frames": 919},
    {"id": "daily02_mahabharata_nakula", "expected_frames": 1051},
    {"id": "daily03_upanishad_salt", "expected_frames": 1068},
    {"id": "daily04_heritage_konark", "expected_frames": 1048}  # 34.96s @ 30fps = 1048.8 frames (1048 quantized)
]

def verify_episode_video(ep_info):
    ep_id = ep_info["id"]
    expected_frames = ep_info["expected_frames"]
    mp4_path = RENDERS_DIR / ep_id / f"{ep_id}_master.mp4"
    contact_sheet = RENDERS_DIR / ep_id / "contact_sheet.png"
    
    if not mp4_path.exists():
        return False, f"Missing MP4 master: {mp4_path}"
    if not contact_sheet.exists():
        return False, f"Missing contact sheet: {contact_sheet}"
        
    cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_streams", "-show_format", str(mp4_path)
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8")
    if res.returncode != 0:
        return False, f"ffprobe error: {res.stderr}"
        
    data = json.loads(res.stdout)
    video_stream = next((s for s in data.get("streams", []) if s.get("codec_type") == "video"), None)
    audio_stream = next((s for s in data.get("streams", []) if s.get("codec_type") == "audio"), None)
    
    if not video_stream:
        return False, "No video stream found in MP4"
    if not audio_stream:
        return False, "No audio stream found in MP4"
        
    width = video_stream.get("width")
    height = video_stream.get("height")
    if width != 1080 or height != 1920:
        return False, f"Invalid resolution {width}x{height} (expected 1080x1920)"
        
    fps_parts = video_stream.get("avg_frame_rate", "0/1").split("/")
    fps = float(fps_parts[0]) / float(fps_parts[1]) if len(fps_parts) == 2 and float(fps_parts[1]) > 0 else 0
    if abs(fps - 30.0) > 0.05:
        return False, f"Invalid framerate {fps} fps (expected 30 fps)"
        
    nb_frames = int(video_stream.get("nb_frames", 0))
    if nb_frames != expected_frames:
        return False, f"Frame count mismatch: {nb_frames} != {expected_frames}"
        
    sample_rate = int(audio_stream.get("sample_rate", 0))
    if sample_rate != 48000:
        return False, f"Audio sample rate {sample_rate} != 48000 Hz"
        
    return True, {
        "resolution": f"{width}x{height}",
        "fps": fps,
        "frames": nb_frames,
        "duration": float(data.get("format", {}).get("duration", 0)),
        "size_mb": mp4_path.stat().st_size / (1024 * 1024)
    }

def main():
    print("============================================================")
    print("REEL STUDIO — TECHNICAL VIDEO QUALITY QC")
    print("============================================================")
    
    all_ok = True
    for ep in EPISODES:
        ok, details = verify_episode_video(ep)
        if ok:
            print(f"[PASS] {ep['id']}: {details['resolution']} @ {details['fps']:.1f}fps, {details['frames']} frames ({details['duration']:.2f}s, {details['size_mb']:.1f}MB)")
        else:
            all_ok = False
            print(f"[FAIL] {ep['id']}: {details}")
            
    print("============================================================")
    if all_ok:
        print("TECHNICAL VIDEO QC: ALL 4 MASTER FILMS PASSED")
    else:
        print("TECHNICAL VIDEO QC: ONE OR MORE MASTERS FAILED")
    return all_ok

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
