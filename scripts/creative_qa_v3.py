#!/usr/bin/env python3
"""V3 Creative QA & Visual Defect Rejection Engine (Calibrated Against V2 Failures)."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))

RUBRIC_V3_MAX: dict[str, int] = {
    "character_design_and_appeal": 15,
    "character_acting_and_movement": 20,
    "environment_quality": 10,
    "cinematic_composition_and_camera": 15,
    "lighting_and_color_direction": 10,
    "storytelling_and_emotional_impact": 10,
    "motion_continuity_and_choreography": 10,
    "narration_music_and_sound_design": 10,
}


def detect_visual_defects(
    storyboard: dict[str, Any],
    tech_qa: dict[str, Any],
    rig_audit: dict[str, Any] | None = None,
) -> list[dict[str, str]]:
    """Detect structural, anatomical, staging, and caption defects automatically."""
    defects: list[dict[str, str]] = []
    scenes = storyboard.get("scenes", [])
    tech_scenes = {s["scene_id"]: s for s in tech_qa.get("scenes", [])}
    audit = rig_audit or {}

    if audit.get("uses_placeholder_geometry", True):
        defects.append({"code": "PLACEHOLDER_CHARACTER_GEOMETRY", "detail": "Character uses simplistic primitives instead of anatomical vector paths."})
    if audit.get("missing_character_layers", True):
        defects.append({"code": "MISSING_CHARACTER_LAYERS", "detail": "Missing layered costume/hair/ornament/shading geometry."})
    if audit.get("disconnected_joints", False):
        defects.append({"code": "DISCONNECTED_JOINTS", "detail": "Limb or joint discontinuity detected."})
    if audit.get("env_layers_count", 1) < 4:
        defects.append({"code": "MISSING_ENVIRONMENT_LAYERS", "detail": f"Environment has only {audit.get('env_layers_count', 1)} depth layer(s); >=4 required."})
    if audit.get("caption_font_px", 32) < 42:
        defects.append({"code": "TINY_CAPTIONS", "detail": f"Caption font {audit.get('caption_font_px', 32)}px < 42px minimum on 1080p."})

    # Check pose/camera variety across scenes
    poses = [s.get("pose_state", s.get("camera", "")) for s in scenes]
    if len(set(poses)) <= max(1, len(scenes) // 3):
        defects.append({"code": "REPEATED_IDLE_OR_STAGING", "detail": "Insufficient pose/camera variation across scenes."})

    static_scenes = [sid for sid, st in tech_scenes.items() if st.get("motion_delta", 0.0) < 1.5]
    if static_scenes:
        defects.append({"code": "UNINTENDED_STATIC_SEQUENCE", "detail": f"Low motion delta in scenes: {static_scenes}"})

    if not tech_qa.get("audio", {}).get("present", False):
        defects.append({"code": "MISSING_AUDIO", "detail": "No audio stream present."})

    return defects


def evaluate_creative_qa_v3(
    episode_id: str,
    storyboard: dict[str, Any],
    tech_qa: dict[str, Any],
    rig_audit: dict[str, Any] | None = None,
    *,
    independent_visual_review_done: bool = False,
) -> dict[str, Any]:
    """Score episode on the V3 100-point rubric without inflating technical-pass videos."""
    audit = rig_audit or {}
    defects = detect_visual_defects(storyboard, tech_qa, audit)
    defect_codes = {d["code"] for d in defects}
    scenes = storyboard.get("scenes", [])
    tech_scenes = {s["scene_id"]: s for s in tech_qa.get("scenes", [])}

    # 1. Character design & visual appeal (15)
    c_design = 13 if audit.get("anatomical_vector_paths") and audit.get("cel_or_painterly_shading") else 3
    if "PLACEHOLDER_CHARACTER_GEOMETRY" in defect_codes:
        c_design = min(c_design, 3)

    # 2. Character acting & movement (20)
    pose_states = len({s.get("pose_state", "") for s in scenes if s.get("pose_state")})
    c_acting = min(18, 4 + pose_states * 3) if not audit.get("uses_placeholder_geometry", True) else 4
    if "REPEATED_IDLE_OR_STAGING" in defect_codes:
        c_acting = min(c_acting, 5)

    # 3. Environment quality (10)
    env_layers = int(audit.get("env_layers_count", 1))
    c_env = min(9, env_layers * 2) if env_layers >= 4 else 2

    # 4. Cinematic composition & camera (15)
    shot_types = len({s.get("shot_size", "") for s in scenes if s.get("shot_size")})
    cam_angles = len({s.get("camera_angle", "") for s in scenes if s.get("camera_angle")})
    c_comp = min(14, (shot_types + cam_angles) * 2) if (shot_types >= 3 and cam_angles >= 2) else 4

    # 5. Lighting & color direction (10)
    c_light = 9 if audit.get("rim_and_cast_lighting") and audit.get("color_script_verified") else 3

    # 6. Storytelling & emotional impact (10)
    rasas = len({s.get("navarasa", "") for s in scenes if s.get("navarasa")})
    c_story = min(9, 4 + rasas * 2) if pose_states >= 3 else 3

    # 7. Motion continuity & choreography (10)
    c_motion = 9 if audit.get("twelve_principles_applied") and "UNINTENDED_STATIC_SEQUENCE" not in defect_codes else 3

    # 8. Narration, music & sound design (10)
    audio = tech_qa.get("audio", {})
    lufs = audio.get("integrated_lufs")
    c_audio = 8 if (audio.get("present") and not audio.get("clipping_detected") and lufs is not None and -18 <= lufs <= -12) else 3

    scores = {
        "character_design_and_appeal": c_design,
        "character_acting_and_movement": c_acting,
        "environment_quality": c_env,
        "cinematic_composition_and_camera": c_comp,
        "lighting_and_color_direction": c_light,
        "storytelling_and_emotional_impact": c_story,
        "motion_continuity_and_choreography": c_motion,
        "narration_music_and_sound_design": c_audio,
    }
    total = sum(scores.values())

    # Hard rejection cap if critical visual defects exist
    auto_rejected = any(
        c in defect_codes
        for c in ("PLACEHOLDER_CHARACTER_GEOMETRY", "MISSING_CHARACTER_LAYERS", "DISCONNECTED_JOINTS", "MISSING_ENVIRONMENT_LAYERS")
    )

    evidence = [
        {
            "scene_id": sc["id"],
            "timestamp": f"{sc['start_s']}s-{float(sc['start_s']) + float(sc['duration_s'])}s",
            "pose_state": sc.get("pose_state", "unspecified"),
            "shot_size": sc.get("shot_size", "unspecified"),
            "motion_delta": tech_scenes.get(sc["id"], {}).get("motion_delta", 0.0),
        }
        for sc in scenes
    ]

    return {
        "episode_id": episode_id,
        "total_score": total,
        "max_score": 100,
        "auto_rejected": auto_rejected,
        "defects": defects,
        "scores": scores,
        "rubric_max": RUBRIC_V3_MAX,
        "timestamped_evidence": evidence,
        "independent_visual_review_done": independent_visual_review_done,
        "limitation": None if independent_visual_review_done else "Automated metrics only; requires human/independent visual review before approval.",
        "gate": "REJECTED_VISUAL_DEFECTS" if auto_rejected else ("PENDING_HUMAN_VISUAL_APPROVAL" if total >= 75 else "NEEDS_IMPROVEMENT"),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="V3 Creative QA Calibrator")
    parser.add_argument("--storyboard", type=Path, required=True)
    parser.add_argument("--qa-json", type=Path, required=True)
    parser.add_argument("--audit-json", type=Path, default=None)
    args = parser.parse_args()

    sb = json.loads(args.storyboard.read_text(encoding="utf-8"))
    qa = json.loads(args.qa_json.read_text(encoding="utf-8"))
    aud = json.loads(args.audit_json.read_text(encoding="utf-8")) if args.audit_json and args.audit_json.is_file() else {}
    print(json.dumps(evaluate_creative_qa_v3(sb["episode_id"], sb, qa, aud), indent=2))
