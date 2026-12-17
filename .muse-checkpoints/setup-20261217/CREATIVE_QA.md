# PramaanKatha — Creative QA, 12s Hanuman diagnostic (2026-12-17)

Verdict: **AUTOMATIC FAIL — diagnostic only, not premium, not production-approved.** No 1080x1920 render attempted.
Evidence: contact sheet (1fps tiles, 0–11s) + frames at 1/3/5/7/9/11s inspected visually.

What the frames show: Hanuman stands upright, essentially static, centre-frame for the full 12s. No close-up, no anticipation/crouch, no leap, no forward flight pose, no visible cloth or tail dynamics, no camera tracking. Background is flat layered gradient hills/sea with a dark foreground band; composition barely changes between s01 (0–6s) and s02 (6–12s) except caption text and aura rays. This matches the rejected V2 pattern: upright figure, repeated idle pose, flat background, slideshow rhythm. Character is a detailed-ish flat vector figure (crown, gada, dhoti) — not a stick figure — but anatomy/acting are mannequin-like, face inexpressive at this size, captions small.

Automatic-fail criteria triggered: upright static pose instead of flight; repeated idle pose; flat/empty environment; static slideshow cutting; no cloth/tail dynamics; no purposeful camera movement.

Scores (owner rubric, no inflation):
- Character design 6/15 — recognisable, costumed, but flat/mannequin.
- Character acting 2/20 — no anticipation, leap, or flight acting.
- Environment 3/10 — layered gradient, no depth/parallax/ocean life.
- Camera/composition 2/15 — static centred framing.
- Lighting/color 4/10 — pleasant sunset palette, aura rays, but flat.
- Storytelling/emotion 2/10 — captions carry story; image does not.
- Motion continuity 2/10 — near-static; scene change is a caption swap.
- Narration/sound 3/10 — CC0 ambience/SFX present, -15.9 LUFS; no narration (TTS blocked).
**Total: 24/100.**

Technical QA (separate): render completed, 0 failed frames, code-only assertion passed, captions in Devanagari render correctly, audio muxed AAC 48kHz.
Next creative step: cinematic-v3 does not exist in repo; a real flight sequence (close-up→anticipation→leap→forward flight with cloth/tail, layered ocean/clouds, tracking camera) must be built/approved before any premium claim. Human creative approval remains mandatory.
