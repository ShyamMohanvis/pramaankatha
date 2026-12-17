import json
from pathlib import Path

with open(r"D:\Video maker\reel\temp_skills_audit\skills_deep_audit.json", "r", encoding="utf-8") as f:
    audit = json.load(f)

# Categories:
# 1. Adaptable safely (with minor/no adjustments)
# 2. Require modifications for Antigravity (tool renaming, Claude/slash conventions removed, platform agnostic)
# 3. Duplicate existing Reel Studio skills
# 4. Require Git integration (git/gh)
# 5. Require additional packages (ast-grep, uv, etc.)
# 6. Should be rejected (misaligned with Reel Studio code-only philosophy, dangerous, or redundant)

classification = {
    "safe_adaptable": [],
    "require_antigravity_mod": [],
    "duplicate_existing": [],
    "require_git": [],
    "require_additional_packages": [],
    "rejected": []
}

for name, info in audit.items():
    reasons = []
    
    # Check rejection reasons
    # e.g., edit-video uses ffmpeg talking-head splicing, contradictory to Reel Studio's 100% TypeScript code-only canvas renderer
    if name == "edit-video":
        classification["rejected"].append({
            "name": name,
            "reason": "Directly violates code-only animation philosophy. Designed for talking-head video editing with FFmpeg jumpcuts, which contradicts Reel Studio's procedural TypeScript Canvas renderer."
        })
        continue
    elif name in ["setup-ai-tutor", "second-brain-prd", "second-brain-audit", "second-brain-fix", "build-signal-engine"]:
        classification["rejected"].append({
            "name": name,
            "reason": "Out of domain. Specialized for personal second-brain notes, tutoring apps, or personal RSS/signal ingestion, irrelevant to animation production."
        })
        continue
    elif name in ["drive-screen"]:
        classification["rejected"].append({
            "name": name,
            "reason": "Dangerous OS automation. Controls desktop windows, clicks, and keystrokes outside sandbox, posing stability and safety hazards."
        })
        continue
    elif name in ["build-dark-factory"]:
        classification["rejected"].append({
            "name": name,
            "reason": "Oversized, complex autonomous repo factory (800+ lines) designed for cloud microservices, not video rendering."
        })
        continue

    # Duplicates
    if info["duplicates"]:
        classification["duplicate_existing"].append({
            "name": name,
            "duplicates": info["duplicates"],
            "reason": f"Overlaps with existing workspace skill(s): {', '.join(info['duplicates'])}"
        })

    # Additional packages
    if info["requires_ast_grep"]:
        classification["require_additional_packages"].append({
            "name": name,
            "package": "ast-grep (sg binary)",
            "reason": "Requires ast-grep binary installed on host."
        })
    elif name == "agent-browser":
        classification["require_additional_packages"].append({
            "name": name,
            "package": "agent-browser CLI",
            "reason": "Requires external browser CLI while Antigravity already provides native Playwright MCP and browser subagent."
        })

    # Git integration
    if info["requires_git"] or info["requires_gh"]:
        classification["require_git"].append({
            "name": name,
            "reason": "Relies heavily on git/gh CLI commands (branching, commits, PRs, worktrees)."
        })

    # Antigravity modification needed
    if info["claude_specific"] or info["requires_jira_confluence"]:
        classification["require_antigravity_mod"].append({
            "name": name,
            "reason": "Assumes Claude Code conventions (CLAUDE.md, .claude/, TodoWrite, /ask, SlashCommands, Jira/Confluence plugins)."
        })
    else:
        classification["safe_adaptable"].append({
            "name": name,
            "reason": "Clean, generic instructions adaptable directly."
        })

print("=== AUDIT INVENTORY CLASSIFICATION ===")
for cat, items in classification.items():
    print(f"\n{cat.upper()} ({len(items)}):")
    for it in items[:8]:
        if "reason" in it:
            print(f"  - {it['name']}: {it.get('reason','')[:80]}")
    if len(items) > 8:
        print(f"  ... and {len(items)-8} more")

with open(r"D:\Video maker\reel\temp_skills_audit\classification_inventory.json", "w", encoding="utf-8") as f:
    json.dump(classification, f, indent=2)
