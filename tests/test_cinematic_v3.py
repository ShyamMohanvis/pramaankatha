"""V3 Creative QA Calibration and Phase 1 POC Verification Tests."""

from __future__ import annotations

import json
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.creative_qa_v3 import evaluate_creative_qa_v3


def test_v3_qa_rejects_placeholder_v2_style_videos() -> None:
    sb = json.loads((REPO_ROOT / "cloud_engine" / "jatayu_storyboard.json").read_text(encoding="utf-8"))
    fake_qa = {
        "status": "PASS",
        "audio": {"present": True, "clipping_detected": False, "integrated_lufs": -15.0},
        "scenes": [{"scene_id": s["id"], "motion_delta": 0.5} for s in sb["scenes"]],
    }
    res = evaluate_creative_qa_v3(
        "pk_jatayu_48s",
        sb,
        fake_qa,
        {"uses_placeholder_geometry": True, "missing_character_layers": True, "env_layers_count": 2, "caption_font_px": 32},
    )
    assert res["auto_rejected"] is True
    assert res["gate"] == "REJECTED_VISUAL_DEFECTS"
    assert res["total_score"] < 40


def test_v3_hanuman_poc_storyboard_and_files_exist() -> None:
    sb = json.loads((REPO_ROOT / "cinematic_v3" / "storyboards" / "hanuman_flight_12s.json").read_text(encoding="utf-8"))
    assert sb["duration_s"] == 12.0
    assert len(sb["scenes"]) == 5
    for rel in (
        "cinematic_v3/rig/skeletal_v3.ts",
        "cinematic_v3/characters/hanuman_v3.ts",
        "cinematic_v3/rig/hanuman_flight.ts",
        "cinematic_v3/environments/ocean_v3.ts",
        "cinematic_v3/camera/camera_v3.ts",
        "cinematic_v3/hanuman_poc_entry.ts",
    ):
        assert (REPO_ROOT / rel).is_file(), f"Missing V3 module: {rel}"
