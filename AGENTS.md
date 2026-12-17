# PramaanKatha Reel Studio

Read [PramaanKatha Master Operating Rulebook](PRAMAANKATHA_MASTER_RULEBOOK.md) before starting any
PramaanKatha task. It is the canonical policy for this brand across Codex, Claude Code and Antigravity.
Use the local skill references for implementation details. For new episodes, apply the rulebook's
adaptive duration and evidence requirements wherever older guidance suggests a fixed target.
Historical timings, approved artifacts and protected launcher settings are episode-specific.
Apply rulebook section 33 for Studio owner authentication. Password setup and confirmed migration are owner actions. Keep the draft machine credential separate from owner access and approval.
Apply rulebook section 42 for owner-requested Studio revisions. Resume the exact leased revision, preserve previous masters and protected files, and deliver a fresh pending owner review.

## Mandatory intelligence before new creative output

Treat requests for a new script, idea, story, Reel, video or today's content as
PramaanKatha pre-production work, including short follow-ups with that meaning.
Before generating or offering any creative output, run the shared
`pk_intelligence.py preflight --request "<owner request>"` command from the
research skill and follow its [preflight instructions](.agents/skills/pramaankatha-research/references/PREPRODUCTION.md).
Read both authorized workbooks, use the exact PK account, and obtain a valid
intelligence receipt for the chosen idea. Report an exact blocker if the gate
fails. The only exception is a creative experiment explicitly requested by the
owner and clearly labeled as missing current performance evidence. No internal
fixture or experiment receipt may enter an approved production claim.

Use this directory as the page-production root. See `review/cross-agent/PROJECT_SCOPE.json`.
Keep the page's account configuration, original assets, approved masters, audio and previous receipts intact.
Use the existing TypeScript Canvas/FFmpeg workflow and local assets under the applicable episode policy.
All new animation is deterministic code. Blender, AI image generation and AI image editing are prohibited.
For the narrated Daily Four workflow, follow `daily_production_pack/README.md`, the actual production
manifest and existing technical targets. For music-only work, retain the selected track and omit
narration unless requested. Preserve technical, voice, rights, creative and release approvals separately.

## Narrated reel style

Follow [the owner-approved Bharata script style](docs/NARRATED_REEL_STYLE.md) for every upcoming narrated PramaanKatha Reel. Choose and record the duration before drafting using section 04 of the rulebook.

## Task routing

Load the appropriate `.agents/skills/<name>/SKILL.md` and its evaluation reference by explicit path.
Use these canonical names in Codex and Antigravity and the generated packages in Claude.

1. `pramaankatha-story-research` for devotional claims and source ledgers.
2. `pramaankatha-music-director` for track selection and cue mapping.
3. `pramaankatha-reference-motion` for reference analysis and code-only motion proof.
4. `pramaankatha-visual-qa` and `pramaankatha-sound-qa` for decoded candidate evidence.
5. `pramaankatha-release-gate` for review staging and `pramaankatha-growth-review` for authorized aggregate data.

## Shared learning and repair

At task start load `pramaankatha-self-improving` and read `review/skill-learning/OPERATING_CONTRACT.md`.
Retrieve up to five reviewed advisory checks with
`python -B tools/pramaankatha_learning.py --root . retrieve --category CATEGORY --skill NAME --context CONTEXT`.
At task end record a sanitized, reproducible proposal or NO_CHANGE with no ledger event.
Use `pramaankatha-self-repairing` for reproducible failures. Preserve rollback preimages, freeze a
positive, negative and holdout case, and limit repair to two materially distinct attempts per incident
and maintenance session. Proposal-only is the default. A specifically authorized repair may restore
one stale existing Claude mirror file from the locked canonical version. Never refresh unknown drift.

Run `python -B tools/verify_cross_agent.py` for historical integrity and after relevant changes. Its failures remain visible. For `pk_*` episodes using `autonomous-production-v1` (see [Autonomous Production Policy](AUTONOMOUS_PRODUCTION_POLICY.md)), use `python -B tools/autonomous_pipeline.py run --episode <id>` (which invokes `tools/current_episode_readiness.py render --episode <id>` with standing policy verification, historical isolation, and automated full-motion QA without manual SSH signing). For a signed `locked-canvas-v1` or `episode-local-v1` episode, use `python -B tools/current_episode_readiness.py render --episode <id>` and [Current Episode Readiness](CURRENT_EPISODE_READINESS.md). Legacy episodes and un-migrated renderer entry points still require both `python -B tools/verify_cross_agent.py` and `python -B tools/verify_animation_lock.py` before rendering an upcoming video, with no fallback after a readiness failure.

`src/renderer` and `assets/characters` are hash-locked in `ANIMATION_LOCK.json` for all upcoming PramaanKatha videos; do not modify them unless explicitly unlocked by the user. Reopen the frozen baseline only for a reproducible defect, a relevant change or a newly available prerequisite. External actions require independent authorization. Project-managed provider and publishing routes currently fail closed. Local review and distribution previews remain available.

The inherited graphify rule applies where the project graph exists. Keep graph updates within this root.


## Shared PK research and production checkpoints

For PramaanKatha research, scripting and production handoffs, load
`.agents/skills/pramaankatha-research/SKILL.md` alongside the existing task routes.
Use its `brand.json` for the private PK workbook and `references/LOCAL_HANDOFF.md`
for the ledger at `.pk-workflow/jobs.sqlite3`. Read the required research and
owned performance data before scripting. Use a fresh, validated private JSON
snapshot when direct access is unavailable. Keep the worksheet idea ID and the
existing local episode ID together in the handoff and QA receipt. Audit legacy
work before claiming a new job. Resume only from verified checkpoints and use
the existing episode-specific launcher and QA records.

Before each new script, follow the [PK pre-script analytics baseline](review/cross-agent/PK_RESEARCH_PRODUCTION_INTEGRATION_20261130.md).
Refresh the authorized read-only Instagram Performance and System Health data for PK only. Use the canonical workbook for idea-linked learning and keep the private source cache in `.pk-workflow/`.
