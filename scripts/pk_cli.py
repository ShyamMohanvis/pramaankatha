#!/usr/bin/env python3
"""Unified Agent CLI for PramaanKatha Cloud Animation Engine (./pk)."""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.motion_intelligence import build_catalog, search_techniques
from scripts.pk_qa import repair_loop, run_qa
from scripts.pk_render import render_episode
from scripts.skill_router import build_registry, route_task
from scripts.story_intelligence import check_duplicate, init_db, search_stories, seed_database
from shared.runtime_env import inspect_environment


def cmd_preflight(_args: argparse.Namespace) -> int:
    info = inspect_environment(REPO_ROOT)
    print(json.dumps(info, indent=2))
    return 0 if info["ok"] else 1


def cmd_doctor(_args: argparse.Namespace) -> int:
    info = inspect_environment(REPO_ROOT)
    tsc = subprocess.run(["npm", "run", "check"], cwd=str(REPO_ROOT), capture_output=True, text=True, shell=(os.name == "nt"))
    report = {
        "environment": info,
        "typescript_check": tsc.returncode == 0,
        "skill_registry_exists": (REPO_ROOT / "config" / "skill_registry.json").is_file(),
        "motion_catalog_exists": (REPO_ROOT / "config" / "motion_intelligence.json").is_file(),
        "character_manifest_exists": (REPO_ROOT / "config" / "character_manifest.json").is_file(),
    }
    print(json.dumps(report, indent=2))
    return 0 if (info["ok"] and tsc.returncode == 0) else 1


def cmd_route(args: argparse.Namespace) -> int:
    if args.rebuild:
        build_registry()
    res = route_task(args.query)
    print(json.dumps(res, indent=2, ensure_ascii=False))
    return 0


def cmd_research(args: argparse.Namespace) -> int:
    if args.seed:
        seed_database()
    conn = init_db()
    try:
        if args.check_title:
            print(json.dumps(check_duplicate(conn, args.check_title), indent=2))
            return 0
        stories = search_stories(conn, query=args.query, tradition=args.tradition, verified_only=args.verified_only)
        print(json.dumps({"count": len(stories), "stories": stories}, indent=2, ensure_ascii=False))
        return 0
    finally:
        conn.close()


def cmd_story(args: argparse.Namespace) -> int:
    conn = init_db()
    try:
        stories = search_stories(conn, query=args.story_id)
        if not stories:
            print(json.dumps({"error": f"Story not found: {args.story_id}"}))
            return 1
        print(json.dumps(stories[0], indent=2, ensure_ascii=False))
        return 0
    finally:
        conn.close()


def cmd_storyboard(args: argparse.Namespace) -> int:
    sb = Path(args.storyboard)
    if not sb.is_file():
        print(json.dumps({"error": f"Storyboard not found: {sb}"}))
        return 1
    data = json.loads(sb.read_text(encoding="utf-8"))
    print(json.dumps({"episode_id": data["episode_id"], "scenes": len(data["scenes"]), "duration_s": data["duration_s"], "storyboard": data}, indent=2, ensure_ascii=False))
    return 0


def cmd_intel(args: argparse.Namespace) -> int:
    if args.rebuild:
        build_catalog()
    res = search_techniques(query=args.query, category=args.category, status=args.status)
    print(json.dumps({"count": len(res), "techniques": res}, indent=2))
    return 0


def cmd_render(args: argparse.Namespace, preview: bool = False) -> int:
    only = {s.strip() for s in args.scenes.split(",") if s.strip()} if getattr(args, "scenes", "") else None
    rep = render_episode(
        storyboard_path=Path(args.storyboard),
        entry_ts=Path(args.entry),
        out_mp4=Path(args.out),
        preview=preview or getattr(args, "preview", False),
        concurrency=getattr(args, "concurrency", None),
        only_scenes=only,
        use_cache=not getattr(args, "no_cache", False),
    )
    print(json.dumps(rep, indent=2))
    return 0 if rep["failed_frames"] == 0 else 1


def cmd_qa(args: argparse.Namespace) -> int:
    rep = run_qa(
        Path(args.video),
        Path(args.storyboard),
        Path(args.out_dir),
        expected_width=540 if args.preview else None,
        expected_height=960 if args.preview else None,
        expected_fps=15 if args.preview else None,
    )
    print(json.dumps(rep, indent=2))
    return 0 if rep["status"] == "PASS" else 1


def cmd_repair(args: argparse.Namespace) -> int:
    res = repair_loop(
        Path(args.storyboard),
        Path(args.entry),
        Path(args.out),
        Path(args.qa_dir),
        max_retries=args.max_retries,
        preview=args.preview,
    )
    print(json.dumps(res, indent=2))
    return 0 if res["final_status"] == "PASS" else 1


def cmd_benchmark(args: argparse.Namespace) -> int:
    proc = subprocess.run(
        [sys.executable, str(REPO_ROOT / "scripts" / "run_production_benchmark.py"), "--out-dir", str(args.out_dir)],
        cwd=str(REPO_ROOT),
        check=False,
    )
    return proc.returncode


def cmd_export(args: argparse.Namespace) -> int:
    src = Path(args.video)
    if not src.is_file():
        print(json.dumps({"error": f"Video not found: {src}"}))
        return 1
    qa_rep = run_qa(src, Path(args.storyboard), Path(args.out_dir) / "qa")
    if qa_rep["status"] != "PASS":
        print(json.dumps({"error": "Export blocked: QA failed", "qa": qa_rep}, indent=2))
        return 1
    dest = Path(args.out_dir) / src.name
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dest)
    print(json.dumps({"exported": str(dest), "bytes": dest.stat().st_size, "qa_status": qa_rep["status"]}, indent=2))
    return 0


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(prog="pk", description="PramaanKatha Cloud Animation Engine CLI")
    sub = p.add_subparsers(dest="cmd", required=True)

    sub.add_parser("preflight", help="Inspect runtime environment, fonts, FFmpeg, Chromium, RAM, cgroups")
    sub.add_parser("doctor", help="Full diagnostic check (preflight + TypeScript + configs)")

    p_route = sub.add_parser("route", help="Route a workflow or task to relevant skills")
    p_route.add_argument("query")
    p_route.add_argument("--rebuild", action="store_true")

    p_res = sub.add_parser("research", help="Query or seed mythological story intelligence")
    p_res.add_argument("query", nargs="?", default="")
    p_res.add_argument("--tradition", default="")
    p_res.add_argument("--verified-only", action="store_true")
    p_res.add_argument("--seed", action="store_true")
    p_res.add_argument("--check-title", default="")

    p_story = sub.add_parser("story", help="Inspect a specific story record")
    p_story.add_argument("story_id")

    p_sb = sub.add_parser("storyboard", help="Validate and inspect a storyboard JSON")
    p_sb.add_argument("--storyboard", default=str(REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json"))

    p_intel = sub.add_parser("intel", help="Search motion intelligence library")
    p_intel.add_argument("query", nargs="?", default="")
    p_intel.add_argument("--category", default="")
    p_intel.add_argument("--status", default="")
    p_intel.add_argument("--rebuild", action="store_true")

    for name in ("preview", "render"):
        pr = sub.add_parser(name, help=f"{'Low-res preview' if name == 'preview' else 'Full HD'} render")
        pr.add_argument("--storyboard", default=str(REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json"))
        pr.add_argument("--entry", default=str(REPO_ROOT / "cloud_engine" / "benchmark_entry.ts"))
        pr.add_argument("--out", default=str(REPO_ROOT / "renders" / (f"{name}_48s.mp4")))
        pr.add_argument("--concurrency", type=int, default=None, choices=(1, 2))
        pr.add_argument("--scenes", default="")
        pr.add_argument("--no-cache", action="store_true")
        if name == "render":
            pr.add_argument("--preview", action="store_true")

    p_qa = sub.add_parser("qa", help="Run automated QA & generate contact sheet")
    p_qa.add_argument("video")
    p_qa.add_argument("--storyboard", default=str(REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json"))
    p_qa.add_argument("--out-dir", default=str(REPO_ROOT / "renders" / "qa"))
    p_qa.add_argument("--preview", action="store_true")

    p_rep = sub.add_parser("repair", help="Bounded QA + selective scene repair loop")
    p_rep.add_argument("--storyboard", default=str(REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json"))
    p_rep.add_argument("--entry", default=str(REPO_ROOT / "cloud_engine" / "benchmark_entry.ts"))
    p_rep.add_argument("--out", default=str(REPO_ROOT / "renders" / "benchmark_48s.mp4"))
    p_rep.add_argument("--qa-dir", default=str(REPO_ROOT / "renders" / "qa"))
    p_rep.add_argument("--max-retries", type=int, default=2)
    p_rep.add_argument("--preview", action="store_true")

    p_bench = sub.add_parser("benchmark", help="Run full 48s production benchmark")
    p_bench.add_argument("--out-dir", default=str(REPO_ROOT / "renders" / "benchmark_suite"))

    p_exp = sub.add_parser("export", help="Verify QA and export final MP4")
    p_exp.add_argument("video")
    p_exp.add_argument("--storyboard", default=str(REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json"))
    p_exp.add_argument("--out-dir", default=str(REPO_ROOT / "renders" / "export"))

    return p


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    dispatch = {
        "preflight": cmd_preflight,
        "doctor": cmd_doctor,
        "route": cmd_route,
        "research": cmd_research,
        "story": cmd_story,
        "storyboard": cmd_storyboard,
        "intel": cmd_intel,
        "preview": lambda a: cmd_render(a, preview=True),
        "render": lambda a: cmd_render(a, preview=False),
        "qa": cmd_qa,
        "repair": cmd_repair,
        "benchmark": cmd_benchmark,
        "export": cmd_export,
    }
    return dispatch[args.cmd](args)


if __name__ == "__main__":
    raise SystemExit(main())
