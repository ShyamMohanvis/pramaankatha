"""
event_extractor.py - Frame-Accurate Animation Sound Event Extractor
Extracts physical action onsets and cues from canonical animation timelines into sound_events manifests.
"""

import os
import json
from pathlib import Path
from typing import Dict, List, Any

REEL_ROOT = Path(r"D:\Video maker\reel")
PRODUCTIONS_DIR = REEL_ROOT / "productions"
SOUND_DESIGN_DIR = REEL_ROOT / "audio" / "sound_design"
MANIFESTS_DIR = SOUND_DESIGN_DIR / "manifests"

EVENT_DEFINITIONS: Dict[str, List[Dict[str, Any]]] = {
    "daily01_ramayana_hanuman": [
        {
            "event_id": "ram_01_wind_ocean",
            "scene_id": "shot_01_01",
            "frame": 0,
            "type": "wind",
            "object": "coastal_breeze",
            "intensity": "medium",
            "duration_ms": 3200,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/wind/coastal_ocean_wind.wav",
            "gain_db": -16.0,
            "notes": "Continuous coastal breeze over Kishkindha rocky shore"
        },
        {
            "event_id": "ram_02_water_waves",
            "scene_id": "shot_01_01",
            "frame": 25,
            "type": "water_move",
            "object": "shore_waves",
            "intensity": "medium",
            "duration_ms": 2200,
            "pan": -0.2,
            "required": True,
            "sound_file": "library/water/ocean_wave_surge.wav",
            "gain_db": -14.0,
            "notes": "Wave crest crashing against granite shore rocks"
        },
        {
            "event_id": "ram_03_cloth_sash",
            "scene_id": "shot_01_02",
            "frame": 110,
            "type": "cloth_move",
            "object": "vanara_sash",
            "intensity": "soft",
            "duration_ms": 500,
            "pan": 0.2,
            "required": False,
            "sound_file": "library/fabric/silk_sash_flutter.wav",
            "gain_db": -22.0,
            "notes": "Angada and vanaras shifting posture in anxious discussion"
        },
        {
            "event_id": "ram_04_pause_calm",
            "scene_id": "shot_01_03",
            "frame": 190,
            "type": "dramatic_pause",
            "object": "hanuman_contemplation",
            "intensity": "subtle",
            "duration_ms": 1200,
            "pan": 0.0,
            "required": True,
            "sound_file": "",
            "gain_db": 0.0,
            "notes": "Ambient dip as Hanuman sits quietly beside carved rock"
        },
        {
            "event_id": "ram_05_step_jambavan_1",
            "scene_id": "shot_01_04",
            "frame": 260,
            "type": "footstep",
            "object": "jambavan_feet",
            "intensity": "medium",
            "duration_ms": 400,
            "pan": -0.4,
            "required": True,
            "sound_file": "library/footsteps/rock_sand_footstep.wav",
            "gain_db": -18.0,
            "notes": "Elder Jambavan takes his first grounded step forward"
        },
        {
            "event_id": "ram_06_step_jambavan_2",
            "scene_id": "shot_01_04",
            "frame": 298,
            "type": "footstep",
            "object": "jambavan_feet",
            "intensity": "medium",
            "duration_ms": 400,
            "pan": -0.3,
            "required": True,
            "sound_file": "library/footsteps/rock_sand_footstep.wav",
            "gain_db": -18.5,
            "notes": "Jambavan second measured stride toward Hanuman"
        },
        {
            "event_id": "ram_07_impact_staff",
            "scene_id": "shot_01_04",
            "frame": 330,
            "type": "impact",
            "object": "elder_staff",
            "intensity": "soft",
            "duration_ms": 300,
            "pan": -0.2,
            "required": True,
            "sound_file": "library/impacts/wood_staff_tap.wav",
            "gain_db": -19.0,
            "notes": "Hardwood staff taps rocky coastal ground"
        },
        {
            "event_id": "ram_08_cloth_robe",
            "scene_id": "shot_01_04",
            "frame": 350,
            "type": "cloth_move",
            "object": "jambavan_robe",
            "intensity": "soft",
            "duration_ms": 600,
            "pan": -0.2,
            "required": False,
            "sound_file": "library/fabric/heavy_cotton_robe.wav",
            "gain_db": -22.0,
            "notes": "Jambavan raises arm in blessing mudra"
        },
        {
            "event_id": "ram_09_step_rise",
            "scene_id": "shot_01_05",
            "frame": 510,
            "type": "footstep",
            "object": "hanuman_feet",
            "intensity": "strong",
            "duration_ms": 650,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/footsteps/heavy_stone_step.wav",
            "gain_db": -14.0,
            "notes": "Hanuman actively rises off rock into power stance"
        },
        {
            "event_id": "ram_10_reveal_tejas",
            "scene_id": "shot_01_05",
            "frame": 570,
            "type": "scene_reveal",
            "object": "tejas_aura",
            "intensity": "climactic",
            "duration_ms": 1600,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/transitions/divine_tejas_swell.wav",
            "gain_db": -13.0,
            "notes": "Golden Tejas aura flares as fists clench"
        },
        {
            "event_id": "ram_11_wind_divine",
            "scene_id": "shot_01_05",
            "frame": 640,
            "type": "wind",
            "object": "divine_wind",
            "intensity": "strong",
            "duration_ms": 1400,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/wind/storm_wind_gust.wav",
            "gain_db": -15.0,
            "notes": "Divine wind whips sash and tail high"
        },
        {
            "event_id": "ram_12_impact_crouch",
            "scene_id": "shot_01_06",
            "frame": 730,
            "type": "impact",
            "object": "hanuman_stance",
            "intensity": "medium",
            "duration_ms": 500,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/impacts/rock_press_crouch.wav",
            "gain_db": -15.0,
            "notes": "Deep crouch into clifftop rock preparing leap"
        },
        {
            "event_id": "ram_13_impact_launch",
            "scene_id": "shot_01_06",
            "frame": 820,
            "type": "impact",
            "object": "hanuman_feet",
            "intensity": "climactic",
            "duration_ms": 1100,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/impacts/monumental_launch_thud.wav",
            "gain_db": -11.0,
            "notes": "Hanuman feet launch off mountain rock"
        },
        {
            "event_id": "ram_14_wind_leap",
            "scene_id": "shot_01_06",
            "frame": 824,
            "type": "wind",
            "object": "leap_whoosh",
            "intensity": "strong",
            "duration_ms": 1500,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/wind/deep_leap_whoosh.wav",
            "gain_db": -12.0,
            "notes": "Massive air displacement whoosh as leap initiates across ocean"
        }
    ],

    "daily02_mahabharata_nakula": [
        {
            "event_id": "mb_01_ambience_forest",
            "scene_id": "shot_02_01",
            "frame": 0,
            "type": "wind",
            "object": "forest_ambience",
            "intensity": "subtle",
            "duration_ms": 4320,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/ambience/sacred_forest_breeze.wav",
            "gain_db": -19.0,
            "notes": "Dwaita forest canopy breeze with gentle distant birds"
        },
        {
            "event_id": "mb_02_step_shore_1",
            "scene_id": "shot_02_01",
            "frame": 40,
            "type": "footstep",
            "object": "yudhishthira_feet",
            "intensity": "soft",
            "duration_ms": 400,
            "pan": -0.2,
            "required": True,
            "sound_file": "library/footsteps/forest_leaf_step.wav",
            "gain_db": -20.0,
            "notes": "Yudhishthira walks along dry leaves and sand"
        },
        {
            "event_id": "mb_03_step_shore_2",
            "scene_id": "shot_02_01",
            "frame": 75,
            "type": "footstep",
            "object": "yudhishthira_feet",
            "intensity": "soft",
            "duration_ms": 400,
            "pan": -0.1,
            "required": True,
            "sound_file": "library/footsteps/forest_leaf_step.wav",
            "gain_db": -20.5,
            "notes": "Yudhishthira second step nearing lake shore"
        },
        {
            "event_id": "mb_04_cloth_settle",
            "scene_id": "shot_02_01",
            "frame": 105,
            "type": "cloth_move",
            "object": "royal_uttariya",
            "intensity": "soft",
            "duration_ms": 500,
            "pan": 0.0,
            "required": False,
            "sound_file": "library/fabric/fine_silk_sway.wav",
            "gain_db": -24.0,
            "notes": "Silk angavastra settles as he stops"
        },
        {
            "event_id": "mb_05_pause_grief",
            "scene_id": "shot_02_02",
            "frame": 140,
            "type": "dramatic_pause",
            "object": "dharmic_sorrow",
            "intensity": "subtle",
            "duration_ms": 2000,
            "pan": 0.0,
            "required": True,
            "sound_file": "",
            "gain_db": 0.0,
            "notes": "Deep reverent silence looking upon fallen brothers"
        },
        {
            "event_id": "mb_06_reveal_yaksha",
            "scene_id": "shot_02_03",
            "frame": 255,
            "type": "scene_reveal",
            "object": "yaksha_radiance",
            "intensity": "medium",
            "duration_ms": 1500,
            "pan": 0.5,
            "required": True,
            "sound_file": "library/transitions/celestial_shimmer.wav",
            "gain_db": -18.0,
            "notes": "Ethereal Yaksha materializes above lake with emerald glow"
        },
        {
            "event_id": "mb_07_water_lake",
            "scene_id": "shot_02_03",
            "frame": 320,
            "type": "water_move",
            "object": "lake_lap",
            "intensity": "subtle",
            "duration_ms": 1200,
            "pan": -0.3,
            "required": True,
            "sound_file": "library/water/quiet_lake_lap.wav",
            "gain_db": -21.0,
            "notes": "Gentle water lap against lake reeds"
        },
        {
            "event_id": "mb_08_cloth_kunti",
            "scene_id": "shot_02_04",
            "frame": 470,
            "type": "cloth_move",
            "object": "dhoti_pleats",
            "intensity": "soft",
            "duration_ms": 600,
            "pan": -0.1,
            "required": True,
            "sound_file": "library/fabric/fine_silk_sway.wav",
            "gain_db": -22.0,
            "notes": "Left hand moves to chest to honor Mother Kunti"
        },
        {
            "event_id": "mb_09_cloth_madri",
            "scene_id": "shot_02_05",
            "frame": 560,
            "type": "cloth_move",
            "object": "silk_angavastra",
            "intensity": "medium",
            "duration_ms": 750,
            "pan": 0.3,
            "required": True,
            "sound_file": "library/fabric/silk_sash_flutter.wav",
            "gain_db": -21.0,
            "notes": "Right arm sweeps out toward Nakula"
        },
        {
            "event_id": "mb_10_reveal_revival",
            "scene_id": "shot_02_06",
            "frame": 770,
            "type": "scene_reveal",
            "object": "divine_grace",
            "intensity": "climactic",
            "duration_ms": 2500,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/transitions/divine_dharma_triumph.wav",
            "gain_db": -14.0,
            "notes": "Dharma Yaksha radiates warmth as brothers are revived"
        }
    ],

    "daily03_upanishad_salt": [
        {
            "event_id": "up_01_fire_havan",
            "scene_id": "shot_03_01",
            "frame": 0,
            "type": "fire",
            "object": "havan_kund",
            "intensity": "soft",
            "duration_ms": 6240,
            "pan": -0.3,
            "required": True,
            "sound_file": "library/ambience/sacred_havan_fire.wav",
            "gain_db": -20.0,
            "notes": "Sacred hermitage havan kund gentle crackle"
        },
        {
            "event_id": "up_02_cloth_sage",
            "scene_id": "shot_03_01",
            "frame": 60,
            "type": "cloth_move",
            "object": "rishi_cloth",
            "intensity": "soft",
            "duration_ms": 500,
            "pan": -0.3,
            "required": False,
            "sound_file": "library/fabric/heavy_cotton_robe.wav",
            "gain_db": -24.0,
            "notes": "Uddalaka gestures with teaching mudra"
        },
        {
            "event_id": "up_03_place_salt",
            "scene_id": "shot_03_02",
            "frame": 200,
            "type": "object_place",
            "object": "salt_into_water",
            "intensity": "medium",
            "duration_ms": 400,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/impacts/salt_drop_water.wav",
            "gain_db": -16.0,
            "notes": "Rock salt crystal drops into water bowl"
        },
        {
            "event_id": "up_04_water_splash",
            "scene_id": "shot_03_02",
            "frame": 205,
            "type": "water_move",
            "object": "clay_bowl_water",
            "intensity": "medium",
            "duration_ms": 800,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/water/bowl_water_ripple.wav",
            "gain_db": -17.0,
            "notes": "Water surface ripples in earthen bowl"
        },
        {
            "event_id": "up_05_touch_bowl",
            "scene_id": "shot_03_03",
            "frame": 280,
            "type": "hand_contact",
            "object": "earthen_bowl",
            "intensity": "subtle",
            "duration_ms": 350,
            "pan": 0.3,
            "required": True,
            "sound_file": "library/impacts/clay_bowl_tap.wav",
            "gain_db": -22.0,
            "notes": "Shvetaketu touches rim of clay bowl looking for salt"
        },
        {
            "event_id": "up_06_lift_bowl",
            "scene_id": "shot_03_04",
            "frame": 350,
            "type": "object_pickup",
            "object": "water_bowl",
            "intensity": "soft",
            "duration_ms": 600,
            "pan": 0.3,
            "required": True,
            "sound_file": "library/impacts/clay_bowl_lift.wav",
            "gain_db": -20.0,
            "notes": "Lifting earthen clay water bowl with both hands"
        },
        {
            "event_id": "up_07_water_tilt",
            "scene_id": "shot_03_04",
            "frame": 395,
            "type": "water_move",
            "object": "bowl_sip_tilt",
            "intensity": "soft",
            "duration_ms": 500,
            "pan": 0.3,
            "required": True,
            "sound_file": "library/water/water_slosh_soft.wav",
            "gain_db": -22.0,
            "notes": "Water shifts inside earthen bowl tilting toward lips"
        },
        {
            "event_id": "up_08_water_sip",
            "scene_id": "shot_03_04",
            "frame": 415,
            "type": "water_move",
            "object": "sip_sound",
            "intensity": "soft",
            "duration_ms": 600,
            "pan": 0.3,
            "required": True,
            "sound_file": "library/water/gentle_water_sip.wav",
            "gain_db": -18.0,
            "notes": "Clean physical sip of salted water"
        },
        {
            "event_id": "up_09_set_bowl",
            "scene_id": "shot_03_05",
            "frame": 585,
            "type": "object_place",
            "object": "earthen_bowl",
            "intensity": "soft",
            "duration_ms": 400,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/impacts/clay_bowl_place.wav",
            "gain_db": -19.0,
            "notes": "Setting clay bowl back onto ashram floor"
        },
        {
            "event_id": "up_10_reveal_tat_tvam",
            "scene_id": "shot_03_06",
            "frame": 720,
            "type": "scene_reveal",
            "object": "tat_tvam_asi_revelation",
            "intensity": "strong",
            "duration_ms": 2800,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/transitions/vedic_tanpura_drone.wav",
            "gain_db": -17.0,
            "notes": "Deep meditative tanpura drone on Tat Tvam Asi revelation"
        }
    ],

    "daily04_heritage_konark": [
        {
            "event_id": "kon_01_ambience_dawn",
            "scene_id": "shot_04_01",
            "frame": 0,
            "type": "wind",
            "object": "coastal_breeze",
            "intensity": "subtle",
            "duration_ms": 6640,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/wind/coastal_ocean_wind.wav",
            "gain_db": -20.0,
            "notes": "Dawn breeze over Konark temple plinth"
        },
        {
            "event_id": "kon_02_step_plinth_1",
            "scene_id": "shot_04_01",
            "frame": 45,
            "type": "footstep",
            "object": "artisan_feet",
            "intensity": "medium",
            "duration_ms": 380,
            "pan": 0.4,
            "required": True,
            "sound_file": "library/footsteps/heavy_stone_step.wav",
            "gain_db": -17.0,
            "notes": "Master sculptor walking on sandstone plinth"
        },
        {
            "event_id": "kon_03_step_plinth_2",
            "scene_id": "shot_04_01",
            "frame": 80,
            "type": "footstep",
            "object": "artisan_feet",
            "intensity": "medium",
            "duration_ms": 380,
            "pan": 0.3,
            "required": True,
            "sound_file": "library/footsteps/heavy_stone_step.wav",
            "gain_db": -17.5,
            "notes": "Sculptor stride approaching stone wheel"
        },
        {
            "event_id": "kon_04_step_plinth_3",
            "scene_id": "shot_04_01",
            "frame": 115,
            "type": "footstep",
            "object": "artisan_feet",
            "intensity": "medium",
            "duration_ms": 380,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/footsteps/heavy_stone_step.wav",
            "gain_db": -18.0,
            "notes": "Halts beside the wheel rim"
        },
        {
            "event_id": "kon_05_contact_chisel",
            "scene_id": "shot_04_02",
            "frame": 210,
            "type": "hand_contact",
            "object": "chisel_placement",
            "intensity": "soft",
            "duration_ms": 250,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/stone/steel_chisel_tap.wav",
            "gain_db": -19.0,
            "notes": "Hardened steel chisel tip meets sandstone"
        },
        {
            "event_id": "kon_06_strike_1",
            "scene_id": "shot_04_02",
            "frame": 218,
            "type": "stone_chisel",
            "object": "mallet_strike_1",
            "intensity": "strong",
            "duration_ms": 320,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/stone/stone_chisel_strike.wav",
            "gain_db": -14.0,
            "notes": "Primary mallet blow with resonant stone chip impact"
        },
        {
            "event_id": "kon_07_strike_2",
            "scene_id": "shot_04_02",
            "frame": 232,
            "type": "stone_chisel",
            "object": "mallet_strike_2",
            "intensity": "medium",
            "duration_ms": 250,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/stone/stone_chisel_strike_light.wav",
            "gain_db": -16.0,
            "notes": "Quick precision follow-up tap on medallion detail"
        },
        {
            "event_id": "kon_08_strike_3",
            "scene_id": "shot_04_02",
            "frame": 263,
            "type": "stone_chisel",
            "object": "mallet_strike_3",
            "intensity": "strong",
            "duration_ms": 320,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/stone/stone_chisel_strike.wav",
            "gain_db": -14.5,
            "notes": "Second cycle primary strike"
        },
        {
            "event_id": "kon_09_strike_4",
            "scene_id": "shot_04_02",
            "frame": 277,
            "type": "stone_chisel",
            "object": "mallet_strike_4",
            "intensity": "medium",
            "duration_ms": 250,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/stone/stone_chisel_strike_light.wav",
            "gain_db": -16.5,
            "notes": "Second cycle follow-up tap"
        },
        {
            "event_id": "kon_10_contact_spoke",
            "scene_id": "shot_04_03",
            "frame": 410,
            "type": "hand_contact",
            "object": "spoke_touch",
            "intensity": "subtle",
            "duration_ms": 500,
            "pan": 0.1,
            "required": True,
            "sound_file": "library/stone/stone_surface_rub.wav",
            "gain_db": -22.0,
            "notes": "Artisan traces sundial spoke shadow"
        },
        {
            "event_id": "kon_11_strike_5",
            "scene_id": "shot_04_04",
            "frame": 560,
            "type": "stone_chisel",
            "object": "mallet_strike_5",
            "intensity": "medium",
            "duration_ms": 300,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/stone/stone_chisel_strike.wav",
            "gain_db": -15.0,
            "notes": "Carving outer rim beadwork"
        },
        {
            "event_id": "kon_12_strike_6",
            "scene_id": "shot_04_04",
            "frame": 575,
            "type": "stone_chisel",
            "object": "mallet_strike_6",
            "intensity": "medium",
            "duration_ms": 300,
            "pan": 0.2,
            "required": True,
            "sound_file": "library/stone/stone_chisel_strike_light.wav",
            "gain_db": -16.0,
            "notes": "Beadwork follow-up strike"
        },
        {
            "event_id": "kon_13_reveal_chariot",
            "scene_id": "shot_04_06",
            "frame": 930,
            "type": "scene_reveal",
            "object": "konark_grandeur",
            "intensity": "climactic",
            "duration_ms": 2500,
            "pan": 0.0,
            "required": True,
            "sound_file": "library/transitions/temple_gong_sunrise.wav",
            "gain_db": -15.0,
            "notes": "Deep bronze temple bell & sunrise resonance on full chariot reveal"
        }
    ]
}

def extract_and_export_all():
    """Exports per-reel sound_events manifests and updates production_timeline.json."""
    MANIFESTS_DIR.mkdir(parents=True, exist_ok=True)
    
    for ep_id, events in EVENT_DEFINITIONS.items():
        timeline_path = PRODUCTIONS_DIR / ep_id / "production_timeline.json"
        if not timeline_path.exists():
            print(f"[WARN] Timeline not found for {ep_id}")
            continue
            
        with open(timeline_path, "r", encoding="utf-8") as f:
            timeline_data = json.load(f)
            
        manifest = {
            "production_id": ep_id,
            "fps": timeline_data.get("fps", 30.0),
            "total_frames": timeline_data.get("total_frames", 0),
            "duration_seconds": timeline_data.get("duration_seconds", 0.0),
            "sound_events": events
        }
        
        # 1. Save per-Reel sound-event manifest
        out_manifest_path = MANIFESTS_DIR / f"{ep_id}_sound_events.json"
        with open(out_manifest_path, "w", encoding="utf-8") as f:
            json.dump(manifest, f, indent=2, ensure_ascii=False)
        print(f"[OK] Exported manifest: {out_manifest_path.name} ({len(events)} events)")
        
        # 2. Extend canonical production_timeline.json with sound_events collection
        timeline_data["sound_events"] = events
        with open(timeline_path, "w", encoding="utf-8") as f:
            json.dump(timeline_data, f, indent=2, ensure_ascii=False)
        print(f"  [OK] Updated production_timeline.json for {ep_id}")

if __name__ == "__main__":
    extract_and_export_all()
