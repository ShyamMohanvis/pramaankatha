"""Unit, integration, and failure-recovery tests for PramaanKatha Cloud Animation Engine."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.motion_intelligence import build_catalog, search_techniques
from scripts.pk_audio import build_episode_audio
from scripts.pk_cli import main as cli_main
from scripts.pk_qa import run_qa
from scripts.pk_render import compute_scene_cache_key
from scripts.skill_router import build_registry, route_task
from scripts.story_intelligence import add_story, check_duplicate, init_db, search_stories, seed_database
from shared.fonts import get_font_report
from shared.runtime_env import inspect_environment, recommend_concurrency


def test_skill_registry_and_routing(tmp_path: Path) -> None:
    reg_path = tmp_path / "skill_registry.json"
    reg = build_registry(out_path=reg_path)
    assert reg["skill_count"] >= 30
    assert reg["workflow_count"] == 14
    routed = route_task("storytelling", registry_path=reg_path)
    assert routed["workflow"] == "script_development"
    assert len(routed["skills"]) >= 2


def test_story_intelligence_and_duplicate_prevention(tmp_path: Path) -> None:
    db_path = tmp_path / "stories.sqlite"
    count = seed_database(db_path)
    assert count >= 5
    conn = init_db(db_path)
    try:
        res = search_stories(conn, query="Hanuman", verified_only=True)
        assert len(res) >= 1
        assert res[0]["sources"][0]["epistemic_class"] == "textual"

        dup = check_duplicate(conn, "Jambavan Awakens Hanuman's Forgotten Strength")
        assert dup["duplicate"] is True

        with pytest.raises(ValueError, match="Duplicate topic"):
            add_story(
                conn,
                {
                    "story_id": "dup_test",
                    "title": "Jambavan Awakens Hanuman's Forgotten Strength",
                    "tradition": "Ramayan",
                    "characters": ["Hanuman"],
                    "emotional_themes": ["courage"],
                    "narrative_arc": "A -> B",
                    "hook_opportunity": "Why?",
                    "sources": [
                        {
                            "source_name": "Valmiki Ramayana",
                            "epistemic_class": "textual",
                            "verified_details": "Test",
                        }
                    ],
                },
            )

        with pytest.raises(ValueError, match="Invalid epistemic_class"):
            add_story(
                conn,
                {
                    "story_id": "bad_epistemic",
                    "title": "Unique Story Title",
                    "tradition": "Puranic",
                    "characters": ["X"],
                    "emotional_themes": ["awe"],
                    "narrative_arc": "A -> B",
                    "hook_opportunity": "Hook",
                    "sources": [
                        {
                            "source_name": "Source",
                            "epistemic_class": "fabricated_claim",
                            "verified_details": "Details",
                        }
                    ],
                },
            )
    finally:
        conn.close()


def test_character_manifest_and_motion_intel() -> None:
    manifest = json.loads((REPO_ROOT / "config" / "character_manifest.json").read_text(encoding="utf-8"))
    assert len(manifest["characters"]) >= 8
    for ch in manifest["characters"]:
        assert (REPO_ROOT / ch["module"]).is_file(), f"Missing character module {ch['module']}"

    cat = build_catalog()
    assert cat["technique_count"] >= 15
    assert all(t["module_exists"] for t in cat["techniques"])
    hits = search_techniques("ik", status="verified")
    assert any(h["id"] == "skeletal_two_bone_ik" for h in hits)


def test_cache_key_invalidation() -> None:
    sc = {"id": "s01", "duration_s": 8.0, "caption": "hello"}
    k1 = compute_scene_cache_key("abc", sc, 1080, 1920, 30, "f1")
    k2 = compute_scene_cache_key("abc", {**sc, "caption": "changed"}, 1080, 1920, 30, "f1")
    k3 = compute_scene_cache_key("def", sc, 1080, 1920, 30, "f1")
    assert k1 != k2
    assert k1 != k3


def test_resource_detection_and_memory_fallback() -> None:
    assert recommend_concurrency(8, 4.0, 2.0) == 1  # Low RAM forces sequential
    assert recommend_concurrency(4, 1.5, 6.0) == 1  # Low cgroup CPU quota forces sequential
    assert recommend_concurrency(4, 4.0, 6.0) == 2
    env = inspect_environment(REPO_ROOT)
    assert env["workspace_writable"] is True
    fonts = get_font_report()
    assert "sans" in fonts


def test_qa_missing_video_failure(tmp_path: Path) -> None:
    sb = REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json"
    with pytest.raises(FileNotFoundError):
        run_qa(tmp_path / "does_not_exist.mp4", sb, tmp_path / "qa_out")


def test_audio_fallback_and_loudnorm(tmp_path: Path) -> None:
    out_wav = tmp_path / "test_master.wav"
    info = build_episode_audio(
        segments=[{"start_s": 0.0, "narration": ""}],
        out_wav=out_wav,
        total_duration_s=2.0,
        ambience_rel="wind/coastal_ocean_wind.wav",
    )
    assert out_wav.is_file()
    assert abs(info["duration_s"] - 2.0) < 0.25


def test_cli_commands_exit_zero() -> None:
    assert cli_main(["preflight"]) == 0
    assert cli_main(["route", "motion_design"]) == 0
    assert cli_main(["intel", "camera"]) == 0
    assert cli_main(["storyboard"]) == 0
    assert cli_main(["story", "ramayana_hanuman_jambavan_kishkindha"]) == 0
