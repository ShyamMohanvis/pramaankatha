#!/usr/bin/env python3
"""Trending Background Audio Intelligence, Licensing Gate, and Dual-Export Planner."""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import sqlite3
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
DEFAULT_DB = REPO_ROOT / "intelligence" / "trending_audio.sqlite"

# Seeded with verified CC0 local assets from audio/sound_design/library/ + explicit native-IG reference slots
SEED_TRACKS: list[dict[str, Any]] = [
    {
        "track_id": "cc0_sacred_forest_breeze",
        "track_name": "Sacred Forest Ambience & Subtle Breeze",
        "artist": "PramaanKatha Audio Lab",
        "original_audio_url": "local://audio/sound_design/library/ambience/sacred_forest_breeze.wav",
        "discovery_date": "2026-11-20",
        "platform": "local_cc0_library",
        "trending_evidence": "Verified internal CC0 devotional ambience bed (not a live Instagram trend)",
        "region": "IN",
        "usage_count": None,
        "usage_growth": None,
        "momentum_score": 0.45,
        "bpm": 72,
        "musical_structure": "continuous_ambient_pad",
        "mood": "serene_devotional",
        "energy": 0.3,
        "vocal_density": 0.0,
        "suitable_navarasa": ["Shanta", "Karuna", "Shringara"],
        "suitable_story_types": ["spiritual", "contemplative", "ashram", "devotional"],
        "narration_compatibility": 0.98,
        "cultural_appropriateness": 0.95,
        "beat_sync_potential": 0.5,
        "license": "CC0-1.0",
        "license_verified": True,
        "permitted_platforms": ["instagram", "youtube_shorts", "facebook"],
        "native_only": False,
        "revalidation_date": "2027-12-31",
        "local_asset_path": "audio/sound_design/library/ambience/sacred_forest_breeze.wav",
    },
    {
        "track_id": "cc0_coastal_ocean_wind",
        "track_name": "Coastal Ocean Wind & Heroic Shore Swell",
        "artist": "PramaanKatha Audio Lab",
        "original_audio_url": "local://audio/sound_design/library/wind/coastal_ocean_wind.wav",
        "discovery_date": "2026-11-20",
        "platform": "local_cc0_library",
        "trending_evidence": "Verified internal CC0 epic shore ambience (not a live Instagram trend)",
        "region": "IN",
        "usage_count": None,
        "usage_growth": None,
        "momentum_score": 0.5,
        "bpm": 88,
        "musical_structure": "swelling_wind_bed",
        "mood": "epic_anticipation",
        "energy": 0.65,
        "vocal_density": 0.0,
        "suitable_navarasa": ["Veera", "Adbhuta", "Bhayanaka"],
        "suitable_story_types": ["heroic", "ocean_crossing", "action"],
        "narration_compatibility": 0.94,
        "cultural_appropriateness": 0.9,
        "beat_sync_potential": 0.72,
        "license": "CC0-1.0",
        "license_verified": True,
        "permitted_platforms": ["instagram", "youtube_shorts", "facebook"],
        "native_only": False,
        "revalidation_date": "2027-12-31",
        "local_asset_path": "audio/sound_design/library/wind/coastal_ocean_wind.wav",
    },
    {
        "track_id": "cc0_sacred_havan_fire",
        "track_name": "Sacred Havan Fire & Temple Crackling Bed",
        "artist": "PramaanKatha Audio Lab",
        "original_audio_url": "local://audio/sound_design/library/ambience/sacred_havan_fire.wav",
        "discovery_date": "2026-11-20",
        "platform": "local_cc0_library",
        "trending_evidence": "Verified internal CC0 ritual fire bed (not a live Instagram trend)",
        "region": "IN",
        "usage_count": None,
        "usage_growth": None,
        "momentum_score": 0.48,
        "bpm": 76,
        "musical_structure": "warm_ritual_texture",
        "mood": "sacred_intense",
        "energy": 0.55,
        "vocal_density": 0.0,
        "suitable_navarasa": ["Raudra", "Karuna", "Shanta", "Veera"],
        "suitable_story_types": ["sacrifice", "devotional", "ritual", "spiritual"],
        "narration_compatibility": 0.95,
        "cultural_appropriateness": 0.98,
        "beat_sync_potential": 0.6,
        "license": "CC0-1.0",
        "license_verified": True,
        "permitted_platforms": ["instagram", "youtube_shorts", "facebook"],
        "native_only": False,
        "revalidation_date": "2027-12-31",
        "local_asset_path": "audio/sound_design/library/ambience/sacred_havan_fire.wav",
    },
    {
        "track_id": "ig_native_devotional_flute_slot",
        "track_name": "Instagram Native Devotional Bansuri (Attach In-App)",
        "artist": "Instagram Audio Library",
        "original_audio_url": "https://www.instagram.com/reels/audio/",
        "discovery_date": "2026-12-17",
        "platform": "instagram_native",
        "trending_evidence": "Live Instagram Reels trend scraping unavailable without authenticated session; native attachment template only.",
        "region": "IN",
        "usage_count": None,
        "usage_growth": None,
        "momentum_score": 0.6,
        "bpm": 80,
        "musical_structure": "instrumental_bansuri",
        "mood": "devotional_emotional",
        "energy": 0.45,
        "vocal_density": 0.1,
        "suitable_navarasa": ["Karuna", "Shanta", "Shringara"],
        "suitable_story_types": ["devotional", "emotional", "spiritual"],
        "narration_compatibility": 0.88,
        "cultural_appropriateness": 0.98,
        "beat_sync_potential": 0.75,
        "license": "Instagram-Native-Only",
        "license_verified": True,
        "permitted_platforms": ["instagram"],
        "native_only": True,
        "revalidation_date": "2026-12-31",
        "local_asset_path": None,
    },
]


def init_db(db_path: Path = DEFAULT_DB) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(db_path))
    conn.row_factory = sqlite3.Row
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS audio_tracks (
            track_id TEXT PRIMARY KEY,
            track_name TEXT NOT NULL,
            artist TEXT NOT NULL,
            original_audio_url TEXT NOT NULL,
            discovery_date TEXT NOT NULL,
            platform TEXT NOT NULL,
            trending_evidence TEXT NOT NULL,
            region TEXT NOT NULL,
            usage_count INTEGER,
            usage_growth REAL,
            momentum_score REAL NOT NULL,
            bpm INTEGER NOT NULL,
            musical_structure TEXT NOT NULL,
            mood TEXT NOT NULL,
            energy REAL NOT NULL,
            vocal_density REAL NOT NULL,
            suitable_navarasa_json TEXT NOT NULL,
            suitable_story_types_json TEXT NOT NULL,
            narration_compatibility REAL NOT NULL,
            cultural_appropriateness REAL NOT NULL,
            beat_sync_potential REAL NOT NULL,
            license TEXT NOT NULL,
            license_verified INTEGER NOT NULL,
            permitted_platforms_json TEXT NOT NULL,
            native_only INTEGER NOT NULL,
            revalidation_date TEXT NOT NULL,
            local_asset_path TEXT
        )
        """
    )
    conn.commit()
    return conn


def seed_audio_db(db_path: Path = DEFAULT_DB) -> int:
    conn = init_db(db_path)
    try:
        for t in SEED_TRACKS:
            conn.execute(
                """
                INSERT INTO audio_tracks VALUES (
                    ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
                )
                ON CONFLICT(track_id) DO UPDATE SET
                    trending_evidence = excluded.trending_evidence,
                    license_verified = excluded.license_verified,
                    local_asset_path = excluded.local_asset_path
                """,
                (
                    t["track_id"], t["track_name"], t["artist"], t["original_audio_url"],
                    t["discovery_date"], t["platform"], t["trending_evidence"], t["region"],
                    t["usage_count"], t["usage_growth"], t["momentum_score"], t["bpm"],
                    t["musical_structure"], t["mood"], t["energy"], t["vocal_density"],
                    json.dumps(t["suitable_navarasa"]), json.dumps(t["suitable_story_types"]),
                    t["narration_compatibility"], t["cultural_appropriateness"],
                    t["beat_sync_potential"], t["license"], int(t["license_verified"]),
                    json.dumps(t["permitted_platforms"]), int(t["native_only"]),
                    t["revalidation_date"], t["local_asset_path"],
                ),
            )
        conn.commit()
        return len(SEED_TRACKS)
    finally:
        conn.close()


def rank_tracks(
    conn: sqlite3.Connection,
    *,
    navarasa: str = "Shanta",
    story_type: str = "spiritual",
    platform: str = "instagram",
    embed_in_video: bool = True,
) -> dict[str, Any]:
    """Rank audio candidates using mandatory license gate + 25/30/20/15/10 weighted scoring."""
    rows = conn.execute("SELECT * FROM audio_tracks").fetchall()
    ranked: list[dict[str, Any]] = []
    rejected: list[dict[str, str]] = []

    for r in rows:
        permitted = json.loads(r["permitted_platforms_json"])
        if not r["license_verified"]:
            rejected.append({"track_id": r["track_id"], "reason": "unverified_license"})
            continue
        if platform not in permitted:
            rejected.append({"track_id": r["track_id"], "reason": f"platform_{platform}_not_permitted"})
            continue
        if embed_in_video and r["native_only"]:
            rejected.append({"track_id": r["track_id"], "reason": "native_only_cannot_embed_in_mp4"})
            continue

        navs = json.loads(r["suitable_navarasa_json"])
        stypes = json.loads(r["suitable_story_types_json"])
        suitability = (0.6 if navarasa in navs else 0.2) + (0.4 if story_type in stypes else 0.1)
        score = (
            0.25 * float(r["momentum_score"])
            + 0.30 * min(1.0, suitability)
            + 0.20 * float(r["narration_compatibility"])
            + 0.15 * float(r["cultural_appropriateness"])
            + 0.10 * float(r["beat_sync_potential"])
        )
        ranked.append({
            "track_id": r["track_id"],
            "track_name": r["track_name"],
            "license": r["license"],
            "bpm": r["bpm"],
            "native_only": bool(r["native_only"]),
            "local_asset_path": r["local_asset_path"],
            "score": round(score, 4),
            "trending_evidence": r["trending_evidence"],
        })

    ranked.sort(key=lambda x: -x["score"])
    return {
        "navarasa": navarasa,
        "story_type": story_type,
        "embed_in_video": embed_in_video,
        "live_instagram_scrape_status": "UNAVAILABLE_WITHOUT_AUTH",
        "top_candidates": ranked[:3],
        "rejected": rejected,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Trending Audio Intelligence")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB)
    sub = parser.add_subparsers(dest="cmd", required=True)
    sub.add_parser("seed")
    p_rank = sub.add_parser("rank")
    p_rank.add_argument("--navarasa", default="Shanta")
    p_rank.add_argument("--story-type", default="spiritual")
    p_rank.add_argument("--allow-native-only", action="store_true")
    args = parser.parse_args(argv)

    if args.cmd == "seed":
        print(json.dumps({"seeded": seed_audio_db(args.db)}, indent=2))
        return 0
    conn = init_db(args.db)
    try:
        res = rank_tracks(conn, navarasa=args.navarasa, story_type=args.story_type, embed_in_video=not args.allow_native_only)
        print(json.dumps(res, indent=2))
        return 0
    finally:
        conn.close()


if __name__ == "__main__":
    raise SystemExit(main())
