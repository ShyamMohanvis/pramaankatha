# CHANGELOG.md

## v1.0.0 (`prod-hardening`)
- Created clean, portable, private repository `ShyamMohanvis/pramaankatha`.
- Added unified `./pk` CLI (`scripts/pk_cli.py`), non-sudo `setup.sh`, and `.github/workflows/linux-ci.yml`.
- Built `shared/runtime_env.py` (dynamic cgroup/RAM/CPU/Chromium/FFmpeg inspection) and `shared/fonts.py` (Linux + Windows Devanagari/Latin font resolution).
- Built machine-readable `config/skill_registry.json` (32 skills) and 14-workflow `scripts/skill_router.py`.
- Built source-grounded `scripts/story_intelligence.py` (`intelligence/story_intelligence.sqlite`) with epistemic classification and duplicate-topic prevention.
- Built `config/character_manifest.json` and 18-technique `scripts/motion_intelligence.py` while keeping `ANIMATION_LOCK.json` (`143` files) 100% intact.
- Built streaming `scripts/pk_render_worker.mjs` + SHA-256 scene-cached `scripts/pk_render.py` + `scripts/pk_audio.py` + automated `scripts/pk_qa.py` + `cloud_engine/benchmark_entry.ts` (48s Full HD benchmark).
