"""Gate new PramaanKatha creative requests on the two canonical workbook reads."""
import argparse
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import sys
from uuid import uuid4

from pk_sync import CONFIG, fetch, validate
from validate_learning import ACCOUNT, BRAND, SOURCE, WORKBOOK, compare_observations, require, timestamp


CREATIVE = re.compile(
    r"\b(?:new|next|today(?:'s)?)\b.{0,55}\b(?:script|idea|story|reel|video|content)\b"
    r"|\b(?:give|create|generate|make|write|find|suggest|plan|produce)\b.{0,48}\b(?:script|viral idea|story|reel|video|content)\b"
    r"|(?:नई|नया|अगली|अगला|आज की|आज का).{0,45}(?:स्क्रिप्ट|कथा|कहानी|रील|वीडियो)", re.I
)
EXPERIMENT = re.compile(r"\b(?:creative experiment|experimental (?:script|video|reel|story|idea)|बिना.{0,24}प्रयोग)\b", re.I)
DENIED_EXPERIMENT = re.compile(r"\b(?:no|not|never|without)\b.{0,30}\b(?:creative experiment|experiment(?:al)?)\b", re.I)
REVIEW_ONLY = re.compile(r"^\s*(?:review|revise|edit|correct|fix|audit|verify|translate)\b", re.I)


def route(request):
    if not REVIEW_ONLY.search(request):
        return bool(CREATIVE.search(request))
    return any(CREATIVE.search(clause) and not REVIEW_ONLY.search(clause)
               for clause in re.split(r"[.!?]|\b(?:and then|then|and)\b", request, flags=re.I))


def checksum(data):
    return hashlib.sha256(json.dumps(data, sort_keys=True, ensure_ascii=False, separators=(",", ":"),
                                     allow_nan=False).encode("utf-8")).hexdigest()


def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def save_json(path, data):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(f".{path.name}.{uuid4().hex}.tmp")
    try:
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        os.replace(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


def records(doc, name):
    header, *rows = doc["tabs"][name]
    return [dict(zip(header, row)) for row in rows if row and row[0]]


def report(doc, now):
    wb = validate(doc, now)
    analytics = doc.get("learning_analytics") or {}
    health = analytics.get("analytics") or {}
    require(health.get("workbook_id") == WORKBOOK and health.get("source") == SOURCE and health.get("account") == ACCOUNT,
            "Production analytics workbook or exact account is missing")
    require(health.get("health") == "Healthy" and health.get("truncated") is False, "Production analytics health is incomplete")
    fetched, complete = timestamp(health.get("fetched_at")), timestamp(health.get("completed_at"))
    require(0 <= (now - fetched).total_seconds() <= 24 * 3600, "Production analytics retrieval is stale or future-dated")
    require(0 <= (now - complete).total_seconds() <= 48 * 3600 and complete <= fetched, "Production analytics data is stale or future-dated")
    observations = analytics.get("prior_observations", [])
    require(observations, "No verified PramaanKatha media observations in production analytics")
    matched = compare_observations(observations)
    ideas = [r for r in records(doc, "Trial Reel Ideas") if r.get("Status") in ("Research", "Ready")
             and r.get("Concept") and str(r.get("Source URL", "")).startswith("https://")]
    competitor = [r for r in records(doc, "Viral Reels") if r.get("Evidence status", "").strip().lower() == "verified"
                  and str(r.get("Post URL", "")).startswith("https://")]
    learning = records(doc, "Learning Memory")
    metrics = [r for r in observations if r["metrics"]["views"] is not None]
    dated = sorted(metrics, key=lambda r: (-r["metrics"]["views"], r["media_id"]))
    trial = records(doc, "Trial Performance")
    cohort_counts = {}
    for r in matched:
        key = str(r["window_hours"])
        cohort_counts[key] = cohort_counts.get(key, 0) + 1
    blocks = []
    if not wb["snapshot_fresh"]:
        blocks.append("Story Intelligence retrieval exceeds the configured freshness limit")
    if not wb["report_fresh"]:
        blocks.append("No verified Story Intelligence report dated today or yesterday in IST")
    if not ideas:
        blocks.append("No source-linked Research or Ready idea in Story Intelligence")
    return {
        "brand": BRAND, "account": ACCOUNT, "research_workbook": CONFIG["spreadsheet_id"],
        "research_retrieved_at": doc["fetched_at"], "latest_verified_research_date": wb["latest_verified_report_date"],
        "analytics": health, "analytics_rows": len(observations), "trial_rows": len(trial),
        "candidate_rows": ideas, "verified_competitor_records": competitor, "learning_records": learning,
        "matched_window_counts": cohort_counts, "matched_media_ids": [r["media_id"] for r in matched],
        "metric_coverage": {
            field: sum(r["metrics"][field] is not None for r in observations)
            for field in observations[0]["metrics"]
        },
        "metadata_coverage": {
            field: sum(r.get(field) is not None for r in observations)
            for field in ("likes", "comments", "duration_seconds", "published_at", "ingested_at")
        },
        "descriptive_view_extremes": {"high": dated[:3], "low": dated[-3:]},
        "limitations": ["All-time observed views are descriptive when publication time or matched age is absent.",
                        "Blank metrics and exact scene retention are unavailable evidence."],
        "blockers": blocks,
    }


def nonempty(obj, field):
    value = obj.get(field)
    require(isinstance(value, str) and value.strip(), f"Missing decision field: {field}")
    return value


def authorize(request, doc, decision, now):
    require(route(request), "Request did not activate new PK creative preflight")
    experimental = bool(EXPERIMENT.search(request) and not DENIED_EXPERIMENT.search(request))
    try:
        source = report(doc, now)
    except (ValueError, TypeError, KeyError, AttributeError) as error:
        if not experimental:
            raise
        source = {"brand": BRAND, "account": ACCOUNT, "blockers": [str(error)]}
    if source["blockers"] and not experimental:
        raise ValueError("; ".join(source["blockers"]))
    missing_evidence = bool(source["blockers"])
    idea = nonempty(decision, "idea_id")
    require(idea.startswith("PK|") and idea[3:].strip(), "Selected idea must be PK-scoped")
    candidates = {row["Idea ID"]: row for row in source.get("candidate_rows", [])}
    require(idea in candidates or experimental and missing_evidence,
            "Selected idea is not supported by the verified research candidates")
    for field in ("selection_rationale", "duration_rationale", "creative_hypothesis", "scripture_locator"):
        nonempty(decision, field)
    require(nonempty(decision, "scripture_url").startswith("https://"), "Scripture reference must be a verified HTTPS source")
    seconds = decision.get("duration_seconds")
    require(type(seconds) in (int, float) and 0 < seconds <= 900, "A valid story-specific duration estimate is required")
    for field, known in {
        "performance_ids": {r["media_id"] for r in doc.get("learning_analytics", {}).get("prior_observations", [])}
                           if not missing_evidence else set(),
        "learning_ids": {r["Learning key"] for r in source.get("learning_records", [])},
        "competitor_ids": {r["Snapshot key"] for r in source.get("verified_competitor_records", [])},
    }.items():
        picked = decision.get(field)
        require(isinstance(picked, list) and all(isinstance(k, str) and k in known for k in picked), f"Unknown {field}")
        if known and field != "competitor_ids":
            require(picked, f"Record supporting {field}")
    mode = "explicit_experiment_missing_current_evidence" if missing_evidence else "intelligence_verified"
    result = {"version": 1, "mode": mode, "issued_at": now.isoformat(), "brand": BRAND, "account": ACCOUNT,
              "request": request, "source": source, "decision": decision, "snapshot_checksum": checksum(doc)}
    return {**result, "evidence_checksum": checksum(result)}


def verify_receipt(receipt, doc, now=None, request=None):
    now = now or datetime.now(timezone.utc)
    issued = timestamp(receipt.get("issued_at"))
    require(request is None or request == receipt.get("request"), "Intelligence evidence belongs to a different request")
    require(0 <= (now - issued).total_seconds() <= 24 * 3600, "Intelligence receipt expired or future-dated")
    require(receipt == authorize(receipt.get("request", ""), doc, receipt.get("decision", {}), issued),
            "Intelligence evidence or source checksum mismatch")
    if receipt["mode"] == "intelligence_verified":
        current = report(doc, now)
        require(not current["blockers"], "; ".join(current["blockers"]))
    return receipt


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("preflight", "authorize", "verify"))
    parser.add_argument("--request")
    parser.add_argument("--input", type=Path, help="Canonical validated snapshot with normalized exact-PK analytics")
    parser.add_argument("--snapshot-out", type=Path)
    parser.add_argument("--decision", type=Path)
    parser.add_argument("--receipt", type=Path)
    args = parser.parse_args()
    try:
        now = datetime.now(timezone.utc)
        if args.action == "preflight":
            if not args.request or not route(args.request):
                print(json.dumps({"status": "NOT_APPLICABLE"}))
                return 0
            doc = read_json(args.input) if args.input else fetch(require_analytics=True)
            result = report(doc, datetime.now(timezone.utc))  # capture time may follow the first call to now()
            if args.snapshot_out:
                save_json(args.snapshot_out, doc)
            status = "BLOCKED" if result["blockers"] else "SELECTION_REQUIRED"
            output = {"status": status, **result}
            print(json.dumps(output, ensure_ascii=True, indent=2))
            return 2 if result["blockers"] else 0
        require(args.input and args.receipt, "Gate requires --input and --receipt")
        doc = read_json(args.input)
        if args.action == "authorize":
            require(args.request and args.decision, "Selection requires --request and --decision")
            result = authorize(args.request, doc, read_json(args.decision), now)
            save_json(args.receipt, result)
        else:
            result = verify_receipt(read_json(args.receipt), doc, now, args.request)
        print(json.dumps({"status": "PASS", "mode": result["mode"], "idea_id": result["decision"]["idea_id"],
                          "evidence_checksum": result["evidence_checksum"]}, ensure_ascii=True))
        return 0
    except (OSError, ValueError, TypeError, KeyError, AttributeError) as error:
        print(json.dumps({"status": "BLOCKED", "reason": str(error)}, ensure_ascii=True))
        return 2


if __name__ == "__main__":
    sys.exit(main())
