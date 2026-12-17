"""Read existing exact-account Meta metadata and match checksum-verified local masters."""
import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import subprocess
from statistics import median
import sys
from urllib.parse import urlsplit

from pk_intelligence import save_json, read_json
from validate_learning import ACCOUNT, media_id, timestamp


ROOT = Path(__file__).resolve().parents[4]
CACHE = ROOT / ".pk-workflow" / "pk_media_metadata.json"
MEDIA_SOURCE = "meta_insights_pramaankatha"
LEDGER = ROOT / "distribution" / "history" / "distribution_ledger.json"


def shortcode(url):
    if not isinstance(url, str):
        return None
    parsed = urlsplit(url)
    if parsed.scheme == "https" and parsed.hostname in {"www.instagram.com", "instagram.com"}:
        match = re.fullmatch(r"/(?:reel|p)/([\w-]{5,25})/?", parsed.path)
        if match:
            return match[1]
    return None


def normalized_time(value):
    try:
        return timestamp(value).astimezone(timezone.utc).isoformat()
    except ValueError:
        return None


def eligible_ledger(ledger):
    result = {}
    rows = ledger.get("entries", [])
    for r in rows:
        if (r.get("platform") != "instagram_reels" or r.get("account") != ACCOUNT
                or not str(r.get("status", "")).startswith("PUBLISHED")):
            continue
        code = shortcode(r.get("verified_url"))
        post = str(r.get("post_id") or "")
        if code and post and post != code and not media_id(post):
            continue
        keys = ([code] if code else []) + ([post] if post else [])
        for key in keys:
            result.setdefault(key, []).append(r)
    return result


def local_candidates(entry, root, inventory):
    episode = entry.get("production_id")
    asset = entry.get("video_file")
    if isinstance(asset, str):
        yield root / asset
    if not isinstance(episode, str) or not re.fullmatch(r"[a-zA-Z0-9_-]+", episode):
        return
    for row in inventory:
        if row.get("production_id") != episode:
            continue
        for kind in ("sound", "clean"):
            field = "sound_designed" if kind == "sound" else "clean"
            asset = row.get(f"master_video_{field}")
            if row.get(f"master_{kind}_sha256") == entry.get("video_sha256") and isinstance(asset, str):
                yield root / asset
    for base in ("renders", "productions"):
        directory = (root / base / episode).resolve()
        if directory.is_relative_to(root):
            yield from directory.glob("*.mp4")


def verified_duration(entry, root, inventory=()):
    digest = entry.get("video_sha256")
    if not re.fullmatch(r"[a-fA-F0-9]{64}", str(digest)):
        return None
    for target in dict.fromkeys(p.resolve() for p in local_candidates(entry,root,inventory)):
        if not target.is_relative_to(root) or not target.is_file() or target.suffix.lower() != ".mp4":
            continue
        try:
            with target.open("rb") as stream:
                if hashlib.file_digest(stream, "sha256").hexdigest() == digest.lower():
                    break
        except OSError:
            continue
    else:
        return None
    try:
        cmd = ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
               "stream=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(target)]
        duration = float(subprocess.check_output(cmd, timeout=15, text=True).strip())
    except (OSError, ValueError, subprocess.SubprocessError):
        return None
    return duration if 0 < duration <= 900 else None


def observation_windows(rows, media):
    """Use recorded collection age within ±2 hours without extrapolating counts."""
    windows = (24, 48, 72, 168)
    metrics = ("views", "reach", "shares", "saved", "ig_reels_avg_watch_time", "reels_skip_rate")
    picked = {}
    for row in rows:
        mid = row.get("dimension")
        if (row.get("account") != ACCOUNT or row.get("media_product_type") != "REELS" or
                row.get("insight_status") != "collected" or mid not in media):
            continue
        published = media[mid]["published_at"]
        observed = row.get("ingested_at")
        if not published or type(observed) not in (int, float):
            continue
        age = (observed - timestamp(published).timestamp()) / 3600
        window = min(windows, key=lambda h: abs(h - age))
        if abs(age - window) > 2:
            continue
        key = (window, mid)
        if key not in picked or abs(age - window) < abs(picked[key]["actual_hours"] - window):
            picked[key] = {"media_id":mid,"actual_hours":age,"observed_at":observed,
                           "duration_seconds":media[mid]["duration_seconds"],
                           **{field:row.get(field) for field in metrics}}
    summary = {}
    for window in windows:
        observations = [row for (hour,_),row in sorted(picked.items()) if hour == window]
        groups = {}
        for row in observations:
            seconds = row["duration_seconds"]
            if seconds is not None:
                band = "under_30" if seconds < 30 else "30_to_under_60" if seconds < 60 else "60_plus"
                groups.setdefault(band, []).append(row)
        comparisons = {}
        for band, peers in groups.items():
            if len(peers) < 3:
                continue
            comparisons[band] = {}
            for field in metrics:
                values = [item[field] for item in peers if type(item[field]) in (int,float) and item[field] >= 0]
                if len(values) >= 3:
                    comparisons[band][field] = {"n":len(values),"median":median(values)}
        summary[str(window)] = {"observations":observations,"duration_band_comparisons":comparisons}
    return summary


def build(snapshot, ledger, root=ROOT, inventory=()):
    if not snapshot.get("production_read") or snapshot.get("source_health", {}).get("status") != "healthy":
        raise ValueError("Exact-account Meta analytics source is not healthy")
    root = root.resolve()
    local = eligible_ledger(ledger)
    rows = {}
    for row in sorted(snapshot["rows"], key=lambda r: r.get("ingested_at") or 0, reverse=True):
        mid = row.get("dimension")
        if row.get("account") != ACCOUNT or row.get("media_product_type") != "REELS" or not media_id(mid) or mid in rows:
            continue
        published = normalized_time(row.get("published_at"))
        key = shortcode(row.get("permalink"))
        candidates = local.get(mid, []) + (local.get(key, []) if key and key != mid else [])
        unique = {r.get("ledger_key"): r for r in candidates if r.get("ledger_key")}
        match = next(iter(unique.values())) if len(unique) == 1 else None
        duration = verified_duration(match, root, inventory) if match else None
        rows[mid] = {
            "published_at": published, "publication_source": "Meta IG Media timestamp" if published else None,
            "duration_seconds": duration, "duration_source": "exact published ID or permalink and SHA-256-verified local master" if duration else None,
            "local_receipt": match["ledger_key"] if match else None,
        }
    return {"brand": "PK", "account": ACCOUNT, "source": MEDIA_SOURCE, "fetched_at": snapshot["fetched_at"], "media": rows,
            "historical_windows":observation_windows(snapshot["rows"],rows)}


def enrich(observations, now=None, cache=CACHE):
    now = now or datetime.now(timezone.utc)
    if not cache.is_file():
        return observations
    doc = read_json(cache)
    if (doc.get("brand"),doc.get("account"),doc.get("source")) != ("PK", ACCOUNT, MEDIA_SOURCE):
        raise ValueError("Wrong PK media metadata cache")
    if not 0 <= (now - timestamp(doc["fetched_at"])).total_seconds() <= 48 * 3600:
        return observations
    for row in observations:
        if row.get("account") != ACCOUNT:
            raise ValueError("Foreign analytics observation")
        item = doc["media"].get(row["media_id"], {})
        for field, origin in (("published_at","publication_source"), ("duration_seconds","duration_source")):
            if row.get(field) is None and item.get(field) is not None:
                row[field] = item[field]
                row[origin] = item[origin]
    return observations


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=CACHE)
    args = parser.parse_args()
    sys.path.insert(0, str(ROOT / "distribution" / "cloud"))
    from refresh_studio_sources import production_snapshot
    try:
        result = build(production_snapshot(), read_json(LEDGER),
                       inventory=read_json(ROOT / "distribution/batch_001/production_inventory.json"))
        save_json(args.output,result)
        print(json.dumps({"account":ACCOUNT,"media":len(result["media"]),
            "publication_timestamps":sum(bool(x["published_at"]) for x in result["media"].values()),
            "exact_receipt_matches":sum(bool(x["local_receipt"]) for x in result["media"].values()),
            "probe_verified_durations":sum(x["duration_seconds"] is not None for x in result["media"].values()),
            "matched_windows":{k:len(v["observations"]) for k,v in result["historical_windows"].items()},
            "comparable_duration_bands":{k:list(v["duration_band_comparisons"]) for k,v in result["historical_windows"].items()}}))
    except (ValueError, OSError, subprocess.SubprocessError) as error:
        print(f"PK metadata read blocked: {type(error).__name__}",file=sys.stderr)
        raise SystemExit(2)
