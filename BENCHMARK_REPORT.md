# BENCHMARK_REPORT.md — Measured Production Benchmarks (V1 & V2)

## V1 Baseline (`f65da09` — 48.0s Hanuman & Jambavan, 1080×1920 @ 30 FPS)
- **Windows 11 Local:** `~538s` cold render (`17.138s` cached, `6/6` hits), `18,155,817` bytes, `0` failed frames, QA `PASS` (`-15.1 LUFS`).
- **Ubuntu Linux CI (`50057058811`):** `703.037s` total wall (`688.719s` render-only, `2.09` avg render fps, `6.882s` cached), `18,136,393` bytes, `0` failed frames, QA `PASS` (`-15.1 LUFS`).

## V2 Linux CI Benchmark (`50068847443` — `intelligence-v2`)
- **CI URL:** `https://github.com/ShyamMohanvis/pramaankatha/actions/runs/50068847443` (`success`, `10m28s` total job)
- **Cold 48s Render:** `543.746s` total wall (`536.356s` render-only, `2.68` avg render fps — **22.6% faster** than V1)
- **Cached Re-Render (`6/6` hits):** `2.805s` total wall
- **Full Process-Tree RSS per Worker (Node + Chromium + FFmpeg):** `352.54–391.84 MB`
- **QA Verdict:** `PASS` (`0` failed frames)

## V2 Three-Episode Production Validation (`intelligence-v2`, Windows 11 Local)

Each episode is `48.0s` (`1080×1920`, `30 FPS`, `H.264` + `AAC 48 kHz`), exported in both **CC0-mixed** and **native-Instagram-ready** versions, inspected via `scripts/pk_qa.py`, and scored across 3 passes of `scripts/creative_qa.py`:

| Episode | Tradition / Navarasa | Wall Time (Cold) | Tech QA | Creative QA (100-pt) | CC0 Mix MP4 | Native IG MP4 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `pk_jatayu_48s` | Valmiki Ramayana (`Karuna`/`Veera`) | `415.56s` | `PASS` | `81/100` | `pk_jatayu_48s_cc0_mix.mp4` | `pk_jatayu_48s_native_ig_ready.mp4` |
| `pk_hanuman_ocean_48s` | Valmiki Ramayana (`Veera`/`Adbhuta`) | `654.14s` | `PASS` | `89/100` | `pk_hanuman_ocean_48s_cc0_mix.mp4` | `pk_hanuman_ocean_48s_native_ig_ready.mp4` |
| `pk_dhruva_48s` | Srimad Bhagavatam (`Shanta`/`Adbhuta`) | `367.41s` | `PASS` | `74/100` | `pk_dhruva_48s_cc0_mix.mp4` | `pk_dhruva_48s_native_ig_ready.mp4` |

> **Muse AI Note:** Muse-specific cloud performance remains unverified until executed inside the separate Muse AI container.
