# PramaanKatha Autonomous Production Policy (`autonomous-production-v1`)

**Effective:** 2026-12-08 (Owner-authorized migration superseding manual per-episode approvals for routine private local production).

## 1. Scope & Preserved Guarantees
- Applies to `pk_*` episodes whose `timeline.json` specifies `"profile": "autonomous-production-v1"`.
- **Preserved intact:** `ANIMATION_LOCK.json` (`143` protected files in `src/renderer` and `assets/characters`), `locked-canvas-v1`, `episode-local-v1`, existing historical OpenSSH signatures, `verify_cross_agent.py` historical audit reporting, and Shyam Decode isolation.
- **No fabricated approvals:** Automated transitions record `"authorization_mode": "AUTONOMOUS_STANDING_POLICY_V1"` and never forge SSH signatures or claim human owner review.
- **Publishing:** `auto_publish` remains `false`; public distribution still requires explicit publishing authorization.

## 2. Automated Pre-Render & QA Gates
Instead of manual Google Sheets `Ready` edits, per-episode SSH signatures, or manual narration/manifest approvals, `autonomous-production-v1` enforces:
1. **Intelligence & Source Verification:** `pk_intelligence.py verify` confirms a valid, checksum-bound receipt (`evidence/intelligence-receipt.json`) and primary-Shastra `sources.md` ledger.
2. **Voice Licensing & Audio Quality (ElevenLabs Locked — No Fallback):** ElevenLabs is **locked** as the sole permitted narration provider (`provider == "elevenlabs"` with verified commercial clearance; offline/local TTS fallback such as Indic Tiny TTS or Piper is strictly blocked). `audio/master.wav` must be 48 kHz stereo with audible loudness and zero clipping.
3. **Dependency Integrity & Historical Isolation:** Automatic `dependency-manifest.json` generation with SHA-256 + Windows `(st_dev, st_ino)` pinning, `check_historical_isolation` (`0` overlap with unresolved `CORE_MEDIA_CATALOG.json` paths), `esbuild` transitive graph check, `tsc --noEmit`, offline Python/Node security guards, and `verify_animation_lock.py`.
4. **Full-Motion Output QA:** `ffprobe` stream/frame/duration validation (`1080×1920 @ 30 FPS`, `bt709`), `blackdetect` (zero unexpected black frames), `ebur128` loudness check, and a 12-frame `qa_motion_contact_sheet.jpg` across all scenes and transitions.
