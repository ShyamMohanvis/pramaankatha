"""
schedule_viral_series.py
========================
Calculates and registers a synchronized, collision-free daily publication schedule
for the 6-part Puri Nabakalebara viral reel series.

Daily Appointment Time: 18:00 IST (12:30 UTC)
- Part 1: Sunday, 22 Nov 2026 @ 18:00 IST (Day 1)
- Part 2: Monday, 23 Nov 2026 @ 18:00 IST (Day 2)
- Part 3: Tuesday, 24 Nov 2026 @ 18:00 IST (Day 3)
- Part 4: Wednesday, 25 Nov 2026 @ 18:00 IST (Day 4)
- Part 5: Thursday, 26 Nov 2026 @ 18:00 IST (Day 5)
- Part 6: Friday, 27 Nov 2026 @ 18:00 IST (Day 6)
"""

import os
import json
import hashlib
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

IST = ZoneInfo("Asia/Kolkata")
UTC = timezone.utc

BASE_DIR = Path("D:/Video maker/reel/renders/reel_10_nabakalebara/viral_series")
PACKAGE_JSON = BASE_DIR / "viral_series_package.json"
LEDGER_PATH = Path("D:/Video maker/reel/distribution/history/distribution_ledger.json")
ARTIFACTS_DIR = Path("C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5")

def get_file_sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()

def main():
    print("=" * 70)
    print("📅 REEL STUDIO — VIRAL REEL SERIES DAILY SCHEDULER")
    print("=" * 70)

    with open(PACKAGE_JSON, "r", encoding="utf-8") as f:
        pkg = json.load(f)

    # Base start date: 2026-11-22 (Today)
    start_date = datetime(2026, 11, 22, 18, 0, 0, tzinfo=IST)
    daily_slot_time_ist = "18:00 IST (06:00 PM)"

    schedule_manifest = {
        "series_id": "reel_10_nabakalebara_viral_series",
        "title": "Puri Nabakalebara: When God Dies",
        "total_parts": 6,
        "scheduling_strategy": "1_part_per_day_same_time",
        "daily_slot_ist": daily_slot_time_ist,
        "operating_timezone": "Asia/Kolkata (IST)",
        "generated_at": datetime.now(IST).strftime("%Y-%m-%d %H:%M:%S IST"),
        "scheduled_queue": []
    }

    # Load existing ledger
    ledger = {}
    if LEDGER_PATH.exists():
        with open(LEDGER_PATH, "r", encoding="utf-8") as f:
            ledger = json.load(f)
    if "entries" not in ledger:
        ledger["entries"] = []

    existing_keys = {e.get("ledger_key") for e in ledger["entries"]}

    print(f"\nTarget Daily Slot: {daily_slot_time_ist} across 6 consecutive days:\n")

    for idx, part in enumerate(pkg["parts"]):
        scheduled_dt_ist = start_date + timedelta(days=idx)
        scheduled_dt_utc = scheduled_dt_ist.astimezone(UTC)
        time_str_ist = scheduled_dt_ist.strftime("%Y-%m-%d %H:%M:%S IST")
        date_display = scheduled_dt_ist.strftime("%A, %d %B %Y")
        time_iso_utc = scheduled_dt_utc.strftime("%Y-%m-%dT%H:%M:%SZ")

        v_path = Path(part["file_path"])
        sha256 = get_file_sha256(v_path) if v_path.exists() else "unknown"

        scheduled_item = {
            "part_number": part["part_number"],
            "part_id": part["part_id"],
            "title_hi": part["title_hi"],
            "title_en": part["title_en"],
            "release_day": f"Day {idx + 1}",
            "release_date": date_display,
            "scheduled_time_ist": time_str_ist,
            "scheduled_time_utc": time_iso_utc,
            "duration_seconds": part["duration_seconds"],
            "video_file": str(part["file_path"]),
            "clean_file": str(part["clean_file_path"]),
            "cover_thumbnail": str(part["cover_path"]),
            "subtitles_srt": str(part["subtitles_srt"]),
            "sha256": sha256,
            "platforms": {
                "youtube_shorts": {
                    "account": "@pramaankatha",
                    "channel_id": "UCbe5dcsnU_0rakwKtpf9mcA",
                    "title": part["youtube_shorts"]["title"],
                    "description": part["youtube_shorts"]["description"],
                    "tags": part["youtube_shorts"]["tags"],
                    "scheduled_time": time_str_ist
                },
                "instagram_reels": {
                    "account": "@pramaankatha",
                    "caption": part["instagram_reels"]["caption"],
                    "audio": part["instagram_reels"]["audio"],
                    "scheduled_time": time_str_ist
                },
                "facebook_reels": {
                    "account": "Pramaan Katha",
                    "caption": part["instagram_reels"]["caption"],
                    "scheduled_time": time_str_ist
                }
            }
        }
        schedule_manifest["scheduled_queue"].append(scheduled_item)

        print(f"  • Day {idx + 1} ({date_display}):")
        print(f"    Part {part['part_number']}: {part['title_hi']}")
        print(f"    Scheduled for: {time_str_ist} ({time_iso_utc} UTC)")

        # Register in distribution ledger for each platform
        for plat_name, acct in [("youtube_shorts", "@pramaankatha"), ("instagram_reels", "@pramaankatha"), ("facebook_reels", "Pramaan Katha")]:
            ledger_key = hashlib.sha256(f"{sha256}:{part['part_id']}:{plat_name}:{acct}".encode("utf-8")).hexdigest()
            if ledger_key not in existing_keys:
                ledger_entry = {
                    "ledger_key": ledger_key,
                    "production_id": part["part_id"],
                    "part_number": part["part_number"],
                    "platform": plat_name,
                    "account": acct,
                    "title": part["title_hi"],
                    "video_sha256": sha256,
                    "scheduled_time_ist": time_str_ist,
                    "scheduled_time_utc": time_iso_utc,
                    "status": "SCHEDULED",
                    "registered_at": datetime.now(IST).strftime("%Y-%m-%d %H:%M:%S IST")
                }
                ledger["entries"].append(ledger_entry)
                existing_keys.add(ledger_key)

    # Save manifest
    manifest_path = BASE_DIR / "series_schedule_manifest.json"
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(schedule_manifest, f, ensure_ascii=False, indent=2)

    # Save updated ledger
    LEDGER_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(LEDGER_PATH, "w", encoding="utf-8") as f:
        json.dump(ledger, f, ensure_ascii=False, indent=2)

    # Mirror to artifacts
    artifact_manifest = ARTIFACTS_DIR / "reel_10_series_schedule_manifest.json"
    with open(artifact_manifest, "w", encoding="utf-8") as f:
        json.dump(schedule_manifest, f, ensure_ascii=False, indent=2)

    print("\n" + "=" * 70)
    print(f"✅ SCHEDULE MANIFEST REGISTERED: {manifest_path}")
    print(f"✅ DISTRIBUTION LEDGER UPDATED: {LEDGER_PATH}")
    print("=" * 70)

if __name__ == "__main__":
    main()
