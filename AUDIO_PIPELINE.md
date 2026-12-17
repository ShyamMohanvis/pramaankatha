# AUDIO_PIPELINE.md — Narration, Foley & Loudness Pipeline

Managed by `scripts/pk_audio.py` and `audio/sound_design/`.

- **Narration:** Hindi/Hinglish neural TTS via `edge-tts` (`hi-IN-MadhurNeural`, free, no paid API required). When offline or unreachable, falls back cleanly to CC0 ambience-only bed and logs the limitation transparently.
- **Sound Design:** Uses verified CC0 procedural foley from `audio/sound_design/library/` (`license_manifest.json`).
- **Mastering:** Mixed at `48000 Hz` stereo with fade-in/out and EBU R128 loudness normalization (`loudnorm=I=-15:TP=-1.5:LRA=11`), verified against clipping (`max_volume < -0.05 dB`) by `scripts/pk_qa.py`.
