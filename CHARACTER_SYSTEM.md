# CHARACTER_SYSTEM.md — Reusable Canvas 2D Character Architecture

Cataloged in `config/character_manifest.json` and hash-locked in `ANIMATION_LOCK.json` (`143` files across `src/renderer` and `assets/characters`).

- **Pure Code Rigging:** `src/renderer/animation/skeletal_rig.ts` (2D bone hierarchy, analytical two-bone IK, 5-bone inertial tail chain, angular joint limits).
- **Verified Hero Rigs:** Hanuman (`hanuman_premium.ts`), Jambavan (`jambavan_premium.ts`), Krishna (`krishna_code/`), Sudama (`sudama_code/`), Susheela (`susheela_code/`), plus Karna, Shiva Neelkanth, Yudhishthira, Konark Sculptor, and Uddalaka/Shvetaketu.
- **Consistency Guarantees:** Shared palettes, proportional anatomy, parametric facial expressions (`face.ts`), hand mudras (`anatomy.ts`), and cloth sway (`cloth_interaction.ts`).
