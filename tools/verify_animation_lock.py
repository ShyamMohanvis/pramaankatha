"""Authoritative Animation Lock verifier for upcoming PramaanKatha videos.
Self-contained cross-platform verifier for src/renderer and assets/characters
against ANIMATION_LOCK.json.
"""
from __future__ import annotations

import hashlib
import json
import sys
from pathlib import Path

REEL_ROOT = Path(__file__).resolve().parents[1]
LOCK_PATH = REEL_ROOT / "ANIMATION_LOCK.json"


def canonical_sha256(obj: object) -> str:
    payload = json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    return hashlib.sha256(payload).hexdigest()


def verify_files(root: Path, manifest: dict) -> None:
    files = manifest.get("files", {})
    for rel, expected in files.items():
        target = root / rel
        if not target.is_file():
            raise ValueError(f"Missing locked file: {rel}")
        raw = target.read_bytes()
        actual = hashlib.sha256(raw).hexdigest()
        if actual != expected and b"\r\n" not in raw:
            crlf_hash = hashlib.sha256(raw.replace(b"\n", b"\r\n")).hexdigest()
            if crlf_hash == expected:
                actual = crlf_hash
        if actual != expected:
            raise ValueError(f"Modified locked file: {rel} (expected {expected}, got {actual})")


def main() -> int:
    if not LOCK_PATH.exists():
        print(f"BLOCKED: Missing animation lock manifest: {LOCK_PATH}", file=sys.stderr)
        return 2

    lock_doc = json.loads(LOCK_PATH.read_text(encoding="utf-8"))
    manifest = lock_doc.get("manifest")
    expected_sha = lock_doc.get("manifest_sha256")
    if not manifest or not expected_sha:
        print("BLOCKED: Invalid ANIMATION_LOCK.json structure.", file=sys.stderr)
        return 2

    actual_sha = canonical_sha256(manifest)
    if actual_sha != expected_sha:
        print(
            f"BLOCKED: ANIMATION_LOCK.json manifest_sha256 mismatch! expected={expected_sha}, actual={actual_sha}",
            file=sys.stderr,
        )
        return 2

    try:
        verify_files(REEL_ROOT, manifest)
    except ValueError as exc:
        print(f"BLOCKED: {exc}", file=sys.stderr)
        return 2

    count = len(manifest.get("files", {}))
    print(f"ANIMATION_LOCK_VERIFIED: {count} files unchanged (paths={manifest.get('paths')}, manifest_sha256={expected_sha})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
