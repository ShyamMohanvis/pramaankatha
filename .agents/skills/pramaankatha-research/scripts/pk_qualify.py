"""Validate PK research qualification and independently confirm owner-set Ready status."""
import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys

from pk_intelligence import checksum, nonempty, read_json, records, save_json, verify_receipt
from validate_learning import require


CHECKS = ("scripture", "story_history", "originality", "visual_feasibility",
          "asset_availability", "adaptive_duration", "performance_evidence")


def idea_row(doc, idea):
    rows = [row for row in records(doc, "Trial Reel Ideas") if row["Idea ID"] == idea]
    require(len(rows) == 1 and rows[0].get("Status") in ("Research", "Ready"), "Expected one eligible PK idea")
    return rows[0]


def fingerprint(row):
    return checksum({field: row.get(field) for field in ("Idea ID", "Date", "Concept", "Source URL", "Origin")})


def qualification(idea, doc, gate, findings):
    verified = verify_receipt(gate, doc)
    require(verified["mode"] == "intelligence_verified" and verified["decision"]["idea_id"] == idea,
            "Qualification requires verified intelligence for this exact idea")
    row = idea_row(doc, idea)
    require(set(findings) == set(CHECKS), "Qualification checks are missing or unknown")
    for name, record in findings.items():
        require(isinstance(record, dict) and record.get("result") in ("PASS", "LIMITED") and
                (record.get("result") == "PASS" or name == "performance_evidence"), f"{name} has an unresolved blocker")
        nonempty(record, "evidence")
        nonempty(record, "finding")
    chosen = verified["decision"]
    require(findings["scripture"].get("url") == chosen["scripture_url"] and
            findings["scripture"].get("locator") == chosen["scripture_locator"], "Scripture references disagree with preflight")
    require(findings["adaptive_duration"].get("seconds") == chosen["duration_seconds"],
            "Duration decision disagrees with preflight")
    require(findings["performance_evidence"].get("ids") == chosen["performance_ids"],
            "Performance evidence differs from preflight")
    if not verified["source"]["matched_window_counts"]:
        require(findings["performance_evidence"]["result"] == "LIMITED",
                "Unmatched performance evidence must be marked LIMITED")
    proof = {"brand":"PK","idea_id":idea,"state":"QUALIFIED_AWAITING_OWNER","candidate_checksum":fingerprint(row),
             "intelligence_checksum":verified["evidence_checksum"],"checks":findings,
             "created_at":datetime.now(timezone.utc).isoformat()}
    return proof | {"qualification_checksum":checksum(proof)}


def verify_ready(proof, doc, gate, owner_reference):
    require(isinstance(owner_reference, str) and owner_reference.strip(), "Explicit owner approval reference required")
    body = {k: v for k, v in proof.items() if k != "qualification_checksum"}
    require(proof.get("qualification_checksum") == checksum(body) and body.get("brand") == "PK"
            and body.get("state") == "QUALIFIED_AWAITING_OWNER" and set(body.get("checks", {})) == set(CHECKS),
            "Invalid or changed qualification receipt")
    row = idea_row(doc, proof["idea_id"])
    require(row.get("Status") == "Ready", "Owner has not set the exact workbook row to Ready")
    require(fingerprint(row) == proof["candidate_checksum"], "Candidate changed since qualification")
    require(gate.get("decision", {}).get("idea_id") == proof["idea_id"], "Ready qualification points to another idea")
    fresh = qualification(proof["idea_id"], doc, gate, body["checks"])
    return {"status":"READY_VERIFIED","idea_id":proof["idea_id"],
            "qualification_checksum":proof["qualification_checksum"],"current_intelligence_checksum":fresh["intelligence_checksum"]}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("action", choices=("qualify","verify-ready"))
    p.add_argument("--snapshot", type=Path, required=True)
    p.add_argument("--intelligence", type=Path, required=True)
    p.add_argument("--qualification", type=Path, required=True)
    p.add_argument("--checklist", type=Path)
    p.add_argument("--idea")
    p.add_argument("--owner-approval")
    args = p.parse_args()
    try:
        doc, gate = read_json(args.snapshot), read_json(args.intelligence)
        if args.action == "qualify":
            require(args.checklist and re.fullmatch(r"PK\|\S+", args.idea or ""), "Provide the exact idea and checklist")
            proof = qualification(args.idea, doc, gate, read_json(args.checklist))
            save_json(args.qualification, proof)
            result = {"status":proof["state"],"idea_id":args.idea,"qualification_checksum":proof["qualification_checksum"]}
        else:
            result = verify_ready(read_json(args.qualification), doc, gate, args.owner_approval)
        print(json.dumps(result))
        return 0
    except (ValueError, KeyError, OSError, TypeError) as error:
        print(json.dumps({"status":"BLOCKED","reason":str(error)}))
        return 2


if __name__ == "__main__":
    sys.exit(main())
