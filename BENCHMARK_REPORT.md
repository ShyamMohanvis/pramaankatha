# BENCHMARK_REPORT.md — Measured Production Benchmarks

All measurements below were directly observed from actual runs of the PramaanKatha Cloud Animation Engine (`cloud_engine/benchmark_entry.ts` + `cloud_engine/benchmark_storyboard.json` + `scripts/pk_render.py` + `scripts/pk_qa.py`).

## Benchmark Specification
- **Story:** *Jambavan Awakens Hanuman's Forgotten Strength* (Valmiki Ramayana, Kishkindha Kanda Sarga 66–67)
- **Duration:** `48.0s` (`6` scenes × `8.0s`, `1,440` frames @ `30.0 fps`)
- **Resolution & Format:** `1080×1920` (9:16), `H.264` (`libx264`, `yuv420p`, `bt709`) + `AAC` (`48 kHz`, stereo, `-15.1 LUFS`)
- **Pipeline:** Pure TypeScript Canvas 2D (`drawImageCount: 0`, `imgTagCount: 0`, `externalFetchCount: 0`) in headless Chromium piped directly to FFmpeg stdin (`image2pipe`).

## 1. Windows 11 Local Benchmark
- **Environment:** `Windows-11-10.0.26200-SP0`, `12` logical CPUs, `15.71 GiB` RAM (`2.06–3.87 GiB` available)
- **Cold 48s Scene Render (`concurrency=2`):** `~538s` (`8m58s` across all 6 scenes)
- **Cached Re-Render (`6/6` SHA-256 scene cache hits):** `17.138s` total wall time (`0.0s` render-only)
- **Output Size:** `18,155,817` bytes (`17.31 MB`)
- **Failed Frames:** `0`
- **Audio:** `edge-tts` (`hi-IN-MadhurNeural`, 6 segments) + CC0 `coastal_ocean_wind.wav`, `-15.1 LUFS`, `-1.5 dBFS` true peak, zero clipping
- **QA Verdict (`scripts/pk_qa.py`):** `PASS` (`defects: []`)

## 2. GitHub Actions Ubuntu Linux CI Benchmark (Run `50057058811`)
- **CI URL:** `https://github.com/ShyamMohanvis/pramaankatha/actions/runs/50057058811`
- **Environment:** `Linux-7.0.0-1020-azure-x86_64-with-glibc2.43`, `2` vCPUs, `6.67 GiB` RAM available
- **Cold 48s Render (`concurrency=2`):** `703.037s` total wall time (`688.719s` render-only, `2.09` avg render fps)
  - Per-scene render times: `s01` `204.19s`, `s02` `212.50s`, `s03` `224.94s`, `s04` `241.96s`, `s05` `243.86s`, `s06` `231.82s`
  - Node RSS per worker: `146.98–159.36 MB` (`js_heap`: `35.07–43.42 MB`) — *Note: Node RSS reflects the Node controller process only, not Chromium/FFmpeg combined process-tree memory.*
- **Cached Re-Render (`6/6` cache hits):** `6.882s` total wall time (`0.0s` render-only)
- **Output Size:** `18,136,393` bytes (`17.30 MB`)
- **Failed Frames:** `0` (`code_only_passed: true` on all 6 scenes)
- **Audio:** `edge-tts` (`hi-IN-MadhurNeural`, 6 segments) + CC0 ambience, `-15.1 LUFS`, `-1.7 dBFS` true peak, zero clipping
- **QA Verdict (`scripts/pk_qa.py`):** `PASS` (`defects: []`)

> **Muse AI Note:** Muse-specific performance remains unverified until the separate Muse AI account executes `./pk preflight` and `./pk benchmark` inside its own container.
