# PramaanKatha V3 — Phase 1 Deliverables Report

1. **Timestamped Forensic Audit:** [V2_FORENSIC_AUDIT.md](V2_FORENSIC_AUDIT.md)
2. **Original Character Model & Pose Sheets:** `renders/v3_poc/sheets/hanuman_v3_pose_sheet.png` (6 key flight poses)
3. **Character Expression Sheet:** `renders/v3_poc/sheets/hanuman_v3_expression_sheet.png` (all 11 expressions)
4. **Three Visual Direction Previews:** `renders/v3_poc/sheets/style_a_vector.png`, `style_b_painterly.png`, `style_c_cel_shaded.png`
5. **Architecture Comparison:** Selected **Hybrid Painterly 2.5D Atmospheric Environments + Cel-Shaded Variable-Line-Weight Vector Characters** over WebGL/Three.js/Blender to preserve 100% deterministic CPU-only Linux/Muse compatibility and direct Chromium-to-FFmpeg streaming.
6. **Final Selected Style:** `cel_shaded` character contours + `painterly_25d` 6-layer sky/sun/cloud/ocean atmosphere.
7. **12-Second Hanuman Flight MP4 (`1080×1920`, `30 FPS`, `H.264` + `AAC 48 kHz`):** `renders/v3_poc/hanuman_flight_12s_v3.mp4` (`6,104,618` bytes, `0` failed frames).
8. **Before-and-After Comparison:** V2 (`pk_hanuman_ocean_48s`) hovered vertically in a static standing pose (`3.5/10`, rejected by `creative_qa_v3.py` at `30/100`); V3 transitions through crouch anticipation, cliff shockwave launch, diagonal forward flight, close-tracking banking, and heroic wide scale.
9. **Contact Sheet:** `renders/v3_poc/qa/contact_sheet.jpg`
10. **Animation Breakdown:** `cinematic_v3/rig/skeletal_v3.ts` (2-bone IK, squash & stretch, 6-segment inertial tail), `cinematic_v3/rig/hanuman_flight.ts` (8-state flight machine).
11. **Audio & Licensing:** `coastal_ocean_wind.wav`, `monumental_launch_thud.wav`, `deep_leap_whoosh.wav` (all verified CC0-1.0 in `audio/sound_design/license_manifest.json`) + Hindi `edge-tts` (`hi-IN-MadhurNeural`).
12. **AV Sync:** SFX impacts timed to `3.0s` takeoff and `3.2s` launch whoosh; `-15 LUFS` normalized.
13. **3 Recursive Improvement Passes:**
    - *Pass 1 (`122.2s`):* Revealed elbow/knee joint circles, stubby feet, elliptical clouds, expression sheet label overlap.
    - *Pass 2 (`124.9s`):* Replaced limb segments with continuous 2-bone Bezier silhouettes (`drawContinuousTwoBoneLimb`), added sculpted feet + nupura anklets, organic Bezier cumulus clouds, clipped expression cards, and tight `s04` tracking camera.
    - *Pass 3 (`188.6s`):* Added muscular neck & trapezius contour and fixed blink timing so all 11 expressions and `s01`/`s04` eyes remain open and tracking.
14. **Independent QA Assessment:** `tech_qa: PASS`, `creative_qa_v3: 88/100`, `gate: PENDING_HUMAN_VISUAL_APPROVAL`. Independent human visual approval is required before Phase 2.
15. **Performance Measurements (Windows 11):** Pass 3 full render + sheets + QA wall time: `188.602s`, `0` failed frames, `6,104,618` bytes.
16. **Remaining Limitations:** Only Hanuman V3 is fully reconstructed in Phase 1; Jatayu, Ravana, Sita, Rama, Lakshmana, Dhruva, Vishnu, and Jambavan V3 rigs are queued for Phase 2 pending owner approval of this POC.
