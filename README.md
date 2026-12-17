# PramaanKatha Cloud Animation Engine

Portable, CPU-efficient, code-based mythological storytelling engine for **PramaanKatha** ([instagram.com/pramaankatha](https://www.instagram.com/pramaankatha/)).

- **100% Deterministic Code-Based Animation:** Pure TypeScript Canvas 2D skeletal rigs, expressions, mudras, layered environments, motivated camera choreography, and Devanagari/Hinglish mobile-safe captions rendered via headless Chromium and piped directly to FFmpeg H.264 + AAC.
- **Zero Paid Video APIs:** No generative video dependencies, no presenter avatar, no generic slideshows.
- **Muse AI Cloud Ready:** Non-sudo `setup.sh`, dynamic cgroup/RAM resource detection, SHA-256 scene caching, selective scene re-rendering, and unified `./pk` CLI.

## Quick Start

```bash
chmod +x setup.sh pk
INSTALL_CHROMIUM=1 ./setup.sh
./pk preflight
./pk doctor
./pk benchmark
```

See [MUSE_QUICKSTART.md](MUSE_QUICKSTART.md) for complete Muse AI cloud operator instructions and [ARCHITECTURE.md](ARCHITECTURE.md) for system design.
