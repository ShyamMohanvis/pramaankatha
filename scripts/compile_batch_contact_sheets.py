"""
compile_batch_contact_sheets.py
Generates the 3 mandatory contact sheets per episode:
1. storyboard_contact_sheet.png (All story beats across the timeline)
2. rig_closeups_contact_sheet.png (Character facial expressions, rigs, prop states)
3. action_validation_contact_sheet.png (Multi-step verification of critical physical action)
"""

import sys
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REEL_ROOT = Path(r"D:\Video maker\reel")
RENDERS_DIR = REEL_ROOT / "renders"

def compile_storyboard_sheet(ep_id: str, beat_frames: list, labels: list, title: str):
    ep_dir = RENDERS_DIR / ep_id
    frames_dir = ep_dir / "key_frames"
    
    w_thumb, h_thumb = 270, 480
    header_h = 100
    n = len(beat_frames)
    sheet_w = n * w_thumb + (n + 1) * 20
    sheet_h = h_thumb + header_h + 60

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#0D1117")
    draw = ImageDraw.Draw(sheet)

    draw.text((30, 24), f"PRAMAAN KATHA — {title.upper()}", fill="#F4D03F")
    draw.text((30, 58), f"Storyboard Story Beats • 100% Vector Code-Animated • Rec.709 1080x1920 Base", fill="#BDC3C7")

    for i, (fn, lbl) in enumerate(zip(beat_frames, labels)):
        p = frames_dir / fn
        if not p.is_file():
            continue
        thumb = Image.open(p).resize((w_thumb, h_thumb), Image.Resampling.LANCZOS)
        tx = 20 + i * (w_thumb + 20)
        ty = header_h + 20
        sheet.paste(thumb, (tx, ty))
        draw.rectangle([tx, ty, tx + w_thumb, ty + h_thumb], outline="#4A235A", width=2)
        draw.text((tx + 8, ty + 10), lbl, fill="#FDFEFE")

    out_path = ep_dir / "storyboard_contact_sheet.png"
    sheet.save(out_path)
    print(f"  [OK] Saved storyboard contact sheet: {out_path.name}")

def compile_rig_sheet(ep_id: str, rig_frames: list, labels: list, title: str):
    ep_dir = RENDERS_DIR / ep_id
    frames_dir = ep_dir / "key_frames"
    
    w_thumb, h_thumb = 300, 533
    header_h = 100
    n = len(rig_frames)
    sheet_w = n * w_thumb + (n + 1) * 20
    sheet_h = h_thumb + header_h + 60

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#0B0E14")
    draw = ImageDraw.Draw(sheet)

    draw.text((30, 24), f"CHARACTER RIGS & EXPRESSION AUDIT — {title.upper()}", fill="#58D68D")
    draw.text((30, 58), f"Anatomy Hierarchy, Expressions & Material Shading • Zero Bitmaps", fill="#BDC3C7")

    for i, (fn, lbl) in enumerate(zip(rig_frames, labels)):
        p = frames_dir / fn
        if not p.is_file():
            continue
        thumb = Image.open(p).resize((w_thumb, h_thumb), Image.Resampling.LANCZOS)
        tx = 20 + i * (w_thumb + 20)
        ty = header_h + 20
        sheet.paste(thumb, (tx, ty))
        draw.rectangle([tx, ty, tx + w_thumb, ty + h_thumb], outline="#1A5276", width=2)
        draw.text((tx + 10, ty + 12), lbl, fill="#FDFEFE")

    out_path = ep_dir / "rig_closeups_contact_sheet.png"
    sheet.save(out_path)
    print(f"  [OK] Saved rig closeups contact sheet: {out_path.name}")

def compile_action_sheet(ep_id: str, action_frames: list, labels: list, title: str):
    ep_dir = RENDERS_DIR / ep_id
    frames_dir = ep_dir / "key_frames"
    
    # 3x3 grid or linear row
    cols = 5
    rows = (len(action_frames) + cols - 1) // cols
    w_thumb, h_thumb = 240, 426
    header_h = 100
    sheet_w = cols * w_thumb + (cols + 1) * 20
    sheet_h = header_h + rows * (h_thumb + 40) + 20

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#080A0F")
    draw = ImageDraw.Draw(sheet)

    draw.text((30, 24), f"PRIORITY ACTION VALIDATION AUDIT — {title.upper()}", fill="#E74C3C")
    draw.text((30, 58), f"Continuous Physical Action Verification • Hand-Prop Alignment & Contact Integrity", fill="#BDC3C7")

    for i, (fn, lbl) in enumerate(zip(action_frames, labels)):
        p = frames_dir / fn
        if not p.is_file():
            continue
        c = i % cols
        r = i // cols
        tx = 20 + c * (w_thumb + 20)
        ty = header_h + 20 + r * (h_thumb + 40)
        thumb = Image.open(p).resize((w_thumb, h_thumb), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (tx, ty))
        draw.rectangle([tx, ty, tx + w_thumb, ty + h_thumb], outline="#B03A2E", width=2)
        draw.text((tx + 6, ty + h_thumb + 8), lbl, fill="#F9E79F")

    out_path = ep_dir / "action_validation_contact_sheet.png"
    sheet.save(out_path)
    print(f"  [OK] Saved action validation contact sheet: {out_path.name}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python compile_batch_contact_sheets.py <episode_id>")
        sys.exit(1)

    ep_id = sys.argv[1]
    if ep_id == "reel_08_clay_elephant":
        # Storyboard
        beats = [f"beat_{i}.png" for i in range(1, 8)]
        beat_lbls = [
            "1. Accident (Trunk Breaks)",
            "2. Sad Disappointment",
            "3. Grandfather Guidance",
            "4. Continuous Repair",
            "5. Time & Kiln Firing",
            "6. Tara Pride Smile",
            "7. Shelf Display Moral"
        ]
        compile_storyboard_sheet(ep_id, beats, beat_lbls, "The Little Clay Elephant")

        # Rigs
        rigs = ["rig_tara_focus.png", "rig_tara_smile.png", "rig_grandfather.png", "rig_elephant_wet.png", "rig_elephant_painted.png"]
        rig_lbls = [
            "Tara: Focused Expression",
            "Tara: Radiant Pride Smile",
            "Grandfather: Master Potter",
            "Clay Elephant: Raw Wet State",
            "Clay Elephant: Fired & Painted"
        ]
        compile_rig_sheet(ep_id, rigs, rig_lbls, "The Little Clay Elephant")

        # 9 Action Validation frames
        acts = [f"action_{i}.png" for i in range(1, 10)]
        act_lbls = [
            "1. Soft Intact Elephant",
            "2. Soft Clay Bends & Breaks",
            "3. Detached Trunk on Table",
            "4. Scoring Needle Grooves",
            "5. Applying Wet Clay Slip",
            "6. Contact & Alignment",
            "7. Smoothed Joint Seam",
            "8. Dried Matte Terracotta",
            "9. Kiln Fired & Painted"
        ]
        compile_action_sheet(ep_id, acts, act_lbls, "The Little Clay Elephant - Trunk Repair")

    elif ep_id == "reel_06_karna_daan":
        # Storyboard
        beats = [f"beat_{i}.png" for i in range(1, 8)]
        beat_lbls = [
            "1. Impossible Request (Armor & Kundal)",
            "2. Disguised Visitor (Brahmin Arrives)",
            "3. Surya Warning Vision",
            "4. Karna's Solemn Decision",
            "5. Symbolic Armor Donation",
            "6. Indra Reveal & Shakti Gift",
            "7. Cost of Giving Reflection"
        ]
        compile_storyboard_sheet(ep_id, beats, beat_lbls, "Karna and the Kavach-Kundal")

        # Rigs
        rigs = ["rig_karna_armored.png", "rig_karna_bare.png", "rig_indra_brahmin.png", "rig_indra_divine.png", "rig_surya_vision.png"]
        rig_lbls = [
            "Karna: Gold Kavach-Kundal State",
            "Karna: After Donation (Bare Chest)",
            "Indra: Brahmin Disguise",
            "Indra: Divine King Form",
            "Surya: Solar Warning Vision"
        ]
        compile_rig_sheet(ep_id, rigs, rig_lbls, "Karna and the Kavach-Kundal")

        # 9 Action Validation frames
        acts = [f"action_{i}.png" for i in range(1, 10)]
        act_lbls = [
            "1. Armored Karna at Altar",
            "2. Brahmin Requests Alms",
            "3. Contemplative Hesitation",
            "4. Hand Touches Golden Armor",
            "5. Symbolic Light Separation",
            "6. Transfer of Kavach-Kundal",
            "7. Karna Post-Donation Torso",
            "8. Indra Dissolves Disguise",
            "9. Shakti Handover Receipt"
        ]
        compile_action_sheet(ep_id, acts, act_lbls, "Karna and the Kavach-Kundal - Danam")

    elif ep_id == "reel_05_neelkanth":
        # Storyboard
        beats = [f"beat_{i}.png" for i in range(1, 8)]
        beat_lbls = [
            "1. Samudra Manthan Churning",
            "2. Poison Terror & Boiling Fumes",
            "3. Devas Appeal on Kailash",
            "4. Shiva Decisions (Cups Poison)",
            "5. Climax: Sips Poison & Blue Throat",
            "6. Relief & Abhaya Mudra",
            "7. Closing Kailash Reflection"
        ]
        compile_storyboard_sheet(ep_id, beats, beat_lbls, "Mahadev Neelkanth")

        # Rigs
        rigs = ["rig_shiva_meditate.png", "rig_shiva_cup.png", "rig_shiva_neelkanth_mark.png", "rig_mandara_vasuki.png", "rig_halahala.png"]
        rig_lbls = [
            "Mahadev Shiva: Meditative State",
            "Shiva: Palm Cupping Posture",
            "Shiva: Sapphire Neelkanth Throat",
            "Mount Mandara & Vasuki Serpent",
            "Halahala Poison Fumes"
        ]
        compile_rig_sheet(ep_id, rigs, rig_lbls, "Mahadev Neelkanth")

        # 9 Action Validation frames
        acts = [f"action_{i}.png" for i in range(1, 10)]
        act_lbls = [
            "1. Ocean Churning Motion",
            "2. Toxic Halahala Boiling",
            "3. Devas/Asuras Recoiling",
            "4. Kailash Supplication",
            "5. Palm Positioned at Poison",
            "6. Halahala Cupped in Hand",
            "7. Bringing Hand to Lips",
            "8. Sapphire Throat Morph (0% to 100%)",
            "9. Serene Abhaya Mudra"
        ]
        compile_action_sheet(ep_id, acts, act_lbls, "Mahadev Neelkanth - Halahala Drinking")

    elif ep_id == "reel_07_moon_disappears":
        # Storyboard
        beats = [f"beat_{i}.png" for i in range(1, 8)]
        beat_lbls = [
            "1. Moon Disappears over Coast",
            "2. Oceans Keep Moving (Waves Continue)",
            "3. NOAA Solar Tidal Forcing Diagram",
            "4. Darker Nights (Moonlit vs Moonless)",
            "5. Eclipse Geometry (No Moon Eclipses)",
            "6. Planetary Axial Stability (23.5°)",
            "7. Cosmic Balance Reflection"
        ]
        compile_storyboard_sheet(ep_id, beats, beat_lbls, "What If the Moon Disappeared?")

        # Rigs
        rigs = ["rig_earth_sphere.png", "rig_moon_sphere.png", "rig_tide_diagram.png", "rig_coast_moonlit.png", "rig_coast_dark.png"]
        rig_lbls = [
            "Earth: 2.5D Shaded Continents & Axis",
            "Moon: Procedural Craters & Vanish",
            "NOAA/NASA Solar Tidal Bulge Diagram",
            "Coastal Night: Moonlit Wave Reflections",
            "Coastal Night: Moonless Dark Illumination"
        ]
        compile_rig_sheet(ep_id, rigs, rig_lbls, "What If the Moon Disappeared?")

        # 9 Action Validation frames
        acts = [f"action_{i}.png" for i in range(1, 10)]
        act_lbls = [
            "1. Coast with Full Moon",
            "2. Moon Fading Cleanly (No Explosion)",
            "3. Night Coast After Moon Disappearance",
            "4. Waves Continuing Shore Motion",
            "5. Tidal Diagram with Moon Present",
            "6. Tidal Diagram with Moon Absent (Solar Bulge)",
            "7. Moonlit vs Moonless Light Readout",
            "8. Orbital Eclipse Shadow Cones",
            "9. 23.5° Axial Tilt Rotation"
        ]
        compile_action_sheet(ep_id, acts, act_lbls, "What If the Moon Disappeared? - Tidal & Orbital Science")

    elif ep_id == "reel_09_bhrigu_test":
        # Storyboard (10 Beats)
        beats = [f"beat_{i}.png" for i in range(1, 11)]
        beat_lbls = [
            "1. Hook: Audacious Kick",
            "2. Saraswati River Yajna",
            "3. Brahma's Suppressed Rage",
            "4. Shiva's Brotherly Welcome",
            "5. Trishul Wrath & Parvati",
            "6. Vaikuntha Chest Strike",
            "7. Vishnu Kneels & Holds Foot",
            "8. Tender Foot Repentance",
            "9. Sages Accept Vishnu Supreme",
            "10. Dharma Moral: Forgiveness"
        ]
        compile_storyboard_sheet(ep_id, beats, beat_lbls, "The Test of Bhrigu (Trimurti Pariksha)")

        # Rigs (6 Character rigs)
        rigs = [
            "rig_bhrigu_defiant.png",
            "rig_bhrigu_repentant.png",
            "rig_vishnu_compassion.png",
            "rig_brahma_wrath.png",
            "rig_shiva_trishul.png",
            "rig_lakshmi_shock.png"
        ]
        rig_lbls = [
            "Bhrigu: Proud Tapasvi",
            "Bhrigu: Repentant Weeping",
            "Vishnu: Pure Sattva & Love",
            "Brahma: Suppressed Indignation",
            "Shiva: Blazing Trishul Fury",
            "Lakshmi: Astonished Reverence"
        ]
        compile_rig_sheet(ep_id, rigs, rig_lbls, "The Test of Bhrigu - Trimurti Character Rigs")

        # 10 Action Validation frames
        acts = [f"action_{i}.png" for i in range(1, 11)]
        act_lbls = [
            "1. Bhrigu Marches In",
            "2. Leg Extends Forward",
            "3. Impact on Vishnu's Chest",
            "4. Srivatsa Golden Mark",
            "5. Lakshmi Shocked Gesture",
            "6. Vishnu Gracefully Rises",
            "7. Bowing Before Tapasvi",
            "8. Two Hands Cradle Foot",
            "9. Golden Healing Aura",
            "10. Bhrigu Tears & Surrender"
        ]
        compile_action_sheet(ep_id, acts, act_lbls, "The Test of Bhrigu - Foot Holding & Repentance Action")
