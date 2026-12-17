# compile_poses_contact_sheet.py - Compiles the 5 static poses into a clean contact sheet
import os
from PIL import Image, ImageDraw, ImageFont

POSES_DIR = r"D:\Video maker\reel\renders\krishna_code_poses"
OUT_PATH = os.path.join(POSES_DIR, "krishna_5poses_contact_sheet.png")

pose_files = [
    ("pose_1_neutral.png", "Pose 1: Neutral Standing"),
    ("pose_2_three_quarter.png", "Pose 2: 3/4 Tribhanga"),
    ("pose_3_welcoming.png", "Pose 3: Welcoming Arms"),
    ("pose_4_closeup.png", "Pose 4: Smiling Close-Up"),
    ("pose_5_turned_head.png", "Pose 5: Turned-Head"),
]

thumb_w, thumb_h = 360, 640
padding = 24
header_h = 70
total_w = (thumb_w * 5) + (padding * 6)
total_h = thumb_h + padding * 2 + header_h

sheet = Image.new("RGB", (total_w, total_h), (11, 9, 18))
draw = ImageDraw.Draw(sheet)

# Header
title_text = "SHRI KRISHNA — 5 CODE-RENDERED STATIC POSES (100% EXECUTABLE TYPESCRIPT VECTOR)"
draw.text((padding, 22), title_text, fill=(248, 216, 107))

for idx, (fname, label) in enumerate(pose_files):
    fpath = os.path.join(POSES_DIR, fname)
    if os.path.exists(fpath):
        img = Image.open(fpath)
        img_thumb = img.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        x = padding + idx * (thumb_w + padding)
        y = header_h + padding
        sheet.paste(img_thumb, (x, y))
        draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(80, 65, 30), width=2)
        # Label below header
        draw.text((x + 10, y + 12), label, fill=(255, 240, 180))

sheet.save(OUT_PATH, "PNG")
print(f"Contact sheet saved to: {OUT_PATH} ({os.path.getsize(OUT_PATH) / 1024:.1f} KB)")
