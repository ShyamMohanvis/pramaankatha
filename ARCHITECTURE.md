# ARCHITECTURE.md — PramaanKatha Cloud Animation Engine

## Overview

PramaanKatha uses a **Pure TypeScript Canvas 2D + Headless Chromium + Streaming FFmpeg + Python** architecture.

| Layer | Responsibility | Key Modules |
| :--- | :--- | :--- |
| **Unified CLI** | Single entry point for Muse AI and CI | `pk`, `scripts/pk_cli.py` |
| **Runtime & Portability** | Dynamic cgroup/RAM/CPU/font/Chromium discovery | `shared/runtime_env.py`, `shared/fonts.py`, `setup.sh` |
| **Creative Intelligence** | 32-skill registry, 14-workflow router, story DB | `scripts/skill_router.py`, `scripts/story_intelligence.py` |
| **Character & Motion** | Locked Canvas 2D rigs, 2-bone IK, 18 motion techniques | `src/renderer/` (locked), `config/character_manifest.json`, `scripts/motion_intelligence.py` |
| **Scene Engine & Cache** | `esbuild` bundling, SHA-256 scene cache, adaptive concurrency | `cloud_engine/benchmark_entry.ts`, `scripts/pk_render.py`, `scripts/pk_render_worker.mjs` |
| **Audio Pipeline** | Hindi/Hinglish `edge-tts` + CC0 foley mix + `-15 LUFS` loudnorm | `scripts/pk_audio.py`, `audio/sound_design/` |
| **Automated QA & Repair** | FFprobe/FFmpeg/Pillow inspection, contact sheets, bounded repair | `scripts/pk_qa.py` |

## Streaming Frame Pipeline

`pk_render_worker.mjs` launches headless Chromium, evaluates `window.renderSceneFrame(sceneIdx, localFrame, fps)`, captures PNG bytes from `#previewCanvas`, and pipes them directly to `ffmpeg -f image2pipe -vcodec png` stdin. Zero intermediate frame PNGs are written to disk.
