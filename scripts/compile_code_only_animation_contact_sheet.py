"""
compile_code_only_animation_contact_sheet.py
Assembles 100% Code-Only Animation Contact Sheet for Reel 10: Nabakalebara.
Strictly Zero Blender, Zero Bitmaps, Zero Static Images.
"""

import os
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REEL_ROOT = Path(r"D:\Video maker\reel")
RENDERS_DIR = REEL_ROOT / "renders" / "reel_10_nabakalebara"
FRAMES_DIR = RENDERS_DIR / "code_only_animation_frames"
ARTIFACTS_DIR = Path(r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5")

def get_font(size: int, bold: bool = False):
    try:
        font_name = "arialbd.ttf" if bold else "arial.ttf"
        return ImageFont.truetype(font_name, size)
    except:
        return ImageFont.load_default()

def compile_sheet():
    print("Compiling 100% Code-Only Animation Contact Sheet (3x3 Grid)...")
    panels = [
        ("anim_01_lord_jagannath_master.png", "01. LORD JAGANNATH", "Caka Dola Eyes, Volumetric Wood & Kirita"),
        ("anim_02_lord_balabhadra_ananta.png", "02. LORD BALABHADRA", "7-Hooded Ananta Shesha Golden Canopy"),
        ("anim_03_devi_subhadra_lotus.png", "03. DEVI SUBHADRA", "Padma-Nayana Lotus Eyes & Golden Grace"),
        ("anim_04_sacred_triad_ratnavedi.png", "04. SACRED TRIAD ENSEMBLE", "Hierarchical Throne on Jeweled Ratnavedi"),
        ("anim_05_daitapati_trek_stride.png", "05. BANAJAGA YATRA STRIDE", "Dynamic Walk Kinematics & Golden Axe"),
        ("anim_06_daitapati_axe_strike.png", "06. SACRED AXE STRIKE", "High-Action Anticipation Pose & Muscle Anatomy"),
        ("anim_07_daitapati_brahma_parivartan.png", "07. MIDNIGHT BLACKOUT", "Blindfolded Transfer & Pulsating Brahma Padartha"),
        ("anim_08_daitapati_tonsure_mourning.png", "08. 10-DAY MOURNING TONSURE", "Mundana Shaven Head, Tears & Anjali Mudra"),
        ("anim_09_sacred_daru_tree_cobra.png", "09. SACRED DARU & SHESTANAGA", "Neem with 4 Bark Marks & Guarding King Cobra")
    ]

    cols = 3
    rows = 3
    thumb_w, thumb_h = 380, 675
    pad = 28
    header_h = 150
    footer_h = 80

    sheet_w = cols * thumb_w + (cols + 1) * pad
    sheet_h = header_h + rows * (thumb_h + 65) + (rows + 1) * pad + footer_h

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#06070B")
    draw = ImageDraw.Draw(sheet)

    title_font = get_font(34, bold=True)
    sub_font = get_font(19)
    label_font = get_font(17, bold=True)
    desc_font = get_font(14)

    # Header
    draw.rectangle([(0, 0), (sheet_w, header_h)], fill="#0B0F19")
    draw.line([(0, header_h), (sheet_w, header_h)], fill="#F59E0B", width=4)
    draw.text((pad, 22), "REEL STUDIO — 100% CODE-ONLY PROCEDURAL ANIMATION RIGS", fill="#FDE68A", font=title_font)
    draw.text(
        (pad, 72),
        "Puri Jagannath Triad • Chitrasutra 8-Tala Kinematics • Dynamic Action Poses & Walk Cycles",
        fill="#94A3B8",
        font=sub_font
    )
    draw.text(
        (pad, 105),
        "ZERO Blender • ZERO Static Bitmaps • 100% Procedural HTML5 Canvas2D Vector Code",
        fill="#10B981",
        font=desc_font
    )

    for idx, (filename, label, desc) in enumerate(panels):
        col = idx % cols
        row = idx // cols

        x = pad + col * (thumb_w + pad)
        y = header_h + pad + row * (thumb_h + 65 + pad)

        img_path = FRAMES_DIR / filename
        if img_path.exists():
            with Image.open(img_path) as im:
                thumb = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
                sheet.paste(thumb, (x, y))
        else:
            draw.rectangle([(x, y), (x + thumb_w, y + thumb_h)], fill="#1E293B")
            draw.text((x + 20, y + 200), f"Missing: {filename}", fill="#EF4444", font=label_font)

        # Gold Accent Border
        draw.rectangle([(x, y), (x + thumb_w, y + thumb_h)], outline="#F59E0BAA", width=2)

        # Labels
        text_y = y + thumb_h + 10
        draw.text((x, text_y), label, fill="#F8FAFC", font=label_font)
        draw.text((x, text_y + 24), desc, fill="#94A3B8", font=desc_font)

    # Footer
    foot_y = sheet_h - footer_h + 24
    draw.line([(0, sheet_h - footer_h), (sheet_w, sheet_h - footer_h)], fill="#1E293B", width=1)
    draw.text((pad, foot_y), "PRODUCTION SPEC: 1080x1920 @ 30 FPS | PURE PROCEDURAL VECTOR KINEMATICS & ORGANIC SPLINES", fill="#64748B", font=desc_font)

    out_name = "reel_10_code_only_animation_contact_sheet.png"
    local_out = RENDERS_DIR / out_name
    artifact_out = ARTIFACTS_DIR / out_name
    sheet.save(local_out, quality=95)
    sheet.save(artifact_out, quality=95)
    print(f"  [OK] Saved: {local_out}")
    print(f"  [OK] Mirrored to Artifact: {artifact_out}")

if __name__ == "__main__":
    compile_sheet()
