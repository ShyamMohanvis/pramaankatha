"""
compile_benchmark_comparison.py - Generates:
1. 5-Pose Contact Sheet for Hanuman-Jambavan benchmark
2. Side-by-Side Creative Comparison Sheet comparing Krishna Benchmark vs Hanuman Benchmark
"""

import os
import pathlib
from PIL import Image, ImageDraw, ImageFont

REEL_ROOT = pathlib.Path("D:/Video maker/reel")
BENCHMARK_DIR = REEL_ROOT / "renders" / "benchmark_hanuman_jambavan"
POSES_DIR = BENCHMARK_DIR / "poses"
FRAMES_DIR = BENCHMARK_DIR / "frames"

KRISHNA_POSES_DIR = REEL_ROOT / "renders" / "krishna_code_poses"
KRISHNA_FRAMES_DIR = REEL_ROOT / "renders" / "krishna_welcoming_prototype" / "frames"

OUT_CONTACT = BENCHMARK_DIR / "hanuman_jambavan_5poses_contact_sheet.png"
OUT_COMPARISON = BENCHMARK_DIR / "krishna_vs_hanuman_side_by_side_comparison.png"

def make_5poses_contact_sheet():
    print("Generating 5-pose contact sheet...")
    pose_files = [POSES_DIR / f"pose_{i}.png" for i in range(5)]
    for p in pose_files:
        if not p.is_file():
            print(f"Waiting for {p}...")
            return False

    thumb_w = 400
    thumb_h = int(thumb_w * (1920 / 1080)) # 711
    pad = 20
    header_h = 100
    total_w = thumb_w * 5 + pad * 6
    total_h = thumb_h + header_h + pad * 2

    canvas = Image.new("RGBA", (total_w, total_h), (12, 8, 20, 255))
    draw = ImageDraw.Draw(canvas)

    # Title header
    draw.rectangle([0, 0, total_w, header_h], fill=(22, 14, 34, 255))
    draw.line([0, header_h, total_w, header_h], fill=(245, 176, 65, 255), width=2)

    try:
        font_title = ImageFont.truetype("arialbd.ttf", 36)
        font_sub = ImageFont.truetype("arial.ttf", 22)
        font_label = ImageFont.truetype("arialbd.ttf", 18)
    except:
        font_title = font_sub = font_label = ImageFont.load_default()

    draw.text((pad + 10, 16), "PRAMAAN KATHA — RAMAYANA BENCHMARK KEY POSES", font=font_title, fill=(248, 216, 107, 255))
    draw.text((pad + 10, 60), "100% Canvas 2D Procedural Code Rigging | Scene: Jambavan Awakens Hanuman's Strength", font=font_sub, fill=(210, 215, 220, 255))

    titles = [
        "1. Contemplation",
        "2. Anticipation",
        "3. Ancient Counsel",
        "4. Awakening Rise",
        "5. Heroic Power"
    ]

    for i, p_file in enumerate(pose_files):
        img = Image.open(p_file).convert("RGBA")
        thumb = img.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        x = pad + i * (thumb_w + pad)
        y = header_h + pad
        canvas.paste(thumb, (x, y))
        draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(245, 176, 65, 180), width=2)

        # Label badge
        draw.rectangle([x, y, x + thumb_w, y + 36], fill=(12, 6, 22, 220))
        draw.text((x + 12, y + 8), titles[i], font=font_label, fill=(255, 245, 180, 255))

    canvas.save(OUT_CONTACT, "PNG")
    print(f"[OK] Saved contact sheet: {OUT_CONTACT} ({os.path.getsize(OUT_CONTACT)} bytes)")
    return True

def make_side_by_side_comparison():
    print("Generating Krishna vs Hanuman side-by-side comparison...")
    krishna_hero_path = KRISHNA_FRAMES_DIR / "frame_0120.png"
    if not krishna_hero_path.is_file():
        krishna_hero_path = KRISHNA_POSES_DIR / "pose_0.png"

    hanuman_hero_path = FRAMES_DIR / "frame_0140.png"
    hanuman_contemp_path = FRAMES_DIR / "frame_0020.png"

    if not hanuman_hero_path.is_file():
        hanuman_hero_path = POSES_DIR / "pose_4.png"
    if not hanuman_contemp_path.is_file():
        hanuman_contemp_path = POSES_DIR / "pose_0.png"

    krishna_img = Image.open(krishna_hero_path).convert("RGBA")
    hanuman_img = Image.open(hanuman_hero_path).convert("RGBA")
    hanuman_c_img = Image.open(hanuman_contemp_path).convert("RGBA")

    # Crops:
    krishna_face = krishna_img.crop((540 - 200, 740 - 240, 540 + 200, 740 + 160))
    # In hanuman_img: Hanuman is at x: 380, y: 1315 - 490 = 825
    hanuman_face = hanuman_img.crop((380 - 200, 825 - 240, 380 + 200, 825 + 160))

    # Hand Crops:
    krishna_hand = krishna_img.crop((160, 720, 440, 1000))
    hanuman_hand = hanuman_c_img.crop((230, 800, 510, 1080))

    # Torso & Musculature:
    krishna_torso = krishna_img.crop((540 - 240, 780, 540 + 240, 1260))
    hanuman_torso = hanuman_img.crop((380 - 240, 850, 380 + 240, 1330))

    target_crop_w = 420
    target_crop_h = 420

    krishna_face_r = krishna_face.resize((target_crop_w, target_crop_h), Image.Resampling.LANCZOS)
    hanuman_face_r = hanuman_face.resize((target_crop_w, target_crop_h), Image.Resampling.LANCZOS)

    krishna_hand_r = krishna_hand.resize((target_crop_w, target_crop_h), Image.Resampling.LANCZOS)
    hanuman_hand_r = hanuman_hand.resize((target_crop_w, target_crop_h), Image.Resampling.LANCZOS)

    krishna_torso_r = krishna_torso.resize((target_crop_w, target_crop_h), Image.Resampling.LANCZOS)
    hanuman_torso_r = hanuman_torso.resize((target_crop_w, target_crop_h), Image.Resampling.LANCZOS)

    full_w = 420
    full_h = int(full_w * (1920 / 1080)) # 746
    krishna_full_r = krishna_img.resize((full_w, full_h), Image.Resampling.LANCZOS)
    hanuman_full_r = hanuman_img.resize((full_w, full_h), Image.Resampling.LANCZOS)

    pad = 24
    row_gap = 20
    col_w = target_crop_w + pad * 2
    total_w = col_w * 2 + pad
    header_h = 130
    total_h = header_h + (target_crop_h + row_gap + 40) * 3 + full_h + pad * 3

    canvas = Image.new("RGBA", (total_w, total_h), (10, 6, 16, 255))
    draw = ImageDraw.Draw(canvas)

    draw.rectangle([0, 0, total_w, header_h], fill=(20, 12, 32, 255))
    draw.line([0, header_h, total_w, header_h], fill=(245, 176, 65, 255), width=2)

    try:
        font_title = ImageFont.truetype("arialbd.ttf", 34)
        font_sub = ImageFont.truetype("arial.ttf", 20)
        font_section = ImageFont.truetype("arialbd.ttf", 22)
        font_col = ImageFont.truetype("arialbd.ttf", 24)
        font_note = ImageFont.truetype("arial.ttf", 16)
    except:
        font_title = font_sub = font_section = font_col = font_note = ImageFont.load_default()

    draw.text((pad, 14), "SIDE-BY-SIDE CREATIVE BENCHMARK COMPARISON", font=font_title, fill=(248, 216, 107, 255))
    draw.text((pad, 58), "Authoritative Floor Verification: Approved Krishna Prototype vs New Hanuman-Jambavan Rig", font=font_sub, fill=(220, 225, 230, 255))
    draw.text((pad, 90), "100% Executable TypeScript Canvas 2D Vector Code — Zero Raster Assets, Zero Bitmaps", font=font_note, fill=(180, 190, 200, 255))

    col1_x = pad
    col2_x = pad + col_w + pad

    curr_y = header_h + 16
    draw.rectangle([col1_x, curr_y, col1_x + target_crop_w, curr_y + 44], fill=(28, 40, 65, 255))
    draw.text((col1_x + 16, curr_y + 10), "APPROVED BENCHMARK: KRISHNA", font=font_col, fill=(157, 197, 238, 255))

    draw.rectangle([col2_x, curr_y, col2_x + target_crop_w, curr_y + 44], fill=(65, 40, 15, 255))
    draw.text((col2_x + 16, curr_y + 10), "NEW BENCHMARK: HANUMAN", font=font_col, fill=(255, 232, 163, 255))

    curr_y += 56

    rows = [
        ("1. FACE & EYE ANATOMY (Lotus eyes, eyelid folds, catchlights, sculpted bridge)", krishna_face_r, hanuman_face_r, target_crop_h),
        ("2. 5-FINGER ARTICULATED HANDS (Phalanges, knuckle creases, nails, mudras)", krishna_hand_r, hanuman_hand_r, target_crop_h),
        ("3. TORSO & DRAPERY (Clavicles, pectorals, pleated silk/saffron dhoti, physics tail)", krishna_torso_r, hanuman_torso_r, target_crop_h),
        ("4. CINEMATIC MEDIUM-SHOT STAGING (Atmospheric lighting, depth, contact shadows)", krishna_full_r, hanuman_full_r, full_h),
    ]

    for label, img_left, img_right, r_h in rows:
        draw.text((col1_x, curr_y), label, font=font_section, fill=(245, 176, 65, 255))
        curr_y += 32

        canvas.paste(img_left, (col1_x, curr_y))
        draw.rectangle([col1_x, curr_y, col1_x + target_crop_w, curr_y + r_h], outline=(115, 156, 200, 200), width=2)

        canvas.paste(img_right, (col2_x, curr_y))
        draw.rectangle([col2_x, curr_y, col2_x + target_crop_w, curr_y + r_h], outline=(245, 176, 65, 200), width=2)

        curr_y += r_h + row_gap

    canvas.save(OUT_COMPARISON, "PNG")
    print(f"[OK] Saved side-by-side comparison: {OUT_COMPARISON} ({os.path.getsize(OUT_COMPARISON)} bytes)")
    return True

if __name__ == "__main__":
    make_5poses_contact_sheet()
    make_side_by_side_comparison()
