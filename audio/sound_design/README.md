# PRAMAAN KATHA — CINEMATIC EVENT-DRIVEN SOUND DESIGN SYSTEM
**Architectural Standard:** Frame-Accurate Foley & Ambience Integration for Canvas 2D Vector Animation  
**Mastering Target:** EBU R128 / ITU-R BS.1770-4 Broadcast Standard: $-15.5 \pm 0.5$ LUFS, $\le -1.5$ dBTP, 48 kHz / 24-bit / 16-bit Stereo PCM  
**Licensing Standard:** 100% Commercial-Safe (CC0 Public Domain, PDM, CC-BY 4.0 Attributed)

---

## 1. System Overview

The Pramaan Katha Sound Design System elevates the emotional engagement, physical weight, and spatial immersion of daily animated Reels while strictly safeguarding dialogue intelligibility and vector animation purity.

Animation events defined in the canonical TypeScript Canvas 2D timeline are automatically extracted, mapped to acoustic sound events, synchronized with microsecond onset compensation, mixed as isolated SFX stems, and mastered with pristine ElevenLabs Hindi male narration (*Bunty*).

```mermaid
flowchart TD
    A["TypeScript Canvas 2D Animation<br>(Canonical Timeline)"] --> B["Event Extractor<br>(event_extractor.py)"]
    B --> C["Sound Events Manifest<br>(manifests/*_sound_events.json)"]
    D["Openverse API / Sound Catalog<br>(sound_catalog.json)"] --> E["Cue Planner<br>(cue_planner.py)"]
    C --> E
    E -->|Attack Delay Compensation| F["Multi-Track SFX Mixer<br>(sound_mixer.py)"]
    F --> G["Isolated SFX Stem<br>(sfx_stem.wav)"]
    H["ElevenLabs Hindi Narration<br>(narration_master.wav)"] --> I["Broadcast Mastering Engine<br>(loudnorm: -15.5 LUFS / -1.5 dBTP)"]
    G --> I
    I --> J["Master Soundtrack<br>(soundtrack_master.wav)"]
    K["Pristine Master Video<br>(*_master.mp4)"] --> L["Final Muxer<br>(FFmpeg copy:v aac:a 256k)"]
    J --> L
    L --> M["Master Sound-Designed Reel<br>(*_master_sound_designed.mp4)"]
```

---

## 2. Core Architecture Modules

### A. Openverse Search & Licensing Engine (`sound_search.py`, `license_validator.py`)
- **API Endpoint:** `https://api.openverse.org/v1/audio/`
- **Filtering:** Strictly queries `license_type=commercial` with verified `cc0`, `pdm`, or `by` licenses.
- **Audio Standardization:** Transcodes all downloads via FFmpeg to uncompressed 48,000 Hz, 16-bit stereo PCM WAV.
- **License Manifest:** `license_manifest.json` tracks SHA-256 cryptographic hashes, original creator attribution, source URLs, and license text for every asset in `library/`.

### B. Clipwing & Earshot Integration (`cue_planner.py`, `sound_catalog.py`)
- **Earshot Audio Analysis Principles (`Leonxlnx/earshot`):** Evaluates ITU-R BS.1770 K-weighting, 4x polyphase oversampled true peak (dBTP), and envelope rise times (`attack_ms`).
- **Attack-Onset Compensation:** Real acoustic impacts (footsteps, chisel strikes, droplet splashes) have transient build times. The cue planner places audio files prior to visual contact:
  $$\text{time}_{\text{start}} = \max\left(0, \frac{\text{frame}}{\text{FPS}} - \frac{\text{attack\_ms}}{1000}\right)$$
  This guarantees the acoustic energy peak lands exactly on the visual contact frame, eliminating perceived audio sync lag.
- **Constant-Power Stereo Panning:** Translates screen horizontal position ($x \in [-1.0, 1.0]$) to sine/cosine stereo channel weights, maintaining perceived loudness across spatial placement.

### C. Multi-Track Mixer & Mastering Engine (`sound_mixer.py`)
- **Isolated SFX Stems:** Generates a standalone `sfx_stem.wav` containing all background ambiences, foley footsteps, fabric rustles, and transitions.
- **Dialogue Priority & Frequency Separation:**
  - High-pass filters SFX stems at 35 Hz to eliminate sub-bass mud.
  - Low-pass filters SFX stems at 18 kHz to preserve dialogue air.
  - Restricts mid-frequency SFX elements beneath the 400 Hz–3.5 kHz vocal formant range.
- **Broadcast Loudness Normalization:** Uses FFmpeg `loudnorm` and `ebur128` to deliver:
  - **Integrated Loudness ($I$):** $-15.5 \pm 0.5$ LUFS
  - **Maximum True Peak ($TP$):** $\le -1.5$ dBTP
  - **Loudness Range ($LRA$):** $\le 8.0$ LU

---

## 3. Standard Reusable Sound Library (`library/`)

The curated sound library consists of 32 standardized 48kHz stereo WAV assets organized into 8 functional categories:

| Category | Assets | Examples | Purpose |
| :--- | :--- | :--- | :--- |
| **Ambience** | 2 | `sacred_forest_breeze.wav`, `sacred_havan_fire.wav` | Grounding environments (Naimisharanya forest, ashram havan) |
| **Footsteps** | 3 | `rock_sand_footstep.wav`, `heavy_stone_step.wav`, `forest_leaf_step.wav` | Physical ground contact for characters |
| **Fabric** | 3 | `silk_sash_flutter.wav`, `heavy_cotton_robe.wav`, `fine_silk_sway.wav` | Dynamic secondary cloth animation |
| **Water** | 5 | `ocean_wave_surge.wav`, `quiet_lake_lap.wav`, `bowl_water_ripple.wav`, `water_slosh_soft.wav`, `gentle_water_sip.wav` | Liquid actions (ocean tides, enchanted lake, Uddalaka's salt bowl) |
| **Stone** | 4 | `stone_chisel_strike.wav`, `stone_chisel_strike_light.wav`, `steel_chisel_tap.wav`, `stone_surface_rub.wav` | Konark Sun Temple masonry and chisel work |
| **Impacts** | 7 | `wood_staff_tap.wav`, `clay_bowl_tap.wav`, `clay_bowl_lift.wav`, `clay_bowl_place.wav`, `salt_drop_water.wav`, `rock_press_crouch.wav`, `monumental_launch_thud.wav` | Physical object contact, weight shifts, and leap thrusts |
| **Wind** | 3 | `coastal_ocean_wind.wav`, `storm_wind_gust.wav`, `deep_leap_whoosh.wav` | Atmospheric air movement and Hanuman launch dynamics |
| **Transitions** | 5 | `divine_tejas_swell.wav`, `celestial_shimmer.wav`, `divine_dharma_triumph.wav`, `vedic_tanpura_drone.wav`, `temple_gong_sunrise.wav` | Sacred story beats, divine revelations, and temple bells |

---

## 4. Verification & Testing Tools

1. **A/B Preview Test (`ab_preview_test.py`):**
   - Compares Version A (narration only) vs Version B (event-driven sound design) for the 5-second Ramayana preview.
   - Evaluates action readability, dialogue intelligibility, timing precision, and absence of signal masking.
2. **Full Batch Mastering (`batch_sound_master.py`):**
   - Processes all four daily episodes end-to-end.
   - Produces 4 isolated SFX stems, 4 mastered soundtracks, and 4 muxed master MP4s.
3. **Quality Control & Sync Audits:**
   - `qc/ab_test/ab_test_report.json`
   - `qc/final_batch_sound_summary.json`
   - `qc/audio_comparison_report.md`
   - `qc/sync_report.md`
   - `qc/final_mix_qc_report.md`
