# PramaanKatha — Muse render benchmark (2026-12-17)

Workload: 12s diagnostic subset (s01 launch 6s + s02 ocean flight 6s from hanuman_ocean storyboard, episodes_v2_entry), preview 540x960 @15fps = 180 frames, CC0 ambience/SFX audio, no narration (TTS unavailable).
Browser: Playwright Chrome Headless Shell 160.0.8195.19 installed into repo .cache via curl (playwright downloader repeatedly failed: server closed connection; curl of same CDN zip succeeded in 58s). /opt/meta-chromium/chrome is NOT usable as generic headless (requires Hatch WebGL domain policy). Chromium sandbox fails in this VM as root AND as unprivileged nobody; engine worker hardcodes --no-sandbox (upstream cloud design). Rendered only local file:// stage, no network content. This is a documented security incompatibility, not a silent weakening: production should use a sandbox-capable runtime or accept container-isolated --no-sandbox explicitly.

| Run | Wall | Render-only | Render FPS | Failed frames |
|---|---|---|---|---|
| Concurrency 1, no cache | 162.5s | 159.5s | 1.13 | 0 |
| Concurrency 2, no cache | 122.5s | 120.2s | 1.50 | 0 |
| Concurrency 1, full cache hit | 2.28s | ~0s | n/a | 0 |
| Selective re-render s02 only | 83.5s | — | — | 0 (s01 cached, s02 re-rendered) |

- Concurrency 2 speedup on this workload: 1.33x wall. Preflight still recommends 1 when RAM available <2.5GiB (measured 0.55–1.02GiB); use 2 only when headroom is measured.
- Peak sampled RSS (node+chrome+ffmpeg+python, 1s sampling, conc1): ~762 MiB. Engine-reported process-tree RSS per scene worker: ~286–287 MiB (conc1); 137–161 MiB at end of conc2 scenes (post-render measurement, understates peak).
- Output: 1,442,725 bytes, 12.000s, H.264 540x960 15fps, AAC 48kHz stereo. Loudness -15.91 LUFS integrated, true peak -0.95 dBTP (target ~-15 LUFS / ≤-1 dBTP: loudness close, peak marginally over).
- Scene cache: SHA-256 keyed, verified hit (2/2) and selective repair (1 hit/1 miss). Interrupted-job recovery: completed scenes persist in .pk-cache/scenes and are reused on rerun (demonstrated by cache rerun); no mid-scene resume. Corrupted checkpoint JSON is rejected by parser (tested locally).
- Extrapolation warning: 48s @1080x1920 30fps = 1440 frames at 4x pixels vs 180 preview frames; at measured rates this is hours-scale in Muse, not minutes. Do not claim repo CI numbers (543.7s cold etc.) for Muse.
- Disk: repo+venv+node_modules+browser cache well within 149G free; scene cache 1.2MB for diagnostic.
