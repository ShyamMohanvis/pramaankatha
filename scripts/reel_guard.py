"""
reel_guard.py - Deterministic Safety & Invariant Guard for Reel Studio
Implements protections adapted from Cole Medin hook architecture:
1. Secret blocking: Prohibits reading .env or dumping credentials.
2. Dangerous command blocking: Prohibits destructive file system operations.
3. Dependency protection: Prohibits installing unapproved animation frameworks (Blender, Remotion, moviepy).
4. Test-on-completion gate: Prohibits declaring completion when tests fail.
5. Tool execution audit logging.

Exit protocol:
  exit 0 -> ALLOW
  exit 2 -> BLOCK (error output written to stderr)
"""

import os
import sys
import json
import re
from pathlib import Path
from datetime import datetime, timezone

REEL_ROOT = Path(r"D:\Video maker\reel")
LOG_PATH = REEL_ROOT / "tool_guard_audit.jsonl"

BLOCKED_COMMAND_PATTERNS = [
    (r"\brm\s+-(?:r|rf|fr)\b", "Destructive recursive removal (rm -rf) is blocked."),
    (r"\bRemove-Item\b.*-(?:Recurse|r)\b.*-(?:Force|f)\b", "Destructive PowerShell recursive force deletion is blocked."),
    (r"\bformat\s+[a-zA-Z]:", "Disk formatting command is strictly blocked."),
    (r"\bdel\s+/[sfq]\b", "Destructive Windows cmd file deletion is blocked.")
]

BLOCKED_SECRET_PATTERNS = [
    (r"(?:cat|type|gc|Get-Content)\s+[^\n|;&]*\.env\b(?!\.example)", "Reading plaintext .env file is blocked. Access through process.env in code only."),
    (r"(?:printenv\b|Get-ChildItem\s+env:|dir\s+env:|gci\s+env:|export\b|set\b)", "Dumping full environment variables is blocked to prevent credential leaks."),
    (r"(?:echo|Write-Output)\s+.*(?:ELEVENLABS_API_KEY|API_KEY|SECRET)", "Echoing secret keys to output stream is blocked.")
]

BLOCKED_DEPENDENCIES = [
    (r"(?:npm|pnpm|yarn|bun)\s+(?:install|add|i)\s+.*(?:remotion|blender|three(?!\.js)|canvas-sketch)", 
     "Prohibited external animation dependency! Reel Studio enforces 100% pure TypeScript Canvas vector rendering without external frameworks."),
    (r"(?:pip|uv\s+pip)\s+install\s+.*(?:moviepy|blender|remotion|ffmpeg-python)",
     "Prohibited external video generation library! Video composition must use approved Reel Studio pipeline.")
]

SECRET_LEAK_REGEXES = [
    (r"(?:ELEVENLABS_API_KEY|api_key|secret|token)\s*=\s*['\"][A-Za-z0-9_\-]{20,}['\"]", "Plaintext API key assigned in code file."),
    (r"xi-[a-z0-9]{32,}", "ElevenLabs raw API key pattern detected."),
    (r"sk-[a-zA-Z0-9]{32,}", "Secret API key pattern detected.")
]

def check_command(cmd_str: str):
    if not cmd_str:
        return True, "Empty command"
        
    # 1. Dangerous command check
    for pattern, reason in BLOCKED_COMMAND_PATTERNS:
        if re.search(pattern, cmd_str, re.IGNORECASE):
            return False, f"DANGEROUS COMMAND BLOCKED: {reason}"
            
    # 2. Secret exposure check
    for pattern, reason in BLOCKED_SECRET_PATTERNS:
        if re.search(pattern, cmd_str, re.IGNORECASE):
            return False, f"SECRET EXPOSURE BLOCKED: {reason}"
            
    # 3. Prohibited dependencies check
    for pattern, reason in BLOCKED_DEPENDENCIES:
        if re.search(pattern, cmd_str, re.IGNORECASE):
            return False, f"UNAPPROVED DEPENDENCY BLOCKED: {reason}"
            
    return True, "Allowed"

def check_file_secrets(file_path: Path):
    if not file_path.exists():
        return False, f"File not found: {file_path}"
    if file_path.name == ".env.example":
        return True, "Allowed (.env.example)"
    if file_path.name == ".env":
        return False, "Cannot commit or publish .env file!"
        
    try:
        content = file_path.read_text(encoding="utf-8", errors="replace")
    except Exception as e:
        return False, f"Error reading file: {e}"
        
    for regex, reason in SECRET_LEAK_REGEXES:
        if re.search(regex, content):
            return False, f"SECRET LEAK BLOCKED in {file_path.name}: {reason}"
            
    return True, "Clean"

def log_audit(action: str, details: str, allowed: bool):
    record = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "action": action,
        "allowed": allowed,
        "details": details
    }
    with open(LOG_PATH, "a", encoding="utf-8") as f:
        f.write(json.dumps(record) + "\n")

def main():
    if len(sys.argv) < 2:
        print("Usage: python reel_guard.py [check-command <cmd> | check-secrets <path> | check-stop | log <action> <details>]")
        sys.exit(1)
        
    subcmd = sys.argv[1]
    
    if subcmd == "check-command":
        cmd_input = sys.argv[2] if len(sys.argv) > 2 else ""
        allowed, msg = check_command(cmd_input)
        log_audit("check-command", f"cmd: {cmd_input} | msg: {msg}", allowed)
        if allowed:
            print(f"[GUARD ALLOW] {msg}")
            sys.exit(0)
        else:
            sys.stderr.write(f"[GUARD BLOCK (exit 2)] {msg}\n")
            sys.exit(2)
            
    elif subcmd == "check-secrets":
        file_input = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(".")
        allowed, msg = check_file_secrets(file_input)
        log_audit("check-secrets", f"file: {file_input} | msg: {msg}", allowed)
        if allowed:
            print(f"[GUARD ALLOW] {msg}")
            sys.exit(0)
        else:
            sys.stderr.write(f"[GUARD BLOCK (exit 2)] {msg}\n")
            sys.exit(2)
            
    elif subcmd == "check-stop":
        # Stop hook: runs tests before completing turn
        print("[GUARD] Executing Stop Hook: distribution tests & validation suite...")
        import subprocess
        res = subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", str(REEL_ROOT / "distribution" / "tests"), "-t", str(REEL_ROOT)],
                             capture_output=True, text=True)
        if res.returncode == 0:
            print("[GUARD ALLOW] All distribution tests passed. Completion approved.")
            log_audit("check-stop", "Tests passed", True)
            sys.exit(0)
        else:
            sys.stderr.write(f"[GUARD BLOCK (exit 2)] Cannot stop: Tests failed!\n{res.stderr}\n")
            log_audit("check-stop", f"Tests failed: {res.stderr}", False)
            sys.exit(2)
            
    else:
        print(f"Unknown guard command: {subcmd}")
        sys.exit(1)

if __name__ == "__main__":
    main()
