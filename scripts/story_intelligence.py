#!/usr/bin/env python3
"""Source-grounded Mythological Story Intelligence Database (V2)."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sqlite3
from pathlib import Path
from typing import Any

import sys
REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.story_corpus_seed import VERIFIED_CORPUS

DEFAULT_DB = REPO_ROOT / "intelligence" / "story_intelligence.sqlite"

EPISTEMIC_TYPES = (
    "textual",
    "regional",
    "later_retelling",
    "creative_interpretation",
    "unverified",
)

STOPWORDS = {"the", "a", "an", "of", "and", "in", "to", "on", "for", "with", "his", "her", "from", "by"}


def _normalize_topic(text: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]", " ", text.lower())).strip()


def _content_tokens(text: str) -> set[str]:
    return {t for t in _normalize_topic(text).split() if t and t not in STOPWORDS}


def semantic_similarity(title_a: str, title_b: str) -> float:
    ta, tb = _content_tokens(title_a), _content_tokens(title_b)
    if not ta or not tb:
        return 0.0
    return len(ta & tb) / len(ta | tb)


def init_db(db_path: Path = DEFAULT_DB) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(db_path))
    conn.row_factory = sqlite3.Row
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS stories (
            story_id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            topic_hash TEXT NOT NULL,
            tradition TEXT NOT NULL,
            chronology TEXT NOT NULL DEFAULT '',
            characters_json TEXT NOT NULL,
            relationships_json TEXT NOT NULL,
            emotional_themes_json TEXT NOT NULL,
            navarasa TEXT NOT NULL DEFAULT 'Shanta',
            moral_significance TEXT NOT NULL DEFAULT '',
            regional_variations TEXT NOT NULL DEFAULT '',
            narrative_conflicts TEXT NOT NULL DEFAULT '',
            visual_opportunities TEXT NOT NULL DEFAULT '',
            narrative_arc TEXT NOT NULL,
            hook_opportunity TEXT NOT NULL,
            cta_keyword TEXT NOT NULL DEFAULT 'KATHA',
            status TEXT NOT NULL DEFAULT 'planned'
        )
        """
    )
    # Migrate V1 databases missing V2 columns cleanly
    existing_cols = {r["name"] for r in conn.execute("PRAGMA table_info(stories)").fetchall()}
    v2_cols = {
        "chronology": "TEXT NOT NULL DEFAULT ''",
        "navarasa": "TEXT NOT NULL DEFAULT 'Shanta'",
        "moral_significance": "TEXT NOT NULL DEFAULT ''",
        "regional_variations": "TEXT NOT NULL DEFAULT ''",
        "narrative_conflicts": "TEXT NOT NULL DEFAULT ''",
        "visual_opportunities": "TEXT NOT NULL DEFAULT ''",
    }
    for col, ddl in v2_cols.items():
        if col not in existing_cols:
            conn.execute(f"ALTER TABLE stories ADD COLUMN {col} {ddl}")

    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS sources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            story_id TEXT NOT NULL,
            source_name TEXT NOT NULL,
            edition TEXT NOT NULL DEFAULT '',
            chapter_or_verse TEXT NOT NULL DEFAULT '',
            source_url TEXT NOT NULL DEFAULT '',
            epistemic_class TEXT NOT NULL,
            verified_details TEXT NOT NULL,
            adaptation_notes TEXT NOT NULL DEFAULT '',
            uncertain_details TEXT NOT NULL DEFAULT '',
            FOREIGN KEY(story_id) REFERENCES stories(story_id) ON DELETE CASCADE
        )
        """
    )
    conn.commit()
    return conn


def check_duplicate(conn: sqlite3.Connection, title: str, *, exclude_id: str = "") -> dict[str, Any]:
    h = hashlib.sha256(_normalize_topic(title).encode("utf-8")).hexdigest()[:16]
    row = conn.execute(
        "SELECT story_id, title, status FROM stories WHERE topic_hash = ? AND story_id != ?",
        (h, exclude_id),
    ).fetchone()
    if row:
        return {
            "duplicate": True,
            "match_type": "exact_hash",
            "similarity": 1.0,
            "existing_story_id": row["story_id"],
            "existing_title": row["title"],
            "status": row["status"],
        }
    # Semantic similarity check
    best_sim = 0.0
    best_row = None
    for r in conn.execute("SELECT story_id, title, status FROM stories WHERE story_id != ?", (exclude_id,)).fetchall():
        sim = semantic_similarity(title, r["title"])
        if sim > best_sim:
            best_sim = sim
            best_row = r
    if best_row and best_sim >= 0.72:
        return {
            "duplicate": True,
            "match_type": "semantic_similarity",
            "similarity": round(best_sim, 3),
            "existing_story_id": best_row["story_id"],
            "existing_title": best_row["title"],
            "status": best_row["status"],
        }
    return {"duplicate": False, "topic_hash": h, "max_similarity": round(best_sim, 3)}


def add_story(conn: sqlite3.Connection, story: dict[str, Any]) -> dict[str, Any]:
    required = ("story_id", "title", "tradition", "characters", "emotional_themes", "narrative_arc", "hook_opportunity")
    for field in required:
        if not story.get(field):
            raise ValueError(f"Missing required story field: {field}")

    sources = story.get("sources") or []
    if not sources:
        raise ValueError("Every story must include at least one source record.")

    for src in sources:
        ep = src.get("epistemic_class", "unverified")
        if ep not in EPISTEMIC_TYPES:
            raise ValueError(f"Invalid epistemic_class '{ep}'. Must be one of {EPISTEMIC_TYPES}")
        if not src.get("source_name") or not src.get("verified_details"):
            raise ValueError("Each source must have source_name and verified_details.")

    dup = check_duplicate(conn, story["title"], exclude_id=story["story_id"])
    if dup["duplicate"]:
        raise ValueError(
            f"Duplicate topic detected ({dup['match_type']}, sim={dup['similarity']}): "
            f"'{story['title']}' matches '{dup['existing_story_id']}'"
        )

    topic_hash = hashlib.sha256(_normalize_topic(story["title"]).encode("utf-8")).hexdigest()[:16]
    conn.execute(
        """
        INSERT INTO stories (
            story_id, title, topic_hash, tradition, chronology, characters_json, relationships_json,
            emotional_themes_json, navarasa, moral_significance, regional_variations,
            narrative_conflicts, visual_opportunities, narrative_arc, hook_opportunity, cta_keyword, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(story_id) DO UPDATE SET
            title = excluded.title,
            topic_hash = excluded.topic_hash,
            tradition = excluded.tradition,
            chronology = excluded.chronology,
            characters_json = excluded.characters_json,
            relationships_json = excluded.relationships_json,
            emotional_themes_json = excluded.emotional_themes_json,
            navarasa = excluded.navarasa,
            moral_significance = excluded.moral_significance,
            regional_variations = excluded.regional_variations,
            narrative_conflicts = excluded.narrative_conflicts,
            visual_opportunities = excluded.visual_opportunities,
            narrative_arc = excluded.narrative_arc,
            hook_opportunity = excluded.hook_opportunity,
            cta_keyword = excluded.cta_keyword,
            status = excluded.status
        """,
        (
            story["story_id"],
            story["title"],
            topic_hash,
            story["tradition"],
            story.get("chronology", ""),
            json.dumps(story["characters"], ensure_ascii=False),
            json.dumps(story.get("relationships", []), ensure_ascii=False),
            json.dumps(story["emotional_themes"], ensure_ascii=False),
            story.get("navarasa", "Shanta"),
            story.get("moral_significance", ""),
            story.get("regional_variations", ""),
            story.get("narrative_conflicts", ""),
            story.get("visual_opportunities", ""),
            story["narrative_arc"],
            story["hook_opportunity"],
            story.get("cta_keyword", "KATHA"),
            story.get("status", "planned"),
        ),
    )
    conn.execute("DELETE FROM sources WHERE story_id = ?", (story["story_id"],))
    for src in sources:
        conn.execute(
            """
            INSERT INTO sources (
                story_id, source_name, edition, chapter_or_verse, source_url,
                epistemic_class, verified_details, adaptation_notes, uncertain_details
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                story["story_id"],
                src["source_name"],
                src.get("edition", ""),
                src.get("chapter_or_verse", ""),
                src.get("source_url", ""),
                src.get("epistemic_class", "unverified"),
                src["verified_details"],
                src.get("adaptation_notes", ""),
                src.get("uncertain_details", ""),
            ),
        )
    conn.commit()
    return {"story_id": story["story_id"], "status": "saved", "sources_count": len(sources)}


def seed_database(db_path: Path = DEFAULT_DB) -> int:
    conn = init_db(db_path)
    try:
        for s in VERIFIED_CORPUS:
            add_story(conn, s)
        return len(VERIFIED_CORPUS)
    finally:
        conn.close()


def search_stories(conn: sqlite3.Connection, query: str = "", tradition: str = "", verified_only: bool = False) -> list[dict[str, Any]]:
    rows = conn.execute("SELECT * FROM stories ORDER BY story_id").fetchall()
    results: list[dict[str, Any]] = []
    q = query.strip().lower()
    t = tradition.strip().lower()
    for r in rows:
        if t and t not in r["tradition"].lower():
            continue
        srcs = [dict(s) for s in conn.execute("SELECT * FROM sources WHERE story_id = ?", (r["story_id"],)).fetchall()]
        if verified_only and not any(s["epistemic_class"] in ("textual", "later_retelling") for s in srcs):
            continue
        item = {
            "story_id": r["story_id"],
            "title": r["title"],
            "tradition": r["tradition"],
            "chronology": r["chronology"],
            "characters": json.loads(r["characters_json"]),
            "relationships": json.loads(r["relationships_json"]),
            "emotional_themes": json.loads(r["emotional_themes_json"]),
            "navarasa": r["navarasa"],
            "moral_significance": r["moral_significance"],
            "regional_variations": r["regional_variations"],
            "narrative_conflicts": r["narrative_conflicts"],
            "visual_opportunities": r["visual_opportunities"],
            "narrative_arc": r["narrative_arc"],
            "hook_opportunity": r["hook_opportunity"],
            "cta_keyword": r["cta_keyword"],
            "status": r["status"],
            "sources": srcs,
        }
        if q:
            hay = json.dumps(item, ensure_ascii=False).lower()
            if q not in hay:
                continue
        results.append(item)
    return results


def get_character_network(conn: sqlite3.Connection) -> dict[str, Any]:
    rows = conn.execute("SELECT story_id, characters_json, relationships_json FROM stories").fetchall()
    appearances: dict[str, list[str]] = {}
    edges: list[dict[str, str]] = []
    for r in rows:
        for ch in json.loads(r["characters_json"]):
            appearances.setdefault(ch, []).append(r["story_id"])
        for rel in json.loads(r["relationships_json"]):
            edges.append({"story_id": r["story_id"], "relation": rel})
    return {"character_count": len(appearances), "appearances": appearances, "relationships": edges}


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Story Intelligence CLI (V2)")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB)
    sub = parser.add_subparsers(dest="cmd", required=True)

    sub.add_parser("seed", help="Seed verified mythological corpus")

    p_search = sub.add_parser("search", help="Search stories")
    p_search.add_argument("query", nargs="?", default="")
    p_search.add_argument("--tradition", default="")
    p_search.add_argument("--verified-only", action="store_true")

    p_dup = sub.add_parser("check-duplicate", help="Exact & semantic duplicate check")
    p_dup.add_argument("title")

    p_get = sub.add_parser("get", help="Get full story record with sources")
    p_get.add_argument("story_id")

    sub.add_parser("network", help="Show character relationship network")

    args = parser.parse_args(argv)
    conn = init_db(args.db)
    try:
        if args.cmd == "seed":
            n = seed_database(args.db)
            print(json.dumps({"seeded": n, "db": str(args.db)}, indent=2))
        elif args.cmd == "search":
            res = search_stories(conn, args.query, args.tradition, args.verified_only)
            print(json.dumps({"count": len(res), "stories": res}, indent=2, ensure_ascii=False))
        elif args.cmd == "check-duplicate":
            print(json.dumps(check_duplicate(conn, args.title), indent=2))
        elif args.cmd == "get":
            res = [s for s in search_stories(conn) if s["story_id"] == args.story_id]
            if not res:
                print(json.dumps({"error": f"Story not found: {args.story_id}"}))
                return 1
            print(json.dumps(res[0], indent=2, ensure_ascii=False))
        elif args.cmd == "network":
            print(json.dumps(get_character_network(conn), indent=2, ensure_ascii=False))
    finally:
        conn.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
