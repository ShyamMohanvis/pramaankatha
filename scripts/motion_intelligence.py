#!/usr/bin/env python3
"""Searchable Motion Intelligence Library (V2) for PramaanKatha."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
CATALOG_PATH = REPO_ROOT / "config" / "motion_intelligence.json"

VALID_STATUSES = ("verified", "implemented", "experimental", "reference_only")

TECHNIQUES: list[dict[str, Any]] = [
    # --- Locked Core Rigs & Skeletal ---
    {"id": "skeletal_two_bone_ik", "name": "Analytical Two-Bone Inverse Kinematics", "category": "character_locomotion", "module": "src/renderer/animation/skeletal_rig.ts", "status": "verified", "rigs": ["hanuman_premium", "krishna_code"], "params": ["targetX", "targetY", "l1", "l2"], "suitability": "Arm reaches, bowing, stance transitions", "cpu_cost": "low"},
    {"id": "inertial_tail_chain", "name": "5-Bone Inertial Damped Tail Chain", "category": "cloth_and_ornaments", "module": "src/renderer/animation/skeletal_rig.ts", "status": "verified", "rigs": ["hanuman_premium"], "params": ["tailCurl", "windSway"], "suitability": "Dynamic heroic follow-through", "cpu_cost": "low"},
    {"id": "deterministic_clock_phase", "name": "Deterministic Frame-Locked Clock", "category": "time_progression", "module": "src/renderer/animation/deterministic_clock.ts", "status": "verified", "rigs": ["all"], "params": ["frame", "fps"], "suitability": "Reproducible headless frame rendering", "cpu_cost": "low"},
    {"id": "facial_expression_rig", "name": "Parametric Brow, Eye & Mouth Rig", "category": "facial_acting", "module": "src/renderer/characters/premium/face.ts", "status": "verified", "rigs": ["hanuman_premium", "jambavan_premium", "yudhishthira_premium"], "params": ["blink", "gazeX", "gazeY", "browRaise", "determination"], "suitability": "Close-up emotional acting", "cpu_cost": "low"},
    {"id": "emotional_stillness_pause", "name": "Breathing & Gaze Shift Emotional Pause", "category": "emotional_body_language", "module": "src/renderer/animation/skeletal_rig.ts", "status": "verified", "rigs": ["all"], "params": ["breathPhase"], "suitability": "Karuna & Shanta reflective beats", "cpu_cost": "low"},
    {"id": "heroic_leap_anticipation", "name": "Crouch-to-Launch Anticipation & Follow-Through", "category": "flight_animation", "module": "src/renderer/animation/hanuman_pilot_timeline.ts", "status": "verified", "rigs": ["hanuman_premium"], "params": ["powerStance", "auraIntensity"], "suitability": "Veera climax & ocean leap", "cpu_cost": "low"},
    {"id": "cloth_drape_sway", "name": "Bezier Cloth & Angavastra Wind Sway", "category": "cloth_and_ornaments", "module": "src/renderer/props/cloth_interaction.ts", "status": "verified", "rigs": ["krishna_code", "sudama_code", "hanuman_premium"], "params": ["windSway"], "suitability": "Fabric response to wind and motion", "cpu_cost": "low"},
    {"id": "kishkindha_ocean_waves", "name": "Layered Seashore Wave & Cliff Parallax", "category": "water_and_ocean", "module": "src/renderer/environments/premium_kishkindha_seashore.ts", "status": "verified", "rigs": ["all"], "params": ["w", "h", "t"], "suitability": "Coastal & ocean crossing scenes", "cpu_cost": "medium"},
    {"id": "vedic_hermitage_depth", "name": "Vedic Hermitage Multi-Plane Environment", "category": "temples_and_forests", "module": "src/renderer/environments/daily_environments/vedic_hermitage.ts", "status": "implemented", "rigs": ["upanishad_characters_premium"], "params": ["w", "h", "t"], "suitability": "Ashram & Upanishadic dialogues", "cpu_cost": "low"},
    {"id": "palace_corridor_depth", "name": "Swarna Mandir & Palace Depth Planes", "category": "temples_and_forests", "module": "src/renderer/environments/palace.ts", "status": "implemented", "rigs": ["krishna_code", "sudama_code"], "params": ["w", "h"], "suitability": "Royal court & temple interiors", "cpu_cost": "low"},
    {"id": "camera_push_in_pan", "name": "Motivated Slow Push-In & Camera Pan", "category": "cinematic_camera_movement", "module": "src/renderer/scenes/hanuman_jambavan_benchmark.ts", "status": "verified", "rigs": ["all"], "params": ["cameraScale", "cameraPanX", "cameraPanY"], "suitability": "Emotional focus & spatial reveal", "cpu_cost": "low"},
    {"id": "multi_plane_parallax", "name": "Foreground-Midground-Background Parallax", "category": "parallax", "module": "src/renderer/environments/premium_kishkindha_seashore.ts", "status": "verified", "rigs": ["all"], "params": ["cameraPanX"], "suitability": "2.5D depth without 3D overhead", "cpu_cost": "low"},
    {"id": "motivated_rim_lighting", "name": "Motivated Rim Glow & Radial Atmosphere", "category": "lighting_transitions", "module": "src/renderer/illustration/lighting.ts", "status": "verified", "rigs": ["all"], "params": ["intensity"], "suitability": "Divine awakening & dawn reveals", "cpu_cost": "low"},
    {"id": "cinematic_vignette", "name": "Radial Cinematic Vignette", "category": "silhouette_reveals", "module": "src/renderer/cinematography.ts", "status": "verified", "rigs": ["all"], "params": ["intensity"], "suitability": "Theatrical focus on subject", "cpu_cost": "low"},
    {"id": "divine_dust_motes", "name": "Floating Divine Dust Motes & Flicker", "category": "atmospheric_particles", "module": "src/renderer/cinematography.ts", "status": "verified", "rigs": ["all"], "params": ["motes", "t"], "suitability": "Sacred atmosphere in temples/forests", "cpu_cost": "low"},
    {"id": "devanagari_safe_captions", "name": "Mobile Safe-Zone Devanagari Subtitles", "category": "dynamic_subtitles", "module": "src/renderer/subtitles.ts", "status": "verified", "rigs": ["all"], "params": ["cues", "currentTime"], "suitability": "Sound-off retention & Hindi/Hinglish captions", "cpu_cost": "low"},
    # --- V2 Cloud Motion Library Extensions ---
    {"id": "cosmic_starfield_twinkle", "name": "Deterministic Cosmic Starfield", "category": "cosmic_environments", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["all"], "params": ["w", "h", "t", "count"], "suitability": "Dhruva tapasya & Vishwaroopa night skies", "cpu_cost": "low"},
    {"id": "pole_star_beacon", "name": "Dhruva Nakshatra Radiant Star Flare", "category": "divine_manifestations", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["all"], "params": ["x", "y", "t", "intensity"], "suitability": "Spiritual climax & celestial blessing", "cpu_cost": "low"},
    {"id": "sacred_mandala_halo", "name": "Rotating 12-Petal Sacred Mandala Halo", "category": "sacred_symbolism", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["all"], "params": ["cx", "cy", "radius", "t", "alpha"], "suitability": "Deity darshan & spiritual realization", "cpu_cost": "low"},
    {"id": "forest_silhouette_parallax", "name": "Wind-Swaying Forest Canopy Silhouette", "category": "wind_and_vegetation", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["all"], "params": ["w", "h", "t", "parallaxX", "baseColor"], "suitability": "Madhuvana, Dandaka forest & night chases", "cpu_cost": "low"},
    {"id": "rain_and_lightning", "name": "Procedural Rain Streaks & Lightning Pulse", "category": "rain_and_thunderstorms", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["all"], "params": ["w", "h", "t", "intensity"], "suitability": "Bhayanaka & Raudra storm sequences", "cpu_cost": "low"},
    {"id": "rising_embers", "name": "Rising Fire Embers & Sparks", "category": "fire_and_smoke", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["all"], "params": ["w", "h", "t", "count"], "suitability": "Havan, Lanka fire & battle intensity", "cpu_cost": "low"},
    {"id": "flying_jatayu_silhouette", "name": "Articulated Wing-Flap Jatayu Flight Rig", "category": "flight_animation", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["custom_jatayu"], "params": ["cx", "cy", "scale", "t", "wingFlap", "injured"], "suitability": "Jatayu aerial stand & wounded descent", "cpu_cost": "low"},
    {"id": "pushpaka_chariot_flight", "name": "Pushpaka Vimana Aerial Chariot", "category": "epic_battle_sequences", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["custom_chariot"], "params": ["cx", "cy", "scale", "t"], "suitability": "Ravana aerial confrontation", "cpu_cost": "low"},
    {"id": "dynamic_arrow_trail", "name": "Glowing Astra/Arrow Trajectory Trail", "category": "weapon_choreography", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["all"], "params": ["x1", "y1", "x2", "y2", "progress"], "suitability": "Archery & divine weapon exchange", "cpu_cost": "low"},
    {"id": "scene_transition_overlay", "name": "Crossfade, Gold Iris & Ink Wipe Transitions", "category": "continuous_scene_transitions", "module": "cloud_engine/motion_library.ts", "status": "verified", "rigs": ["all"], "params": ["w", "h", "progress", "mode"], "suitability": "Motivated transitions between narrative beats", "cpu_cost": "low"},
    {"id": "navarasa_color_lighting", "name": "9-Navarasa Emotional Palette & Camera Engine", "category": "flashbacks_and_visions", "module": "cloud_engine/navarasa_director.ts", "status": "verified", "rigs": ["all"], "params": ["rasa"], "suitability": "Automated emotional visual direction", "cpu_cost": "low"},
]


def build_catalog(out_path: Path = CATALOG_PATH) -> dict[str, Any]:
    for t in TECHNIQUES:
        t["module_exists"] = (REPO_ROOT / t["module"]).is_file()
    payload = {
        "schema_version": 2,
        "technique_count": len(TECHNIQUES),
        "verified_count": sum(1 for t in TECHNIQUES if t["status"] == "verified"),
        "implemented_count": sum(1 for t in TECHNIQUES if t["status"] == "implemented"),
        "categories": sorted({t["category"] for t in TECHNIQUES}),
        "techniques": TECHNIQUES,
    }
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    return payload


def search_techniques(query: str = "", category: str = "", status: str = "") -> list[dict[str, Any]]:
    if not CATALOG_PATH.is_file():
        build_catalog()
    data = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    q = query.strip().lower()
    cat = category.strip().lower()
    st = status.strip().lower()
    out: list[dict[str, Any]] = []
    for t in data["techniques"]:
        if cat and cat != t["category"].lower():
            continue
        if st and st != t["status"].lower():
            continue
        if q:
            hay = f"{t['id']} {t['name']} {t['category']} {t.get('suitability', '')}".lower()
            if q not in hay:
                continue
        out.append(t)
    return out


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Motion Intelligence Library (V2)")
    parser.add_argument("query", nargs="?", default="")
    parser.add_argument("--category", default="")
    parser.add_argument("--status", default="", choices=("", *VALID_STATUSES))
    parser.add_argument("--build", action="store_true")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    if args.build:
        cat = build_catalog()
        print(json.dumps({"technique_count": cat["technique_count"], "verified": cat["verified_count"], "categories": len(cat["categories"])}, indent=2))
        if not args.query and not args.category and not args.status:
            return 0

    matches = search_techniques(args.query, args.category, args.status)
    print(json.dumps({"count": len(matches), "techniques": matches}, indent=2) if args.json else "\n".join(f"- [{m['status']}] {m['name']} ({m['category']})" for m in matches))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
