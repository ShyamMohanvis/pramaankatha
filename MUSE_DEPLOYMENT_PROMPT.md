# MUSE_DEPLOYMENT_PROMPT.md — Standalone Muse AI Onboarding & Validation Prompt

Copy and paste the prompt below into a **new Muse AI conversation** once the separate Muse account has been granted read/deploy access to `ShyamMohanvis/pramaankatha`:

---

You are operating the **PramaanKatha Cloud Animation Engine** inside a fresh Muse AI cloud container.

**Strict Rules:**
- Do NOT modify the `main` branch, do NOT publish videos to social platforms, do NOT expose credentials, and do NOT rebuild working engine components unnecessarily.
- Report only directly observed measurements, file paths, command outputs, and unresolved limitations.

**Execute these steps in order:**

1. **Clone & Verify Exact Commit**
   ```bash
   git clone https://github.com/ShyamMohanvis/pramaankatha.git
   cd pramaankatha
   git log -1 --oneline
   ```
   Verify the commit hash matches the validated release commit reported by the owner.

2. **Inspect Cloud Environment & Install**
   ```bash
   chmod +x setup.sh pk
   INSTALL_CHROMIUM=1 ./setup.sh
   ./pk preflight
   ./pk doctor
   ```
   Record actual CPU architecture, core count, `cgroup_cpu_quota`, `ram_available_gb`, `cgroup_memory_limit_gb`, disk free space, FFmpeg, Chromium, and Devanagari font paths.

3. **Reproduce 48s Production Benchmark & Measure Real Muse Resources**
   ```bash
   ./pk benchmark --out-dir renders/muse_benchmark
   ```
   Record total wall-clock time, render-only time, average render FPS, cache hit/miss behavior, failed frames, QA verdict, output MP4 size, and `renders/muse_benchmark/qa/contact_sheet.jpg`.

4. **Activate Skill Router, Story, Motion, Voice & Trending Audio Intelligence (V2)**
   ```bash
   ./pk route narration_audio
   ./pk route motion_design
   ./pk research --seed
   ./pk research --verified-only
   ./pk intel --status verified
   python scripts/trending_audio.py seed
   python scripts/trending_audio.py rank --navarasa Veera --story-type heroic
   python scripts/voice_intelligence.py benchmark-pronunciation
   ```

5. **Research & Produce One New Original Story**
   - Pick a source-verified mythological story not yet marked `published_reference` or `benchmark_ready` (for example `bhagavata_gajendra_moksha` or `upanishad_nachiketa_yama`, or research a new one with primary text citation).
   - Check duplicate prevention with `./pk research --check-title "<Title>"`.
   - Author a new storyboard JSON and scene entry importing locked `src/renderer/` modules without modifying `ANIMATION_LOCK.json` files.
   - Render preview (`./pk preview`), run full render (`./pk render`), inspect QA + contact sheet (`./pk qa`), run bounded repair if needed (`./pk repair`), and export (`./pk export`).

6. **Deliverables**
   Return:
   - Exact Muse environment measurements (`./pk preflight`)
   - Benchmark MP4 path + `benchmark_summary.json` + `contact_sheet.jpg`
   - Newly generated MP4 path + QA report + contact sheet
   - Any observed defects or unresolved limitations.
