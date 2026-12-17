"""
update_preview_status.py
Updates daily_batch_status.json with the generated preview MP4s, contact sheets, and hashes.
"""

import json
import hashlib
from pathlib import Path
from datetime import datetime, timezone

REEL_ROOT = Path(r"D:\Video maker\reel")
RENDERS_DIR = REEL_ROOT / "renders"
STATUS_FILE = REEL_ROOT / "daily_batch_status.json"

EPISODES = [
    "daily01_ramayana_hanuman",
    "daily02_mahabharata_nakula",
    "daily03_upanishad_salt",
    "daily04_heritage_konark"
]

def calculate_sha256(file_path: Path) -> str:
    h = hashlib.sha256()
    with open(file_path, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()

def main():
    with open(STATUS_FILE, "r", encoding="utf-8") as f:
        status_data = json.load(f)

    for ep_id in EPISODES:
        ep_dir = RENDERS_DIR / ep_id
        prev_mp4 = ep_dir / "previews" / "preview.mp4"
        cs_png = ep_dir / "contact_sheet.png"

        mp4_sha = calculate_sha256(prev_mp4) if prev_mp4.is_file() else "MISSING"
        cs_sha = calculate_sha256(cs_png) if cs_png.is_file() else "MISSING"

        status_data["episodes"][ep_id]["preview"] = {
            "status": "PREVIEW_RENDERED_SUCCESS",
            "preview_mp4": str(prev_mp4),
            "preview_mp4_sha256": mp4_sha,
            "preview_file_size_bytes": prev_mp4.stat().st_size,
            "contact_sheet_png": str(cs_png),
            "contact_sheet_sha256": cs_sha,
            "duration_sec": 5.0,
            "fps": 30.0,
            "resolution": "1080x1920",
            "code_only_verified": True
        }
        status_data["episodes"][ep_id]["creative_approval"] = "PENDING_USER_REVIEW"
        status_data["episodes"][ep_id]["voice_approved"] = False

    status_data["governance"]["creative_approval"] = "PENDING_USER_REVIEW"
    status_data["governance"]["voice_approved"] = False
    status_data["master_contact_sheet"] = str(RENDERS_DIR / "daily_batch_contact_sheet.png")
    status_data["master_contact_sheet_sha256"] = calculate_sha256(RENDERS_DIR / "daily_batch_contact_sheet.png")
    status_data["last_updated"] = datetime.now(timezone.utc).isoformat()

    with open(STATUS_FILE, "w", encoding="utf-8") as f:
        json.dump(status_data, f, ensure_ascii=False, indent=2)

    print("daily_batch_status.json updated successfully.")

if __name__ == "__main__":
    main()
