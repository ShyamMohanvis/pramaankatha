# STORY_INTELLIGENCE.md — Mythological Research & Source Grounding

Managed by `scripts/story_intelligence.py` and persisted in `intelligence/story_intelligence.sqlite`.

## Epistemic Classification

Every source record is classified into one of five explicit epistemic levels:
- `textual`: Directly supported by primary Ramayan, Mahabharat, Purana, or Upanishad texts.
- `regional`: Attested in regional devotional traditions.
- `later_retelling`: Popularized in later poetic or dramatic retellings.
- `creative_interpretation`: Visual/staging interpretation for 9:16 animation.
- `unverified`: Unconfirmed claim (excluded from `--verified-only` queries).

## Duplicate-Topic Prevention

`check_duplicate()` normalizes story titles and hashes them to prevent duplicate episode production.
