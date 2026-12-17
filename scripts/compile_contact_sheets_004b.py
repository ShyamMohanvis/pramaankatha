"""
compile_contact_sheets_004b.py
Generates action-sequence contact sheets and before/after comparisons (004 vs 004b).
"""

import os
import shutil
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR_004 = r"D:\Video maker\reel\renders\krishna_sudama_visual_tests_004"
ROOT_DIR_004B = r"D:\Video maker\reel\renders\krishna_sudama_visual_tests_004b"
ARTIFACT_DIR = r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5"

TESTS = [
    {
        "id": "test_a",
        "title": "TEST A: CLOTH INTERACTION & TYING (ACTION CONTACT SHEET)",
        "frames_dir": os.path.join(ROOT_DIR_004B, "frames", "test_a"),
        "total_frames": 120,
        "sample_frames": [0, 24, 48, 72, 96, 119],
        "labels": [
            "f00 (0.00s): Flat cloth with centered rice",
            "f24 (0.80s): Corner 1 folded over rice",
            "f48 (1.60s): Corner 2 folded across; rice enclosed",
            "f72 (2.40s): Tails gathered into overhand loop",
            "f96 (3.20s): Tails pulled; knot cinches tightly",
            "f119 (3.97s): Bundle lifted off mat; holds form!"
        ],
        "output_sheet": "test_a_action_contact_sheet.png"
    },
    {
        "id": "test_b",
        "title": "TEST B: KRISHNA & SUDAMA EMBRACE (ACTION CONTACT SHEET)",
        "frames_dir": os.path.join(ROOT_DIR_004B, "frames", "test_b"),
        "total_frames": 150,
        "sample_frames": [0, 35, 70, 105, 130, 149],
        "labels": [
            "f00 (0.00s): Recognition: Krishna turns & smiles",
            "f35 (1.17s): Grounded approach with footwork",
            "f70 (2.33s): Arms wrap around shoulders/back",
            "f105 (3.50s): FULL UNMISTAKABLE HUG (chest-to-chest)",
            "f130 (4.33s): Gentle natural separation begins",
            "f149 (4.97s): Hands warmly on shoulders, smiling"
        ],
        "output_sheet": "test_b_action_contact_sheet.png"
    },
    {
        "id": "test_c",
        "title": "TEST C: OPENING GIFT AND EATING (ACTION CONTACT SHEET)",
        "frames_dir": os.path.join(ROOT_DIR_004B, "frames", "test_c"),
        "total_frames": 120,
        "sample_frames": [0, 24, 52, 75, 98, 119],
        "labels": [
            "f00 (0.00s): Custody transfer: palms support bundle",
            "f24 (0.80s): Krishna pinches knot tail to untie",
            "f52 (1.73s): Cloth flaps fall open; rice revealed",
            "f75 (2.50s): 3-finger precision pinch lifts rice",
            "f98 (3.27s): Parabolic path to parted lips",
            "f119 (3.97s): Hand lowers (mouth clear!); dignified chewing"
        ],
        "output_sheet": "test_c_action_contact_sheet.png"
    },
    {
        "id": "test_d",
        "title": "TEST D: SUDAMA'S REACTION & PALACE REVEAL (ACTION CONTACT SHEET)",
        "frames_dir": os.path.join(ROOT_DIR_004B, "frames", "test_d"),
        "total_frames": 120,
        "sample_frames": [0, 24, 50, 75, 95, 119],
        "labels": [
            "f00 (0.00s): Shot 1 Wide: Sudama walking along path",
            "f24 (0.80s): Shot 1 Wide: Stops abruptly mid-stride",
            "f50 (1.67s): Shot 2 MCU: Staff planted, head tilts up",
            "f75 (2.50s): Shot 2 MCU: Eyes wide, jaw drops in awe",
            "f95 (3.17s): Shot 3 POV: Golden palace standing high",
            "f119 (3.97s): Shot 4 CU: Tearful relief & trembling smile"
        ],
        "output_sheet": "test_d_action_contact_sheet.png"
    }
]

def make_action_sheet(test):
    frames_dir = test["frames_dir"]
    sample_indices = test["sample_frames"]
    labels = test["labels"]

    tw = 270
    th = 480
    pad = 16
    header_h = 70
    label_h = 35
    cols = 3
    rows = 2

    sheet_w = cols * tw + (cols + 1) * pad
    sheet_h = header_h + rows * (th + label_h) + (rows + 1) * pad

    sheet = Image.new("RGB", (sheet_w, sheet_h), color=(18, 14, 28))
    draw = ImageDraw.Draw(sheet)

    try:
        font_title = ImageFont.truetype("arial.ttf", 22)
        font_desc = ImageFont.truetype("arial.ttf", 11)
        font_badge = ImageFont.truetype("arial.ttf", 13)
    except Exception:
        font_title = font_desc = font_badge = ImageFont.load_default()

    draw.rectangle([0, 0, sheet_w, header_h], fill=(28, 22, 42))
    draw.text((pad, 14), test["title"], fill=(255, 215, 100), font=font_title)
    draw.text((pad, 42), f"Milestone 004b Targeted Repair | {test['total_frames']} Frames @ 30 FPS", fill=(180, 170, 195), font=font_desc)

    for i, f_idx in enumerate(sample_indices):
        fpath = os.path.join(frames_dir, f"frame_{f_idx:04d}.png")
        if not os.path.exists(fpath):
            print(f"Warning: {fpath} does not exist")
            continue

        im = Image.open(fpath)
        thumb = im.resize((tw, th), Image.Resampling.LANCZOS)

        col = i % cols
        row = i // cols

        x = pad + col * (tw + pad)
        y = header_h + pad + row * (th + label_h + pad)

        sheet.paste(thumb, (x, y))
        draw.rectangle([x, y, x + tw - 1, y + th - 1], outline=(255, 200, 80), width=2)

        # Label box
        draw.rectangle([x, y + th, x + tw, y + th + label_h], fill=(32, 26, 48))
        draw.text((x + 6, y + th + 8), labels[i], fill=(240, 240, 240), font=font_desc)

    out_file = os.path.join(ROOT_DIR_004B, test["output_sheet"])
    sheet.save(out_file, quality=95)
    print(f"Saved: {out_file}")

    if os.path.exists(ARTIFACT_DIR):
        shutil.copy2(out_file, os.path.join(ARTIFACT_DIR, test["output_sheet"]))

def make_before_after_comparison():
    """Generates direct side-by-side comparison between 004 and 004b."""
    pairs = [
        ("Test A (Cloth)", ROOT_DIR_004, "test_a", 72, ROOT_DIR_004B, "test_a", 119, "004: Giant shapes / rice exposed", "004b: Proportional / knot cinched & lifted"),
        ("Test B (Embrace)", ROOT_DIR_004, "test_b", 105, ROOT_DIR_004B, "test_b", 105, "004: Distant gesture, no contact", "004b: Full chest-to-chest hug!"),
        ("Test C (Eating)", ROOT_DIR_004, "test_c", 119, ROOT_DIR_004B, "test_c", 119, "004: Hand blocks lips/mouth", "004b: Hand withdrawn / chewing clear!"),
        ("Test D (Reaction)", ROOT_DIR_004, "test_d", 95, ROOT_DIR_004B, "test_d", 119, "004: Tiny figure lost under palace", "004b: Close-up tearful gratitude & relief")
    ]

    tw = 240
    th = 426
    pad = 16
    header_h = 70
    label_h = 50

    cols = 4
    sheet_w = cols * (tw * 2 + pad) + pad
    sheet_h = header_h + th + label_h + pad * 2

    sheet = Image.new("RGB", (sheet_w, sheet_h), color=(18, 14, 28))
    draw = ImageDraw.Draw(sheet)

    try:
        font_title = ImageFont.truetype("arial.ttf", 22)
        font_desc = ImageFont.truetype("arial.ttf", 11)
        font_badge = ImageFont.truetype("arial.ttf", 12)
    except Exception:
        font_title = font_desc = font_badge = ImageFont.load_default()

    draw.rectangle([0, 0, sheet_w, header_h], fill=(28, 22, 42))
    draw.text((pad, 14), "MILESTONE 004 vs 004b TARGETED REPAIR — BEFORE & AFTER COMPARISON", fill=(255, 215, 100), font=font_title)
    draw.text((pad, 42), "Resolution of Silhouette Legibility, Believable Contact, Proportionate Props & Emotional Acting", fill=(180, 170, 195), font=font_desc)

    for i, p in enumerate(pairs):
        name, dir_a, test_a, fa, dir_b, test_b, fb, desc_a, desc_b = p

        fa_path = os.path.join(dir_a, "frames", test_a, f"frame_{fa:04d}.png")
        fb_path = os.path.join(dir_b, "frames", test_b, f"frame_{fb:04d}.png")

        base_x = pad + i * (tw * 2 + pad + pad)

        # Draw Before (004)
        if os.path.exists(fa_path):
            im_a = Image.open(fa_path).resize((tw, th), Image.Resampling.LANCZOS)
            sheet.paste(im_a, (base_x, header_h + pad))
            draw.rectangle([base_x, header_h + pad, base_x + tw - 1, header_h + pad + th - 1], outline=(200, 60, 60), width=2)
            draw.rectangle([base_x, header_h + pad + th, base_x + tw, header_h + pad + th + label_h], fill=(40, 16, 20))
            draw.text((base_x + 4, header_h + pad + th + 4), f"{name} - 004", fill=(255, 120, 120), font=font_badge)
            draw.text((base_x + 4, header_h + pad + th + 24), desc_a, fill=(220, 200, 200), font=font_desc)

        # Draw After (004b)
        if os.path.exists(fb_path):
            im_b = Image.open(fb_path).resize((tw, th), Image.Resampling.LANCZOS)
            sheet.paste(im_b, (base_x + tw + 4, header_h + pad))
            draw.rectangle([base_x + tw + 4, header_h + pad, base_x + tw * 2 + 3, header_h + pad + th - 1], outline=(60, 200, 90), width=2)
            draw.rectangle([base_x + tw + 4, header_h + pad + th, base_x + tw * 2 + 4, header_h + pad + th + label_h], fill=(16, 40, 24))
            draw.text((base_x + tw + 8, header_h + pad + th + 4), f"{name} - 004b REPAIR", fill=(120, 255, 150), font=font_badge)
            draw.text((base_x + tw + 8, header_h + pad + th + 24), desc_b, fill=(200, 240, 210), font=font_desc)

    out_file = os.path.join(ROOT_DIR_004B, "before_after_004_vs_004b.png")
    sheet.save(out_file, quality=95)
    print(f"Saved Before/After: {out_file}")

    if os.path.exists(ARTIFACT_DIR):
        shutil.copy2(out_file, os.path.join(ARTIFACT_DIR, "before_after_004_vs_004b.png"))

def main():
    print("Generating Milestone 004b Action Contact Sheets...")
    for t in TESTS:
        make_action_sheet(t)
    print("Generating Before/After Comparison Sheet...")
    make_before_after_comparison()
    print("Contact sheets completed successfully.")

if __name__ == "__main__":
    main()
