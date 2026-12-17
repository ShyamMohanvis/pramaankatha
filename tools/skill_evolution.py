"""Stage evidence-backed skill additions and install an exact, explicitly reviewed proposal."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
from contextlib import contextmanager

try:
    from .pramaankatha_learning import records, safe_path, tree_hash
    from .pramaankatha_mirror import contents, replace_bytes
except ImportError:
    from pramaankatha_learning import records, safe_path, tree_hash
    from pramaankatha_mirror import contents, replace_bytes

ROOT = Path(__file__).resolve().parents[1]
LOCK = "review/skill-learning/MIRROR_ALLOWLIST.json"
SCOPED = {"pramaankatha-visual-qa", "pramaankatha-release-gate", "pramaankatha-reference-motion"}
FILES = ("SKILL.md", "references/evals.md")
PROTECTED = ("review/skill-learning/OPERATING_CONTRACT.md", "AGENTS.md", "CLAUDE.md")


def sha(data):
    return hashlib.sha256(data).hexdigest()


def encode(value):
    return (json.dumps(value, indent=2, ensure_ascii=False, sort_keys=True) + "\n").encode()


def package(root, name):
    canonical = ".agents/skills/" + name
    mirror = ".claude/skills/" + name
    files = contents(root, canonical)
    if set(files) != set(FILES) or contents(root, mirror) != files:
        raise ValueError("Package or generated mirror differs from the expected layout")
    return {rel: safe_path(root, Path(canonical) / rel).read_bytes() for rel in FILES}


def stage(root, name, additions, evidence_paths, cases, output):
    if name not in SCOPED or set(additions) != set(FILES) or not evidence_paths:
        raise ValueError("Proposal is outside the supported skill scope")
    if set(cases) != {"positive", "negative", "holdout"} or not all(cases.values()):
        raise ValueError("Positive, negative and holdout cases are required")
    source = package(root, name)
    version = tree_hash(root, name)
    lock = json.loads(safe_path(root, LOCK).read_bytes())
    if lock["versions"].get(name) != version:
        raise ValueError("Canonical lock is stale")
    evidence = {key: sha(safe_path(root, key).read_bytes()) for key in evidence_paths}
    if any(not isinstance(additions[rel], str) or not additions[rel].strip() for rel in FILES):
        raise ValueError("Both additions must contain text")
    with tempfile.TemporaryDirectory(prefix="pk-skill-stage-") as directory:
        sandbox = Path(directory).resolve()
        for key, data in source.items():
            target = sandbox / ".agents/skills" / name / key
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data + ("\n" + additions[key].strip() + "\n").encode())
        proposal = {"skill": name, "status": "PROPOSED", "previous": version,
                    "candidate": tree_hash(sandbox, name), "additions": additions,
                    "evidence": evidence, "cases": cases}
    with output.open("xb") as file:
        file.write(encode(proposal))
    return proposal


@contextmanager
def transaction_locks(root):
    locks = [safe_path(root, "review/skill-learning/.mirror-writer"),
             safe_path(root, "review/skill-learning/events/.writer")]
    held = []
    try:
        for lock in locks:
            lock.parent.mkdir(parents=True, exist_ok=True)
            lock.mkdir()
            held.append(lock)
        yield
    finally:
        for lock in reversed(held):
            lock.rmdir()


def apply_reviewed(root, proposal_path, review_path, verify):
    proposal_bytes = proposal_path.read_bytes()
    proposal, review = json.loads(proposal_bytes), json.loads(review_path.read_bytes())
    approval_reference = review.get("owner_approval_reference")
    if (review.get("decision") != "APPROVED" or review.get("proposal_sha256") != sha(proposal_bytes)
            or not isinstance(approval_reference, str) or not approval_reference.strip()):
        raise PermissionError("Exact owner review is required")
    name = proposal.get("skill")
    if name not in SCOPED or proposal.get("status") != "PROPOSED":
        raise ValueError("Unsupported skill proposal")
    with transaction_locks(root):
        for path, digest in proposal["evidence"].items():
            if sha(safe_path(root, path).read_bytes()) != digest:
                raise ValueError("Evidence changed after proposal")
        if not proposal["evidence"] or set(proposal["cases"]) != {"positive", "negative", "holdout"} or not all(proposal["cases"].values()):
            raise ValueError("Evidence and evaluation cases are required")
        source = package(root, name)
        lock_path = safe_path(root, LOCK)
        lock_bytes = lock_path.read_bytes()
        lock = json.loads(lock_bytes)
        if tree_hash(root, name) != proposal["previous"] or lock["versions"].get(name) != proposal["previous"]:
            raise ValueError("Reviewed preimage is stale")
        if set(proposal["additions"]) != set(FILES):
            raise ValueError("Unexpected package addition")
        candidate = {rel: source[rel] + ("\n" + proposal["additions"][rel].strip() + "\n").encode() for rel in FILES}
        guarded = {safe_path(root, rel): sha(safe_path(root, rel).read_bytes()) for rel in PROTECTED}
        prior_lessons = [r["seq"] for r in records(root) if r["skill"] == name and r["version"] == proposal["previous"]]
        journal = safe_path(root, "review/cross-agent/skill-evolution/history/" + sha(proposal_bytes))
        journal.mkdir(parents=True)
        changes = {}
        for base in (".agents", ".claude"):
            for rel in FILES:
                key = Path(base) / "skills" / name / rel
                changes[key.as_posix()] = (source[rel], candidate[rel])
        lock["versions"][name] = proposal["candidate"]
        changes[LOCK] = (lock_bytes, encode(lock))
        for rel, (before, _) in changes.items():
            snapshot = journal / "before" / rel
            snapshot.parent.mkdir(parents=True, exist_ok=True)
            snapshot.write_bytes(before)
        (journal / "proposal.json").write_bytes(proposal_bytes)
        status = {"status": "IN_PROGRESS", "previous": proposal["previous"], "candidate": proposal["candidate"],
                  "review": review, "historical_lessons_requiring_revalidation": prior_lessons}
        (journal / "result.json").write_bytes(encode(status))
        updated = []
        try:
            for rel, (before, after) in changes.items():
                target = safe_path(root, rel)
                if target.read_bytes() != before:
                    raise ValueError("Preimage changed during apply")
                replace_bytes(target, after)
                updated.append(rel)
            if tree_hash(root, name) != proposal["candidate"] or package(root, name) != candidate:
                raise ValueError("Candidate or mirror hash mismatch")
            status["verification"] = verify(root, journal)
            if (any(sha(path.read_bytes()) != expected for path, expected in guarded.items())
                    or any(safe_path(root, rel).read_bytes() != after for rel, (_, after) in changes.items())):
                raise ValueError("Files changed during verification")
        except BaseException:
            conflicts = []
            for rel in reversed(updated):
                before, after = changes[rel]
                try:
                    target = safe_path(root, rel)
                    if target.read_bytes() != after:
                        conflicts.append(rel)
                        continue
                    replace_bytes(target, before)
                except (OSError, ValueError):
                    conflicts.append(rel)
            status.update(status="ROLLBACK_CONFLICT" if conflicts else "ROLLED_BACK", conflicts=conflicts)
            (journal / "result.json").write_bytes(encode(status))
            raise
        status["status"] = "APPLIED"
        (journal / "result.json").write_bytes(encode(status))
        return status


def verify_twice(root, journal):
    reports = []
    for index in (1, 2):
        report = journal / f"verification-{index}.json"
        subprocess.run([sys.executable, "-B", str(root / "tools/verify_cross_agent.py"),
                        "--report", str(report)], cwd=root, capture_output=True, check=True, timeout=1200)
        result = json.loads(report.read_bytes())
        if result["status"] != "PASS" or result["before"] != result["after"]:
            raise ValueError("Verification failed")
        reports.append(result["after"])
    if reports[0] != reports[1]:
        raise ValueError("Verification fingerprints differ")
    return reports[0]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    draft = sub.add_parser("stage")
    draft.add_argument("spec", type=Path)
    draft.add_argument("output", type=Path)
    apply = sub.add_parser("apply-reviewed", help="Owner-operated explicit application of a reviewed digest")
    apply.add_argument("proposal", type=Path)
    apply.add_argument("owner_review", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "stage":
            result = stage(ROOT, output=args.output, **json.loads(args.spec.read_bytes()))
        else:
            result = apply_reviewed(ROOT, args.proposal, args.owner_review, verify_twice)
    except (OSError, ValueError, KeyError, subprocess.SubprocessError) as error:
        parser.exit(1, f"Blocked: {error}\n")
    print(encode(result).decode())


if __name__ == "__main__":
    main()
