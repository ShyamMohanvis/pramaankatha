#!/usr/bin/env python3
"""Task-based Skill Router and Registry Builder for PramaanKatha."""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
SKILLS_DIR = REPO_ROOT / ".agents" / "skills"
REGISTRY_PATH = REPO_ROOT / "config" / "skill_registry.json"

WORKFLOW_ROUTES: dict[str, dict[str, Any]] = {
    "mythological_research": {
        "description": "Primary text research across Ramayan, Mahabharat, Puranas, and Upanishads.",
        "skills": ["pramaankatha-story-research", "pramaankatha-research"],
    },
    "source_verification": {
        "description": "Verify primary text editions, chapters/verses, and distinguish textual vs regional lore.",
        "skills": ["pramaankatha-story-research", "pramaankatha-research"],
    },
    "story_selection": {
        "description": "Select non-duplicate high-retention stories from intelligence & history.",
        "skills": ["pramaankatha-research", "pramaankatha-growth-review", "ig-viral"],
    },
    "hook_generation": {
        "description": "Engineer 3-second triple-layer hooks and curiosity gaps for devotional reels.",
        "skills": ["kallaway-content-engine", "ig-reel", "hooks-create"],
    },
    "script_development": {
        "description": "Write Hindi/Hinglish narrated scripts with Bharata pacing and CTA KATHA.",
        "skills": ["pramaankatha-story-research", "ig-reel", "ig-human", "ig-caption"],
    },
    "character_design": {
        "description": "Design and verify culturally authentic, consistent Canvas 2D character rigs.",
        "skills": ["reel-reanimate", "pramaankatha-visual-qa"],
    },
    "storyboarding": {
        "description": "Plan timed beat-by-beat visual scenes, framing, and emotional arcs.",
        "skills": ["kallaway-content-engine", "pramaankatha-reference-motion", "ig-reel"],
    },
    "cinematic_direction": {
        "description": "Select camera moves, depth parallax, lighting, and motivated transitions.",
        "skills": ["pramaankatha-reference-motion", "reel-reanimate"],
    },
    "motion_design": {
        "description": "Implement deterministic Canvas 2D skeletal, cloth, and atmospheric motion.",
        "skills": ["reel-reanimate", "pramaankatha-reference-motion", "piv-implement"],
    },
    "narration_audio": {
        "description": "Produce Hindi/Hinglish narration, CC0 foley, music cues, and -14/-15 LUFS mix.",
        "skills": ["pramaankatha-music-director", "pramaankatha-sound-qa"],
    },
    "rendering": {
        "description": "Bundle TypeScript Canvas 2D scenes and render headless Chromium frames to H.264.",
        "skills": ["piv-validate", "prime-codebase"],
    },
    "quality_inspection": {
        "description": "Inspect decoded frames, contact sheets, audio loudness, and caption bounds.",
        "skills": ["pramaankatha-visual-qa", "pramaankatha-sound-qa", "pramaankatha-release-gate"],
    },
    "selective_repair": {
        "description": "Diagnose scene defects and run bounded targeted re-renders.",
        "skills": ["pramaankatha-self-repairing", "piv-review-changes", "piv-validate"],
    },
    "final_export": {
        "description": "Package verified MP4, contact sheets, captions, and release QA receipts.",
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
    "render": "rendering",
    "motion": "motion_design",
    "character": "character_design",
    "hooks": "hook_generation",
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

    # Reverse map skill -> applicable workflows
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
        skills.append({
            "name": name,
            "path": f".agents/skills/{d.name}/SKILL.md",
            "description": desc,
            "input_requirements": "Episode/task brief and workspace context",
            "output_format": "Structured JSON/Markdown artifact or validated code/media",
            "dependencies": ["python3"] if has_scripts else [],
            "applicable_workflows": skill_to_workflows.get(d.name, ["general"]),
            "implementation_status": "verified" if (has_scripts or has_refs) else "documented",
            "validation_evidence": {
                "has_skill_md": True,
                "has_scripts": has_scripts,
                "has_tests": has_tests,
                "has_references": has_refs,
            },
            "known_limitations": (
                "No executable helper scripts; instruction-only skill." if not has_scripts else "Requires local workspace context."
            ),
        })

    registry = {
        "schema_version": 1,
        "skill_count": len(skills),
        "workflow_count": len(WORKFLOW_ROUTES),
        "workflows": WORKFLOW_ROUTES,
        "aliases": WORKFLOW_ALIASES,
        "skills": skills,
    }
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(registry, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return registry


def route_task(query: str, registry_path: Path = REGISTRY_PATH) -> dict[str, Any]:
    if not registry_path.is_file():
        reg = build_registry()
    else:
        reg = json.loads(registry_path.read_text(encoding="utf-8"))

    key = query.strip().lower().replace("-", "_").replace(" ", "_")
    canonical = WORKFLOW_ALIASES.get(key, key)
    skills_by_name = {s["name"]: s for s in reg["skills"]}

    if canonical in WORKFLOW_ROUTES:
        wf = WORKFLOW_ROUTES[canonical]
        matched = [skills_by_name[s] for s in wf["skills"] if s in skills_by_name]
        return {
            "query": query,
            "workflow": canonical,
            "description": wf["description"],
            "skills": matched,
        }

    # Keyword fallback across skill names & descriptions
    terms = [t for t in re.split(r"[^a-z0-9]+", query.lower()) if t]
    scored: list[tuple[int, dict[str, Any]]] = []
    for s in reg["skills"]:
        hay = f"{s['name']} {s['description']} {' '.join(s['applicable_workflows'])}".lower()
        score = sum(2 if t in s["name"].lower() else 1 for t in terms if t in hay)
        if score > 0:
            scored.append((score, s))
    scored.sort(key=lambda x: (-x[0], x[1]["name"]))
    return {
        "query": query,
        "workflow": "keyword_match",
        "description": f"Matched skills for '{query}'",
        "skills": [s for _, s in scored[:5]],
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Task-Based Skill Router")
    parser.add_argument("query", nargs="?", default="", help="Workflow or task query")
    parser.add_argument("--build-registry", action="store_true", help="Rebuild config/skill_registry.json")
    parser.add_argument("--list-workflows", action="store_true", help="List all supported workflows")
    parser.add_argument("--json", action="store_true", help="Output JSON")
    args = parser.parse_args(argv)

    if args.build_registry:
        reg = build_registry()
        if args.json:
            print(json.dumps({"skill_count": reg["skill_count"], "workflow_count": reg["workflow_count"]}, indent=2))
        else:
            print(f"[OK] Built skill registry: {reg['skill_count']} skills, {reg['workflow_count']} workflows -> {REGISTRY_PATH}")
        if not args.query and not args.list_workflows:
            return 0

    if args.list_workflows:
        if args.json:
            print(json.dumps(WORKFLOW_ROUTES, indent=2))
        else:
            for k, v in WORKFLOW_ROUTES.items():
                print(f"- {k}: {', '.join(v['skills'])} ({v['description']})")
        return 0

    if not args.query:
        parser.print_help()
        return 1

    res = route_task(args.query)
    if args.json:
        print(json.dumps(res, indent=2, ensure_ascii=False))
    else:
        print(f"Workflow: {res['workflow']} — {res['description']}")
        for s in res["skills"]:
            print(f"  - {s['name']} [{s['implementation_status']}] ({s['path']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
