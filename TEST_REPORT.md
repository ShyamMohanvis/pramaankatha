# TEST_REPORT.md — Verification & Test Results

## 1. Cloud Engine Test Suite (`tests/test_cloud_engine.py`)
- **Windows 11 Local:** `8 passed, 0 failed, 0 skipped` (`2.96s`)
- **Ubuntu Linux CI (`50057058811`):** `8 passed, 0 failed, 0 skipped` (`0.58s`)
- **Coverage:** Skill registry & routing, story intelligence & duplicate prevention, character manifest & motion intelligence, SHA-256 cache key invalidation, memory/cgroup concurrency fallback, QA missing-video failure, offline audio fallback & loudnorm, and `./pk` CLI exit codes.

## 2. TypeScript & Animation Lock Verification
- `npm run check` (`tsc --noEmit`): `PASS` on Windows & Ubuntu Linux CI.
- `python tools/verify_animation_lock.py`: `PASS` (`143` locked files verified across `src/renderer` and `assets/characters`).

## 3. Legacy Studio Tests (`tests/`)
- `pytest tests --ignore=tests/test_project_security.py`: `60 passed, 2 errors` on Windows.
  - `tests/test_project_security.py` skipped/excluded because `distribution/` (957 MB of staged media) was excluded from the portable cloud repository.
  - `tests/test_ramayana_rig.py` (2 setup errors) requires prebuilding `renders/daily_full_episodes/stage.html` first.
