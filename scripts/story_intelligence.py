#!/usr/bin/env python3
"""Source-grounded Mythological Story Intelligence Database for PramaanKatha."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sqlite3
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
DEFAULT_DB = REPO_ROOT / "intelligence" / "story_intelligence.sqlite"

EPISTEMIC_TYPES = (
    "textual",
    "regional",
    "later_retelling",
    "creative_interpretation",
    "unverified",
)

SEED_STORIES: list[dict[str, Any]] = [
    {
        "story_id": "ramayana_hanuman_jambavan_kishkindha",
        "title": "Jambavan Awakens Hanuman's Forgotten Strength",
        "tradition": "Ramayan",
        "characters": ["Hanuman", "Jambavan", "Angada"],
        "relationships": ["Jambavan -> mentor/elder to Hanuman", "Hanuman -> devotee of Rama"],
        "emotional_themes": ["self-doubt", "awakening", "humility", "courage", "devotion"],
        "narrative_arc": "Despair at the southern ocean shore -> Elder's reminder of true nature -> Inner awakening -> Monumental leap",
        "hook_opportunity": "Why did the strongest warrior in Kishkindha sit silent on the shore, thinking he was weak?",
        "cta_keyword": "KATHA",
        "status": "benchmark_ready",
        "sources": [
            {
                "source_name": "Valmiki Ramayana",
                "edition": "Critical / Gita Press / IIT Kanpur Valmiki Ramayana",
                "chapter_or_verse": "Kishkindha Kanda, Sarga 66-67",
                "source_url": "https://www.valmikiramayan.net/utf8/kish/sarga66/kishkindha_66_frame.htm",
                "epistemic_class": "textual",
                "verified_details": "When the vanara search party despairs before the 100-yojana southern ocean, Jambavan reminds Hanuman of his childhood leap toward the sun, his curse of forgetting his strength until reminded, and his lineage as Vayu's son.",
                "adaptation_notes": "Condensed into 6 visual beats (~48s) focusing on emotional stillness, Jambavan's counsel, and Hanuman's rising resolve.",
                "uncertain_details": "Exact visual details of Mahendragiri cliff vegetation are stylized artistically.",
            }
        ],
    },
    {
        "story_id": "bhagavata_krishna_sudama_tandula",
        "title": "Krishna Welcomes Sudama and the Handful of Parched Rice",
        "tradition": "Puranic (Bhagavata Purana)",
        "characters": ["Krishna", "Sudama", "Susheela", "Rukmini"],
        "relationships": ["Krishna & Sudama -> childhood gurukula friends", "Susheela -> Sudama's wife"],
        "emotional_themes": ["friendship", "dignity in poverty", "unconditional love", "gratitude"],
        "narrative_arc": "Poverty & Susheela's counsel -> Hesitant journey with cloth-wrapped tandula -> Royal welcome without judgment -> Quiet transformation",
        "hook_opportunity": "He hid a torn bundle of cheap rice behind his back in a golden palace — what Krishna did next broke every royal rule.",
        "cta_keyword": "KATHA",
        "status": "published_reference",
        "sources": [
            {
                "source_name": "Shrimad Bhagavata Purana",
                "edition": "Gita Press / Bhaktivedanta VedaBase",
                "chapter_or_verse": "Skandha 10, Adhyaya 80-81",
                "source_url": "https://vedabase.io/en/library/sb/10/80/",
                "epistemic_class": "textual",
                "verified_details": "Sudama travels to Dvaraka with four handfuls of flat rice (prithuka/tandula) tied in a tattered cloth. Krishna personally washes his feet and eats the rice with joy.",
                "adaptation_notes": "Uses Susheela's named portrayal from regional/devotional retellings while anchoring palace reception in Skandha 10.80-81.",
                "uncertain_details": "The name 'Susheela' for Sudama's wife is common in later devotional tradition rather than explicit in every Bhagavata recension.",
            }
        ],
    },
    {
        "story_id": "upanishad_nachiketa_yama",
        "title": "Nachiketa's Three Questions to Yama",
        "tradition": "Upanishadic (Katha Upanishad)",
        "characters": ["Nachiketa", "Yama", "Vajasravasa"],
        "relationships": ["Vajasravasa -> father of Nachiketa", "Yama -> teacher of Nachiketa"],
        "emotional_themes": ["fearlessness", "truth-seeking", "detachment", "wisdom"],
        "narrative_arc": "Young boy sent to Yama's door -> Waits 3 nights unfed -> Rejects wealth for knowledge of what lies beyond death",
        "hook_opportunity": "A boy waited three nights at the door of Death without food — and refused every kingdom offered to him.",
        "cta_keyword": "KATHA",
        "status": "ready",
        "sources": [
            {
                "source_name": "Katha Upanishad",
                "edition": "Krishna Yajurveda / Gita Press / Radhakrishnan",
                "chapter_or_verse": "Adhyaya 1, Valli 1",
                "source_url": "https://sacred-texts.com/hin/upan/katha.htm",
                "epistemic_class": "textual",
                "verified_details": "Nachiketa waits three nights in Yama's abode, receives three boons, and uses the third boon to ask about the nature of the Self beyond death.",
                "adaptation_notes": "Focus on the stillness of the three-night vigil and the rejection of worldly temptations.",
                "uncertain_details": "Architectural depiction of Yama's threshold is artistic interpretation.",
            }
        ],
    },
    {
        "story_id": "mahabharata_karna_kavacha_kundala",
        "title": "Karna Gives Away His Kavacha and Kundala",
        "tradition": "Mahabharat",
        "characters": ["Karna", "Indra", "Surya"],
        "relationships": ["Surya -> father/warning voice to Karna", "Indra -> disguised as Brahmin"],
        "emotional_themes": ["generosity", "honor", "inevitability", "sacrifice"],
        "narrative_arc": "Surya's warning in a dream -> Indra arrives in Brahmin guise -> Karna knowingly cuts away his birth-armor to keep his vow",
        "hook_opportunity": "He knew the Brahmin was Indra in disguise, and he knew it would cost him his life — yet Karna still reached for his blade.",
        "cta_keyword": "KATHA",
        "status": "published_reference",
        "sources": [
            {
                "source_name": "Mahabharata",
                "edition": "BORI Critical Edition / K.M. Ganguli",
                "chapter_or_verse": "Vana Parva (Aranyaka Parva), Kundalaharana Upaparva",
                "source_url": "https://sacred-texts.com/hin/m03/m03298.htm",
                "epistemic_class": "textual",
                "verified_details": "Forewarned by Surya, Karna still honors his vow never to turn away a Brahmin at midday worship, gifting his innate armor and earrings in exchange for the Vasavi Shakti.",
                "adaptation_notes": "Emphasizes the internal conflict between survival and sworn dharma.",
                "uncertain_details": "Exact river-bank setting details vary across retellings.",
            }
        ],
    },
    {
        "story_id": "bhagavata_gajendra_moksha",
        "title": "Gajendra's Surrender in the Lotus Lake",
        "tradition": "Puranic (Bhagavata Purana)",
        "characters": ["Gajendra", "Vishnu", "Makara"],
        "relationships": ["Gajendra -> devotee", "Vishnu -> protector"],
        "emotional_themes": ["helplessness", "surrender", "ego dissolution", "grace"],
        "narrative_arc": "Mighty elephant trapped for years -> Herd departs -> Pride dissolves into offering a single lotus -> Instant grace",
        "hook_opportunity": "Strength failed. Family left. Only when he stopped fighting and offered one lotus did the universe answer.",
        "cta_keyword": "KATHA",
        "status": "ready",
        "sources": [
            {
                "source_name": "Shrimad Bhagavata Purana",
                "edition": "Gita Press / Bhaktivedanta VedaBase",
                "chapter_or_verse": "Skandha 8, Adhyaya 2-4",
                "source_url": "https://vedabase.io/en/library/sb/8/2/",
                "epistemic_class": "textual",
                "verified_details": "After a thousand-year struggle with the crocodile at Trikuta's lake, Gajendra recites a hymn of surrender offering a lotus, and Vishnu arrives on Garuda.",
                "adaptation_notes": "High-contrast water/lotus lighting progression from struggle to stillness.",
                "uncertain_details": "Visual rendering of Trikuta mountain is stylized.",
            }
        ],
    },
]


def _normalize_topic(text: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]", " ", text.lower())).strip()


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
            characters_json TEXT NOT NULL,
            relationships_json TEXT NOT NULL,
            emotional_themes_json TEXT NOT NULL,
            narrative_arc TEXT NOT NULL,
            hook_opportunity TEXT NOT NULL,
            cta_keyword TEXT NOT NULL DEFAULT 'KATHA',
            status TEXT NOT NULL DEFAULT 'planned'
        )
        """
    )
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

    topic_hash = hashlib.sha256(_normalize_topic(story["title"]).encode("utf-8")).hexdigest()[:16]
    # Duplicate-topic prevention by normalized title hash (for different story_id)
    dup = conn.execute(
        "SELECT story_id, title FROM stories WHERE topic_hash = ? AND story_id != ?",
        (topic_hash, story["story_id"]),
    ).fetchone()
    if dup:
        raise ValueError(f"Duplicate topic detected: '{story['title']}' matches existing '{dup['story_id']}' ({dup['title']})")

    conn.execute(
        """
        INSERT INTO stories (
            story_id, title, topic_hash, tradition, characters_json, relationships_json,
            emotional_themes_json, narrative_arc, hook_opportunity, cta_keyword, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(story_id) DO UPDATE SET
            title = excluded.title,
            topic_hash = excluded.topic_hash,
            tradition = excluded.tradition,
            characters_json = excluded.characters_json,
            relationships_json = excluded.relationships_json,
            emotional_themes_json = excluded.emotional_themes_json,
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
            json.dumps(story["characters"], ensure_ascii=False),
            json.dumps(story.get("relationships", []), ensure_ascii=False),
            json.dumps(story["emotional_themes"], ensure_ascii=False),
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
        for s in SEED_STORIES:
            add_story(conn, s)
        return len(SEED_STORIES)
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
        if verified_only and not any(s["epistemic_class"] == "textual" for s in srcs):
            continue
        item = {
            "story_id": r["story_id"],
            "title": r["title"],
            "tradition": r["tradition"],
            "characters": json.loads(r["characters_json"]),
            "relationships": json.loads(r["relationships_json"]),
            "emotional_themes": json.loads(r["emotional_themes_json"]),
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


def check_duplicate(conn: sqlite3.Connection, title: str) -> dict[str, Any]:
    h = hashlib.sha256(_normalize_topic(title).encode("utf-8")).hexdigest()[:16]
    row = conn.execute("SELECT story_id, title, status FROM stories WHERE topic_hash = ?", (h,)).fetchone()
    if row:
        return {"duplicate": True, "existing_story_id": row["story_id"], "existing_title": row["title"], "status": row["status"]}
    return {"duplicate": False, "topic_hash": h}


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Story Intelligence CLI")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB)
    sub = parser.add_subparsers(dest="cmd", required=True)

    sub.add_parser("seed", help="Seed verified mythological stories")

    p_search = sub.add_parser("search", help="Search stories")
    p_search.add_argument("query", nargs="?", default="")
    p_search.add_argument("--tradition", default="")
    p_search.add_argument("--verified-only", action="store_true")

    p_dup = sub.add_parser("check-duplicate", help="Check if a story title is already tracked")
    p_dup.add_argument("title")

    p_get = sub.add_parser("get", help="Get full story record with sources")
    p_get.add_argument("story_id")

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
    finally:
        conn.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
