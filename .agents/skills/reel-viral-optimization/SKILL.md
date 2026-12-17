---
name: reel-viral-optimization
description: Data-driven growth, SEO, hook engineering, and audience retention optimization for Reel Studio YouTube Shorts and Reels. Integrates OpenSEO search data with first-party video analytics.
metadata:
  role: Growth Optimizer & Narrative Strategist
  system: Reel Studio Growth Engine
---

# Reel Studio — Viral Growth & Retention Optimization Skill

Use this skill when the user requests:
- Viral video ideas or topic discovery
- SEO optimization for YouTube Shorts, Instagram Reels, or Facebook Reels
- Title, description, hashtag, or keyword package generation
- Opening hook generation and evaluation (0–3 seconds)
- Retention-oriented script editing and pacing analysis
- Video performance analysis and diagnostic troubleshooting
- Controlled growth experiments and content planning
- Pre-publication metadata packages

> [!WARNING]
> **Strict Growth Engine Invariants:**
> 1. **No Guaranteed Virality**: Never promise or claim algorithmic certainty or guaranteed view counts.
> 2. **Zero Fabricated Metrics**: Never invent popularity scores, fake search volumes, or simulated YouTube metrics. If OpenSEO or YouTube Studio data is unavailable, explicitly label it as `unknown` or `unverified`.
> 3. **Cultural Integrity Over Sensationalism**: Never distort sacred mythology or manufacture falsehoods to produce a dramatic hook.
> 4. **No Unapproved Overwrites**: Never silently alter approved scripts, audio, artwork, or render files.
> 5. **Publishing Safety**: `auto_publish: false` remains absolute.

---

## 1. The 10-Stage Growth Pipeline

```
  1. OpenSEO Topic Discovery (Search volume, intent, seasonality)
                    │
                    ▼
  2. Cultural Editorial Shortlist (Pramaan Katha canonical check)
                    │
                    ▼
  3. Opening Hook Engineering (5 distinct types for 0–3s attention)
                    │
                    ▼
  4. Retention Script Review (Scene progression, cut recommendations)
                    │
                    ▼
  5. Visual Storytelling Plan (Meaningful visual contrast per beat)
                    │
                    ▼
  6. Multi-Platform Metadata (5 titles, 3 descriptions, hashtags)
                    │
                    ▼
  7. Cover-Frame Specification (Single focal subject, contrast, mobile safe)
                    │
                    ▼
  8. Pre-Publishing Quality Checklist (Technical QC + Artistic + Factual)
                    │
                    ▼
  9. Real Video Analytics Ingestion (Official YouTube Studio CSV)
                    │
                    ▼
 10. Performance Diagnosis & Controlled Experiment Formulation
```

---

## 2. Topic Discovery & OpenSEO Intelligence

When evaluating topics for Hindi mythology, devotional history, and ancient wisdom:
- Target Market: **India (`locationCode: 2356`)**
- Primary Language: **Hindi (`languageCode: "hi"`)** with Romanized Hinglish search variants
- Query OpenSEO MCP tools:
  - `research_keywords`: Broad discovery from 1–5 seed keywords
  - `get_keyword_metrics`: Exact volume, keyword difficulty (KD), search intent, CPC, and monthly trend curves
  - `get_serp_results`: Live SERP competitor and intent inspection
- **Distinction Rule**: Never conflate Google Web search volume with YouTube Shorts algorithm demand. Web search indicates topic curiosity and long-tail intent; Shorts distribution depends on stayed-to-watch rate and initial swipe velocity.

---

## 3. The 5 Opening Hook Archetypes (0–3 Seconds)

Every approved story must be equipped with 5 alternative hook candidates:

| Hook Type | Narrative Goal | Opening Visual Anchor |
| :--- | :--- | :--- |
| **Type A: Curiosity Question** | Challenges conventional assumption or asks an unanswered mystery. | Extreme close-up of protagonist reacting with surprise or tension. |
| **Type B: Emotional Surprise** | Evokes empathy or awe through a poignant personal sacrifice. | Dramatic character interaction (e.g. tear, offered gift, clasping hands). |
| **Type C: Unexpected Contrast** | Juxtaposes two seemingly incompatible realities (e.g. supreme emperor vs penniless ascetic). | Split-screen or high-contrast diagonal composition between gold and rags. |
| **Type D: Mystery / Riddle** | Sets up a spiritual or moral enigma with immediate narrative stakes. | Unanswered challenge posed by divine arbiter (e.g. Yaksha at the silent lake). |
| **Type E: Striking Action** | Immediate kinetic event; drops viewer in media res. | Dynamic motion event (e.g. divine arrow releasing, ocean waves churning). |

### Hook Specifications (Mandatory Fields)
For every candidate hook, document:
- `narration_hindi`: Exact spoken text
- `first_frame_visual`: Primary visual focal subject
- `on_screen_text`: Bold, legible subtitle hook in safe vertical zone
- `character_action`: Physical gesture or movement
- `camera_movement`: Subtle zoom, push-in, or pan
- `audio_cue`: Sound effect or ambient music transition
- `intended_emotion`: Curiosity, reverence, tension, awe
- `factual_authenticity_check`: Canonical source verification

---

## 4. Retention-Oriented Script Editing (30–50s Guidelines)

1. **Opening 0–3s**: Hook premise; viewer understands the stakes immediately.
2. **Early 3–12s**: Introduce character motive and conflict; establish environment.
3. **Middle 12–35s**: Rapid narrative progression; each scene must reveal a new piece of information. Flag repetition or redundant narration.
4. **Climax & Resolution 35–50s**: Transformation, profound emotional payoff, or timeless Upanishadic moral takeaway.

---

## 5. Metadata & Cover Frame Specifications

### Titles (Generate 5 Categorized Variants)
1. **Search-Focused**: Direct keyword phrasing in Hindi/Hinglish.
2. **Curiosity-Driven**: Poses an intriguing question.
3. **Emotional**: Highlights devotion, friendship, or moral sacrifice.
4. **Explanatory**: Clear narrative description.
5. **Concise Mobile**: Under 50 characters for immediate readability on mobile screens.

### Cover Frame Selection
- Single recognizable character subject (e.g. Shri Krishna's divine smile or Sudama's humble posture).
- High visual contrast (warm gold vs deep obsidian/ocean blue).
- Clean vertical framing avoiding platform UI elements (captions, right-side action buttons).
- Legible Hindi typography in the top-middle third.

---

## 6. Real Performance Analytics & Diagnosis

When YouTube Studio CSV export or official API metrics are provided:
- **Stayed-to-Watch Rate**: `views / (views + swiped_away)`
  - Low (<65%): Opening hook failure, slow frame 1 visual, title mismatch.
  - Good (>75%): Hook successful.
- **Average Percentage Viewed (APV)**:
  - High initial retention with sharp drop at midpoint: Narrative drag, redundant dialogue.
  - Steady curve with high end retention: Excellent pacing and satisfying payoff.
- **Formulate 1–2 Hypotheses**: Frame testable experiments for subsequent episodes.

---

## 7. Storage Structure (`reel/growth/`)

Store all machine-readable records under `reel/growth/`:
- `research/keyword_research.json`
- `topic_briefs/topic_opportunity_report.json`
- `hook_variants/hook_variants.json`
- `distribution/youtube_metadata.json`
- `analytics/performance_diagnosis.json`
- `experiments/growth_experiments_log.json`
- `distribution/viral_reel_prototypes.json`

---

## 8. The 2025/2026 Algorithmic Priority Matrix (Shorts & Reels Discovery)

Short-form recommendation algorithms in 2025/2026 operate on a strict metric hierarchy:

$$\text{Sends-Per-Reach (DM Shares)} > \text{Saves} > \text{Loop Rewatch Rate} > \text{Comments Velocity} > \text{Passive Likes}$$

| Metric | Target Threshold | Algorithmic Consequence |
| :--- | :--- | :--- |
| **Sends-Per-Reach (DM)** | **> 0.08 (8 shares / 100 views)** | Pushes video from local cohort to massive national explore feeds. Signals extreme interpersonal resonance. |
| **Stayed-to-Watch (0-3s)** | **> 78%** | Prevents immediate throttling. Drop-off below 65% halts exploratory distribution at 200–500 views. |
| **Average Percentage Viewed (APV)** | **> 105% (Requires loop)** | Confirms high rewatch interest. Triggers lookalike discovery loops. |
| **Save Rate** | **> 5%** | Indicates high utility, devotional bookmarking, or future reference. |
| **First 45-Min Comment Rate** | **> 2% with creator replies** | Accelerates engagement velocity during the initial testing window. |

---

## 9. Top 10 Competitor Benchmark & Intelligence Matrix

| Competitor Handle | Followers | Core Viral Hook Pattern | Pacing & Audio Cadence | Primary Share Trigger |
| :--- | :--- | :--- | :--- | :--- |
| `@akshatguptaa` | 2.5M+ | Ancient mystery, Chiranjivis walking on earth, unexplained Vedic science. | Rapid cuts, dramatic voice modulation, acoustic tension. | Curiosity / WhatsApp family group shares. |
| `@thecyberzeel` | 2.4M+ | "Why Krishna's mindset beats modern depression" — youth psychological reframing. | High-energy cinematic edits, modern relatable slang. | Relatability / DM shares to struggling friends. |
| `@bhavesh_yuj` | 2.2M+ | "Stop chanting this mantra wrong" — authentic sadhana & ritual correction. | Serene visual aesthetic, crisp mantra audio, high visual clarity. | Saves for daily practice & spiritual guidance shares. |
| `@cinefaistudios` | 1.0M+ | Hyper-realistic war trailers, celestial weapons clashing, visual shock. | Thumping trailer bass, hyper-fast cut frequency. | Pure visual awe / spectacle (low save rate). |
| `@the_sanskrit_channel`| 1.2M+ | Sanskrit word etymology, vibrational science, pure scriptural pramaan. | Elegant typography, deep resonant chanting, calm pacing. | Intellectual pride / Educational saves. |
| `@chitralekhaji` | 3.2M+ | Tears of divine love, intimate Krishna-Radha lilas, heart-melting humility. | Emotional kirtan, acoustic flute, tears and smiles. | Emotional release / Devotional shares. |
| `@authorvineetaggarwal`| 500K+ | Forgotten warriors (Barbareek, Yuyutsu), debunking popular serial myths. | Conversational history, book excerpts, character deep dives. | Debate in comments / Knowledge sharing. |
| `@nirvana.academy23` | 850K+ | Valmiki vs TV serial discrepancies (Laxman Rekha myth-buster). | Fast fact-check cards, direct shloka proof on screen. | Debate in comments / Fact-checking shares. |
| `@jyotsnabokkareddy` | 700K+ | Tragic heroes (Karna's fate, Sita's trial, Bhishma's dilemma). | Melancholic strings, slow emotional push-ins, existential grief. | Empathy / "Life is unfair" relatable DM shares. |
| `@dushyantkislay` | 1.6M+ | High-octane Indian superhero visual universe, Mahadev tandav energy. | Heavy war drums, conch blasts, adrenaline-pumping chants. | Workout / Gym status / Adrenaline shares. |

---

## 10. The Triple-Layer Hook Architecture (0:00 – 0:02.5)

Never open with passive landscape vistas or slow narration. Three hooks must fire simultaneously in frame 1:
1. **Layer 1: Spoken Audio Hook** — Spoken immediately without intro music: a high-stakes mystery, moral dilemma, or counter-intuitive claim.
2. **Layer 2: Visual Action Hook** — High-contrast character reaction at frame 0 (e.g. hand stopping wrist, dagger touching armor, eye flaring with golden prana).
3. **Layer 3: Kinetic Text Hook** — 3–5 bold words placed in the mobile safe zone (Y = 35%–45%), high-contrast gold/yellow text with dark drop stroke.

---

## 11. The 2.5-Second Pattern Interrupt Protocol

To eliminate mid-video retention drops, inject a visual or acoustic pattern interrupt every 2.5 seconds:
- **0.0s**: Hook Focal Close-Up (Intense eye or hand action).
- **2.5s**: Sudden 1.2x Camera Punch-In or angle tilt.
- **5.0s**: Color Tone Shift (e.g. golden palace to humble hermitage indigo).
- **7.5s**: Acoustic Micro-Drop (Music cuts to sudden silence for 1 key word).
- **10.0s**: Kinetic Vector Burst (Divine particles, aura flare, or weapon gleam).
- **12.5s**: Character Interaction (Two characters clash, embrace, or exchange gaze).

---

## 12. The 4 Psychological DM Share Triggers & Seamless Loop Blueprint

To achieve viral Sends-Per-Reach, every reel must be engineered around one of four psychological triggers:
1. **Trigger A: Unconditional Friendship / Divine Loyalty** ("Send this to your Sudama" — friends sharing to validate their bond).
2. **Trigger B: Silent Resilience / Awakening Power** ("Send this to someone fighting a silent battle" — inspirational re-energizer).
3. **Trigger C: Tragic Honor & Moral Dilemma** ("Would you give up everything for your word?" — comment debate & philosophical sharing).
4. **Trigger D: Canonical Myth-Buster** ("What Valmiki Ramayana actually says" — fact-checking shares to prove truth).

### The Seamless Loop Blueprint (For >105% APV)
Write the final line of the script so it grammatically and sonically completes into the opening hook line:
- *Ending line*: `"और यही कारण था कि..."` (And this was why...)
- *Auto-replay to Hook*: `"...श्रीकृष्ण ने सुदामा की तीसरी मुट्ठी रोक ली!"` (...Shri Krishna stopped Sudama's third handful!)
- When the video replays seamlessly, the viewer watches 4–8 seconds of the second loop before realizing it has restarted, pushing APV over 100%.

---

## 13. The Kallaway Engineering System (`@kallawaymarketing` Adaptation)

Adapted from Kane Kallaway's 1B+ view short-form framework, treating virality as mechanical viewer psychology:

### A. The 3-Step Viral Hook Structure (0–3s)
1. **Context Lean**: State a familiar, soothing truth or concrete fact in <1.5s so the target viewer leans in (*"श्रीकृष्ण ने दो मुट्ठी चावल पर दो लोक दे दिए..."*).
2. **Scroll-Stop Interjection**: Disrupt passive scrolling with a sharp contrarian pivot word (*"पर..."*, *"लेकिन..."*, *"मगर रुको..."*).
3. **Contrarian Snapback**: Flip expectation upside down to open an irresistible curiosity loop (*"...तीसरी मुट्ठी पर रुक्मिणी ने हाथ क्यों रोक लिया?"*).

### B. The 4-Component Hook Pre-Flight Check
- **Targeting (Who)**: Specific audience alignment (devotees, seekers, truth-hunters).
- **Tension (Gap)**: Open contradiction or unanswered mystery.
- **Clarity (Zero Friction)**: Simple words; strip academic Sanskrit jargon from the hook.
- **Visual Alignment (Visual Stun Gun)**: Frame 0 visual must match the exact weight of the spoken hook—passing the **Mute Test** (100% understandable with sound off).

### C. The Lock-In Zone (3–7s) & "But / Therefore" Engine
- **Lock-In Zone (3–7s)**: Immediately validate and escalate the hook's premise in seconds 3–7; never drift into backstory before proving the stakes.
- **No "And Then" Storytelling**: Never chain beats linearly (*"and then A, and then B"*). Connect every beat with **BUT** (conflict/obstacle) and **THEREFORE** (consequence/payoff) to sustain dopamine ladders until the final **Reward**.


