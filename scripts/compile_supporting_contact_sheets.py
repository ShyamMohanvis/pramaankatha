# compile_supporting_contact_sheets.py
import os
import shutil
from PIL import Image, ImageDraw

POSES_DIR = r"D:\Video maker\reel\renders\krishna_sudama_005\poses"
ARTIFACTS_DIR = r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5"

sudama_poses = [
    ("sudama_pose_1_neutral.png", "1. Neutral Stance"),
    ("sudama_pose_2_clutching_bundle.png", "2. Hesitant Clutching"),
    ("sudama_pose_3_looking_down_humble.png", "3. Humble Looking Down"),
    ("sudama_pose_4_astonishment.png", "4. Astonished at Palace"),
    ("sudama_pose_5_smiling_closeup.png", "5. Smiling Close-Up"),
]

susheela_poses = [
    ("susheela_pose_1_neutral.png", "1. Serene Stance"),
    ("susheela_pose_2_concerned.png", "2. Concerned at Hearth"),
    ("susheela_pose_3_tying_bundle.png", "3. Folding Humble Rice"),
    ("susheela_pose_4_handing_bundle.png", "4. Handing Gift with Blessing"),
]

def make_sheet(poses, title, out_filename):
    thumb_w, thumb_h = 360, 640
    padding = 24
    header_h = 70
    n = len(poses)
    total_w = (thumb_w * n) + (padding * (n + 1))
    total_h = thumb_h + padding * 2 + header_h

    sheet = Image.new("RGB", (total_w, total_h), (11, 9, 18))
    draw = ImageDraw.Draw(sheet)
    draw.text((padding, 22), title, fill=(248, 216, 107))

    for idx, (fname, label) in enumerate(poses):
        fpath = os.path.join(POSES_DIR, fname)
        if os.path.exists(fpath):
            img = Image.open(fpath)
            img_thumb = img.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            x = padding + idx * (thumb_w + padding)
            y = header_h + padding
            sheet.paste(img_thumb, (x, y))
            draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(80, 65, 30), width=2)
            draw.text((x + 10, y + 12), label, fill=(255, 240, 180))

    out_path = os.path.join(POSES_DIR, out_filename)
    sheet.save(out_path, "PNG")
    print(f"Saved: {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")
    
    art_path = os.path.join(ARTIFACTS_DIR, out_filename)
    shutil.copy2(out_path, art_path)
    print(f"Copied to artifact: {art_path}")

make_sheet(sudama_poses, "SUDAMA — 5 CANONICAL CODE-RENDERED POSES (100% EXECUTABLE TYPESCRIPT VECTOR)", "sudama_poses_sheet.png")
make_sheet(susheela_poses, "SUSHEELA — 4 CANONICAL CODE-RENDERED POSES (100% EXECUTABLE TYPESCRIPT VECTOR)", "susheela_poses_sheet.png")
