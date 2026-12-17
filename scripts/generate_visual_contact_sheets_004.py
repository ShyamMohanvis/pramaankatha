"""
generate_visual_contact_sheets_004.py
Generates visual contact sheets and extracts high-resolution contact-point stills
for Milestone 004 Visual Quality Tests (Test A, B, C, D).
"""

import os
import sys
import shutil
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR = r"D:\Video maker\reel\renders\krishna_sudama_visual_tests_004"
ARTIFACT_DIR = r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5"

TESTS = [
    {
        "id": "test_a",
        "title": "Test A: Detailed Cloth Interaction (4.0s @ 30 FPS)",
        "frames_dir": os.path.join(ROOT_DIR, "frames", "test_a"),
        "total_frames": 120,
        "sample_frames": [0, 24, 48, 72, 96, 119],
        "descriptions": [
            "f00 (0.00s): Open cloth with chivda mound",
            "f24 (0.80s): Corner 1 folded over rice by left fingers",
            "f48 (1.60s): Corner 2 & 3 folded, rice encapsulated",
            "f72 (2.40s): Overhand knot loop formed with fingers",
            "f96 (3.20s): Tails pulled outward; loop begins tightening",
            "f119 (3.97s): Knot fully tightened with radiating creases"
        ],
        "output_sheet": "test_a_cloth_contact_sheet.png"
    },
    {
        "id": "test_b",
        "title": "Test B: Krishna and Sudama Embrace (5.0s @ 30 FPS)",
        "frames_dir": os.path.join(ROOT_DIR, "frames", "test_b"),
        "total_frames": 150,
        "sample_frames": [0, 35, 75, 105, 125, 149],
        "descriptions": [
            "f00 (0.00s): Krishna seated on golden throne",
            "f35 (1.17s): Krishna rises, weight shifts forward",
            "f75 (2.50s): Grounded walking steps toward Sudama",
            "f105 (3.50s): Deep emotional embrace (zero torso intersection)",
            "f125 (4.17s): Natural separation begins; hands on shoulders",
            "f149 (4.97s): Loving mutual gaze and warm smiles"
        ],
        "output_sheet": "test_b_embrace_contact_sheet.png"
    },
    {
        "id": "test_c",
        "title": "Test C: Opening Gift and Eating (4.0s @ 30 FPS)",
        "frames_dir": os.path.join(ROOT_DIR, "frames", "test_c"),
        "total_frames": 120,
        "sample_frames": [0, 24, 52, 75, 98, 119],
        "descriptions": [
            "f00 (0.00s): Custody transfer: Sudama gives bundle to Krishna",
            "f24 (0.80s): Krishna fingers untie the knot loop",
            "f52 (1.73s): Cloth flaps unfurl, exposing chivda flakes",
            "f75 (2.50s): 3-finger pinch grasps small portion of rice",
            "f98 (3.27s): Parabolic hand trajectory lifting rice to mouth",
            "f119 (3.97s): Rice enters lips, jaw chewing with grateful smile"
        ],
        "output_sheet": "test_c_eating_contact_sheet.png"
    },
    {
        "id": "test_d",
        "title": "Test D: Sudama's Astonishment & Palace Architecture (4.0s @ 30 FPS)",
        "frames_dir": os.path.join(ROOT_DIR, "frames", "test_d"),
        "total_frames": 120,
        "sample_frames": [0, 30, 55, 75, 95, 119],
        "descriptions": [
            "f00 (0.00s): Weary approach, walking staff swinging",
            "f30 (1.00s): Deceleration: steps slow, staff planting",
            "f55 (1.83s): Firm halt, neck and head tilting upwards",
            "f75 (2.50s): Facial shift: tired uncertainty to astonishment",
            "f95 (3.17s): Eyes wide, jaw slacked, left hand in reverence",
            "f119 (3.97s): Radiant golden spires & god-rays bathe scene"
        ],
        "output_sheet": "test_d_astonishment_contact_sheet.png"
    }
]

def make_contact_sheet(test):
    frames_dir = test["frames_dir"]
    sample_indices = test["sample_frames"]
    descriptions = test["descriptions"]

    # Thumbnail dimensions (9:16 scaled down)
    tw = 270
    th = 480
    header_h = 70
    label_h = 35
    cols = 3
    rows = 2
    padding = 16

    sheet_w = cols * tw + (cols + 1) * padding
    sheet_h = header_h + rows * (th + label_h) + (rows + 1) * padding

    sheet = Image.new("RGB", (sheet_w, sheet_h), color=(18, 14, 28))
    draw = ImageDraw.Draw(sheet)

    # Title Header
    try:
        font_title = ImageFont.truetype("arial.ttf", 22)
        font_desc = ImageFont.truetype("arial.ttf", 11)
        font_badge = ImageFont.truetype("arial.ttf", 14)
    except Exception:
        font_title = font_desc = font_badge = ImageFont.load_default()

    draw.rectangle([0, 0, sheet_w, header_h], fill=(28, 22, 42))
    draw.text((padding, 12), test["title"], fill=(255, 215, 100), font=font_title)
    draw.text((padding, 42), f"Reel Studio Milestone 004 Visual Verification | {test['total_frames']} Frames @ 30 FPS", fill=(180, 170, 195), font=font_desc)

    for i, f_idx in enumerate(sample_indices):
        frame_path = os.path.join(frames_dir, f"frame_{f_idx:04d}.png")
        if not os.path.exists(frame_path):
            print(f"Warning: frame {frame_path} does not exist!")
            continue

        im = Image.open(frame_path)
        im_thumb = im.resize((tw, th), Image.Resampling.LANCZOS)

        col = i % cols
        row = i // cols

        x = padding + col * (tw + padding)
        y = header_h + padding + row * (th + label_h + padding)

        # Paste thumbnail
        sheet.paste(im_thumb, (x, y))

        # Border
        draw.rectangle([x, y, x + tw - 1, y + th - 1], outline=(255, 200, 80), width=2)

        # Frame badge
        time_sec = f_idx / 30.0
        badge_text = f"Frame {f_idx:03d} ({time_sec:.2f}s)"
        draw.rectangle([x + 6, y + 6, x + 130, y + 26], fill=(0, 0, 0, 200))
        draw.text((x + 10, y + 8), badge_text, fill=(255, 230, 120), font=font_badge)

        # Bottom label
        desc_text = descriptions[i]
        draw.rectangle([x, y + th, x + tw, y + th + label_h], fill=(32, 26, 48))
        draw.text((x + 6, y + th + 6), desc_text, fill=(240, 240, 240), font=font_desc)

    out_file = os.path.join(ROOT_DIR, test["output_sheet"])
    sheet.save(out_file, quality=95)
    print(f"Saved contact sheet: {out_file}")

    # Copy to artifact directory
    if os.path.exists(ARTIFACT_DIR):
        art_file = os.path.join(ARTIFACT_DIR, test["output_sheet"])
        shutil.copy2(out_file, art_file)
        print(f"Copied to artifact dir: {art_file}")

def extract_contact_stills():
    """Extract key single frames for report illustration."""
    stills = [
        {"test": "test_a", "frame": 72, "name": "test_a_knot_loop_f072.png", "title": "Test A Knot Formation"},
        {"test": "test_a", "frame": 119, "name": "test_a_knot_tight_f119.png", "title": "Test A Knot Tightened"},
        {"test": "test_b", "frame": 105, "name": "test_b_embrace_contact_f105.png", "title": "Test B Depth-Sorted Embrace"},
        {"test": "test_c", "frame": 75, "name": "test_c_pinch_rice_f075.png", "title": "Test C Rice Pinch"},
        {"test": "test_c", "frame": 119, "name": "test_c_eating_f119.png", "title": "Test C Chewing & Gratitude"},
        {"test": "test_d", "frame": 95, "name": "test_d_sudama_awe_f095.png", "title": "Test D Sudama Awe Expression"},
        {"test": "test_d", "frame": 119, "name": "test_d_palace_reveal_f119.png", "title": "Test D Swarna Mandir Reveal"}
    ]

    for s in stills:
        src = os.path.join(ROOT_DIR, "frames", s["test"], f"frame_{s['frame']:04d}.png")
        if os.path.exists(src):
            dst = os.path.join(ROOT_DIR, s["name"])
            shutil.copy2(src, dst)
            if os.path.exists(ARTIFACT_DIR):
                art_dst = os.path.join(ARTIFACT_DIR, s["name"])
                shutil.copy2(src, art_dst)
            print(f"Extracted still: {s['name']}")

def main():
    print("Generating Milestone 004 Visual Contact Sheets...")
    for test in TESTS:
        make_contact_sheet(test)
    extract_contact_stills()
    print("Contact sheets and key stills generation completed.")

if __name__ == "__main__":
    main()
