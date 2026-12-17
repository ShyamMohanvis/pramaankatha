"""Comprehensive V2 Verification Tests for PramaanKatha Intelligence Engine."""

from __future__ import annotations

import json
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.creative_qa import evaluate_creative_qa
from scripts.motion_intelligence import build_catalog, search_techniques
from scripts.pk_audio import build_episode_audio, detect_audio_onsets
from scripts.pk_checkpoint import CheckpointManager
from scripts.skill_router import build_registry, route_task
from scripts.story_intelligence import get_character_network, init_db, search_stories, seed_database, semantic_similarity
from scripts.trending_audio import init_db as init_audio_db, rank_tracks, seed_audio_db
from scripts.voice_intelligence import apply_pronunciation_dict, estimate_word_timestamps, normalize_devanagari


def test_v2_skill_routing_dependencies_and_trace(tmp_path: Path) -> None:
    reg_path = tmp_path / "skill_registry.json"
    reg = build_registry(out_path=reg_path)
    assert reg["schema_version"] == 2
    assert reg["skill_count"] >= 33
    res = route_task("narration_audio", registry_path=reg_path, trace=True)
    ids = [s["id"] for s in res["skills"]]
    assert "trending-audio-intelligence" in ids
    assert "pramaankatha-music-director" in ids
    assert ids.index("pramaankatha-music-director") < ids.index("trending-audio-intelligence")


def test_v2_story_corpus_semantic_dup_and_network(tmp_path: Path) -> None:
    db = tmp_path / "stories_v2.sqlite"
    n = seed_database(db)
    assert n >= 22
    conn = init_db(db)
    try:
        assert len(search_stories(conn, tradition="Bhagavad Gita", verified_only=True)) >= 2
        assert len(search_stories(conn, tradition="Ramcharitmanas", verified_only=True)) >= 1
        assert semantic_similarity("Jambavan Awakens Hanuman Forgotten Strength", "Hanuman Forgotten Strength Awakened by Jambavan") >= 0.5
        net = get_character_network(conn)
        assert net["character_count"] >= 20
        assert "Hanuman" in net["appearances"]
    finally:
        conn.close()


def test_v2_motion_library_and_categories() -> None:
    cat = build_catalog()
    assert cat["technique_count"] >= 27
    assert len(cat["categories"]) >= 24
    assert all(t["module_exists"] for t in cat["techniques"])
    assert len(search_techniques("dhruva", status="verified")) >= 1


def test_hindi_sanskrit_voice_normalization_and_timestamps() -> None:
    norm = normalize_devanagari("श्रीराम\u200d  हनुमान")
    assert "\u200d" not in norm
    spoken = apply_pronunciation_dict("हनुमान और द्रोणाचार्य।", is_shloka=True)
    assert "हनुमान्" in spoken
    assert "द्रोणा-चार्य" in spoken
    ts = estimate_word_timestamps("धर्म की जय हो", 1.0, 2.0)
    assert len(ts) == 4
    assert ts[0]["start_s"] == 1.0
    assert abs(ts[-1]["end_s"] - 3.0) < 0.05


def test_trending_audio_ranking_and_license_gate(tmp_path: Path) -> None:
    db = tmp_path / "audio.sqlite"
    assert seed_audio_db(db) >= 4
    conn = init_audio_db(db)
    try:
        res = rank_tracks(conn, navarasa="Veera", story_type="heroic", embed_in_video=True)
        assert res["live_instagram_scrape_status"] == "UNAVAILABLE_WITHOUT_AUTH"
        assert all(not c["native_only"] for c in res["top_candidates"])
        assert any(r["track_id"] == "ig_native_devotional_flute_slot" for r in res["rejected"])
    finally:
        conn.close()


def test_audio_onset_detection(tmp_path: Path) -> None:
    wav = tmp_path / "onset.wav"
    build_episode_audio(
        segments=[{"start_s": 0.0, "narration": ""}],
        out_wav=wav,
        total_duration_s=2.0,
        ambience_rel="wind/coastal_ocean_wind.wav",
        sfx_events=[{"rel_path": "impacts/monumental_launch_thud.wav", "start_s": 0.8, "volume": 0.7}],
    )
    onsets = detect_audio_onsets(wav)
    assert onsets["onset_count"] >= 1


def test_checkpoint_and_corrupt_recovery(tmp_path: Path) -> None:
    ckpt = CheckpointManager("test_job_01", checkpoint_dir=tmp_path)
    st = ckpt.init_or_load(["s01", "s02"])
    assert st["current_stage"] == "research"
    art = tmp_path / "s01.mp4"
    art.write_bytes(b"fake_mp4_bytes")
    ckpt.update_stage("rendering", completed_scene="s01", cache_key="abc123", artifact_label="s01_mp4", artifact_path=art)
    loaded = ckpt.load()
    assert loaded["completed_scenes"] == ["s01"]
    assert loaded["pending_scenes"] == ["s02"]
    assert ckpt.verify_artifacts() == []

    # Missing artifact detection
    art.unlink()
    assert len(ckpt.verify_artifacts()) == 1

    # Corrupt checkpoint quarantine
    ckpt.path.write_text("{corrupt json", encoding="utf-8")
    with pytest.raises(ValueError, match="Corrupted checkpoint quarantined"):
        ckpt.load()
    assert ckpt.path.with_suffix(".corrupt.json").is_file()


def test_creative_qa_100_point_rubric() -> None:
    sb = json.loads((REPO_ROOT / "cloud_engine" / "jatayu_storyboard.json").read_text(encoding="utf-8"))
    tech_qa = {
        "status": "PASS",
        "audio": {"present": True, "clipping_detected": False, "integrated_lufs": -15.1},
        "scenes": [{"scene_id": s["id"], "motion_delta": 5.0, "mean_luma": 45.0} for s in sb["scenes"]],
    }
    rep = evaluate_creative_qa("pk_jatayu_48s", sb, tech_qa, pass_number=3)
    assert rep["max_score"] == 100
    assert rep["total_score"] >= 80
    assert len(rep["timestamped_evidence"]) == len(sb["scenes"])
