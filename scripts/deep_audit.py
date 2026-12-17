import os
import re
import json
from pathlib import Path

skills_dir = Path(r"D:\Video maker\reel\temp_skills_audit\.claude\skills")
existing_skills_dir = Path(r"D:\Video maker\.agents\skills")

existing_skill_names = set(p.name for p in existing_skills_dir.iterdir() if p.is_dir())

audit_results = {}

for p in sorted(skills_dir.iterdir()):
    if not p.is_dir():
        continue
    skill_file = p / "SKILL.md"
    if not skill_file.exists():
        continue
        
    text = skill_file.read_text(encoding="utf-8")
    
    # Parse frontmatter
    fm = {}
    lines = text.splitlines()
    if lines and lines[0].strip() == "---":
        end_idx = -1
        for i in range(1, len(lines)):
            if lines[i].strip() == "---":
                end_idx = i
                break
        if end_idx != -1:
            for l in lines[1:end_idx]:
                if ":" in l:
                    k, v = l.split(":", 1)
                    fm[k.strip()] = v.strip().strip('"').strip("'")
                    
    desc = fm.get("description", "")
    name = fm.get("name", p.name)
    
    # Analyze content
    has_git = bool(re.search(r"\bgit\s+(?:status|add|commit|checkout|branch|worktree|diff|log|stash|rebase|push|pull)\b", text, re.I))
    has_gh = bool(re.search(r"\bgh\s+(?:pr|issue|repo|api)\b", text, re.I))
    has_ast_grep = bool(re.search(r"ast-grep|sg\s+--", text, re.I))
    has_playwright = bool(re.search(r"playwright|agent-browser", text, re.I))
    has_ffmpeg = bool(re.search(r"ffmpeg|ffprobe", text, re.I))
    has_jira_confluence = bool(re.search(r"jira|confluence", text, re.I))
    has_claude_tools = bool(re.search(r"TodoWrite|AskUserQuestion|Bash|SlashCommand|CLAUDE\.md|\.claude", text))
    has_network = bool(re.search(r"curl|fetch|http:|https:|api\.", text, re.I))
    has_dangerous_commands = bool(re.search(r"rm\s+-rf|del\s+/|drop\s+database|format\s+[a-z]:", text, re.I))
    has_secrets_handling = bool(re.search(r"\.env|token|secret|password|credential|api_key", text, re.I))
    
    # Check duplicates with existing reel skills
    duplicates = []
    # e.g. edit-video vs video-production / video-evaluate
    if p.name in ["edit-video"] and "video-production" in existing_skill_names:
        duplicates.append("video-production")
    if p.name in ["piv-plan-implementation"] and any(s in existing_skill_names for s in ["planning-with-files", "writing-plans", "concise-planning"]):
        duplicates.append("planning-with-files/writing-plans")
    if p.name in ["piv-review-changes"] and any(s in existing_skill_names for s in ["differential-review", "code-reviewer"]):
        duplicates.append("code-reviewer")
    if p.name in ["piv-validate"] and any(s in existing_skill_names for s in ["lint-and-validate", "testing-qa"]):
        duplicates.append("lint-and-validate")
        
    audit_results[p.name] = {
        "name": name,
        "description": desc,
        "line_count": len(lines),
        "requires_git": has_git,
        "requires_gh": has_gh,
        "requires_ast_grep": has_ast_grep,
        "requires_playwright": has_playwright,
        "requires_ffmpeg": has_ffmpeg,
        "requires_jira_confluence": has_jira_confluence,
        "claude_specific": has_claude_tools,
        "network_ops": has_network,
        "dangerous_commands": has_dangerous_commands,
        "secret_handling": has_secrets_handling,
        "duplicates": duplicates
    }

with open(r"D:\Video maker\reel\temp_skills_audit\skills_deep_audit.json", "w", encoding="utf-8") as f:
    json.dump(audit_results, f, indent=2)

print(f"Deep audit saved for {len(audit_results)} skills.")
