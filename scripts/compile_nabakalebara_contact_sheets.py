"""
compile_nabakalebara_contact_sheets.py
Assembles publication-quality visual contact sheets for Reel 10: Nabakalebara.
Generates:
1. reel_10_nabakalebara_storyboard_contact_sheet.png (12 Core Story Beats Grid)
2. reel_10_nabakalebara_visual_rig_contact_sheet.png (Character Rigs, Sacred Emblems & Anatomy)
3. reel_10_nabakalebara_mystery_contact_sheet.png (Sacred Rituals & The Midnight Blackout Transfer)
"""

import os
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REEL_ROOT = Path(r"D:\Video maker\reel")
RENDERS_DIR = REEL_ROOT / "renders" / "reel_10_nabakalebara"
KEY_FRAMES_DIR = RENDERS_DIR / "key_frames"
ARTIFACTS_DIR = Path(r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5")

def get_font(size: int, bold: bool = False):
    try:
        font_name = "arialbd.ttf" if bold else "arial.ttf"
        return ImageFont.truetype(font_name, size)
    except:
        return ImageFont.load_default()

def compile_storyboard_sheet():
    print("Compiling Storyboard Contact Sheet (12 Beats)...")
    beats = [
        ("beat_01_hook.png", "01. THE MORTAL ENIGMA", "Puri Sanctum & Weeping Priest"),
        ("beat_02_heart_in_chest.png", "02. KRISHNA'S IMMORTAL HEART", "Pulsating Divine Core in Chest"),
        ("beat_03_the_triad.png", "03. THE SACRED TRIAD", "Balabhadra, Subhadra & Jagannath"),
        ("beat_04_agyamala.png", "04. AGYAMALA DEPARTURE", "Singhadwara & Barefoot Servitors"),
        ("beat_05_maa_mangala_dream.png", "05. MAA MANGALA'S DREAM", "Divine Nocturnal Vision in Kakatpur"),
        ("beat_06_daru_tree_cobra.png", "06. 8 SHASTRA SIGNS & COBRA", "Ancient Neem, Conch/Chakra & Naag"),
        ("beat_07_three_axes.png", "07. FELLING WITH 3 AXES", "Gold, Silver, Iron Strikes & Yajna"),
        ("beat_08_koili_baikuntha_chisel.png", "08. KOILI BAIKUNTHA CARVING", "Drowning the Sound: Thak-Thak"),
        ("beat_09_snana_purnima.png", "09. SNANA PURNIMA & FEVER", "108 Golden Pots & Anasara Quarantine"),
        ("beat_10_midnight_blackout.png", "10. MIDNIGHT BLACKOUT", "Blindfolded Transfer of Brahma Padartha"),
        ("beat_11_samadhi_mourning.png", "11. SAMADHI & 10-DAY GRIEF", "Midnight Burial & Shaved Heads"),
        ("beat_12_navayauvana_gita.png", "12. NAVAYAUVANA & GITA TRUTH", "New Divine Youth & Chariot of Eternity")
    ]

    cols = 4
    rows = 3
    thumb_w, thumb_h = 320, 568
    pad = 24
    header_h = 130
    footer_h = 70

    sheet_w = cols * thumb_w + (cols + 1) * pad
    sheet_h = header_h + rows * (thumb_h + 60) + (rows + 1) * pad + footer_h

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#08090E")
    draw = ImageDraw.Draw(sheet)

    # Header
    title_font = get_font(34, bold=True)
    sub_font = get_font(18)
    label_font = get_font(16, bold=True)
    desc_font = get_font(14)

    draw.text((pad + 10, 24), "PRAMAAN KATHA — REEL 10: NABAKALEBARA STORYBOARD", fill="#F4D03F", font=title_font)
    draw.text((pad + 10, 72), "12 Core Narrative Beats • 100% Canvas2D Procedural Vector Engine • Skanda Purana Utkala Khanda Canon", fill="#A6ACAF", font=sub_font)
    draw.line([(pad, 115), (sheet_w - pad, 115)], fill="#B7950B", width=2)

    for idx, (fn, title, desc) in enumerate(beats):
        c = idx % cols
        r = idx // cols

        x = pad + c * (thumb_w + pad)
        y = header_h + pad + r * (thumb_h + 60 + pad)

        p = KEY_FRAMES_DIR / fn
        if p.exists():
            thumb = Image.open(p).resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            sheet.paste(thumb, (x, y))

        # Card Border
        draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline="#D4AC0D", width=2)

        # Labels
        draw.rectangle([x, y + thumb_h + 4, x + thumb_w, y + thumb_h + 54], fill="#11141C")
        draw.text((x + 8, y + thumb_h + 8), title, fill="#F7DC6F", font=label_font)
        draw.text((x + 8, y + thumb_h + 30), desc, fill="#BDC3C7", font=desc_font)

    # Footer
    draw.line([(pad, sheet_h - footer_h + 10), (sheet_w - pad, sheet_h - footer_h + 10)], fill="#34495E", width=1)
    draw.text((pad + 10, sheet_h - footer_h + 24), "Status: PRE-RENDER STORYBOARD CONTACT SHEET FOR APPROVAL • Zero Bitmaps • Authentic Puri Iconography", fill="#7F8C8D", font=sub_font)

    out_local = RENDERS_DIR / "reel_10_nabakalebara_storyboard_contact_sheet.png"
    out_artifact = ARTIFACTS_DIR / "reel_10_nabakalebara_storyboard_contact_sheet.png"

    sheet.save(out_local, quality=95)
    sheet.save(out_artifact, quality=95)
    print(f"  [OK] Saved Storyboard Sheet: {out_local.name}")

def compile_rig_sheet():
    print("Compiling Visual Rig & Sacred Emblems Contact Sheet...")
    rigs = [
        ("rig_jagannath_face.png", "LORD JAGANNATH (CAKA DOLA)", "Concentric Eye Rings, Chita Tilak & Ornate Kirita"),
        ("rig_balabhadra_subhadra.png", "BALABHADRA & SUBHADRA", "Ivory Ananta Shesha Naga Crown & Golden Devi"),
        ("rig_daitapati_blindfold.png", "SENIOR DAITAPATI SEVAK", "Black Silk Blindfold, Cloth-Wrapped Hands & Brahma Padartha"),
        ("rig_cobra_guard_anthill.png", "KALA NAAG GUARDIAN & ANTHILL", "Sacred Cobra Guarding Daru Brahma Neem Tree")
    ]

    cols = 4
    thumb_w, thumb_h = 360, 640
    pad = 30
    header_h = 130
    footer_h = 70

    sheet_w = cols * thumb_w + (cols + 1) * pad
    sheet_h = header_h + thumb_h + 70 + pad * 2 + footer_h

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#07080D")
    draw = ImageDraw.Draw(sheet)

    title_font = get_font(34, bold=True)
    sub_font = get_font(18)
    label_font = get_font(16, bold=True)
    desc_font = get_font(14)

    draw.text((pad + 10, 24), "PRAMAAN KATHA — REEL 10: CHARACTER RIGS & SACRED EMBLEMS", fill="#58D68D", font=title_font)
    draw.text((pad + 10, 72), "Procedural Vector Anatomy, Sacred Iconography & Shastric Symbols • 100% Canvas2D Geometry", fill="#A6ACAF", font=sub_font)
    draw.line([(pad, 115), (sheet_w - pad, 115)], fill="#27AE60", width=2)

    for idx, (fn, title, desc) in enumerate(rigs):
        x = pad + idx * (thumb_w + pad)
        y = header_h + pad

        p = KEY_FRAMES_DIR / fn
        if p.exists():
            thumb = Image.open(p).resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            sheet.paste(thumb, (x, y))

        draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline="#2ECC71", width=2)
        draw.rectangle([x, y + thumb_h + 4, x + thumb_w, y + thumb_h + 60], fill="#0F1B14")
        draw.text((x + 8, y + thumb_h + 8), title, fill="#A9DFBF", font=label_font)
        draw.text((x + 8, y + thumb_h + 32), desc, fill="#D5F5E3", font=desc_font)

    draw.line([(pad, sheet_h - footer_h + 10), (sheet_w - pad, sheet_h - footer_h + 10)], fill="#34495E", width=1)
    draw.text((pad + 10, sheet_h - footer_h + 24), "Mathematical Joint Hygiene • Authentic Puranic Colors • Zero Asset Dependency", fill="#7F8C8D", font=sub_font)

    out_local = RENDERS_DIR / "reel_10_nabakalebara_visual_rig_contact_sheet.png"
    out_artifact = ARTIFACTS_DIR / "reel_10_nabakalebara_visual_rig_contact_sheet.png"

    sheet.save(out_local, quality=95)
    sheet.save(out_artifact, quality=95)
    print(f"  [OK] Saved Rig Sheet: {out_local.name}")

def compile_mystery_sheet():
    print("Compiling Sacred Mysteries & Rituals Contact Sheet...")
    mysteries = [
        ("beat_01_hook.png", "THE MORTAL TEMPLE", "Weeping Sevak & Enigmatic Diya"),
        ("beat_06_daru_tree_cobra.png", "THE 8 SACRED MARKS", "Cobra Guard & Conch/Chakra Bark"),
        ("beat_07_three_axes.png", "THE 3 SACRED AXES", "Gold, Silver & Iron Felling"),
        ("beat_10_midnight_blackout.png", "THE MIDNIGHT BLACKOUT", "Blindfold Transfer of Brahma Padartha"),
        ("beat_11_samadhi_mourning.png", "THE SACRED BURIAL", "Mundan, Ashaucha & 10 Days Grief"),
        ("beat_12_navayauvana_gita.png", "NAVAYAUVANA DARSHAN", "New Divine Radiance & Gita Truth")
    ]

    cols = 3
    rows = 2
    thumb_w, thumb_h = 360, 640
    pad = 26
    header_h = 130
    footer_h = 70

    sheet_w = cols * thumb_w + (cols + 1) * pad
    sheet_h = header_h + rows * (thumb_h + 65) + (rows + 1) * pad + footer_h

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#06060A")
    draw = ImageDraw.Draw(sheet)

    title_font = get_font(34, bold=True)
    sub_font = get_font(18)
    label_font = get_font(16, bold=True)
    desc_font = get_font(14)

    draw.text((pad + 10, 24), "PRAMAAN KATHA — REEL 10: SACRED RITUALS & SECRET TRADITIONS", fill="#AF7AC5", font=title_font)
    draw.text((pad + 10, 72), "Key Dramatic Highlights of the Nabakalebara Cycle • The Pulsating Brahma Padartha Transfer", fill="#A6ACAF", font=sub_font)
    draw.line([(pad, 115), (sheet_w - pad, 115)], fill="#8E44AD", width=2)

    for idx, (fn, title, desc) in enumerate(mysteries):
        c = idx % cols
        r = idx // cols

        x = pad + c * (thumb_w + pad)
        y = header_h + pad + r * (thumb_h + 65 + pad)

        p = KEY_FRAMES_DIR / fn
        if p.exists():
            thumb = Image.open(p).resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            sheet.paste(thumb, (x, y))

        draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline="#AF7AC5", width=2)
        draw.rectangle([x, y + thumb_h + 4, x + thumb_w, y + thumb_h + 58], fill="#17101F")
        draw.text((x + 8, y + thumb_h + 8), title, fill="#D7BDE2", font=label_font)
        draw.text((x + 8, y + thumb_h + 30), desc, fill="#EBDEF0", font=desc_font)

    draw.line([(pad, sheet_h - footer_h + 10), (sheet_w - pad, sheet_h - footer_h + 10)], fill="#34495E", width=1)
    draw.text((pad + 10, sheet_h - footer_h + 24), "Verified Canvas2D Procedural Execution • Dramatic Lighting & Atmospheric Depth", fill="#7F8C8D", font=sub_font)

    out_local = RENDERS_DIR / "reel_10_nabakalebara_mystery_contact_sheet.png"
    out_artifact = ARTIFACTS_DIR / "reel_10_nabakalebara_mystery_contact_sheet.png"

    sheet.save(out_local, quality=95)
    sheet.save(out_artifact, quality=95)
    print(f"  [OK] Saved Mystery Sheet: {out_local.name}")

if __name__ == "__main__":
    compile_storyboard_sheet()
    compile_rig_sheet()
    compile_mystery_sheet()
    print("\nAll contact sheets compiled and mirrored to brain artifacts directory!")
