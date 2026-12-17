import os
import json
import re
from pathlib import Path

skills_dir = Path(r"D:\Video maker\reel\temp_skills_audit\.claude\skills")
hooks_dir = Path(r"D:\Video maker\reel\temp_skills_audit\hooks")

skill_records = []

for p in sorted(skills_dir.iterdir()):
    if not p.is_dir():
        continue
    skill_file = p / "SKILL.md"
    if not skill_file.exists():
        continue
    content = skill_file.read_text(encoding="utf-8")
    lines = content.splitlines()
    
    # Simple YAML frontmatter parser
    frontmatter = {}
    if lines and lines[0].strip() == "---":
        end_idx = -1
        for i in range(1, len(lines)):
            if lines[i].strip() == "---":
                end_idx = i
                break
        if end_idx != -1:
            for line in lines[1:end_idx]:
                if ":" in line:
                    k, v = line.split(":", 1)
                    frontmatter[k.strip()] = v.strip().strip('"').strip("'")
    
    name = frontmatter.get("name", p.name)
    desc = frontmatter.get("description", "")
    
    # Check for specific patterns
    uses_git = bool(re.search(r"\bgit\b", content, re.I))
    uses_gh = bool(re.search(r"\bgh\b", content, re.I))
    uses_ast_grep = bool(re.search(r"ast-grep|sg\s+--", content, re.I))
    uses_playwright = bool(re.search(r"playwright|agent-browser", content, re.I))
    uses_ffmpeg = bool(re.search(r"ffmpeg|edit-video", content, re.I))
    mentions_claude = bool(re.search(r"claude|CLAUDE\.md|\.claude", content, re.I))
    mentions_slash = bool(re.search(r"/[a-z0-9_-]+", content))
    mentions_bash = bool(re.search(r"bash|run_command|shell", content, re.I))
    
    # Classify file writes
    file_writes = re.findall(r"(?:touch|mkdir|cat\s*>|write|create|echo\s*>)\s+([^\s\n|;&]+)", content, re.I)
    
    extra_files = [f.name for f in p.iterdir() if f.is_file() and f.name != "SKILL.md"]
    
    skill_records.append({
        "dir": p.name,
        "name": name,
        "description": desc,
        "lines": len(lines),
        "extra_files": extra_files,
        "uses_git": uses_git,
        "uses_gh": uses_gh,
        "uses_ast_grep": uses_ast_grep,
        "uses_playwright": uses_playwright,
        "uses_ffmpeg": uses_ffmpeg,
        "mentions_claude": mentions_claude,
        "mentions_slash": mentions_slash
    })

print(f"Total skills audited: {len(skill_records)}")
for s in skill_records:
    print(f"[{s['dir']}] {s['name']} ({s['lines']} lines)")
    print(f"   Desc: {s['description'][:100]}...")
    flags = []
    if s['uses_git']: flags.append("git")
    if s['uses_gh']: flags.append("gh")
    if s['uses_ast_grep']: flags.append("ast-grep")
    if s['uses_playwright']: flags.append("playwright")
    if s['uses_ffmpeg']: flags.append("ffmpeg")
    if s['mentions_claude']: flags.append("claude-specific")
    if s['extra_files']: flags.append(f"extra_files:{s['extra_files']}")
    print(f"   Flags: {', '.join(flags) if flags else 'none'}")

# Also inspect hooks
print("\n=== HOOKS AUDIT ===")
hook_records = []
if hooks_dir.exists():
    for h in sorted(hooks_dir.iterdir()):
        if h.is_file():
            txt = h.read_text(encoding="utf-8")
            hook_records.append({
                "file": h.name,
                "lines": len(txt.splitlines()),
                "has_subprocess": "subprocess" in txt,
                "has_os": "os" in txt,
                "has_json": "json" in txt
            })
            print(f"Hook: {h.name} ({len(txt.splitlines())} lines)")

with open(r"D:\Video maker\reel\temp_skills_audit\audit_summary.json", "w", encoding="utf-8") as f:
    json.dump({"skills": skill_records, "hooks": hook_records}, f, indent=2)
print("\nSaved summary to D:\\Video maker\\reel\\temp_skills_audit\\audit_summary.json")
