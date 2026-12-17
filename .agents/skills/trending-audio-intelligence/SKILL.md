---
name: trending-audio-intelligence
description: Discover, evaluate, license-gate, and rank trending background audio for PramaanKatha Reels across devotional, cinematic, and Indian classical categories.
---

# Trending Audio Intelligence Skill

## Purpose
Discover, verify licensing, and rank emerging background music and devotional audio tracks for PramaanKatha episodes using a mandatory licensing gate and weighted suitability scoring.

## Activation Conditions
- New episode pre-production audio selection.
- Refreshing 7-14 day trend evidence across permitted sources.
- Generating dual-export (CC0/royalty-free mixed vs. native Instagram audio attachment) plans.

## Execution
```bash
python scripts/trending_audio.py rank --navarasa Veera --story-type heroic
python scripts/trending_audio.py plan --episode pk_jatayu --navarasa Karuna
```

## Mandatory Rules
- Licensing eligibility is a hard gate, never a weighted preference.
- Never invent trending status, usage counts, or licensing terms.
- If live Instagram trend data is inaccessible, report the limitation explicitly and distinguish alternative signals from verified Instagram trends.
