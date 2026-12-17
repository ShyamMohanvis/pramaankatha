#!/usr/bin/env python3
"""Searchable Motion Intelligence Library for PramaanKatha Canvas 2D Engine."""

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
    {
        "id": "skeletal_two_bone_ik",
        "name": "Analytical Two-Bone Inverse Kinematics",
        "category": "character_movement",
        "module": "src/renderer/animation/skeletal_rig.ts",
        "status": "verified",
        "description": "Law-of-cosines 2-bone IK solver with angular limits and ground foot contact.",
        "story_use": "Natural arm reaches, bowing, crouching, and stance transitions without joint popping.",
    },
    {
        "id": "inertial_tail_chain",
        "name": "5-Bone Inertial Damped Tail Chain",
        "category": "character_movement",
        "module": "src/renderer/animation/skeletal_rig.ts",
        "status": "verified",
        "description": "Multi-bone delayed follow-through chain for Hanuman's tail and flowing appendages.",
        "story_use": "Conveys weight, energy, and heroic readiness during stillness or leaps.",
    },
    {
        "id": "deterministic_clock_phase",
        "name": "Deterministic Frame-Locked Animation Clock",
        "category": "character_movement",
        "module": "src/renderer/animation/deterministic_clock.ts",
        "status": "verified",
        "description": "Pure frame-index timebase ensuring 100% reproducible headless renders.",
        "story_use": "Guarantees zero jitter across distributed or cached scene renders.",
    },
    {
        "id": "facial_expression_rig",
        "name": "Parametric Brow, Eye & Mouth Expression Rig",
        "category": "facial_expression",
        "module": "src/renderer/characters/premium/face.ts",
        "status": "verified",
        "description": "Controls pupil gaze, blink cadence, brow tilt, and emotional mouth curvature.",
        "story_use": "Communicates quiet doubt, awe, compassion, and resolve in close-ups.",
    },
    {
        "id": "kishkindha_ocean_waves",
        "name": "Layered Seashore Wave & Cliff Parallax",
        "category": "environmental_animation",
        "module": "src/renderer/environments/premium_kishkindha_seashore.ts",
        "status": "verified",
        "description": "Procedural undulating ocean swells, shore foam, and Mahendragiri cliff silhouettes.",
        "story_use": "Establishes scale and isolation at the southern ocean before Hanuman's leap.",
    },
    {
        "id": "vedic_hermitage_depth",
        "name": "Vedic Hermitage Multi-Plane Environment",
        "category": "environmental_animation",
        "module": "src/renderer/environments/daily_environments/vedic_hermitage.ts",
        "status": "implemented",
        "description": "Layered ashram foliage, sacred fire, and architectural depth planes.",
        "story_use": "Grounds Upanishadic and Puranic guru-shishya dialogues.",
    },
    {
        "id": "camera_push_in_pan",
        "name": "Motivated Slow Push-In & Camera Pan",
        "category": "camera_movement",
        "module": "src/renderer/scenes/hanuman_jambavan_benchmark.ts",
        "status": "verified",
        "description": "Smooth eased camera transform (translate + scale) locked to narrative beats.",
        "story_use": "Draws viewer focus inward during emotional realization or elder counsel.",
    },
    {
        "id": "multi_plane_parallax",
        "name": "Foreground-Midground-Background Parallax",
        "category": "parallax",
        "module": "src/renderer/environments/premium_kishkindha_seashore.ts",
        "status": "verified",
        "description": "Differential horizontal/vertical scroll speeds across depth layers.",
        "story_use": "Adds cinematic 2.5D depth without heavy 3D rendering.",
    },
    {
        "id": "motivated_rim_lighting",
        "name": "Motivated Rim Glow & Radial Atmosphere",
        "category": "lighting",
        "module": "src/renderer/illustration/lighting.ts",
        "status": "verified",
        "description": "Warm golden/amber radial gradients and character rim highlights.",
        "story_use": "Marks spiritual awakening, divine presence, or dawn transformation.",
    },
    {
        "id": "cinematic_vignette",
        "name": "Radial Cinematic Vignette",
        "category": "atmospheric_effects",
        "module": "src/renderer/cinematography.ts",
        "status": "verified",
        "description": "Soft radial edge darkening to focus attention on central character action.",
        "story_use": "Creates theatrical intimacy during emotional beats.",
    },
    {
        "id": "divine_dust_motes",
        "name": "Floating Divine Dust Motes & Flicker",
        "category": "particles",
        "module": "src/renderer/cinematography.ts",
        "status": "verified",
        "description": "Deterministic sinusoidal floating golden motes with alpha flicker.",
        "story_use": "Adds living sacred atmosphere to temple, forest, and seashore scenes.",
    },
    {
        "id": "devanagari_safe_captions",
        "name": "Mobile Safe-Zone Devanagari & Hinglish Captions",
        "category": "typography",
        "module": "src/renderer/subtitles.ts",
        "status": "verified",
        "description": "Word-wrapped, high-contrast subtitle renderer respecting Instagram Reels safe zones.",
        "story_use": "Ensures sound-off retention and legible Hindi/Hinglish narration captions.",
    },
    {
        "id": "crossfade_iris_transition",
        "name": "Motivated Luminance & Crossfade Transition",
        "category": "scene_transitions",
        "module": "src/renderer/scenes/daily_scenes/scenes_ramayana_six_beats.ts",
        "status": "implemented",
        "description": "Smooth alpha/luminance bridge between story beats.",
        "story_use": "Connects memory flashbacks and temporal shifts seamlessly.",
    },
    {
        "id": "cloth_drape_sway",
        "name": "Secondary Cloth & Angavastra Sway",
        "category": "morphing",
        "module": "src/renderer/props/cloth_interaction.ts",
        "status": "verified",
        "description": "Bezier curve deformation for flowing dhoti, saree, and angavastra.",
        "story_use": "Makes wind and character motion tangible in fabric.",
    },
    {
        "id": "rule_of_thirds_framing",
        "name": "Vertical 9:16 Rule-of-Thirds Staging",
        "category": "cinematic_composition",
        "module": "src/renderer/scenes/hanuman_jambavan_benchmark.ts",
        "status": "verified",
        "description": "1080x1920 composition balancing upper sky/atmosphere, midground character, and lower caption zone.",
        "story_use": "Prevents UI overlap and maximizes visual clarity on mobile screens.",
    },
    {
        "id": "emotional_stillness_pause",
        "name": "Controlled Emotional Pause & Subtle Breathing",
        "category": "emotional_emphasis",
        "module": "src/renderer/animation/skeletal_rig.ts",
        "status": "verified",
        "description": "Low-amplitude chest/shoulder breathing and gaze shift before a major reveal.",
        "story_use": "Creates contrast so the climax lands with emotional weight.",
    },
    {
        "id": "heroic_leap_anticipation",
        "name": "Crouch-to-Launch Anticipation & Follow-Through",
        "category": "action_sequences",
        "module": "src/renderer/animation/hanuman_pilot_timeline.ts",
        "status": "verified",
        "description": "Coiled crouch compression followed by upward extension and tail whip.",
        "story_use": "Delivers kinetic payoff at story climax.",
    },
    {
        "id": "silhouette_sun_halo",
        "name": "Silhouette Reveal Against Solar/Divine Halo",
        "category": "symbolic_storytelling",
        "module": "src/renderer/scenes/hanuman_jambavan_benchmark.ts",
        "status": "verified",
        "description": "Backlit character silhouette framed against expanding golden orb.",
        "story_use": "Symbolizes inner awakening and cosmic scale.",
    },
]


def build_catalog(out_path: Path = CATALOG_PATH) -> dict[str, Any]:
    for t in TECHNIQUES:
        mod_path = REPO_ROOT / t["module"]
        t["module_exists"] = mod_path.is_file()
    payload = {
        "schema_version": 1,
        "technique_count": len(TECHNIQUES),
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
            hay = f"{t['id']} {t['name']} {t['category']} {t['description']} {t['story_use']}".lower()
            if q not in hay:
                continue
        out.append(t)
    return out


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Motion Intelligence Library")
    parser.add_argument("query", nargs="?", default="", help="Search query")
    parser.add_argument("--category", default="")
    parser.add_argument("--status", default="", choices=("", *VALID_STATUSES))
    parser.add_argument("--build", action="store_true", help="Rebuild config/motion_intelligence.json")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    if args.build:
        cat = build_catalog()
        if args.json:
            print(json.dumps({"technique_count": cat["technique_count"], "categories": cat["categories"]}, indent=2))
        else:
            print(f"[OK] Built motion intelligence catalog: {cat['technique_count']} techniques across {len(cat['categories'])} categories")
        if not args.query and not args.category and not args.status:
            return 0

    matches = search_techniques(args.query, args.category, args.status)
    if args.json:
        print(json.dumps({"count": len(matches), "techniques": matches}, indent=2))
    else:
        print(f"Found {len(matches)} motion technique(s):")
        for m in matches:
            print(f"  - [{m['status']}] {m['name']} ({m['category']}) -> {m['module']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
