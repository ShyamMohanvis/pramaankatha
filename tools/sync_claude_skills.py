"""Check locked skill packages and install only absent Claude mirrors."""
import argparse
import json
import os
from pathlib import Path
import shutil
import tempfile

from pramaankatha_learning import NAME, safe_path, tree_hash
from pramaankatha_mirror import contents

ROOT = Path(__file__).resolve().parents[1]
LOCK = "review/skill-learning/MIRROR_ALLOWLIST.json"


def synchronize(root, apply=False):
    versions = json.loads(safe_path(root, LOCK).read_text(encoding="utf-8"))["versions"]
    if len(versions) != 9 or any(not NAME.fullmatch(name) or not name.startswith("pramaankatha-") for name in versions):
        raise ValueError("Expected nine explicitly locked PramaanKatha packages")
    missing = {}
    for name, version in sorted(versions.items()):
        if tree_hash(root, name) != version:
            raise ValueError(f"Canonical drift: {name}")
        source = f".agents/skills/{name}"
        expected = contents(root, source)
        if set(expected) != {"SKILL.md", "references/evals.md"}:
            raise ValueError(f"Required package resources differ: {name}")
        target = f".claude/skills/{name}"
        if not safe_path(root, target).exists():
            missing[name] = expected
        elif contents(root, target) != expected:
            raise ValueError(f"Existing mirror drift: {name}")
    if not missing or not apply:
        return {"packages": len(versions), "missing": sorted(missing), "created": []}

    parent = safe_path(root, ".claude/skills")
    parent.mkdir(parents=True, exist_ok=True)
    lock = safe_path(root, "review/skill-learning/.mirror-writer")
    lock.mkdir()
    written = []
    try:
        with tempfile.TemporaryDirectory(prefix=".pk-sync-", dir=parent) as temporary:
            stage = Path(temporary)
            for name, expected in missing.items():
                shutil.copytree(safe_path(root, f".agents/skills/{name}"), stage / name)
                if contents(root, (stage / name).relative_to(root)) != expected:
                    raise ValueError(f"Staged mirror mismatch: {name}")
            try:
                for name in missing:
                    target = safe_path(root, f".claude/skills/{name}")
                    if target.exists() or tree_hash(root, name) != versions[name]:
                        raise ValueError(f"Concurrent change: {name}")
                    os.rename(stage / name, target)  # Windows refuses existing destinations.
                    written.append(name)
                synchronize(root)
            except Exception:
                for name in reversed(written):
                    target = safe_path(root, f".claude/skills/{name}")
                    if contents(root, target.relative_to(root)) == missing[name]:
                        os.rename(target, stage / name)
                raise
    finally:
        lock.rmdir()
    return {"packages": len(versions), "missing": [], "created": written}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="Install absent packages only")
    try:
        result = synchronize(ROOT, parser.parse_args().apply)
    except (OSError, ValueError, KeyError) as exc:
        parser.exit(1, f"BLOCKED: {exc}\n")
    print(json.dumps(result, indent=2))
    raise SystemExit(bool(result["missing"]))
