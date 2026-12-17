# PramaanKatha Daily Brief & Pipeline Audit — 2026-11-29 (IST)
**Account:** `@pramaankatha` (YouTube `UCbe5dcsnU_0rakwKtpf9mcA` + Instagram `@pramaankatha` + Facebook `प्रमाण कथा Pramaan Katha`)  
**Data Cutoff:** `2026-11-29T01:47:00+05:30`

---

## 1. Existing Pipeline Audit (Read-Only)
- **Animation Engine:** Pure deterministic HTML5 Canvas 2D (`1080×1920 @ 30fps`, `drawImageCount == 0`) rendered via Playwright Chromium (`render_episode.mjs`) and muxed with FFmpeg (`H.264 High`, `yuv420p`, `48kHz stereo AAC`). **Intact — zero engine changes made.**
- **Voiceover:** Pure ElevenLabs Hindi narration (`eleven_v4`, `voice=3OUAuH7CeDSQhCCijs1Y`, `-15.5 LUFS` two-pass EBU R128 normalization, no background voice/music).
- **Published & Scheduled Inventory:**
  - **16+ published Shorts** (`Nov 20 – Nov 27, 2026`, `3.2K` 28-day views, `7.7` watch hours, `+3` subscribers).
  - **7 new episodes (`Ank 2 – Ank 8`, `60.8s–91.1s`)** scheduled across `2026-11-29` to `2026-12-05` on YouTube Shorts, Instagram Reels, and Facebook Reels with custom covers (`cover_ank_02.png` – `cover_ank_08.png`).
- **Retention & Analytics Gap:**
  - Second-by-second retention curves (`3s`/`10s` drop-off timestamps), Instagram `reach`/`saves`/`shares` exports, and `avg_watch_s` for older Shorts are **UNKNOWN** (not exposed in the Studio list view). Only `reel_13_nails_at_night` exposed `APV = 62%` (~`55.2s` on `89.1s`).

---

## 2. Own Retention & Performance Evidence
- **Top Performers (`1,000+` views):**
  1. `जब भगवान की मृत्यु होती है: पुरी का नबकलेबर रहस्य (Part 1)` (`41s`, Nov 22) → **`1,171` views**
  2. `भगवान खुद चुनते हैं अपनी नई देह: आज्ञामाला रहस्य (Part 2)` (`49s`, Nov 23) → **`1,041` views**
  3. `श्रीकृष्ण और सुदामा का सच्चा प्रेम` (`45s`, Nov 20) → **`351` views**
  4. `सोने-चांदी की कुल्हाड़ियों से काटा जाता है पेड़! (Part 4/6)` (`46s`, Nov 25) → **`332` views**
- **Underperformers (`0–4` views):**
  - `reel_13_nails_at_night` (`90s`, Nov 27) → `2` views (`62% APV`)
  - `Markandeya` Parts 1–3 (`55s–72s`, Nov 23–25) → `4`, `2`, `0` views
  - `Kaal Bhairav` (`40s`, Nov 26) → `1` view
- **3 Data-Backed Learnings for Next Episode:**
  1. **Sweet-Spot Duration (`41s–49s`):** Every `300+` view Short on the channel was `41s–49s`. `reel_13` (`90s`) dropped to `62%` APV (`~55s` watched). Next new episodes must target **`45–55s`** (`~110–135` Hindi words at `~165 WPM`).
  2. **Contradiction / Sacred-Mystery Hooks Beat Generic Openers:** `"जब भगवान की मृत्यु होती है"` (`1,171` views) and `"सोने-चांदी की कुल्हाड़ियों से काटा जाता है पेड़!"` (`332` views) use immediate contradiction/mystery in `0–3s`, whereas `"भाग 1/2/3"` episodic labels (`0–4` views) fail cold-feed discovery.
  3. **Test Variable for Next Episode:** Compress total duration to **`48–52s`** with a **0–2.5s contradiction hook** and **zero "Part N" dependency**, keeping the exact Canvas 2D engine and ElevenLabs voice fixed.

---

## 3. Competitor Intelligence Summary (Ranked 25 Registry + Web Verification)
- **Coverage & Gaps:** Public web verification confirmed positioning and format mechanics for Ranks 1–4 (`@akhyaan.official`, `@ritika_animation`, `@vedastovikings`, `@zoreverr`) and registry baselines from `RANKED_25.md`. Live 2–7d / 7–14d 8-reel age-matched CSV snapshots for Instagram are **UNKNOWN** without an authorized Instagram export/Graph API.
- **Observed Viral Outlier Patterns (from `RANKED_25.md` + S01–S04, S06, S26, S27):**
  - `@akhyaan.official` (Rank 1, `13,890,289` sampled peak / `142,286` median, S01): Folk-art 2D visuals + question-led opening that makes the premise clear in Frame 0 without a hard cut.
  - `@ritika_animation` (Rank 2, `2,139,698` sampled peak / `22,330` median, S02): Fast narration-aligned visual cuts + clear character stakes.
  - `@vedastovikings` (Rank 3, `1,394,115` sampled peak / `69,972` median, S03): Specific epic parva/verse citations in captions + intense character close-ups.
  - `@zoreverr` (Rank 4, `1M+` followers, S04/S27): Conflict-first framing around a consequential divine/moral choice.
  - `@sochozaratv` (Rank 6, `11,402,138` sampled peak, S06): Plain-language moral dilemma + earned reveal.

---

## 4. Five Original Mythological Story Opportunities (Source-Ready, Zero Duplicates, `45–55s` Target)
1. **गंगा अवतरण: महादेव ने गंगा को अपनी जटाओं में क्यों रोका?** (`Shiva / Puranic`)  
   - *Primary Source:* *Valmiki Ramayana • Balakanda* (Sargas 42–43) & *Srimad Bhagavatam* (9.9).  
   - *Stakes:* Ganga's prideful descent would have shattered Bhumi; Shiva absorbs the impact in his *jata* to protect creation.
2. **भीष्म की प्रतिज्ञा और इच्छा-मृत्यु का वरदान** (`Mahabharata`)  
   - *Primary Source:* *Mahabharata • Adi Parva* (Sambhava Parva) & *Bhishma Parva*.  
   - *Stakes:* A son's selfless vow earns him mastery over death—yet traps him on a bed of arrows (*Sharashayya*) for 58 nights waiting for *Uttarayana*.
3. **दशरथ को श्रवण कुमार के पिता का श्राप — अंधापन नहीं, पुत्र-वियोग क्यों?** (`Ramayana`)  
   - *Primary Source:* *Valmiki Ramayana • Ayodhyakanda* (Sargas 63–64).  
   - *Stakes:* One mistaken *Shabdbhedi* arrow seals Dasharatha's final fate years before Rama's exile.
4. **रणछोड़: श्रीकृष्ण ने मथुरा क्यों छोड़ी और द्वारका क्यों बसाई?** (`Vishnu / Krishna`)  
   - *Primary Source:* *Srimad Bhagavatam* (10.50–52) & *Harivamsha*.  
   - *Stakes:* Facing 17–18 attacks by Jarasandha and Kalayavana's siege, Krishna chooses strategic retreat (*Ranchhod*) to save Mathura's citizens from endless bloodshed.
5. **नचिकेता के 3 वरदान: जब यमराज ने एक बालक के सामने झुककर ज्ञान दिया** (`Upanishad`)  
   - *Primary Source:* *Katha Upanishad* (Valli 1, Mantras 1–29).  
   - *Stakes:* Left waiting 3 nights at Death's door without food or water, a fearless boy turns Yama's guilt into the ultimate secret of the *Atman*.
