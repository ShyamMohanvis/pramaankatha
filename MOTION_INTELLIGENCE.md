# MOTION_INTELLIGENCE.md — Searchable Motion Technique Library

Managed by `scripts/motion_intelligence.py` and indexed in `config/motion_intelligence.json`.

- **Indexed Techniques:** 18 techniques across all 15 categories (`character_movement`, `facial_expression`, `environmental_animation`, `camera_movement`, `parallax`, `lighting`, `atmospheric_effects`, `particles`, `typography`, `scene_transitions`, `morphing`, `cinematic_composition`, `emotional_emphasis`, `action_sequences`, `symbolic_storytelling`).
- **Status Classification:** `verified`, `implemented`, `experimental`, `reference_only`. Every indexed module path is verified to exist in `src/renderer/`.

Usage:
```bash
./pk intel camera --status verified
./pk intel --category symbolic_storytelling
```
