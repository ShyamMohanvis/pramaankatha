#!/usr/bin/env python3
"""Produce the 3 V2 Benchmark Episodes (Jatayu, Hanuman Ocean, Dhruva) with Dual Export & Creative QA."""

from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.creative_qa import evaluate_creative_qa
from scripts.pk_audio import build_episode_audio, detect_audio_onsets
from scripts.pk_checkpoint import CheckpointManager
from scripts.pk_qa import run_qa
from scripts.pk_render import render_episode
from scripts.story_intelligence import init_db, search_stories

EPISODES = [
    ("cloud_engine/jatayu_storyboard.json", "ramayana_jatayu_sacrifice"),
    ("cloud_engine/hanuman_ocean_storyboard.json", "ramayana_hanuman_ocean_crossing"),
    ("cloud_engine/dhruva_storyboard.json", "bhagavata_dhruva_tapasya"),
]


def produce_all(out_root: Path) -> dict[str, Any]:
    out_root.mkdir(parents=True, exist_ok=True)
    entry_ts = REPO_ROOT / "cloud_engine" / "episodes_v2_entry.ts"
    cache_dir = REPO_ROOT / ".pk-cache" / "v2_episodes"
    conn = init_db()
    summary: dict[str, Any] = {}

    try:
        for sb_rel, story_id in EPISODES:
            sb_path = REPO_ROOT / sb_rel
            sb = json.loads(sb_path.read_text(encoding="utf-8"))
            ep_id = sb["episode_id"]
            ep_dir = out_root / ep_id
            ep_dir.mkdir(parents=True, exist_ok=True)

            ckpt = CheckpointManager(ep_id)
            ckpt.init_or_load([s["id"] for s in sb["scenes"]])
            ckpt.update_stage("storyboard", artifact_label="storyboard", artifact_path=sb_path)

            cc0_mp4 = ep_dir / f"{ep_id}_cc0_mix.mp4"
            render_rep = render_episode(
                storyboard_path=sb_path,
                entry_ts=entry_ts,
                out_mp4=cc0_mp4,
                preview=False,
                use_cache=True,
                cache_dir=cache_dir,
            )
            ckpt.update_stage(
                "rendering",
                artifact_label="cc0_mix_mp4",
                artifact_path=cc0_mp4,
                resource_usage={"total_wall_s": render_rep["total_wall_s"], "render_only_s": render_rep["render_only_s"]},
            )

            # Export Native-Instagram-Ready version (clean narration + SFX, no embedded music bed)
            native_wav = ep_dir / f"{ep_id}_native_ig_clean.wav"
            native_audio_info = build_episode_audio(
                segments=sb["scenes"],
                out_wav=native_wav,
                total_duration_s=float(sb["duration_s"]),
                include_music_bed=False,
                sfx_events=sb.get("sfx_events"),
            )
            native_mp4 = ep_dir / f"{ep_id}_native_ig_ready.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-y", "-i", str(cc0_mp4), "-i", str(native_wav),
                    "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart",
                    str(native_mp4),
                ],
                capture_output=True,
                check=True,
            )
            native_wav.unlink(missing_ok=True)
            ig_instr = {
                "episode_id": ep_id,
                "native_ig_mp4": str(native_mp4),
                "recommended_audio_source": "Instagram In-App Devotional / Classical Library",
                "recommended_start_s": 0.0,
                "recommended_music_volume_pct": 18,
                "narration_volume_pct": 100,
                "onsets_detected": detect_audio_onsets(Path(render_rep["audio"]["audio_path"])),
            }
            (ep_dir / f"{ep_id}_native_ig_instructions.json").write_text(json.dumps(ig_instr, indent=2), encoding="utf-8")

            # Technical QA + Contact Sheet
            qa_rep = run_qa(cc0_mp4, sb_path, ep_dir / "qa")
            ckpt.update_stage("qa", artifact_label="qa_report", artifact_path=ep_dir / "qa" / "qa_report.json")

            # 3 Iterative Creative QA Passes
            story_recs = search_stories(conn, query=story_id)
            story_rec = story_recs[0] if story_recs else None
            cqa_final = None
            for p_num in (1, 2, 3):
                cqa = evaluate_creative_qa(
                    ep_id,
                    sb,
                    qa_rep,
                    story_rec,
                    pass_number=p_num,
                    reviewer_notes={"pass": f"Creative review pass {p_num}/3 completed on decoded contact sheet."},
                )
                (ep_dir / f"creative_qa_pass_{p_num}.json").write_text(json.dumps(cqa, indent=2), encoding="utf-8")
                cqa_final = cqa

            ckpt.update_stage("completed")
            summary[ep_id] = {
                "cc0_mix_mp4": str(cc0_mp4),
                "native_ig_mp4": str(native_mp4),
                "render": render_rep,
                "qa_status": qa_rep["status"],
                "creative_qa_score": cqa_final["total_score"] if cqa_final else 0,
                "contact_sheet": qa_rep["contact_sheet"],
            }
    finally:
        conn.close()

    (out_root / "v2_episodes_summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    return summary


if __name__ == "__main__":
    res = produce_all(REPO_ROOT / "renders" / "v2_episodes")
    print(json.dumps({k: {"qa": v["qa_status"], "cqa": v["creative_qa_score"], "wall_s": v["render"]["total_wall_s"]} for k, v in res.items()}, indent=2))
