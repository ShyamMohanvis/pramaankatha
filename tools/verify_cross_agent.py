"""Run bounded, offline PramaanKatha checks and report source fingerprints."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import stat
import subprocess
import sys
import tempfile

from sync_claude_skills import ROOT, synchronize

EXCLUDED_DIRS = {".git", "node_modules", "__pycache__", ".venv", "venv", "temp_audit_repos",
                 "temp_motion_standard", "temp_skills_audit", "cross-agent", "mirror-recovery", "graphify-out"}
EXCLUDED_SUFFIXES = {".log", ".key", ".pem", ".pfx", ".pyc", ".tsbuildinfo"}
SENSITIVE_NAMES = ("credentials", "access_token", "client_secret")


GENERATED_MEDIA_SUFFIXES = {".mp4", ".mov", ".mkv", ".webm", ".wav", ".mp3", ".aac",
                            ".flac", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".m4a"}


def fingerprint(root, catalog=None):
    rows = []
    current = root / "review/cross-agent/CORE_MEDIA_CATALOG.json"
    catalog = catalog or (current if current.is_file() else root / "review/cross-agent/MEDIA_RECOVERY_PLAN.json")
    media_manifest = json.loads(catalog.read_text(encoding="utf-8"))
    media_paths = {x["path"]: x for x in media_manifest["media"]}
    media = []
    generated = []
    for directory, dirs, files in os.walk(root):
        base = Path(directory)
        dirs[:] = sorted(name for name in dirs if name not in EXCLUDED_DIRS
                         and not getattr((base/name).lstat(), "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT)
        for name in sorted(files):
            file = base / name
            rel = file.relative_to(root).as_posix()
            info = file.lstat()
            if (file.suffix.lower() in EXCLUDED_SUFFIXES or name == "tool_guard_audit.jsonl"
                    or name.lower().startswith(".env") and name.lower() != ".env.example"
                    or any(part in name.lower() for part in SENSITIVE_NAMES)
                    or getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT):
                continue
            if rel in media_paths:
                media.append((rel, info.st_size, info.st_mtime_ns, info.st_ino))
                continue
            if file.suffix.lower() in GENERATED_MEDIA_SUFFIXES and rel.split("/", 1)[0] in {"renders", "productions"}:
                generated.append((rel, info.st_size, info.st_mtime_ns, info.st_ino))
                continue
            with file.open("rb") as stream:
                rows.append((rel, hashlib.file_digest(stream, "sha256").hexdigest()))
    if {x[0] for x in media} != media_paths.keys():
        raise ValueError("Original media paths changed")
    return {"files": len(rows), "sha256": hashlib.sha256(json.dumps(sorted(rows)).encode()).hexdigest(),
            "media_paths": len(media), "media_metadata_sha256": hashlib.sha256(json.dumps(sorted(media)).encode()).hexdigest(),
            "generated_media_paths": len(generated),
            "generated_media_metadata_sha256": hashlib.sha256(json.dumps(sorted(generated)).encode()).hexdigest()}


def static_checks():
    mirror = synchronize(ROOT)
    if mirror["missing"]:
        raise ValueError("Claude mirrors missing")
    agents = (ROOT / "AGENTS.md").read_text(encoding="utf-8")
    claude = (ROOT / "CLAUDE.md").read_text(encoding="utf-8")
    if claude.splitlines().count("@AGENTS.md") != 1 or not all(s in agents for s in
            ("pramaankatha-self-improving", "pramaankatha-self-repairing", "verify_cross_agent.py")):
        raise ValueError("Shared instructions incomplete")
    marker = json.loads((ROOT / "review/skill-learning/PROJECT_ID.json").read_text(encoding="utf-8"))
    if marker != {"project": "pramaankatha"}:
        raise ValueError("Learning project marker mismatch")
    package = json.loads((ROOT / "review/cross-agent/COMPATIBILITY.json").read_text(encoding="utf-8"))
    if {r["name"] for r in package["kit_packages"]} != set(json.loads(
            (ROOT / "review/skill-learning/MIRROR_ALLOWLIST.json").read_text(encoding="utf-8"))["versions"]):
        raise ValueError("Compatibility records do not cover the locked packages")
    manifests = sorted((ROOT / "daily_production_pack").glob("*/production_manifest.json"))
    if len(manifests) != 4:
        raise ValueError("Expected four canonical daily briefs")
    for path in manifests:
        episode = json.loads(path.read_text(encoding="utf-8-sig"))
        if episode.get("production_id") != path.parent.name or not episode.get("source") or not episode.get("shots"):
            raise ValueError(f"Invalid production identity, source or shots: {path.name}")
    return {"status": "PASS", "verified_mirrors": mirror["packages"], "daily_manifests": len(manifests)}


def run(command):
    try:
        env = dict(os.environ, PYTHONUTF8="1", PYTHONDONTWRITEBYTECODE="1")
        if os.environ.get("VIDEO_RESET_GUARD_ACTIVE") == "1":
            process = subprocess.run(command, cwd=ROOT, env=env, text=True, encoding="utf-8",
                                     errors="replace", capture_output=True, timeout=180)
        else:
            temporary_root = ROOT.parent / "temp"
            temporary_root.mkdir(exist_ok=True)
            guard = ROOT / "tools/verification_guard"
            with tempfile.TemporaryDirectory(prefix="offline-verification-", dir=temporary_root) as scratch:
                child = {k:v for k,v in env.items() if not re.search(
                    r"token|password|secret|api.?key|proxy", k, re.I)}
                child.update(PYTHONPATH=str(guard), TEMP=scratch, TMP=scratch, VIDEO_VERIFY_OFFLINE="1",
                    NODE_OPTIONS='--require "' + (guard / "offline.cjs").as_posix() + '"',
                    VIDEO_RESET_VERIFY_SCRATCH=scratch,
                    VIDEO_RESET_VERIFY_STAGE=str(temporary_root / "core-reset-stage-d030baa82034"))
                process = subprocess.run(command, cwd=ROOT, env=child, text=True, encoding="utf-8",
                                         errors="replace", capture_output=True, timeout=180)
        combined = process.stdout + process.stderr
        count = re.search(r"Ran (\d+) tests?", combined)
        diagnostics = [line.split(": error TS", 1)[0] for line in combined.splitlines() if ": error TS" in line]
        failed = re.findall(r"^(?:FAIL|ERROR): ([^\r\n]+)", combined, re.M)
        renderer = [json.loads(line) for line in combined.splitlines()
                    if line.startswith(("{\"width\":", "{\"decoded\":"))]
        return {"command": command, "exit_code": process.returncode,
                "status": "PASS" if process.returncode == 0 else "FAIL",
                "test_count": int(count[1]) if count else None,
                "failed_tests": failed, "typescript_locations": diagnostics, "renderer_evidence": renderer}
    except (OSError, subprocess.TimeoutExpired) as exc:
        return {"command": command, "status": "FAIL", "error_type": type(exc).__name__}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--report", type=Path)
    parser.add_argument("--media-catalog", type=Path, help="Explicit media catalog for a staged workspace transition")
    args = parser.parse_args()
    before = fingerprint(ROOT, args.media_catalog)
    checks = {}
    try:
        checks["static"] = static_checks()
    except (OSError, ValueError, KeyError) as exc:
        checks["static"] = {"status": "FAIL", "reason": str(exc)}
    python = [sys.executable, "-B", "-m", "unittest", "discover"]
    checks["kit_and_security"] = run(python + ["-s", "tests", "-v"])
    checks["distribution"] = run(python + ["-s", "distribution/tests", "-t", ".", "-v"])
    checks["growth"] = run([sys.executable, "-B", "tools/verify_growth_offline.py"])
    checks["renderer"] = run([sys.executable, "-B", "tools/verify_media_offline.py"])
    tsc = shutil.which("tsc.cmd") or shutil.which("tsc")
    checks["typescript"] = run([tsc, "--noEmit", "--pretty", "false", "-p", "tsconfig.json"]) if tsc else {"status": "BLOCKED", "reason": "Local TypeScript compiler missing"}
    after = fingerprint(ROOT, args.media_catalog)
    report = {"status": "PASS" if before == after and all(v["status"] == "PASS" for v in checks.values()) else "FAIL",
              "before": before, "after": after, "unchanged": before == after, "checks": checks,
              "excluded_dirs": sorted(EXCLUDED_DIRS), "excluded_suffixes": sorted(EXCLUDED_SUFFIXES),
              "additional_exclusions": "Sensitive filenames, raw guard log, reparse paths and parent workspace",
              "media_validation": "Required catalog paths and generated production media identity, size and timestamps are checked per pass. Source contents are still SHA-256 hashed."}
    payload = json.dumps(report, indent=2)
    if args.report:
        with args.report.open("x", encoding="utf-8") as stream:
            stream.write(payload + "\n")
    print(payload)
    return report["status"] != "PASS"


if __name__ == "__main__":
    raise SystemExit(main())
