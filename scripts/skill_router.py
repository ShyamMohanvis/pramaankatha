#!/usr/bin/env python3
"""Dependency-aware Skill Router, Conflict Detector, and Registry Builder (V2)."""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
SKILLS_DIR = REPO_ROOT / ".agents" / "skills"
REGISTRY_PATH = REPO_ROOT / "config" / "skill_registry.json"
TRACE_PATH = REPO_ROOT / ".pk-cache" / "skill_trace.jsonl"

WORKFLOW_ROUTES: dict[str, dict[str, Any]] = {
    "mythological_research": {
        "description": "Primary text research across Valmiki Ramayana, Mahabharata, Puranas, and Upanishads.",
        "skills": ["pramaankatha-story-research", "pramaankatha-research"],
    },
    "source_verification": {
        "description": "Verify editions, chapters/verses, chronology, and distinguish textual vs regional lore.",
        "skills": ["pramaankatha-story-research", "pramaankatha-research"],
    },
    "story_selection": {
        "description": "Select non-duplicate high-retention stories from story intelligence & history.",
        "skills": ["pramaankatha-research", "pramaankatha-growth-review", "ig-viral"],
    },
    "hook_generation": {
        "description": "Engineer 3-second triple-layer hooks and suspenseful curiosity gaps.",
        "skills": ["kallaway-content-engine", "ig-reel", "hooks-create"],
    },
    "script_development": {
        "description": "Write Hindi/Hinglish scripts with Navarasa pacing and CTA KATHA.",
        "skills": ["pramaankatha-story-research", "ig-reel", "ig-human", "ig-caption"],
    },
    "character_design": {
        "description": "Design and verify culturally authentic, consistent Canvas 2D character rigs.",
        "skills": ["reel-reanimate", "pramaankatha-visual-qa"],
    },
    "storyboarding": {
        "description": "Plan timed beat-by-beat visual scenes, Navarasa framing, and emotional arcs.",
        "skills": ["kallaway-content-engine", "pramaankatha-reference-motion", "ig-reel"],
    },
    "cinematic_direction": {
        "description": "Select Navarasa camera choreography, depth parallax, lighting, and transitions.",
        "skills": ["pramaankatha-reference-motion", "reel-reanimate"],
    },
    "motion_design": {
        "description": "Implement deterministic Canvas 2D skeletal, cloth, and atmospheric motion.",
        "skills": ["reel-reanimate", "pramaankatha-reference-motion", "piv-implement"],
    },
    "narration_audio": {
        "description": "Produce Hindi/Sanskrit narration, trending audio ranking, CC0 foley, and -15 LUFS mix.",
        "skills": ["trending-audio-intelligence", "pramaankatha-music-director", "pramaankatha-sound-qa"],
    },
    "rendering": {
        "description": "Bundle TypeScript Canvas 2D scenes and stream headless Chromium frames to FFmpeg.",
        "skills": ["piv-validate", "prime-codebase"],
    },
    "quality_inspection": {
        "description": "Run technical QA, 100-point creative QA rubric, audio QA, and contact sheet review.",
        "skills": ["pramaankatha-visual-qa", "pramaankatha-sound-qa", "pramaankatha-release-gate"],
    },
    "selective_repair": {
        "description": "Diagnose scene defects and run bounded targeted re-renders or checkpoint recovery.",
        "skills": ["pramaankatha-self-repairing", "piv-review-changes", "piv-validate"],
    },
    "final_export": {
        "description": "Package legally-mixed and native-Instagram-ready MP4s, receipts, and learnings.",
        "skills": ["pramaankatha-release-gate", "pramaankatha-self-improving", "ig-caption"],
    },
}

WORKFLOW_ALIASES: dict[str, str] = {
    "storytelling": "script_development",
    "research": "mythological_research",
    "story": "story_selection",
    "storyboard": "storyboarding",
    "qa": "quality_inspection",
    "repair": "selective_repair",
    "export": "final_export",
    "audio": "narration_audio",
    "trending_audio": "narration_audio",
    "render": "rendering",
    "motion": "motion_design",
    "character": "character_design",
    "hooks": "hook_generation",
}

SKILL_METADATA_OVERRIDES: dict[str, dict[str, Any]] = {
    "pramaankatha-story-research": {
        "implementation": "scripts/story_intelligence.py",
        "dependencies": ["pramaankatha-research"],
        "conflicts_with": [],
        "fallback_skill": "pramaankatha-research",
        "resource_requirements": {"cpu": "low", "ram_mb": 128, "network": "optional"},
        "test_ref": "tests/test_cloud_engine.py::test_story_intelligence_and_duplicate_prevention",
    },
    "trending-audio-intelligence": {
        "implementation": "scripts/trending_audio.py",
        "dependencies": ["pramaankatha-music-director"],
        "conflicts_with": [],
        "fallback_skill": "pramaankatha-music-director",
        "resource_requirements": {"cpu": "low", "ram_mb": 128, "network": "optional"},
        "test_ref": "tests/test_intelligence_v2.py::test_trending_audio_ranking_and_license_gate",
    },
    "pramaankatha-music-director": {
        "implementation": "scripts/pk_audio.py",
        "dependencies": [],
        "conflicts_with": [],
        "fallback_skill": "pramaankatha-sound-qa",
        "resource_requirements": {"cpu": "low", "ram_mb": 256, "network": "optional"},
        "test_ref": "tests/test_cloud_engine.py::test_audio_fallback_and_loudnorm",
    },
    "pramaankatha-visual-qa": {
        "implementation": "scripts/pk_qa.py",
        "dependencies": ["piv-validate"],
        "conflicts_with": [],
        "fallback_skill": "piv-validate",
        "resource_requirements": {"cpu": "medium", "ram_mb": 512, "network": "none"},
        "test_ref": "tests/test_cloud_engine.py::test_qa_missing_video_failure",
    },
    "pramaankatha-sound-qa": {
        "implementation": "scripts/pk_qa.py",
        "dependencies": ["pramaankatha-music-director"],
        "conflicts_with": [],
        "fallback_skill": "piv-validate",
        "resource_requirements": {"cpu": "low", "ram_mb": 256, "network": "none"},
        "test_ref": "tests/test_cloud_engine.py::test_audio_fallback_and_loudnorm",
    },
    "reel-reanimate": {
        "implementation": "scripts/motion_intelligence.py",
        "dependencies": ["pramaankatha-reference-motion"],
        "conflicts_with": [],
        "fallback_skill": "pramaankatha-reference-motion",
        "resource_requirements": {"cpu": "medium", "ram_mb": 512, "network": "none"},
        "test_ref": "tests/test_cloud_engine.py::test_character_manifest_and_motion_intel",
    },
    "piv-validate": {
        "implementation": "scripts/pk_cli.py",
        "dependencies": [],
        "conflicts_with": [],
        "fallback_skill": "prime-codebase",
        "resource_requirements": {"cpu": "medium", "ram_mb": 512, "network": "none"},
        "test_ref": "tests/test_cloud_engine.py::test_cli_commands_exit_zero",
    },
}


def _parse_frontmatter(skill_md: Path) -> dict[str, str]:
    text = skill_md.read_text(encoding="utf-8", errors="replace")
    match = re.match(r"^---\s*\n(.*?)\n---", text, re.DOTALL)
    if not match:
        return {}
    block = match.group(1)
    result: dict[str, str] = {}
    current_key: str | None = None
    lines: list[str] = []
    for line in block.splitlines():
        kv = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if kv:
            if current_key is not None:
                result[current_key] = " ".join(lines).strip()
            current_key = kv.group(1)
            val = kv.group(2).strip()
            lines = [] if val in (">-", "|", ">", "|-") else [val]
        elif current_key is not None:
            lines.append(line.strip())
    if current_key is not None:
        result[current_key] = " ".join(lines).strip()
    return result


def build_registry(skills_dir: Path = SKILLS_DIR, out_path: Path = REGISTRY_PATH) -> dict[str, Any]:
    if not skills_dir.is_dir():
        raise FileNotFoundError(f"Skills directory not found: {skills_dir}")

    skill_to_workflows: dict[str, list[str]] = {}
    for wf, info in WORKFLOW_ROUTES.items():
        for s in info["skills"]:
            skill_to_workflows.setdefault(s, []).append(wf)

    skills: list[dict[str, Any]] = []
    for d in sorted(skills_dir.iterdir(), key=lambda p: p.name):
        if not d.is_dir():
            continue
        skill_md = d / "SKILL.md"
        if not skill_md.is_file():
            continue
        fm = _parse_frontmatter(skill_md)
        name = fm.get("name") or d.name
        desc = fm.get("description") or ""
        has_scripts = (d / "scripts").is_dir() or any(d.glob("*.py"))
        has_tests = (d / "tests").is_dir()
        has_refs = (d / "references").is_dir()
        ov = SKILL_METADATA_OVERRIDES.get(d.name, {})
        impl_path = ov.get("implementation") or f".agents/skills/{d.name}/SKILL.md"
        impl_exists = (REPO_ROOT / impl_path).exists()

        skills.append({
            "id": d.name,
            "name": name,
            "path": f".agents/skills/{d.name}/SKILL.md",
            "purpose": desc,
            "activation_conditions": f"Workflows: {', '.join(skill_to_workflows.get(d.name, ['general']))}",
            "input_schema": {"episode_id": "string", "brief": "string", "context": "object"},
            "output_schema": {"status": "PASS|FAIL|BLOCKED", "artifacts": "list[path]", "evidence": "object"},
            "implementation": impl_path,
            "implementation_exists": impl_exists,
            "dependencies": ov.get("dependencies", []),
            "conflicts_with": ov.get("conflicts_with", []),
            "fallback_skill": ov.get("fallback_skill"),
            "execution_example": f"./pk route {skill_to_workflows.get(d.name, ['general'])[0]}",
            "resource_requirements": ov.get("resource_requirements", {"cpu": "low", "ram_mb": 128, "network": "none"}),
            "failure_handling": "Fail closed on missing inputs; switch to fallback_skill when external tools are offline.",
            "test_ref": ov.get("test_ref"),
            "applicable_workflows": skill_to_workflows.get(d.name, ["general"]),
            "verification_status": "verified" if (ov.get("test_ref") or has_tests) else ("implemented" if has_scripts else "documented"),
            "validation_evidence": {
                "has_skill_md": True,
                "has_scripts": has_scripts,
                "has_tests": has_tests,
                "has_references": has_refs,
            },
        })

    registry = {
        "schema_version": 2,
        "skill_count": len(skills),
        "workflow_count": len(WORKFLOW_ROUTES),
        "workflows": WORKFLOW_ROUTES,
        "aliases": WORKFLOW_ALIASES,
        "skills": skills,
    }
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(registry, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return registry


def _resolve_dependencies(selected_ids: list[str], skills_by_id: dict[str, dict[str, Any]]) -> tuple[list[dict[str, Any]], list[str]]:
    ordered: list[str] = []
    visited: set[str] = set()
    conflicts: list[str] = []

    def visit(sid: str) -> None:
        if sid in visited or sid not in skills_by_id:
            return
        visited.add(sid)
        for dep in skills_by_id[sid].get("dependencies", []):
            visit(dep)
        ordered.append(sid)

    for sid in selected_ids:
        visit(sid)

    ordered_set = set(ordered)
    for sid in ordered:
        for c in skills_by_id[sid].get("conflicts_with", []):
            if c in ordered_set:
                conflicts.append(f"{sid} conflicts with {c}")

    return [skills_by_id[s] for s in ordered], conflicts


def route_task(query: str, registry_path: Path = REGISTRY_PATH, *, offline: bool = False, trace: bool = False) -> dict[str, Any]:
    if not registry_path.is_file():
        reg = build_registry(out_path=registry_path)
    else:
        reg = json.loads(registry_path.read_text(encoding="utf-8"))

    key = query.strip().lower().replace("-", "_").replace(" ", "_")
    canonical = WORKFLOW_ALIASES.get(key, key)
    skills_by_id = {s["id"]: s for s in reg["skills"]}

    if canonical in WORKFLOW_ROUTES:
        wf = WORKFLOW_ROUTES[canonical]
        base_ids = [s for s in wf["skills"] if s in skills_by_id]
        desc = wf["description"]
    else:
        terms = [t for t in re.split(r"[^a-z0-9]+", query.lower()) if t]
        scored: list[tuple[int, str]] = []
        for s in reg["skills"]:
            hay = f"{s['id']} {s['purpose']} {' '.join(s['applicable_workflows'])}".lower()
            score = sum(2 if t in s["id"].lower() else 1 for t in terms if t in hay)
            if score > 0:
                scored.append((score, s["id"]))
        scored.sort(key=lambda x: (-x[0], x[1]))
        base_ids = [sid for _, sid in scored[:5]]
        canonical = "keyword_match"
        desc = f"Matched skills for '{query}'"

    resolved, conflicts = _resolve_dependencies(base_ids, skills_by_id)
    fallbacks_used: list[dict[str, str]] = []
    if offline:
        adjusted: list[dict[str, Any]] = []
        for s in resolved:
            if s.get("resource_requirements", {}).get("network") == "required" and s.get("fallback_skill") in skills_by_id:
                fb = skills_by_id[s["fallback_skill"]]
                fallbacks_used.append({"from": s["id"], "to": fb["id"], "reason": "offline"})
                adjusted.append(fb)
            else:
                adjusted.append(s)
        resolved = adjusted

    result = {
        "query": query,
        "workflow": canonical,
        "description": desc,
        "skills": resolved,
        "conflicts": conflicts,
        "fallbacks_used": fallbacks_used,
    }
    if trace:
        TRACE_PATH.parent.mkdir(parents=True, exist_ok=True)
        entry = {
            "ts": dt.datetime.now(dt.timezone.utc).isoformat(),
            "query": query,
            "workflow": canonical,
            "routed_ids": [s["id"] for s in resolved],
            "conflicts": conflicts,
        }
        with TRACE_PATH.open("a", encoding="utf-8") as f:
            f.write(json.dumps(entry) + "\n")
    return result


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Dependency-Aware Skill Router V2")
    parser.add_argument("query", nargs="?", default="", help="Workflow or task query")
    parser.add_argument("--build-registry", action="store_true")
    parser.add_argument("--list-workflows", action="store_true")
    parser.add_argument("--offline", action="store_true")
    parser.add_argument("--trace", action="store_true")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    if args.build_registry:
        reg = build_registry()
        if args.json:
            print(json.dumps({"skill_count": reg["skill_count"], "workflow_count": reg["workflow_count"]}, indent=2))
        else:
            print(f"[OK] Built V2 skill registry: {reg['skill_count']} skills, {reg['workflow_count']} workflows -> {REGISTRY_PATH}")
        if not args.query and not args.list_workflows:
            return 0

    if args.list_workflows:
        print(json.dumps(WORKFLOW_ROUTES, indent=2) if args.json else "\n".join(f"- {k}: {', '.join(v['skills'])}" for k, v in WORKFLOW_ROUTES.items()))
        return 0

    if not args.query:
        parser.print_help()
        return 1

    res = route_task(args.query, offline=args.offline, trace=args.trace)
    if args.json:
        print(json.dumps(res, indent=2, ensure_ascii=False))
    else:
        print(f"Workflow: {res['workflow']} — {res['description']}")
        for s in res["skills"]:
            print(f"  - {s['id']} [{s['verification_status']}] ({s['implementation']})")
        if res["conflicts"]:
            print("  Conflicts:", res["conflicts"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
