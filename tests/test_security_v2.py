"""Security, Secret Hygiene, and Animation Lock Integrity Tests (V2)."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent


def test_no_tracked_secrets_or_private_keys() -> None:
    pattern = re.compile(
        r"(sk-[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z\-_]{35}|-----BEGIN (?:RSA|EC|OPENSSH) PRIVATE KEY-----)"
    )
    tracked = subprocess.run(
        ["git", "ls-files"],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=True,
    ).stdout.splitlines()
    for rel in tracked:
        p = REPO_ROOT / rel
        if p.is_file() and p.suffix.lower() in {".py", ".ts", ".js", ".mjs", ".json", ".md", ".yml", ".sh", ".env", ".example"}:
            text = p.read_text(encoding="utf-8", errors="ignore")
            assert not pattern.search(text), f"Potential secret found in tracked file: {rel}"


def test_gitignore_blocks_sensitive_and_heavy_artifacts() -> None:
    gi = (REPO_ROOT / ".gitignore").read_text(encoding="utf-8")
    for required in (".env", ".venv/", "node_modules/", ".pk-cache/", "renders/", "*.pem", "*.key"):
        assert required in gi, f".gitignore missing {required}"


def test_animation_lock_integrity() -> None:
    proc = subprocess.run(
        [sys.executable, str(REPO_ROOT / "tools" / "verify_animation_lock.py")],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    assert proc.returncode == 0, proc.stderr or proc.stdout
    assert "ANIMATION_LOCK_VERIFIED: 143 files unchanged" in proc.stdout


def test_audio_licenses_manifest_valid() -> None:
    manifest = json.loads((REPO_ROOT / "audio" / "sound_design" / "license_manifest.json").read_text(encoding="utf-8"))
    records = manifest.get("records", {})
    assert len(records) > 0
    for rec in records.values():
        assert rec.get("commercial_approved") is True, f"Unapproved audio asset: {rec}"
