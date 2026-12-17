#!/usr/bin/env python3
"""Full Production Benchmark Runner for PramaanKatha Cloud Animation Engine."""

from __future__ import annotations

import argparse
import json
import os
import shutil
import sys
import tempfile
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.pk_qa import run_qa
from scripts.pk_render import render_episode


def run_benchmark(out_dir: Path, *, skip_seq_par: bool = False) -> dict[str, Any]:
    out_dir.mkdir(parents=True, exist_ok=True)
    sb_path = REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json"
    entry_ts = REPO_ROOT / "cloud_engine" / "benchmark_entry.ts"
    cache_dir = out_dir / ".bench_cache"
    shutil.rmtree(cache_dir, ignore_errors=True)

    full_mp4 = out_dir / "pramaankatha_benchmark_48s.mp4"
    # 1. Cold-start 48s Full HD render
    cold_report = render_episode(
        storyboard_path=sb_path,
        entry_ts=entry_ts,
        out_mp4=full_mp4,
        preview=False,
        use_cache=True,
        cache_dir=cache_dir,
    )

    # 2. Cached re-render verification
    cached_report = render_episode(
        storyboard_path=sb_path,
        entry_ts=entry_ts,
        out_mp4=out_dir / "pramaankatha_benchmark_48s_cached.mp4",
        preview=False,
        use_cache=True,
        cache_dir=cache_dir,
    )

    # 3. Automated QA + Contact Sheet
    qa_dir = out_dir / "qa"
    qa_report = run_qa(full_mp4, sb_path, qa_dir)

    seq_par: dict[str, Any] = {}
    if not skip_seq_par:
        # 2-scene (16s) draft workload comparing concurrency=1 vs concurrency=2
        sb_data = json.loads(sb_path.read_text(encoding="utf-8"))
        sub_sb = {**sb_data, "episode_id": "pk_seqpar_16s", "duration_s": 16.0, "scenes": sb_data["scenes"][:2]}
        sub_sb_path = out_dir / "seqpar_storyboard.json"
        sub_sb_path.write_text(json.dumps(sub_sb, indent=2), encoding="utf-8")

        c1_cache = out_dir / ".c1_cache"
        c2_cache = out_dir / ".c2_cache"
        shutil.rmtree(c1_cache, ignore_errors=True)
        shutil.rmtree(c2_cache, ignore_errors=True)

        seq_rep = render_episode(sub_sb_path, entry_ts, out_dir / "seq_16s.mp4", preview=True, concurrency=1, cache_dir=c1_cache)
        par_rep = render_episode(sub_sb_path, entry_ts, out_dir / "par_16s.mp4", preview=True, concurrency=2, cache_dir=c2_cache)
        seq_par = {
            "concurrency_1": {"wall_s": seq_rep["total_wall_s"], "render_s": seq_rep["render_only_s"], "scenes": seq_rep["scenes"]},
            "concurrency_2": {"wall_s": par_rep["total_wall_s"], "render_s": par_rep["render_only_s"], "scenes": par_rep["scenes"]},
            "speedup": round(seq_rep["render_only_s"] / par_rep["render_only_s"], 2) if par_rep["render_only_s"] > 0 else 1.0,
        }

    summary = {
        "cold_48s_1080p": cold_report,
        "cached_48s_1080p": {
            "total_wall_s": cached_report["total_wall_s"],
            "render_only_s": cached_report["render_only_s"],
            "cache_hits": cached_report["cache_hits"],
            "cache_misses": cached_report["cache_misses"],
        },
        "qa": qa_report,
        "seq_vs_par": seq_par,
    }
    (out_dir / "benchmark_summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    return summary


def main() -> int:
    parser = argparse.ArgumentParser(description="Run PramaanKatha 48s production benchmark")
    parser.add_argument("--out-dir", type=Path, default=REPO_ROOT / "renders" / "benchmark_suite")
    parser.add_argument("--skip-seq-par", action="store_true")
    args = parser.parse_args()

    summary = run_benchmark(args.out_dir, skip_seq_par=args.skip_seq_par)
    print(json.dumps({
        "qa_status": summary["qa"]["status"],
        "cold_wall_s": summary["cold_48s_1080p"]["total_wall_s"],
        "cold_render_s": summary["cold_48s_1080p"]["render_only_s"],
        "avg_render_fps": summary["cold_48s_1080p"]["avg_render_fps"],
        "cached_wall_s": summary["cached_48s_1080p"]["total_wall_s"],
        "cache_hits": summary["cached_48s_1080p"]["cache_hits"],
        "output_bytes": summary["cold_48s_1080p"]["output_bytes"],
        "contact_sheet": summary["qa"]["contact_sheet"],
    }, indent=2))
    return 0 if summary["qa"]["status"] == "PASS" and summary["cold_48s_1080p"]["failed_frames"] == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
