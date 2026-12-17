"""
compile_master_benchmark_contact_sheet.py
Compiles the Master Benchmark Comparison Contact Sheet comparing:
- Row 1: Source Authority Reference (visual_story_reference.mp4)
- Row 2: Approved Previous Benchmarks (Krishna & Hanuman)
- Row 3: Upgraded Reel 06 (Karna and the Kavach-Kundal)
- Row 4: Upgraded Reel 05 (Mahadev Neelkanth)
- Row 5: Upgraded Reel 08 (The Little Clay Elephant)
- Row 6: Upgraded Reel 07 (What If the Moon Disappeared?)

Outputs:
1. reel/renders/batch_2026_11_21/benchmark_comparison_contact_sheet.png
2. Brain artifact directory
"""

import os
import shutil
import pathlib
from PIL import Image, ImageDraw, ImageFont

REEL_ROOT = pathlib.Path("D:/Video maker/reel")
BATCH_DIR = REEL_ROOT / "renders" / "batch_2026_11_21"
FRAMES_DIR = BATCH_DIR / "benchmark_frames"

REF_DIR = pathlib.Path("D:/Video maker/reference/analyzed/frames")
KRISHNA_DIR = REEL_ROOT / "renders" / "krishna_code_poses"
HANUMAN_DIR = REEL_ROOT / "renders" / "benchmark_hanuman_jambavan" / "poses"

OUT_PNG = BATCH_DIR / "benchmark_comparison_contact_sheet.png"
ARTIFACT_DIR = pathlib.Path("C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5")
OUT_ARTIFACT = ARTIFACT_DIR / "benchmark_comparison_contact_sheet.png"

# Setup Grid
THUMB_W = 460
THUMB_H = int(THUMB_W * (1920 / 1080)) # 817 px
PAD_X = 24
PAD_Y = 24
HEADER_H = 130
SECTION_HEADER_H = 46
BADGE_H = 44

COLS = 4
ROWS = 6

TOTAL_W = PAD_X * (COLS + 1) + THUMB_W * COLS # 24 * 5 + 460 * 4 = 1960 px
TOTAL_H = HEADER_H + ROWS * (SECTION_HEADER_H + THUMB_H + BADGE_H + PAD_Y) + PAD_Y

# Data structure: 6 rows x 4 cols
GRID_DATA = [
    # Row 1: Reference Video
    {
        "section_title": "ROW 1: SOURCE AUTHORITY REFERENCE (visual_story_reference.mp4 — 720x1280)",
        "accent_color": (212, 172, 13, 255),
        "items": [
            {
                "path": REF_DIR / "ref_frame_0001.png",
                "label": "Ref 1: Extreme Lotus Eye & Specular Catchlight",
                "sub": "Kamala Nayana iris gradation & lash arc"
            },
            {
                "path": REF_DIR / "ref_frame_0005.png",
                "label": "Ref 2: Ornate Character Portrait & Jewelry",
                "sub": "Continuous gradient shading & gold crown"
            },
            {
                "path": REF_DIR / "ref_frame_0015.png",
                "label": "Ref 3: Articulated Hand & Finger Gesture",
                "sub": "Tapered finger joints & organic pose"
            },
            {
                "path": REF_DIR / "ref_frame_0020.png",
                "label": "Ref 4: Lakshman Full Marionette Puppet",
                "sub": "Spherical ball-and-socket joints at shoulders/elbows"
            },
        ]
    },
    # Row 2: Approved Previous Benchmarks
    {
        "section_title": "ROW 2: APPROVED PREVIOUS BENCHMARKS (100% Vector Canvas2D Code Rigging)",
        "accent_color": (52, 152, 219, 255),
        "items": [
            {
                "path": KRISHNA_DIR / "pose_4_closeup.png",
                "label": "Krishna Code: Lotus Eyes & Tilak Close-Up",
                "sub": "Approved soft-painterly facial benchmark"
            },
            {
                "path": KRISHNA_DIR / "pose_3_welcoming.png",
                "label": "Krishna Code: Welcoming Pose & Deltoid Sockets",
                "sub": "Volumetric torso & ball-and-socket arm"
            },
            {
                "path": KRISHNA_DIR / "pose_2_three_quarter.png",
                "label": "Krishna Code: Articulated 5-Finger Mudra",
                "sub": "Knuckles, palm creases & gold bangles"
            },
            {
                "path": HANUMAN_DIR / "pose_4.png",
                "label": "Hanuman Benchmark: Heroic Power Rise",
                "sub": "Volumetric musculature, Vanara tail & dhoti"
            },
        ]
    },
    # Row 3: Upgraded Reel 06
    {
        "section_title": "ROW 3: REEL 06 — DAANVEER KARNA & INDRA (Upgraded Articulated Marionette Rigs)",
        "accent_color": (230, 126, 34, 255),
        "items": [
            {
                "path": FRAMES_DIR / "karna_hero_kavach.png",
                "label": "Karna: Golden Kavach, Surya Insignia & Kundala",
                "sub": "Kshatriya ball joints, lotus eyes & royal patka"
            },
            {
                "path": FRAMES_DIR / "indra_brahmin_disguise.png",
                "label": "Indra: Aged Brahmin Disguise with Saffron Shawl",
                "sub": "Silver-streaked beard, Janeu & wooden Khadau"
            },
            {
                "path": FRAMES_DIR / "karna_donation_offer.png",
                "label": "Karna: Offering Gesture with Articulated Hands",
                "sub": "5-finger palms, knuckles & deltoid sockets"
            },
            {
                "path": FRAMES_DIR / "indra_divine_reveal.png",
                "label": "Indra Reveal: Kirita Crown & Shakti Spear",
                "sub": "Luminous lightning aura + Karna bare athletic chest"
            },
        ]
    },
    # Row 4: Upgraded Reel 05
    {
        "section_title": "ROW 4: REEL 05 — MAHADEV NEELKANTH (Upgraded Padmasana & Throat Transformation)",
        "accent_color": (46, 204, 113, 255),
        "items": [
            {
                "path": FRAMES_DIR / "shiva_padmasana_kailash.png",
                "label": "Shiva: Padmasana, Kailash Tiger Skin & Trishul",
                "sub": "Ash-blue Bhasma skin, Jata coils, Chandra & Ganga"
            },
            {
                "path": FRAMES_DIR / "shiva_cupping_halahala.png",
                "label": "Shiva: Cupping Halahala Poison in Palm",
                "sub": "Articulated ball-joint arm, Rudraksha malas"
            },
            {
                "path": FRAMES_DIR / "shiva_neelkanth_drinking_glow.png",
                "label": "Shiva: Continuous Sapphire Neelkanth Glow",
                "sub": "Radial sapphire throat bloom & coiled Vasuki cobra"
            },
            {
                "path": FRAMES_DIR / "shiva_abhaya_blessing.png",
                "label": "Shiva: Serene Abhaya Mudra Blessing",
                "sub": "Permanent Neelkanth mark, Trinetra & meditation"
            },
        ]
    },
    # Row 5: Upgraded Reel 08
    {
        "section_title": "ROW 5: REEL 08 — THE LITTLE CLAY ELEPHANT (Upgraded Marionette Artisan Rigs)",
        "accent_color": (155, 89, 182, 255),
        "items": [
            {
                "path": FRAMES_DIR / "tara_workbench_accident.png",
                "label": "Tara: Seated at Workbench Shaping Elephant",
                "sub": "Articulated ball-and-socket puppet joints & clay smudges"
            },
            {
                "path": FRAMES_DIR / "tara_grandfather_guidance.png",
                "label": "Potter Grandfather & Tara: Elder Guidance",
                "sub": "Weathered skin, silver beard & handloom kurta folds"
            },
            {
                "path": FRAMES_DIR / "tara_macro_repair.png",
                "label": "Tara: Macro Repair Smoothing the Clay Seam",
                "sub": "Large expressive almond eyes & focused concentration"
            },
            {
                "path": FRAMES_DIR / "tara_grandfather_pride.png",
                "label": "Tara & Grandfather: Proud Finished Elephant",
                "sub": "Artisan standing posture & golden Kintsugi seams"
            },
        ]
    },
    # Row 6: Upgraded Reel 07
    {
        "section_title": "ROW 6: REEL 07 — WHAT IF THE MOON DISAPPEARED? (Atmospheric Planetary Science)",
        "accent_color": (52, 73, 94, 255),
        "items": [
            {
                "path": FRAMES_DIR / "moon_starry_coast_night.png",
                "label": "Moonlit Night: Radiant Moon over Rolling Coast",
                "sub": "Volumetric ocean waves & silver shimmer trail"
            },
            {
                "path": FRAMES_DIR / "moon_vanished_coast.png",
                "label": "Moon Vanished: Dark Night with Residual Waves",
                "sub": "Clean scientific dissipation without cartoon pop"
            },
            {
                "path": FRAMES_DIR / "moon_tidal_force_diagram.png",
                "label": "Scientific Diagram: Solar Gravitational Bulge",
                "sub": "Earth tidal envelope & residual 44% solar tides"
            },
            {
                "path": FRAMES_DIR / "earth_atmospheric_axial_tilt.png",
                "label": "2.5D Shaded Earth: 23.5° Axial Tilt in Space",
                "sub": "Atmospheric limb bloom, cloud swirls & continents"
            },
        ]
    },
]

def compile_contact_sheet():
    print(f"Creating canvas of {TOTAL_W}x{TOTAL_H}...")
    canvas = Image.new("RGBA", (TOTAL_W, TOTAL_H), (10, 8, 16, 255))
    draw = ImageDraw.Draw(canvas)

    try:
        font_title = ImageFont.truetype("arialbd.ttf", 36)
        font_subtitle = ImageFont.truetype("arial.ttf", 20)
        font_section = ImageFont.truetype("arialbd.ttf", 20)
        font_badge_title = ImageFont.truetype("arialbd.ttf", 15)
        font_badge_sub = ImageFont.truetype("arial.ttf", 12)
    except:
        font_title = font_subtitle = font_section = font_badge_title = font_badge_sub = ImageFont.load_default()

    # Draw Master Header
    draw.rectangle([0, 0, TOTAL_W, HEADER_H], fill=(18, 12, 28, 255))
    draw.line([0, HEADER_H, TOTAL_W, HEADER_H], fill=(245, 176, 65, 255), width=3)

    draw.text((PAD_X + 10, 18), "PRAMAAN KATHA — BENCHMARK FIDELITY COMPARISON CONTACT SHEET", font=font_title, fill=(248, 216, 107, 255))
    draw.text((PAD_X + 10, 64), "Side-by-Side Validation: Source Authority Reference vs Previous Approved Reels vs Upgraded Batch 2026-11-21", font=font_subtitle, fill=(220, 225, 230, 255))
    draw.text((PAD_X + 10, 94), "100% Vector Canvas2D Procedural Code Rigging | 0 drawImage | 0 Bitmaps | Articulated Indian Marionette Puppet Standard", font=font_subtitle, fill=(160, 175, 190, 255))

    curr_y = HEADER_H + PAD_Y

    for row_idx, row in enumerate(GRID_DATA):
        # Section Header Banner
        sec_h = SECTION_HEADER_H
        draw.rectangle([PAD_X, curr_y, TOTAL_W - PAD_X, curr_y + sec_h], fill=(24, 18, 38, 255))
        draw.line([PAD_X, curr_y + sec_h, TOTAL_W - PAD_X, curr_y + sec_h], fill=row["accent_color"], width=2)
        draw.rectangle([PAD_X, curr_y, PAD_X + 8, curr_y + sec_h], fill=row["accent_color"]) # Accent bar
        draw.text((PAD_X + 22, curr_y + 11), row["section_title"], font=font_section, fill=(255, 255, 255, 255))

        curr_y += sec_h + 12

        # 4 Columns of Thumbnails
        for col_idx, item in enumerate(row["items"]):
            col_x = PAD_X + col_idx * (THUMB_W + PAD_X)

            img_path = item["path"]
            if not img_path.exists():
                print(f"[WARNING] Missing frame: {img_path}")
                # Create placeholder
                thumb = Image.new("RGBA", (THUMB_W, THUMB_H), (20, 15, 30, 255))
            else:
                src_img = Image.open(img_path).convert("RGBA")
                thumb = src_img.resize((THUMB_W, THUMB_H), Image.Resampling.LANCZOS)

            # Paste thumbnail
            canvas.paste(thumb, (col_x, curr_y))
            # Border
            draw.rectangle([col_x, curr_y, col_x + THUMB_W, curr_y + THUMB_H], outline=row["accent_color"], width=2)

            # Badge Label Box underneath
            badge_y = curr_y + THUMB_H
            draw.rectangle([col_x, badge_y, col_x + THUMB_W, badge_y + BADGE_H], fill=(16, 12, 24, 255))
            draw.rectangle([col_x, badge_y, col_x + THUMB_W, badge_y + BADGE_H], outline=(60, 50, 80, 255), width=1)
            draw.text((col_x + 10, badge_y + 6), item["label"], font=font_badge_title, fill=(255, 235, 160, 255))
            draw.text((col_x + 10, badge_y + 24), item["sub"], font=font_badge_sub, fill=(180, 190, 205, 255))

        curr_y += THUMB_H + BADGE_H + PAD_Y

    OUT_PNG.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUT_PNG, "PNG")
    print(f"[OK] Master contact sheet saved to {OUT_PNG} ({os.path.getsize(OUT_PNG)} bytes)")

    # Copy to brain artifact directory
    ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(OUT_PNG, OUT_ARTIFACT)
    print(f"[OK] Copied to artifact directory: {OUT_ARTIFACT} ({os.path.getsize(OUT_ARTIFACT)} bytes)")

if __name__ == "__main__":
    compile_contact_sheet()
