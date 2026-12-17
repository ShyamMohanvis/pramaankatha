# ANTIGRAVITY FLASH 3.8 HIGH — FOUR DAILY REELS IN FINAL REEL STUDIO PIPELINE

Project root: `D:\Video maker\reel`
Input: four production manifests bundled with this pack.
Production day ID: `daily_four_YYYYMMDD` (replace with actual local production date).

## Goal
Produce exactly FOUR distinct code-generated animated Reels: Ramayana, Mahabharata, Upanishad, Hindu historical heritage. The manifest narration and shot beats are authoritative. Keep source fidelity, respectful visual depiction, dramatic storytelling and the established code-only final production architecture.

## Mandatory pipeline preservation
Use the current working TypeScript Canvas 2D 2.5D vector illustration engine, character hierarchies, reusable materials, cameras, deterministic timeline and Playwright frame capture. Python orchestrates TTS, text/timeline, validation and rendering. FFmpeg handles audio mastering and muxing. Reuse these working infrastructure elements, not old failed episode-specific art. NO Blender, static scene pictures, generated JPG sprite characters, pre-rendered AI videos, slideshow workflows, new rendering framework, or unnecessary new skills. Do not access `D:\my-animation` legacy production art for visual reference. Only use the visual reference already authorized inside the current `reel/reference/` folder.

## Four mandatory outputs
1. `daily01_ramayana_hanuman`
2. `daily02_mahabharata_nakula`
3. `daily03_upanishad_salt`
4. `daily04_heritage_konark`

For each project: copy its `production_manifest.json` into `reel/productions/<id>/`, preserve `FULL_PRODUCTION_BRIEF.md` and source URLs, and output every final file inside `reel/renders/<id>/`.

## Phase 1 — Source fidelity and scripts
Check that the copied Hindi narration matches its source notes and visual meaning; do not add fabricated direct quotes, unsubstantiated curses, sensationalized claims, or false historical facts. Preserve source verses/locations and maintain distinction between faith narrative and documented history. In the Konark Reel do not assert a disputed exact horse count; mark any reconstruction accurately. Do not rewrite the user-approved story on your own.

## Phase 2 — Original code-authored characters/environments
Build episode-specific TypeScript vector rigs at the visual quality of the approved Krishna code-only prototype. Create actual character acting (eyes, face, arms, torso, weight transfer), and physically understandable prop interactions. For Ramayana, Hanuman and Jambavan; for Mahabharata, Yudhishthira, Yaksha, Nakula and distant brothers; for Upanishad, Uddalaka and Shvetaketu; for history, stone sculptor/historian optionally and accurate original vs surviving Konark ruins. All artwork must be drawn from code-defined vector geometry and shaders/materials. No static image layers.

## Phase 3 — Voice first, real timings
Read ElevenLabs API key only from secret environment config and voice ID from `ELEVENLABS_VOICE_ID`. Produce one warm Hindi MALE narration per story using approved voice and appropriate TTS model. Save originals and 48 kHz master WAVs with hashes. Use provider with-timestamps and/or appropriate validated forced alignment; for unsupported languages/words mark heuristic and manually listen. No even word splitting. Create phrase-based readable captions, max 2 lines, glyph-shaping aware, and safe-zone bounds. Derive each shot's start/end frame from the recorded speech; update `production_timeline.json` and action triggers. Do not force narration to 42 seconds or speed it up to match a predeclared duration. If TTS is unavailable, fail safely rather than using the old Azure voice silently.

## Phase 4 — Preview + art approval
For EACH Reel generate (a) 5-shot key art frames or meaningful key pose states through TypeScript, (b) a 4–8 second rendered continuous motion preview focused on its hardest action, (c) a simple contact sheet including actual code-rendered frames, (d) audit for character consistency, physical interactions, cultural accuracy, readability, not just pixels changed. If a preview looks like a primitive puppet or cannot communicate its action, repair it; do not call it APPROVED and do not run its full episode until user explicitly approves. Avoid more than 3 bounded attempts; document blockers.

## Phase 5 — Full render after visual and voice approval
Render only approved episodes at 1080x1920 30 FPS, using integer frame count from aligned timeline. Compress H.264 yuv420p, Rec.709 complete VUI; voice+original music mastered using 2-pass EBU loudnorm to -15.5±0.5 LUFS / <= -1.5 dBTP 48k stereo; freeze and shot boundary checks; contact sheet; code-only runtime audit; no failed frame silently skipped. Protect natural voice cadence and keep action beats matched to script. Do not claim that passing technical metrics proves good art.

## Phase 6 — Distribution staging, not automatic publishing
For each finished approved video generate title, Hindi platform captions, SEO description, hashtags and cover timecode for YouTube Shorts, Instagram Reels, Facebook Reels and any verified connected channels. Use existing Chrome MCP/distribution integrations if available ONLY to inspect account and create authorized drafts. Never publish, schedule live, or set visibility Public while `publish_approved=false`. Maintain duplicate checks, platform receipts, media hashes, per-account selection and rights provenance. No credentials in logs.

## Daily automation
Build a local `daily_four` idempotent command reusing the existing CLI, not four isolated one-off scripts. It should accept `--date`, `--manifest-dir`, `--mode preflight|voice|preview|render|stage|publish`, support safe resuming and per-episode errors, preserve source/voice hashes, and generate a `daily_batch_status.json` summarizing stage gates for all four. `publish` must require an explicit persisted user approval for exact version/account/visibility and a dry-run preview first. Do not add an unattended publication scheduler unless authorized.

## Deliverables per Reel
`script.json`, `sources.md`, `character_manifest.json`, `scene_manifest.json`, `voice_audition.wav`, `narration_master.wav`, `voice_alignment.json`, `production_timeline.json`, `subtitles.json`, `subtitles.srt`, `preview.mp4`, `contact_sheet.png`, `master.mp4` (only after approval), `qc_report.json`, `social_copy.json`, `distribution_manifest.json`. One batch report with verified output paths, durations, post status. Do not invent files or claim completed production without testing actual outputs.

Governance: `auto_publish=false`, `publish_approved=false`, `voice_approved=false`, `creative_approval=PENDING_USER_REVIEW` until real approval. No full batch rendering ahead of preview sign-off. Keep all work inside `D:\Video maker\reel`.
