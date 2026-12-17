# MUSE_QUICKSTART.md — Standalone Muse AI Operator Guide

## 1. Clone & Install (Non-Sudo Linux)

```bash
git clone https://github.com/ShyamMohanvis/pramaankatha.git
cd pramaankatha
chmod +x setup.sh pk
INSTALL_CHROMIUM=1 ./setup.sh
```

## 2. Inspect Cloud Environment & Preflight

```bash
./pk preflight
./pk doctor
```

Verify `ok: true`, `recommended_concurrency` (`1` if `MemAvailable < 2.5 GiB` or `cgroup_cpu_quota < 1.8`, else `2`), FFmpeg, Chromium, and Devanagari fonts (`NotoSansDevanagari`).

## 3. Discover Skills & Motion Intelligence

```bash
./pk route storytelling
./pk route motion_design
./pk intel camera --status verified
```

## 4. Mythological Research & Story Selection

```bash
./pk research --seed
./pk research Hanuman --verified-only
./pk research --check-title "Your Proposed Story Title"
./pk story ramayana_hanuman_jambavan_kishkindha
```

## 5. Preview, Render, QA & Selective Repair

```bash
# Inspect storyboard
./pk storyboard --storyboard cloud_engine/benchmark_storyboard.json

# Low-res fast preview (540x960 @ 15fps)
./pk preview --out renders/preview_48s.mp4

# Full HD production render (1080x1920 @ 30fps, SHA-256 scene cached)
./pk render --out renders/benchmark_48s.mp4

# Automated QA + 3x2 contact sheet
./pk qa renders/benchmark_48s.mp4 --out-dir renders/qa

# Selective scene re-render (only s03)
./pk render --scenes s03 --out renders/benchmark_48s.mp4

# Bounded QA + repair loop (max 2 retries)
./pk repair --out renders/benchmark_48s.mp4 --max-retries 2

# Verified final export
./pk export renders/benchmark_48s.mp4 --out-dir renders/export
```

## 6. Reproduce Production Benchmark

```bash
./pk benchmark --out-dir renders/benchmark_suite
```

## 7. Troubleshooting & Workspace Persistence

- **Low Memory (`< 2.5 GiB`):** Engine automatically falls back to `concurrency = 1`.
- **Offline TTS:** `scripts/pk_audio.py` falls back to CC0 ambience-only bed if `edge-tts` cannot reach Microsoft endpoints, and records the limitation in the render report.
- **Persistence:** Scene cache is stored in `.pk-cache/scenes/` keyed by SHA-256 of bundle, scene JSON, resolution, FPS, and fonts.
