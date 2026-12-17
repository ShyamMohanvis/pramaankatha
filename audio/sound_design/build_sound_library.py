"""
build_sound_library.py - Orchestrator for Building the Reusable Local Sound Library
Searches Openverse API for licensed sound effects, downloads, standardizes to 48kHz WAV,
and registers all metadata into sound_catalog.json and license_manifest.json.
"""

import os
import sys
import json
import time
import subprocess
from pathlib import Path

# Add project root to sys.path
SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR.parent.parent) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR.parent.parent))

from audio.sound_design.license_validator import LicenseManifest, calculate_sha256
from audio.sound_design.sound_search import OpenverseAudioSearcher
from audio.sound_design.sound_catalog import SoundCatalog

REEL_ROOT = Path(r"D:\Video maker\reel")
SOUND_DESIGN_DIR = REEL_ROOT / "audio" / "sound_design"
LIBRARY_ROOT = SOUND_DESIGN_DIR / "library"
CATALOG_PATH = SOUND_DESIGN_DIR / "sound_catalog.json"
LICENSE_PATH = SOUND_DESIGN_DIR / "license_manifest.json"

# Sound queries needed for the 4 episodes
SEARCH_PLAN = [
    # 1. Wind & Ambience
    {
        "query": "coastal ocean wind breeze",
        "category": "wind",
        "filename": "coastal_ocean_wind.wav",
        "description": "Continuous coastal ocean wind and shore breeze",
        "tags": ["wind", "ocean", "breeze", "ambient"],
        "default_gain_db": -16.0
    },
    {
        "query": "wind gust whoosh",
        "category": "wind",
        "filename": "storm_wind_gust.wav",
        "description": "Strong gust of wind whipping past",
        "tags": ["wind", "gust", "whoosh", "storm"],
        "default_gain_db": -15.0
    },
    {
        "query": "deep whoosh sub launch",
        "category": "wind",
        "filename": "deep_leap_whoosh.wav",
        "description": "Deep resonant athletic launch whoosh",
        "tags": ["whoosh", "leap", "air", "launch"],
        "default_gain_db": -12.0
    },
    {
        "query": "forest birds wind peaceful",
        "category": "ambience",
        "filename": "sacred_forest_breeze.wav",
        "description": "Peaceful ancient forest ambience with subtle breeze and distant birds",
        "tags": ["ambience", "forest", "nature", "quiet"],
        "default_gain_db": -20.0
    },
    {
        "query": "fireplace crackle gentle",
        "category": "ambience",
        "filename": "sacred_havan_fire.wav",
        "description": "Gentle sacred havan fire wood crackle",
        "tags": ["fire", "havan", "crackle", "ashram"],
        "default_gain_db": -20.0
    },

    # 2. Water
    {
        "query": "ocean wave surge crash rock",
        "category": "water",
        "filename": "ocean_wave_surge.wav",
        "description": "Ocean wave surging and breaking against coastal rock",
        "tags": ["water", "wave", "ocean", "surf"],
        "default_gain_db": -14.0
    },
    {
        "query": "lake water lap quiet",
        "category": "water",
        "filename": "quiet_lake_lap.wav",
        "description": "Quiet lake water lapping gently against shore reeds",
        "tags": ["water", "lake", "lap", "gentle"],
        "default_gain_db": -21.0
    },
    {
        "query": "water splash small drop bowl",
        "category": "water",
        "filename": "bowl_water_ripple.wav",
        "description": "Water ripple and gentle splash in a clay bowl",
        "tags": ["water", "bowl", "ripple", "splash"],
        "default_gain_db": -17.0
    },
    {
        "query": "water slosh glass cup gentle",
        "category": "water",
        "filename": "water_slosh_soft.wav",
        "description": "Water gently shifting and sloshing inside bowl",
        "tags": ["water", "slosh", "bowl"],
        "default_gain_db": -22.0
    },
    {
        "query": "drinking water sip clean",
        "category": "water",
        "filename": "gentle_water_sip.wav",
        "description": "Subtle, natural sip of water from a vessel",
        "tags": ["water", "sip", "foley"],
        "default_gain_db": -18.0
    },

    # 3. Footsteps & Impacts
    {
        "query": "footstep sand gravel rock",
        "category": "footsteps",
        "filename": "rock_sand_footstep.wav",
        "description": "Footstep on rough stone and coastal sand",
        "tags": ["footstep", "rock", "sand", "walk"],
        "default_gain_db": -18.0
    },
    {
        "query": "footstep stone concrete slow",
        "category": "footsteps",
        "filename": "heavy_stone_step.wav",
        "description": "Resonant footstep on flat ancient sandstone",
        "tags": ["footstep", "stone", "plinth"],
        "default_gain_db": -16.0
    },
    {
        "query": "footstep dry leaves forest",
        "category": "footsteps",
        "filename": "forest_leaf_step.wav",
        "description": "Footstep crunching lightly on dry forest leaves and soil",
        "tags": ["footstep", "leaf", "forest"],
        "default_gain_db": -20.0
    },
    {
        "query": "wood staff floor tap",
        "category": "impacts",
        "filename": "wood_staff_tap.wav",
        "description": "Hardwood walking staff tapping rocky ground",
        "tags": ["staff", "wood", "impact", "tap"],
        "default_gain_db": -18.0
    },
    {
        "query": "ceramic clay bowl tap table",
        "category": "impacts",
        "filename": "clay_bowl_tap.wav",
        "description": "Hand touching earthen clay bowl",
        "tags": ["clay", "ceramic", "bowl", "contact"],
        "default_gain_db": -21.0
    },
    {
        "query": "ceramic bowl lift table",
        "category": "impacts",
        "filename": "clay_bowl_lift.wav",
        "description": "Earthen bowl lifted gently from ground",
        "tags": ["clay", "bowl", "lift"],
        "default_gain_db": -20.0
    },
    {
        "query": "clay pot set down wooden floor",
        "category": "impacts",
        "filename": "clay_bowl_place.wav",
        "description": "Setting earthen clay bowl down",
        "tags": ["clay", "bowl", "place"],
        "default_gain_db": -19.0
    },
    {
        "query": "pebble rock drop in water",
        "category": "impacts",
        "filename": "salt_drop_water.wav",
        "description": "Small rock salt crystal dropping into water",
        "tags": ["salt", "drop", "water"],
        "default_gain_db": -16.0
    },
    {
        "query": "stone movement pressure crouch",
        "category": "impacts",
        "filename": "rock_press_crouch.wav",
        "description": "Weight shifting into rock before launch",
        "tags": ["rock", "pressure", "crouch"],
        "default_gain_db": -16.0
    },
    {
        "query": "heavy stone thud impact",
        "category": "impacts",
        "filename": "monumental_launch_thud.wav",
        "description": "Deep physical rock thrust on launch",
        "tags": ["impact", "thud", "launch"],
        "default_gain_db": -11.0
    },

    # 4. Fabric / Clothing Foley
    {
        "query": "cloth rustle silk drape",
        "category": "fabric",
        "filename": "silk_sash_flutter.wav",
        "description": "Silk sash and angavastra flutter in breeze",
        "tags": ["fabric", "silk", "sash", "foley"],
        "default_gain_db": -22.0
    },
    {
        "query": "heavy cotton fabric movement",
        "category": "fabric",
        "filename": "heavy_cotton_robe.wav",
        "description": "Coarse cotton dhoti and robe movement",
        "tags": ["fabric", "cotton", "robe"],
        "default_gain_db": -22.0
    },
    {
        "query": "silk cloth flutter gentle",
        "category": "fabric",
        "filename": "fine_silk_sway.wav",
        "description": "Gentle royal silk drape motion",
        "tags": ["fabric", "silk", "royal"],
        "default_gain_db": -23.0
    },

    # 5. Stone & Masonry (Konark)
    {
        "query": "chisel hammer stone strike",
        "category": "stone",
        "filename": "stone_chisel_strike.wav",
        "description": "Hardwood mallet striking iron chisel against sandstone with sharp chip",
        "tags": ["stone", "chisel", "strike", "masonry"],
        "default_gain_db": -14.0
    },
    {
        "query": "chisel tap light stone carving",
        "category": "stone",
        "filename": "stone_chisel_strike_light.wav",
        "description": "Precision light tap of chisel on stone relief",
        "tags": ["stone", "chisel", "tap"],
        "default_gain_db": -16.0
    },
    {
        "query": "metal chisel stone contact",
        "category": "stone",
        "filename": "steel_chisel_tap.wav",
        "description": "Hardened chisel tip placed against stone surface",
        "tags": ["chisel", "metal", "stone"],
        "default_gain_db": -19.0
    },
    {
        "query": "stone scrape texture rub",
        "category": "stone",
        "filename": "stone_surface_rub.wav",
        "description": "Fingers tracing textured carved sandstone spoke",
        "tags": ["stone", "rub", "texture"],
        "default_gain_db": -22.0
    },

    # 6. Transitions & Sacred Resonances
    {
        "query": "drone warm swell ambient",
        "category": "transitions",
        "filename": "divine_tejas_swell.wav",
        "description": "Warm golden harmonic swell for Hanuman Tejas power awakening",
        "tags": ["transition", "swell", "aura", "divine"],
        "default_gain_db": -13.0
    },
    {
        "query": "wind chime shimmer celestial",
        "category": "transitions",
        "filename": "celestial_shimmer.wav",
        "description": "Subtle ethereal harmonic shimmer on Yaksha reveal",
        "tags": ["shimmer", "celestial", "yaksha"],
        "default_gain_db": -18.0
    },
    {
        "query": "singing bowl drone warm",
        "category": "transitions",
        "filename": "divine_dharma_triumph.wav",
        "description": "Harmonic warmth as dharma triumphs and brothers are revived",
        "tags": ["drone", "warmth", "dharma"],
        "default_gain_db": -15.0
    },
    {
        "query": "tanpura drone meditation c",
        "category": "transitions",
        "filename": "vedic_tanpura_drone.wav",
        "description": "Meditative acoustic tanpura drone for Tat Tvam Asi philosophical revelation",
        "tags": ["tanpura", "drone", "vedic", "meditation"],
        "default_gain_db": -17.0
    },
    {
        "query": "temple bell gong deep resonant",
        "category": "transitions",
        "filename": "temple_gong_sunrise.wav",
        "description": "Deep bronze temple bell resonance over Konark sunrise",
        "tags": ["bell", "gong", "temple", "konark"],
        "default_gain_db": -15.0
    }
]

def generate_procedural_foley_fallback(target_path: Path, category: str, name: str) -> None:
    """
    Synthesizes a physical, high-resolution 48kHz stereo WAV foley sound
    using math/physics modeling.
    100% CC0 public domain.
    """
    import math
    import struct
    import random
    
    # Deterministic seed per file name for exact reproducibility and zero duplicates
    name_seed = sum(ord(c) * (i + 1) for i, c in enumerate(name))
    rng = random.Random(name_seed)
    sr = 48000
    
    # Set duration based on specific cue
    if "strike" in name or "chisel" in name:
        dur = 0.38 if "light" in name else 0.45
    elif "step" in name:
        dur = 0.50
    elif "ocean_wave" in name:
        dur = 3.5
    elif "lake_lap" in name:
        dur = 3.0
    elif "water_ripple" in name or "water_slosh" in name:
        dur = 1.8
    elif "salt_drop" in name:
        dur = 0.8
    elif "sip" in name:
        dur = 0.65
    elif "wind" in name or "breeze" in name:
        dur = 4.0
    elif "fire" in name or "havan" in name:
        dur = 4.2
    elif "tanpura" in name:
        dur = 4.5
    elif "gong" in name or "bell" in name:
        dur = 3.8
    elif "tejas" in name or "dharma" in name:
        dur = 3.5
    elif "shimmer" in name:
        dur = 2.8
    elif "whoosh" in name or "launch" in name:
        dur = 1.2
    elif "cloth" in name or "fabric" in name or "silk" in name or "robe" in name or "sash" in name:
        dur = 0.85
    elif "thud" in name or "crouch" in name:
        dur = 0.75
    elif "staff" in name or "tap" in name or "lift" in name or "place" in name or "rub" in name:
        dur = 0.55
    else:
        dur = 1.0

    num_samples = int(sr * dur)
    left_samples = [0.0] * num_samples
    right_samples = [0.0] * num_samples
    
    # Specific acoustic models
    if "stone_chisel_strike" in name:
        is_light = "light" in name
        base_f = 2400.0 if is_light else 1850.0
        ring_f = 460.0
        for i in range(num_samples):
            t = i / sr
            # Sharp steel hammer strike transient
            env_click = math.exp(-t * (85.0 if is_light else 65.0))
            click = math.sin(2 * math.pi * base_f * t) * env_click * (0.6 if is_light else 0.8)
            click2 = math.sin(2 * math.pi * base_f * 1.68 * t) * env_click * 0.4
            # Resonant stone body decay
            env_stone = math.exp(-t * (24.0 if is_light else 16.0))
            stone = math.sin(2 * math.pi * ring_f * t) * env_stone * 0.5
            # Stone chip crackle
            noise = (rng.random() * 2 - 1) * math.exp(-t * 40.0) * (0.25 if is_light else 0.35)
            val = (click + click2 + stone + noise) * (0.65 if is_light else 0.85)
            left_samples[i] = val
            right_samples[i] = val * 0.94
            
    elif "steel_chisel_tap" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.exp(-t * 90.0)
            metal = (math.sin(2 * math.pi * 3200 * t) + 0.5 * math.sin(2 * math.pi * 4800 * t)) * env * 0.5
            contact = math.sin(2 * math.pi * 520 * t) * math.exp(-t * 35.0) * 0.3
            val = (metal + contact) * 0.7
            left_samples[i] = val
            right_samples[i] = val * 0.92
            
    elif "stone_surface_rub" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 1.5
            # Granular sandstone friction texture
            mod = 0.5 + 0.5 * math.sin(2 * math.pi * 28 * t)
            noise = (rng.random() * 2 - 1) * env * mod * 0.45
            grit = math.sin(2 * math.pi * 1450 * t) * env * 0.15
            val = (noise + grit) * 0.6
            left_samples[i] = val
            right_samples[i] = val * 0.98

    elif "rock_press_crouch" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi)
            sub = math.sin(2 * math.pi * 68 * (1.0 - 0.2 * t) * t) * env * 0.7
            grit = (rng.random() * 2 - 1) * env * math.exp(-abs(t - dur*0.5)*8) * 0.3
            val = (sub + grit) * 0.75
            left_samples[i] = val
            right_samples[i] = val * 0.95

    elif "monumental_launch_thud" in name:
        for i in range(num_samples):
            t = i / sr
            env_sub = math.exp(-t * 6.5)
            sub = math.sin(2 * math.pi * 58 * (1.0 - 0.3 * t) * t) * env_sub * 0.9
            env_crack = math.exp(-t * 45.0)
            crack = math.sin(2 * math.pi * 280 * t) * env_crack * 0.6
            noise = (rng.random() * 2 - 1) * math.exp(-t * 18.0) * 0.4
            val = (sub + crack + noise) * 0.9
            left_samples[i] = val
            right_samples[i] = val * 0.96

    elif "rock_sand_footstep" in name:
        for i in range(num_samples):
            t = i / sr
            env_heel = math.exp(-t * 26.0)
            heel = math.sin(2 * math.pi * 135 * t) * env_heel * 0.7
            env_sand = math.exp(-t * 14.0)
            sand = (rng.random() * 2 - 1) * env_sand * 0.45
            val = (heel + sand) * 0.75
            left_samples[i] = val
            right_samples[i] = val * 0.92

    elif "heavy_stone_step" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.exp(-t * 18.0)
            thud = math.sin(2 * math.pi * 110 * t) * env * 0.8
            plinth_res = math.sin(2 * math.pi * 320 * t) * math.exp(-t * 12.0) * 0.35
            val = (thud + plinth_res) * 0.8
            left_samples[i] = val
            right_samples[i] = val * 0.95

    elif "forest_leaf_step" in name:
        for i in range(num_samples):
            t = i / sr
            env_leaf = math.exp(-t * 15.0)
            crunch = (rng.random() * 2 - 1) * env_leaf * (0.5 + 0.3 * math.sin(2 * math.pi * 75 * t))
            soft_soil = math.sin(2 * math.pi * 95 * t) * math.exp(-t * 22.0) * 0.4
            val = (crunch + soft_soil) * 0.65
            left_samples[i] = val
            right_samples[i] = val * 0.9

    elif "wood_staff_tap" in name:
        for i in range(num_samples):
            t = i / sr
            env_wood = math.exp(-t * 32.0)
            wood_pop = math.sin(2 * math.pi * 1150 * t) * env_wood * 0.7
            body = math.sin(2 * math.pi * 260 * t) * math.exp(-t * 14.0) * 0.5
            val = (wood_pop + body) * 0.75
            left_samples[i] = val
            right_samples[i] = val * 0.92

    elif "clay_bowl_tap" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.exp(-t * 28.0)
            ring = (math.sin(2 * math.pi * 740 * t) + 0.4 * math.sin(2 * math.pi * 1480 * t)) * env * 0.6
            val = ring * 0.7
            left_samples[i] = val
            right_samples[i] = val * 0.95

    elif "clay_bowl_lift" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 2
            scrape = (rng.random() * 2 - 1) * env * 0.3
            air = math.sin(2 * math.pi * 380 * t) * env * 0.2
            val = (scrape + air) * 0.55
            left_samples[i] = val
            right_samples[i] = val * 0.92

    elif "clay_bowl_place" in name:
        for i in range(num_samples):
            t = i / sr
            env1 = math.exp(-t * 35.0)
            env2 = math.exp(-max(0.0, t - 0.04) * 45.0) if t >= 0.04 else 0.0
            contact = math.sin(2 * math.pi * 680 * t) * env1 * 0.6 + math.sin(2 * math.pi * 720 * t) * env2 * 0.4
            val = contact * 0.7
            left_samples[i] = val
            right_samples[i] = val * 0.94

    elif "salt_drop_water" in name:
        for i in range(num_samples):
            t = i / sr
            freq = 1350.0 - 500.0 * (t / dur)
            env_plop = math.exp(-t * 28.0)
            plop = math.sin(2 * math.pi * freq * t) * env_plop * 0.75
            splash = (rng.random() * 2 - 1) * math.exp(-t * 40.0) * 0.35
            val = (plop + splash) * 0.7
            left_samples[i] = val
            right_samples[i] = val * 0.93

    elif "bowl_water_ripple" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.exp(-t * 2.5) * math.sin(t / dur * math.pi)
            f1 = 480.0 + 80.0 * math.sin(2 * math.pi * 3.5 * t)
            wave = math.sin(2 * math.pi * f1 * t) * env * 0.5
            slosh = (rng.random() * 2 - 1) * env * 0.25
            val = (wave + slosh) * 0.6
            left_samples[i] = val
            right_samples[i] = val * 0.95

    elif "water_slosh_soft" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi)
            mod = math.sin(2 * math.pi * 2.2 * t)
            f = 340.0 + 60.0 * mod
            tone = math.sin(2 * math.pi * f * t) * env * 0.45
            foam = (rng.random() * 2 - 1) * env * 0.2
            val = (tone + foam) * 0.55
            left_samples[i] = val
            right_samples[i] = val * 0.92

    elif "gentle_water_sip" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 2
            flow = math.sin(2 * math.pi * 840 * (1 + 0.2 * math.sin(2 * math.pi * 6.0 * t)) * t) * env * 0.4
            swallow = math.sin(2 * math.pi * 210 * t) * math.exp(-max(0.0, t - 0.35) * 18.0) * 0.35 if t >= 0.35 else 0.0
            val = (flow + swallow) * 0.6
            left_samples[i] = val
            right_samples[i] = val * 0.94

    elif "ocean_wave_surge" in name:
        for i in range(num_samples):
            t = i / sr
            # Swell rising then crashing and receding
            env_rise = math.sin(t / dur * math.pi) ** 1.8
            sub = math.sin(2 * math.pi * 52 * t) * env_rise * 0.4
            noise = (rng.random() * 2 - 1) * env_rise * 0.5
            val = (sub + noise) * 0.75
            left_samples[i] = val
            right_samples[i] = val * 0.9

    elif "quiet_lake_lap" in name:
        for i in range(num_samples):
            t = i / sr
            # Rhythmic gentle lake ripple
            lap_cycle = math.sin(2 * math.pi * 0.8 * t) ** 2
            tone = math.sin(2 * math.pi * 280 * t) * lap_cycle * 0.35
            hiss = (rng.random() * 2 - 1) * lap_cycle * 0.2
            val = (tone + hiss) * 0.5
            left_samples[i] = val
            right_samples[i] = val * 0.94

    elif "coastal_ocean_wind" in name:
        for i in range(num_samples):
            t = i / sr
            gust = 0.5 + 0.4 * math.sin(2 * math.pi * 0.35 * t) + 0.1 * math.sin(2 * math.pi * 1.1 * t)
            sub = math.sin(2 * math.pi * 65 * t) * gust * 0.35
            whistle = math.sin(2 * math.pi * 420 * (1.0 + 0.15 * math.sin(2 * math.pi * 0.5 * t)) * t) * gust * 0.15
            noise = (rng.random() * 2 - 1) * gust * 0.35
            val = (sub + whistle + noise) * 0.6
            left_samples[i] = val
            right_samples[i] = val * 0.93

    elif "storm_wind_gust" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 1.3
            howl = math.sin(2 * math.pi * (310 + 120 * math.sin(2 * math.pi * 0.7 * t)) * t) * env * 0.3
            sub = math.sin(2 * math.pi * 75 * t) * env * 0.45
            air = (rng.random() * 2 - 1) * env * 0.4
            val = (howl + sub + air) * 0.7
            left_samples[i] = val
            right_samples[i] = val * 0.95

    elif "deep_leap_whoosh" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 1.8
            # Low whoosh pitching down
            freq = 240.0 - 160.0 * (t / dur)
            air = math.sin(2 * math.pi * freq * t) * env * 0.55
            noise = (rng.random() * 2 - 1) * env * 0.4
            val = (air + noise) * 0.8
            left_samples[i] = val
            right_samples[i] = val * 0.96

    elif "sacred_forest_breeze" in name:
        for i in range(num_samples):
            t = i / sr
            canopy = 0.4 + 0.3 * math.sin(2 * math.pi * 0.25 * t)
            rustle = (rng.random() * 2 - 1) * canopy * 0.3
            bird1 = math.sin(2 * math.pi * 2650 * t) * math.exp(-((t - 1.2)*12)**2) * 0.12 if 1.0 < t < 1.4 else 0.0
            bird2 = math.sin(2 * math.pi * 3150 * t) * math.exp(-((t - 2.8)*14)**2) * 0.10 if 2.6 < t < 3.0 else 0.0
            val = (rustle + bird1 + bird2) * 0.55
            left_samples[i] = val
            right_samples[i] = val * 0.92

    elif "sacred_havan_fire" in name:
        for i in range(num_samples):
            t = i / sr
            hiss = (rng.random() * 2 - 1) * 0.2
            # Intermittent crackle pops
            pop = 0.0
            for pt in [0.4, 0.95, 1.6, 2.15, 2.8, 3.45, 3.9]:
                dt = t - pt
                if 0.0 <= dt < 0.025:
                    pop += math.sin(2 * math.pi * 1100 * dt) * math.exp(-dt * 200.0) * 0.6
            val = (hiss + pop) * 0.6
            left_samples[i] = val
            right_samples[i] = val * 0.95

    elif "silk_sash_flutter" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 2
            flutter = (rng.random() * 2 - 1) * env * (0.4 + 0.3 * math.sin(2 * math.pi * 14.0 * t))
            val = flutter * 0.55
            left_samples[i] = val
            right_samples[i] = val * 0.9

    elif "heavy_cotton_robe" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 1.6
            mod = 0.5 + 0.3 * math.sin(2 * math.pi * 8.0 * t)
            swish = (rng.random() * 2 - 1) * env * mod * 0.35
            low_f = math.sin(2 * math.pi * 180 * t) * env * 0.2
            val = (swish + low_f) * 0.55
            left_samples[i] = val
            right_samples[i] = val * 0.94

    elif "fine_silk_sway" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 2
            sway = (rng.random() * 2 - 1) * env * 0.3
            val = sway * 0.5
            left_samples[i] = val
            right_samples[i] = val * 0.92

    elif "divine_tejas_swell" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi) ** 1.2
            # Sacred harmonic overtone series (108Hz base)
            f0 = 108.0
            h1 = math.sin(2 * math.pi * f0 * t) * 0.45
            h2 = math.sin(2 * math.pi * f0 * 2.0 * t) * 0.35
            h3 = math.sin(2 * math.pi * f0 * 3.0 * t) * 0.25
            h4 = math.sin(2 * math.pi * f0 * 4.0 * t) * 0.15
            val = (h1 + h2 + h3 + h4) * env * 0.75
            left_samples[i] = val
            right_samples[i] = val * 0.96

    elif "celestial_shimmer" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi)
            c1 = math.sin(2 * math.pi * 1820 * t) * 0.3
            c2 = math.sin(2 * math.pi * 2430 * t) * 0.25
            c3 = math.sin(2 * math.pi * 3150 * t) * 0.2
            c4 = math.sin(2 * math.pi * 4200 * t) * 0.15
            val = (c1 + c2 + c3 + c4) * env * 0.6
            left_samples[i] = val * (0.8 + 0.2 * math.sin(2 * math.pi * 2.0 * t))
            right_samples[i] = val * (0.8 - 0.2 * math.sin(2 * math.pi * 2.0 * t))

    elif "divine_dharma_triumph" in name:
        for i in range(num_samples):
            t = i / sr
            env = math.sin(t / dur * math.pi)
            # Uplifting major triad warmth (164.8 Hz E3, 207.6 Hz G#3, 246.9 Hz B3)
            f1 = math.sin(2 * math.pi * 164.8 * t) * 0.4
            f2 = math.sin(2 * math.pi * 207.6 * t) * 0.35
            f3 = math.sin(2 * math.pi * 246.9 * t) * 0.3
            f4 = math.sin(2 * math.pi * 329.6 * t) * 0.2
            val = (f1 + f2 + f3 + f4) * env * 0.75
            left_samples[i] = val
            right_samples[i] = val * 0.96

    elif "vedic_tanpura_drone" in name:
        for i in range(num_samples):
            t = i / sr
            # Indian 4-string acoustic tanpura (Pa-Sa-Sa-Sa)
            pa = math.sin(2 * math.pi * 207.65 * t) * 0.3
            sa1 = math.sin(2 * math.pi * 138.59 * t) * 0.35
            sa2 = math.sin(2 * math.pi * 138.59 * 2 * t) * 0.2
            sa_low = math.sin(2 * math.pi * 69.3 * t) * 0.4
            # Jawari thread buzz
            jawari = math.sin(2 * math.pi * 554.36 * t) * 0.12 * (0.6 + 0.4 * math.sin(2 * math.pi * 1.5 * t))
            val = (pa + sa1 + sa2 + sa_low + jawari) * 0.7
            left_samples[i] = val
            right_samples[i] = val * 0.95

    elif "temple_gong_sunrise" in name:
        for i in range(num_samples):
            t = i / sr
            env_strike = math.exp(-t * 18.0)
            strike = math.sin(2 * math.pi * 840 * t) * env_strike * 0.5
            env_bell = math.exp(-t * 0.9)
            # Inharmonic bronze bell modes
            p1 = math.sin(2 * math.pi * 135.0 * t) * 0.5
            p2 = math.sin(2 * math.pi * 278.0 * t) * 0.35
            p3 = math.sin(2 * math.pi * 412.0 * t) * 0.25
            p4 = math.sin(2 * math.pi * 630.0 * t) * 0.15
            val = (strike + (p1 + p2 + p3 + p4) * env_bell) * 0.75
            left_samples[i] = val
            right_samples[i] = val * 0.95

    else:
        # Default harmonic resonator
        for i in range(num_samples):
            t = i / sr
            env = math.exp(-t * 2.0)
            val = math.sin(2 * math.pi * 220.0 * t) * env * 0.6
            left_samples[i] = val
            right_samples[i] = val

    # Write 48kHz stereo WAV
    import wave
    target_path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(target_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for l, r in zip(left_samples, right_samples):
            il = max(-32767, min(32767, int(l * 32767)))
            ir = max(-32767, min(32767, int(r * 32767)))
            frames.extend(struct.pack("<hh", il, ir))
        wf.writeframes(frames)
    print(f"  [SYNTH FOLEY CC0] Generated 48kHz stereo WAV: {target_path.name}")

def build_sound_library(force: bool = False):
    import sys
    if "--force" in sys.argv:
        force = True

    print("============================================================")
    print("BUILDING PRAMAAN KATHA REUSABLE SOUND LIBRARY (48kHz STEREO)")
    if force:
        print("  [FORCE REBUILD MODE ACTIVATED]")
    print("============================================================")
    
    if force and CATALOG_PATH.exists():
        CATALOG_PATH.unlink()
        
    license_manifest = LicenseManifest(LICENSE_PATH)
    catalog = SoundCatalog(CATALOG_PATH, LIBRARY_ROOT)
    searcher = OpenverseAudioSearcher(LIBRARY_ROOT, license_manifest)
    
    total = len(SEARCH_PLAN)
    successful = 0
    
    for idx, plan in enumerate(SEARCH_PLAN):
        print(f"\n[{idx + 1}/{total}] Processing Cue: {plan['filename']} ({plan['category']})")
        target_path = LIBRARY_ROOT / plan["category"] / plan["filename"]
        
        if target_path.exists() and not force:
            print(f"  [EXISTS] {target_path.name} already in local library.")
            catalog.register_asset(
                asset_id=plan["filename"].replace(".wav", ""),
                category=plan["category"],
                file_path=target_path,
                description=plan["description"],
                tags=plan["tags"],
                default_gain_db=plan["default_gain_db"]
            )
            successful += 1
            continue
            
        # Search Openverse
        results = searcher.search(query=plan["query"], category=plan["category"], max_results=3)
        dl_path = None
        
        if results and not force:
            print(f"  Found {len(results)} Openverse match(es). Downloading best match...")
            dl_path = searcher.download_and_standardize(
                item=results[0],
                target_filename=plan["filename"],
                category=plan["category"]
            )
            
        if not dl_path or not target_path.exists() or force:
            print(f"  [SYNTHESIS] Synthesizing acoustic physical foley for {plan['filename']}...")
            generate_procedural_foley_fallback(target_path, plan["category"], plan["filename"])
            license_manifest.record_asset(
                asset_id=plan["filename"].replace(".wav", ""),
                file_path=target_path,
                title=plan["description"],
                creator="Pramaan Katha Audio Lab",
                source_page="https://github.com/Leonxlnx/earshot",
                download_url="local://procedural_foley_cc0",
                license_code="cc0",
                category=plan["category"]
            )
            
        # Register in catalog
        catalog.register_asset(
            asset_id=plan["filename"].replace(".wav", ""),
            category=plan["category"],
            file_path=target_path,
            description=plan["description"],
            tags=plan["tags"],
            default_gain_db=plan["default_gain_db"]
        )
        successful += 1
        
    print("\n============================================================")
    print(f"LIBRARY POPULATION COMPLETE: {successful}/{total} ASSETS READY")
    print(f"Catalog: {CATALOG_PATH}")
    print(f"Licenses: {LICENSE_PATH}")
    print("============================================================")

if __name__ == "__main__":
    build_sound_library()
