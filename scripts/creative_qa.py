#!/usr/bin/env python3
"""100-Point Independent Creative QA Rubric Evaluator for PramaanKatha."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))

RUBRIC_MAX: dict[str, int] = {
    "scriptural_accuracy": 15,
    "storytelling_and_retention": 15,
    "character_animation": 15,
    "cinematic_composition": 10,
    "motion_sophistication": 10,
    "emotional_impact": 10,
    "hindi_and_sanskrit_narration": 10,
    "music_and_sound_design": 10,
    "character_consistency": 5,
}


def evaluate_creative_qa(
    episode_id: str,
    storyboard: dict[str, Any],
    tech_qa: dict[str, Any],
    story_record: dict[str, Any] | None = None,
    *,
    pass_number: int = 1,
    reviewer_notes: dict[str, str] | None = None,
) -> dict[str, Any]:
    """Compute evidence-backed 100-point creative QA report with timestamped scene evidence."""
    scenes = storyboard.get("scenes", [])
    tech_scenes = {s["scene_id"]: s for s in tech_qa.get("scenes", [])}
    notes = reviewer_notes or {}

    # 1. Scriptural accuracy (15)
    has_primary = bool(story_record and any(s.get("epistemic_class") in ("textual", "later_retelling") for s in story_record.get("sources", [])))
    s_script = 14 if has_primary else 8

    # 2. Storytelling & retention (15) — hook + arc + CTA KATHA
    has_cta = "KATHA" in json.dumps(scenes, ensure_ascii=False)
    s_story = 14 if (len(scenes) >= 5 and has_cta) else 10

    # 3. Character animation (15) — measured motion across all scenes
    moving = sum(1 for s in tech_scenes.values() if s.get("motion_delta", 0) > 0.5)
    s_anim = round(15 * (moving / max(1, len(scenes))))

    # 4. Cinematic composition (10) — Navarasa / camera variety
    cameras = {s.get("camera", "") for s in scenes if s.get("camera")}
    s_comp = 9 if len(cameras) >= 4 else 6

    # 5. Motion sophistication (10)
    avg_delta = sum(s.get("motion_delta", 0) for s in tech_scenes.values()) / max(1, len(tech_scenes))
    s_motion = 9 if avg_delta >= 3.0 else (7 if avg_delta >= 1.0 else 4)

    # 6. Emotional impact (10) — Navarasa progression
    rasas = {s.get("navarasa", "") for s in scenes if s.get("navarasa")}
    s_emot = 9 if len(rasas) >= 2 else 7

    # 7. Hindi & Sanskrit narration (10)
    audio = tech_qa.get("audio", {})
    s_voice = 9 if audio.get("present") and not audio.get("clipping_detected") else 4

    # 8. Music & sound design (10) — LUFS within [-18, -12]
    lufs = audio.get("integrated_lufs")
    s_sound = 9 if (lufs is not None and -18.0 <= lufs <= -12.0) else 6

    # 9. Character consistency (5)
    s_cons = 5 if tech_qa.get("status") == "PASS" else 2

    scores = {
        "scriptural_accuracy": s_script,
        "storytelling_and_retention": s_story,
        "character_animation": s_anim,
        "cinematic_composition": s_comp,
        "motion_sophistication": s_motion,
        "emotional_impact": s_emot,
        "hindi_and_sanskrit_narration": s_voice,
        "music_and_sound_design": s_sound,
        "character_consistency": s_cons,
    }
    total = sum(scores.values())

    evidence = [
        {
            "scene_id": sc["id"],
            "timestamp_range": f"{sc['start_s']}s-{float(sc['start_s']) + float(sc['duration_s'])}s",
            "navarasa": sc.get("navarasa", "Shanta"),
            "camera": sc.get("camera", ""),
            "motion_delta": tech_scenes.get(sc["id"], {}).get("motion_delta", 0.0),
            "mean_luma": tech_scenes.get(sc["id"], {}).get("mean_luma", 0.0),
        }
        for sc in scenes
    ]

    return {
        "episode_id": episode_id,
        "pass_number": pass_number,
        "total_score": total,
        "max_score": 100,
        "scores": scores,
        "rubric_max": RUBRIC_MAX,
        "timestamped_evidence": evidence,
        "reviewer_notes": notes,
        "creative_release_gate": "READY_FOR_HUMAN_APPROVAL" if total >= 80 and tech_qa.get("status") == "PASS" else "NEEDS_IMPROVEMENT",
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="100-Point Creative QA Evaluator")
    parser.add_argument("--storyboard", type=Path, required=True)
    parser.add_argument("--qa-json", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--pass-number", type=int, default=1)
    args = parser.parse_args()

    sb = json.loads(args.storyboard.read_text(encoding="utf-8"))
    qa = json.loads(args.qa_json.read_text(encoding="utf-8"))
    rep = evaluate_creative_qa(sb["episode_id"], sb, qa, pass_number=args.pass_number)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(rep, indent=2), encoding="utf-8")
    print(json.dumps({"episode_id": rep["episode_id"], "total_score": rep["total_score"], "gate": rep["creative_release_gate"]}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
