"""Authoritative Animation Lock verifier for upcoming PramaanKatha videos.
Verifies that d:/Video maker/reel/src/renderer and assets/characters
match the locked SHA-256 manifest in ANIMATION_LOCK.json.
"""
import hashlib
import json
import sys
from pathlib import Path

REEL_ROOT = Path(__file__).resolve().parents[1]
LOCK_PATH = REEL_ROOT / "ANIMATION_LOCK.json"
KIT_PATH = Path(r"D:\AI Reel\PramaanKatha_Visual_Retention_Kit_V2")


def main() -> int:
    if not LOCK_PATH.exists():
        print(f"BLOCKED: Missing animation lock manifest: {LOCK_PATH}", file=sys.stderr)
        return 2

    sys.path.insert(0, str(KIT_PATH))
    import pk

    lock_doc = json.loads(LOCK_PATH.read_text(encoding="utf-8"))
    manifest = lock_doc.get("manifest")
    expected_sha = lock_doc.get("manifest_sha256")
    if not manifest or not expected_sha:
        print("BLOCKED: Invalid ANIMATION_LOCK.json structure.", file=sys.stderr)
        return 2

    actual_sha = pk.canonical(manifest)
    if actual_sha != expected_sha:
        print(
            f"BLOCKED: ANIMATION_LOCK.json manifest_sha256 mismatch! expected={expected_sha}, actual={actual_sha}",
            file=sys.stderr,
        )
        return 2

    try:
        pk.verify(REEL_ROOT, manifest)
    except ValueError as exc:
        print(f"BLOCKED: Locked animation files changed: {exc}", file=sys.stderr)
        return 2

    print(
        f"ANIMATION_LOCK_VERIFIED: {len(manifest['files'])} files unchanged "
        f"(paths={manifest['paths']}, manifest_sha256={actual_sha})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
