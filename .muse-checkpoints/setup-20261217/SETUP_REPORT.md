# PramaanKatha — Muse setup report (updated 2026-12-17, after owner execution approval)

Owner approval 20:21 IST: run/install/test/render repo code, diagnostic preview only, no main changes, no publishing. Complied: main untouched, nothing published, no GitHub writes yet (checkpoint branch pending approval flow).

1. **GitHub access**: OAuth connected as ShyamMohanvis; repo access verified via search. API reported private:false (owner to confirm visibility; repo SECURITY_REPORT claims private).
2. **Deployed branch/commit**: main @ 78510c4aa9123d324c281195e7f01b85222b773f (exact V2 commit). Branches: main, intelligence-v2, prod-hardening. **No cinematic-v3 branch, no V3 approval evidence** → diagnostic-only path.
3. **Environment**: 4 vCPU, 7.81GiB RAM (0.55–1.85GiB available measured), 149G disk free, Python 3.12.3, Node v24.22.1, FFmpeg 8.1.2, Devanagari fonts, no GPU. See ENVIRONMENT_REPORT.md.
4. **Dependencies**: venv+requirements ~60s; npm ci 10.6s; apt skipped. Playwright headless shell 160 installed via curl after playwright downloader failures. Preflight ok=true with CHROME_PATH set to headless shell; recommended_concurrency=1.
5. **Compatibility/security**: /opt/meta-chromium unusable as generic headless (Hatch policy). Chromium sandbox fails in this VM (root and nobody); engine worker hardcodes --no-sandbox — documented incompatibility, local file:// stage only. Python 3.12 vs code assuming 3.13+ (ntpath.isreserved). Missing `distribution` package breaks one test module. No secrets committed; no sandbox weakening beyond engine's own upstream flag, explicitly flagged.
6. **Tests**: pytest 51 passed / 21 failed (all ntpath.isreserved) / 2 errors (rig browser, pre-browser-install) / 1 collection error (distribution). tsc passed. Animation lock verified 143 files. See TEST_RESULTS.md.
7. **Skills/motion**: config-verified 33 skills, 14 workflows, 27 motion techniques (25 verified), 24 categories, 10 rigs, 22 story seeds. Execution evidence: diagnostic render used episodes_v2_entry Hanuman scenes; code-only assertion passed.
8. **Trending audio**: no live access via Instagram connector (no such command); no stats invented. Owner-provided links path only. See AUDIO_VOICE_REPORT.md.
9. **Voice**: edge-tts hi-IN blocked (SSL to speech.platform.bing.com); names test produced no audio; pronunciation not evaluated. CC0 ambience fallback used; owner-recorded narration recommended.
10. **Checkpoint persistence**: local checkpoint JSON updated with hashes/stage/recovery; scene-cache recovery demonstrated (full hit 2.28s, selective s02 83.5s). GitHub checkpoint branch: prepared locally, write pending connector approval — persistence on GitHub NOT yet demonstrated, not claimed.
11. **Benchmark**: conc1 162.5s / 1.13 render fps; conc2 122.5s / 1.50 fps (1.33x); peak sampled RSS ~762MiB; 0 failed frames. See BENCHMARK.md.
12. **Diagnostic preview**: hanuman_diagnostic_12s_preview.mp4 — 12.000s, 540x960, 15fps, H.264 + AAC 48kHz, 1.44MB, -15.91 LUFS, TP -0.95 dBTP. Diagnostic only.
13. **Contact sheet**: hanuman_diagnostic_contact_sheet.png (1fps tiles).
14. **Audio/licensing**: CC0 foley manifest verified; only CC0 ambience/SFX embedded; no copyrighted music.
15. **Creative QA**: **AUTOMATIC FAIL, 24/100** — static upright figure, no leap/flight/cloth/tail/camera; V2 pattern repeated. No 1080p render. See CREATIVE_QA.md.
16. **Remaining blockers**: cinematic-v3 does not exist (creative rebuild needed); Hindi TTS network blocked; Python 3.13 assumption; missing distribution package; Chromium sandbox incompatibility; repo visibility confirmation; GitHub checkpoint write approval; full-HD render is hours-scale at measured fps.
17. **Recommended production config**: concurrency 1 (2 only with measured RAM headroom >2.5GiB), preview-first 540x960@15, scene cache on, CHROME_PATH=headless shell, owner-recorded narration, CC0/native-audio only, human creative approval gate before any 1080x1920 render or publishing.
