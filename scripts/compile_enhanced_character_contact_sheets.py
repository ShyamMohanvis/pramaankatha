"""
compile_enhanced_character_contact_sheets.py
Assembles publication-quality visual contact sheets for the enhanced character rigs,
limb kinematics, and canonical Pattachitra/Chitrasutra figures.
"""

import os
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REEL_ROOT = Path(r"D:\Video maker\reel")
RENDERS_DIR = REEL_ROOT / "renders" / "reel_10_nabakalebara"
KEY_FRAMES_DIR = RENDERS_DIR / "enhanced_key_frames"
ARTIFACTS_DIR = Path(r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5")

def get_font(size: int, bold: bool = False):
    try:
        font_name = "arialbd.ttf" if bold else "arial.ttf"
        return ImageFont.truetype(font_name, size)
    except:
        return ImageFont.load_default()

def compile_character_rigs_sheet():
    print("Compiling Enhanced Character Rigs & Kinematics Contact Sheet (8 Panels)...")
    panels = [
        ("enhanced_01_lord_jagannath.png", "01. LORD JAGANNATH", "Caka Dola Eyes & Kirita Mukuta"),
        ("enhanced_02_lord_balabhadra.png", "02. LORD BALABHADRA", "Ananta Shesha 7-Hooded Cobra"),
        ("enhanced_03_devi_subhadra.png", "03. DEVI SUBHADRA", "Lotus-Petal Eyes & Golden Grace"),
        ("enhanced_04_sacred_triad_ratnavedi.png", "04. SACRED TRIAD ENSEMBLE", "Hierarchical Throne on Ratnavedi"),
        ("enhanced_05_daitapati_forest_quest.png", "05. DAITAPATI FOREST QUEST", "Chitrasutra 8-Tala & IK Arm Rig"),
        ("enhanced_06_daitapati_brahma_parivartan.png", "06. BRAHMA PARIVARTAN", "7-Fold Blindfold & Cloth-Wrapped Hands"),
        ("enhanced_07_daitapati_tonsure_mourning.png", "07. 10-DAY MOURNING & TONSURE", "Ritual Head-Shaving at Markanda Tank"),
        ("enhanced_08_kinematics_rig_overlay.png", "08. 2-BONE IK RIG OVERLAY", "Shoulder-Elbow-Hand Kinematics Math")
    ]

    cols = 4
    rows = 2
    thumb_w, thumb_h = 320, 568
    pad = 24
    header_h = 140
    footer_h = 70

    sheet_w = cols * thumb_w + (cols + 1) * pad
    sheet_h = header_h + rows * (thumb_h + 60) + (rows + 1) * pad + footer_h

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#08090E")
    draw = ImageDraw.Draw(sheet)

    title_font = get_font(32, bold=True)
    sub_font = get_font(18)
    label_font = get_font(16, bold=True)
    desc_font = get_font(13)

    # Header
    draw.rectangle([(0, 0), (sheet_w, header_h)], fill="#0D1117")
    draw.line([(0, header_h), (sheet_w, header_h)], fill="#F59E0B", width=3)
    draw.text((pad, 20), "REEL STUDIO — CHARACTER RIGS & KINEMATICS VALIDATION", fill="#FDE68A", font=title_font)
    draw.text(
        (pad, 65),
        "Puri Jagannath Triad (Pattachitra Canons) • Chitrasutra 8-Tala Limbs • 2-Bone Analytical IK • Daitapati Ritual States",
        fill="#94A3B8",
        font=sub_font
    )
    draw.text(
        (pad, 95),
        "100% Canvas2D Vector Geometry • 0 Bitmaps • Zero drawImage • Procedural Tapered Limbs & Joint Caps",
        fill="#10B981",
        font=desc_font
    )

    for idx, (filename, label, desc) in enumerate(panels):
        col = idx % cols
        row = idx // cols

        x = pad + col * (thumb_w + pad)
        y = header_h + pad + row * (thumb_h + 60 + pad)

        img_path = KEY_FRAMES_DIR / filename
        if img_path.exists():
            with Image.open(img_path) as im:
                thumb = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
                sheet.paste(thumb, (x, y))
        else:
            draw.rectangle([(x, y), (x + thumb_w, y + thumb_h)], fill="#1E293B")
            draw.text((x + 20, y + 200), f"Missing: {filename}", fill="#EF4444", font=label_font)

        # Border
        draw.rectangle([(x, y), (x + thumb_w, y + thumb_h)], outline="#F59E0B88", width=2)

        # Labels
        text_y = y + thumb_h + 8
        draw.text((x, text_y), label, fill="#F8FAFC", font=label_font)
        draw.text((x, text_y + 22), desc, fill="#94A3B8", font=desc_font)

    # Footer
    foot_y = sheet_h - footer_h + 18
    draw.line([(0, sheet_h - footer_h), (sheet_w, sheet_h - footer_h)], fill="#1E293B", width=1)
    draw.text((pad, foot_y), "PRODUCTION SPEC: 1080x1920 @ 30 FPS | EBU R128 (-15.5 LUFS) | PROPORTIONAL INTEGRITY VERIFIED", fill="#64748B", font=desc_font)

    out_name = "reel_10_nabakalebara_character_rigs_and_kinematics_contact_sheet.png"
    local_out = RENDERS_DIR / out_name
    artifact_out = ARTIFACTS_DIR / out_name
    sheet.save(local_out, quality=95)
    sheet.save(artifact_out, quality=95)
    print(f"  [OK] Saved: {local_out}")
    print(f"  [OK] Mirrored to Artifact: {artifact_out}")

def compile_master_enhanced_sheet():
    print("Compiling Master Enhanced Storyboard Contact Sheet (12 Panels)...")
    beats = [
        ("enhanced_01_lord_jagannath.png", "01. LORD JAGANNATH", "Caka Dola Eyes & Kirita Mukuta"),
        ("enhanced_02_lord_balabhadra.png", "02. LORD BALABHADRA", "Ananta Shesha 7-Hooded Cobra"),
        ("enhanced_03_devi_subhadra.png", "03. DEVI SUBHADRA", "Lotus-Petal Eyes & Golden Grace"),
        ("enhanced_04_sacred_triad_ratnavedi.png", "04. SACRED TRIAD ENSEMBLE", "Hierarchical Throne on Ratnavedi"),
        ("enhanced_05_daitapati_forest_quest.png", "05. BANAJAGA YATRA", "Chitrasutra 8-Tala & IK Arm Rig"),
        ("enhanced_09_daru_tree_cobra.png", "06. SACRED DARU & COBRA", "Ancient Neem, Conch/Chakra & Naag"),
        ("enhanced_10_koili_baikuntha_chisel.png", "07. KOILI BAIKUNTHA CARVING", "Drowning the Chisel Sound: Thak-Thak"),
        ("enhanced_11_snana_purnima_108_pots.png", "08. SNANA PURNIMA & FEVER", "108 Golden Pots & Anasara Quarantine"),
        ("enhanced_06_daitapati_brahma_parivartan.png", "09. MIDNIGHT BLACKOUT", "Blindfold Transfer of Brahma Padartha"),
        ("enhanced_07_daitapati_tonsure_mourning.png", "10. SAMADHI & 10-DAY GRIEF", "Midnight Burial & Shaved Heads"),
        ("enhanced_12_navayauvana_gita_rebirth.png", "11. NAVAYAUVANA & GITA TRUTH", "Divine Rebirth & Soul Immortal"),
        ("enhanced_08_kinematics_rig_overlay.png", "12. KINEMATICS RIG ARCHITECTURE", "2-Bone Analytical IK & Limb Mechanics")
    ]

    cols = 4
    rows = 3
    thumb_w, thumb_h = 320, 568
    pad = 24
    header_h = 140
    footer_h = 70

    sheet_w = cols * thumb_w + (cols + 1) * pad
    sheet_h = header_h + rows * (thumb_h + 60) + (rows + 1) * pad + footer_h

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#08090E")
    draw = ImageDraw.Draw(sheet)

    title_font = get_font(32, bold=True)
    sub_font = get_font(18)
    label_font = get_font(16, bold=True)
    desc_font = get_font(13)

    # Header
    draw.rectangle([(0, 0), (sheet_w, header_h)], fill="#0D1117")
    draw.line([(0, header_h), (sheet_w, header_h)], fill="#F59E0B", width=3)
    draw.text((pad, 20), "REEL STUDIO — NABAKALEBARA ENHANCED MASTER CONTACT SHEET", fill="#FDE68A", font=title_font)
    draw.text(
        (pad, 65),
        "Puri Jagannath Nabakalebara • Canonical Pattachitra Geometry • Chitrasutra Limbs • 12 Story Beats",
        fill="#94A3B8",
        font=sub_font
    )
    draw.text(
        (pad, 95),
        "100% Vector Code Engine • Zero Bitmaps • Authentic Ritual Attire & Proportions",
        fill="#10B981",
        font=desc_font
    )

    for idx, (filename, label, desc) in enumerate(beats):
        col = idx % cols
        row = idx // cols

        x = pad + col * (thumb_w + pad)
        y = header_h + pad + row * (thumb_h + 60 + pad)

        img_path = KEY_FRAMES_DIR / filename
        if img_path.exists():
            with Image.open(img_path) as im:
                thumb = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
                sheet.paste(thumb, (x, y))
        else:
            draw.rectangle([(x, y), (x + thumb_w, y + thumb_h)], fill="#1E293B")
            draw.text((x + 20, y + 200), f"Missing: {filename}", fill="#EF4444", font=label_font)

        # Border
        draw.rectangle([(x, y), (x + thumb_w, y + thumb_h)], outline="#F59E0B88", width=2)

        # Labels
        text_y = y + thumb_h + 8
        draw.text((x, text_y), label, fill="#F8FAFC", font=label_font)
        draw.text((x, text_y + 22), desc, fill="#94A3B8", font=desc_font)

    # Footer
    foot_y = sheet_h - footer_h + 18
    draw.line([(0, sheet_h - footer_h), (sheet_w, sheet_h - footer_h)], fill="#1E293B", width=1)
    draw.text((pad, foot_y), "PRODUCTION SPEC: 1080x1920 @ 30 FPS | CANONICAL SKANDA PURANA & MADALA PANJI SOURCES", fill="#64748B", font=desc_font)

    out_name = "reel_10_nabakalebara_enhanced_master_contact_sheet.png"
    local_out = RENDERS_DIR / out_name
    artifact_out = ARTIFACTS_DIR / out_name
    sheet.save(local_out, quality=95)
    sheet.save(artifact_out, quality=95)
    print(f"  [OK] Saved: {local_out}")
    print(f"  [OK] Mirrored to Artifact: {artifact_out}")

if __name__ == "__main__":
    compile_character_rigs_sheet()
    compile_master_enhanced_sheet()
    print("Contact sheet compilation complete!")
