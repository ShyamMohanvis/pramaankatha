"""
compile_storyboards_004b.py
Compiles 5-pose storyboard contact sheets for Tests A, B, C, D.
"""

import os
import shutil
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR = r"D:\Video maker\reel\renders\krishna_sudama_visual_tests_004b"
STORY_DIR = os.path.join(ROOT_DIR, "storyboards")
ARTIFACT_DIR = r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5"

POSE_LABELS = [
    ("Pose 1: Initial", "Starting spatial layout, proportionate scale & anatomy"),
    ("Pose 2: Anticipation", "Preparation for action; weight shift / reach / grasp"),
    ("Pose 3: First Contact", "Physical contact begins; fabric fold / hand grasp / touch"),
    ("Pose 4: Peak Action", "Unmistakable climax: knot loop / full hug / pinch / awe"),
    ("Pose 5: Completed Action", "Action resolved cleanly: lifted bundle / separation / chewing / relief")
]

TEST_TITLES = {
    "test_a": "TEST A: DETAILED CLOTH INTERACTION & TYING (5 KEY POSES)",
    "test_b": "TEST B: KRISHNA & SUDAMA EMOTIONAL EMBRACE (5 KEY POSES)",
    "test_c": "TEST C: OPENING GIFT AND EATING (5 KEY POSES)",
    "test_d": "TEST D: SUDAMA'S ASTONISHMENT & REACTION (5 KEY POSES)"
}

def build_storyboard(test_id):
    title = TEST_TITLES[test_id]
    test_dir = os.path.join(STORY_DIR, test_id)

    # 5 frames horizontally
    tw = 216
    th = 384
    pad = 14
    header_h = 60
    label_h = 45

    cols = 5
    sheet_w = cols * tw + (cols + 1) * pad
    sheet_h = header_h + th + label_h + pad * 2

    sheet = Image.new("RGB", (sheet_w, sheet_h), color=(16, 12, 24))
    draw = ImageDraw.Draw(sheet)

    try:
        font_title = ImageFont.truetype("arial.ttf", 20)
        font_badge = ImageFont.truetype("arial.ttf", 13)
        font_sub = ImageFont.truetype("arial.ttf", 9)
    except Exception:
        font_title = font_badge = font_sub = ImageFont.load_default()

    # Header
    draw.rectangle([0, 0, sheet_w, header_h], fill=(28, 20, 40))
    draw.text((pad, 16), title, fill=(255, 215, 100), font=font_title)
    draw.text((pad, 40), "Milestone 004b Key-Pose Verification | 1080x1920 Proportions & Silhouette Legibility", fill=(190, 180, 205), font=font_sub)

    for p in range(5):
        frame_file = os.path.join(test_dir, f"pose_{p + 1}.png")
        if not os.path.exists(frame_file):
            print(f"Warning: {frame_file} missing")
            continue

        im = Image.open(frame_file)
        thumb = im.resize((tw, th), Image.Resampling.LANCZOS)

        x = pad + p * (tw + pad)
        y = header_h + pad

        sheet.paste(thumb, (x, y))
        draw.rectangle([x, y, x + tw - 1, y + th - 1], outline=(255, 200, 80), width=2)

        # Label box below
        draw.rectangle([x, y + th, x + tw, y + th + label_h], fill=(30, 24, 44))
        p_name, p_desc = POSE_LABELS[p]
        draw.text((x + 6, y + th + 4), p_name, fill=(255, 230, 120), font=font_badge)
        draw.text((x + 6, y + th + 24), p_desc, fill=(220, 220, 220), font=font_sub)

    out_file = os.path.join(ROOT_DIR, f"{test_id}_storyboard_5poses.png")
    sheet.save(out_file, quality=95)
    print(f"Saved: {out_file}")

    if os.path.exists(ARTIFACT_DIR):
        art_out = os.path.join(ARTIFACT_DIR, f"{test_id}_storyboard_5poses.png")
        shutil.copy2(out_file, art_out)

def main():
    print("Compiling 5-pose storyboards...")
    for tid in ["test_a", "test_b", "test_c", "test_d"]:
        build_storyboard(tid)
    print("Storyboards compilation finished.")

if __name__ == "__main__":
    main()
