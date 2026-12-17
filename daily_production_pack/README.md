# Pramaan Katha — Daily 4 Reel Production Pack

Four complete original Hindi production briefs and machine-readable scene manifests. No MP4s are claimed: they require execution in the user's Windows `D:\Video maker\reel` TypeScript/Python pipeline.

## Content rotation

| Slot | Genre | Production ID | Source |
|---|---|---|---|
| 1 | Ramayana | daily01_ramayana_hanuman | Valmiki Ramayana Kishkindha Kanda Sarga 66 |
| 2 | Mahabharata | daily02_mahabharata_nakula | Mahabharata Vana Parva, Yaksha Prashna |
| 3 | Upanishad | daily03_upanishad_salt | Chandogya Upanishad 6.13 |
| 4 | Hindu history & heritage | daily04_heritage_konark | UNESCO and Ministry of Culture |

Every scene's spoken Hindi is fixed in its manifest. Shot timings are deliberately left null until the *actual approved ElevenLabs audio* exists. Do not force a 42-second total or interpolate fake phoneme timestamps.

## Daily workflow

1. Four topics are checked for scriptural/historical accuracy and duplication vs prior posts.
2. Four full scripts are drafted and approved or revised.
3. ElevenLabs male Hindi voice audition and final narration created separately for each.
4. Native TTS timestamps / provider forced alignment inspected; text and timing corrected using waveform and listening.
5. Canonical timeline generated with integer frame indices, soundtrack built.
6. New 2D vector rigs and backgrounds drawn entirely in TypeScript using existing approved code-only illustration engine. Do not use Blender, JPG/PNG assets, still-image slideshows, or external image-to-video tools.
7. Three meaningful pose frames and one short motion preview per Reel reviewed, then full rendering.
8. FFmpeg mastering and measured technical QC; independently inspect all four results.
9. Generate platform-specific YouTube/Instagram/Facebook metadata and schedule drafts. Do not publish while `publish_approved=false`.
10. Store audit details, episode IDs and post receipts for next-day deduplication.

## File structure

Each directory contains `FULL_PRODUCTION_BRIEF.md`, `production_manifest.json`, `social_copy.json`.
`ANTIGRAVITY_BATCH_EXECUTION_PROMPT.md` contains the complete implementable agent instruction.

## Production constraints

- 1080×1920, 30 fps, vertical 9:16. Duration driven by natural narration, ~35–50 seconds expected.
- ElevenLabs male Hindi narrator from `ELEVENLABS_VOICE_ID`, API key from environment only. Never print it.
- Preserve existing approved Krishna code-only renderer as a style and code quality precedent, but create new episode-specific characters and settings; do not carry over Krishna/Sudama sprites or assets.
- Two-pass `loudnorm` -15.5±0.5 LUFS, true peak <= -1.5 dBTP, 48 kHz stereo.
- No fabricated scripture claims, no claim automated visual QC proves creative quality.
- Each story has exact source notes. Historical recreations explicitly identified as reconstruction.
- Keep auto_publish=false, publish_approved=false, creative_approval=PENDING_USER_REVIEW until authorized.
