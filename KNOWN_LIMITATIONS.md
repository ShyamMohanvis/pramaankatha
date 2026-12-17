# KNOWN_LIMITATIONS.md

1. **Muse Cloud Performance:** Muse-specific performance and execution remain unverified until the separate Muse AI account runs `./pk preflight` and `./pk benchmark` in its own container.
2. **Offline TTS Fallback:** `edge-tts` requires outbound HTTPS to Microsoft Speech endpoints. In air-gapped environments, `pk_audio.py` falls back to CC0 ambience-only audio and reports the limitation in the render JSON.
3. **Legacy `test_project_security.py` & `test_ramayana_rig.py`:** `distribution/` (957 MB of staged media) was excluded from this portable repo; `test_ramayana_rig.py` expects a prebuilt `renders/daily_full_episodes/stage.html`. Cloud engine tests run via `tests/test_cloud_engine.py`.
4. **Sequential Fallback Under `< 2.5 GiB` Available RAM:** `shared/runtime_env.py` automatically clamps concurrency to `1` on memory-constrained hosts.
5. **Creative Quality Gate:** Automated QA (`scripts/pk_qa.py`) verifies technical delivery (resolution, FPS, codec, audio loudness, non-blank frames, motion delta) and generates a visual contact sheet, but final creative/devotional quality requires human visual review.
