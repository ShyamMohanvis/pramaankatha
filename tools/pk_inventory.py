"""Static inventory with complete per-package file fingerprints and screening."""
from collections import Counter, defaultdict
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys

from pramaankatha_audit import scan, sha

root = Path(r"D:/Video maker/reel")
home = Path.home()
bases = [
    root/".agents/skills", root/".claude/skills", root.parent/".agents/skills", root.parent/".claude/skills",
    home/".gemini/skills", home/".gemini/config/skills", home/".gemini/antigravity/skills",
    home/".gemini/antigravity-cli/skills", home/".codex/skills", home/".agents/skills",
    home/".claude/skills", home/".claude/.agents/skills",
]
for base in (home/".gemini/antigravity-cli/plugins", home/".claude/plugins/cache", home/".codex/plugins/cache"):
    for directory, dirs, _ in os.walk(base):
        if "skills" in dirs:
            bases.append(Path(directory)/"skills")
            dirs.remove("skills")
        dirs[:] = [x for x in dirs if x not in {"node_modules",".git","vendor"}]

def aliased(path):
    return bool(getattr(path.lstat(),"st_file_attributes",0) & stat.FILE_ATTRIBUTE_REPARSE_POINT)

report = scan([p for p in bases if p.is_dir() and not aliased(p)])
report["absent_or_alias_roots"] = [str(p) for p in bases if not p.is_dir() or aliased(p)]
report["scope"] = "Selected current native and parent roots. Known plugin cache package candidates are inventory only."
report["full_yaml"] = "NOT_VERIFIED: PyYAML absent; kit frontmatter uses a simple two-field form."
for entry in report["entries"]:
    folder = Path(entry["path"])
    if aliased(folder):
        continue
    rows = []
    seen = set()
    warnings = []
    try:
        for directory, dirs, names in os.walk(folder):
            base = Path(directory)
            for name in sorted([*dirs,*names]):
                path = base/name
                rel = path.relative_to(folder).as_posix()
                if rel.casefold() in seen:
                    warnings.append("case collision")
                seen.add(rel.casefold())
                if aliased(path):
                    warnings.append("reparse path")
                    if name in dirs:
                        dirs.remove(name)
                    continue
                if name not in dirs:
                    if path.stat().st_nlink > 1:
                        warnings.append("hardlink")
                    rows.append((rel,sha(path)))
        entry["package_file_count"] = len(rows)
        entry["package_sha256"] = hashlib.sha256(json.dumps(sorted(rows),ensure_ascii=False,separators=(",",":")).encode()).hexdigest()
        entry["nested_manifests"] = [n for n,_ in rows if n.endswith("/SKILL.md")]
        entry["executable_resource_count"] = sum(Path(n).suffix.lower() in {".py",".sh",".js",".mjs",".ps1",".bat",".exe"} for n,_ in rows)
        if entry["status"] == "MISSING_TOP_LEVEL_MANIFEST":
            entry["classification"] = ("NESTED_GROUP" if entry["nested_manifests"] else
                "RESOURCE_GROUP_OR_INCOMPLETE_REQUIRES_OWNER")
        if folder.parent == root/".agents/skills":
            manifest = folder/"SKILL.md"
            body = manifest.read_text(encoding="utf-8-sig") if manifest.is_file() else ""
            prohibited = re.search(r"\b(bpy|imagegen|generate image|text.to.image|ai.image|blender)\b",body,re.I)
            external = re.search(r"\b(mcp|publish|direct message|credential|schedule|Playwright)\b",body,re.I)
            entry["compatibility"] = ("compatible" if folder.name.startswith("pramaankatha-")
                else "adapter-needed" if prohibited or external else "optional")
            entry["review_required_terms"] = sorted({m.group().lower() for m in [prohibited,external] if m})
        if warnings:
            entry["path_warnings"] = sorted(set(warnings))
    except (OSError, UnicodeError) as exc:
        entry["package_error"] = type(exc).__name__

report["root_counts"] = Counter(row["root"] for row in report["entries"])
report["status_counts"] = Counter(row["status"] for row in report["entries"])
report["collision_count"] = len(report["collisions"])
paths = {r["path"]:r for r in report["entries"]}
for row in report["collisions"]:
    row["divergent_package_hashes"] = len({paths[p].get("package_sha256") for p in row["paths"]})>1
Path(sys.argv[1]).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
print(json.dumps({"roots":len(report["roots"]),"count":report["directory_count"],
                  "collisions":report["collision_count"],"statuses":report["status_counts"]}))
