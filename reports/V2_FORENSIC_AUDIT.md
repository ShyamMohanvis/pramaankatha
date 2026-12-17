# V2 Forensic Visual & Creative QA Audit

## Inspected Videos & Contact Sheets
1. `renders/v2_episodes/pk_jatayu_48s/pk_jatayu_48s_cc0_mix.mp4` (`qa/contact_sheet.jpg`) — Independent assessment: **2.5/10**
2. `renders/v2_episodes/pk_hanuman_ocean_48s/pk_hanuman_ocean_48s_cc0_mix.mp4` (`qa/contact_sheet.jpg`) — Independent assessment: **3.5/10**
3. `renders/v2_episodes/pk_dhruva_48s/pk_dhruva_48s_cc0_mix.mp4` (`qa/contact_sheet.jpg`) — Independent assessment: **1.5/10**

---

## Timestamped Defect Register & Root-Cause Traceability

| Video | Timestamp | Observed Visual Defect | Root Cause (File & Function) |
| :--- | :--- | :--- | :--- |
| `pk_hanuman_ocean_48s` | `0.0s–8.0s` | Hanuman floats upright in a stiff standing pose instead of crouching, anticipating, and launching off Mahendragiri cliff. | `cloud_engine/episodes_v2_entry.ts:renderHanumanOcean()` sets `powerStance: 1.0` statically and only tweens `y` from `1440` to `1180`. |
| `pk_hanuman_ocean_48s` | `8.0s–48.0s` | Character hovers vertically in the center of the frame across all 5 remaining scenes — no forward flight lean, no banking, no arm/leg flight silhouette, no tail whip. | `src/renderer/characters/premium/hanuman_premium.ts` lacks a horizontal/diagonal flight orientation & multi-state flight rig; `episodes_v2_entry.ts` keeps `x` near `480–540` with sinusoidal bobbing. |
| `pk_hanuman_ocean_48s` | `0.0s–48.0s` | Identical background framing across all 6 scenes; ocean waves are flat horizontal bands without depth, horizon perspective, foam crests, or layered clouds. | `src/renderer/environments/premium_kishkindha_seashore.ts:drawPremiumKishkindhaSeashore()` draws static horizontal color bands + 2 cliff polygons; `episodes_v2_entry.ts` only applies simple `zoom` (`1.0->1.15->1.0`). |
| `pk_jatayu_48s` | `0.0s–48.0s` | Jatayu is drawn as 2 quadratic curves + an ellipse; Pushpaka Vimana is a trapezoid + semicircle; no Ravana, Sita, or Rama character acting. | `cloud_engine/motion_library.ts:drawFlyingJatayuSilhouette()`, `drawPushpakaChariotSilhouette()` use primitive geometric shapes with zero anatomical feathering or character interaction. |
| `pk_dhruva_48s` | `0.0s–48.0s` | Dhruva is a 3-shape outline silhouette (ellipse + torso + circle) seated motionless in empty space for 48 seconds; no palace rejection, no forest journey, no Vishnu darshan. | `cloud_engine/episodes_v2_entry.ts:renderDhruva()` draws a single static path for all 48s over a dark gradient + dots. |
| All 3 V2 videos | `0.0s–48.0s` | Captions are too small (`22–32px` on `1080px` width) and sit awkwardly near the middle-lower third without cinematic hierarchy. | `src/renderer/subtitles.ts:INSTAGRAM_REELS_PROFILE` caps `fontSize: 32` (`minFontSize: 22`) in `Y=[1340, 1520]`. |
| All 3 V2 videos | QA stage | V2 Creative QA awarded `81`, `89`, and `74` to visually primitive videos. | `scripts/creative_qa.py:evaluate_creative_qa()` awarded points for metadata presence (`len(scenes)>=5`, `len(cameras)>=4`, `motion_delta > 0.5`) rather than inspecting actual character anatomy, silhouette variety, pose transitions, or environment layering. |
