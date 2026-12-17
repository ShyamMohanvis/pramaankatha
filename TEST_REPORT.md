# TEST_REPORT.md — V2 Verification & Test Results

## Automated Test Suites (Windows 11 Local)
- `tests/test_intelligence_v2.py`: `8 passed, 0 failed` (dependency-aware skill routing, 22-story corpus & semantic duplicate detection, 27-technique motion catalog, Devanagari normalization & pronunciation dict, trending audio license gate, onset detection, checkpoint & corrupt recovery, 100-pt creative QA).
- `tests/test_security_v2.py`: `4 passed, 0 failed` (secret scan across all tracked files, `.gitignore` checks, 143-file `ANIMATION_LOCK.json` integrity, CC0 audio license manifest).
- `tests/test_cloud_engine.py`: `8 passed, 0 failed`.
- `tests/test_ramayana_rig.py`: `2 passed, 3 subtests passed` (repaired cross-platform `esbuild` & on-demand `stage.html`).
- **Total Verified Suite:** `22 passed, 3 subtests passed` in `5.89s`.
- `npm run check` (`tsc --noEmit`): `PASS` (`0` errors).
- `scripts/voice_intelligence.py benchmark-pronunciation`: `10/10` Sanskrit/Hindi words synthesized (`48 kHz` stereo WAV).
