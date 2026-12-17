# PramaanKatha — Muse test results (2026-12-17)

Engine: main @ 78510c4aa9123d324c281195e7f01b85222b773f. Owner approved run/install/test/render (diagnostic only) 20:21 IST.
Install: venv + requirements (pillow, pytest, edge-tts) ~60s total; `npm ci --ignore-scripts` 10.6s, 7 packages. apt-get/system steps skipped (ffmpeg/fonts/Chromium already present).

## Preflight / doctor
- Without CHROME_PATH: ok=false, missing_critical=["chromium"] (engine does not look in /opt/meta-chromium).
- With CHROME_PATH=/opt/meta-chromium/chrome: **ok=true**, recommended_concurrency=1, RAM available 0.55 GiB at that moment, Devanagari fonts found, ffmpeg/ffprobe/node v24.22.1 present, no GPU.
- Doctor: typescript_check=true, skill/motion/character registries exist (exit 1 only due to chromium detection above).

## Tests
- pytest full suite: collection ERROR in tests/test_project_security.py — `ModuleNotFoundError: No module named 'distribution'` (engine defect / missing package in this commit).
- pytest excluding that file: **51 passed, 21 failed, 2 errors** in 6.53s.
  - All 21 failures: `AttributeError: module 'ntpath' has no attribute 'isreserved'` — code assumes Python 3.13+; Muse has Python 3.12.3. Affected: learning (10), mirror (5), skill evolution (6)... plus elevenlabs executor staging test counted in the 21. Environment incompatibility, not test modification.
  - 2 errors: Ramayana rig browser tests — Chromium launch closed (sandboxed launch fails as root with /opt/meta-chromium; see benchmark report).
- TypeScript: `npm run check` (tsc --noEmit) **passed** in 6.1s.
- Animation lock: **ANIMATION_LOCK_VERIFIED: 143 files unchanged**.
- Skipped: 0 reported by pytest. Unavailable: test_project_security.py (collection), rig browser tests (browser launch).

Repo-claimed results (e.g. 22 passed on Windows, CI benchmark) were NOT reproduced as-is here; numbers above are Muse-measured.
