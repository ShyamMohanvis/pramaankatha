# compile_previews_contact_sheet.py
import os
import shutil
from PIL import Image, ImageDraw

PREVIEWS_DIR = r"D:\Video maker\reel\renders\krishna_sudama_005\previews"
ARTIFACTS_DIR = r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5"

previews = [
    {
        "id": "preview_a",
        "title": "PREVIEW A: CLOTH INTERACTION & HANDOVER (60 FRAMES)",
        "frames": [0, 15, 30, 45, 59],
        "labels": ["F1: Preparing Cloth", "F16: Folding Chiwda", "F31: Handing Forward", "F46: Sudama Reaching", "F60: Modest Grasp"]
    },
    {
        "id": "preview_b",
        "title": "PREVIEW B: EMOTIONAL EMBRACE (75 FRAMES)",
        "frames": [0, 18, 36, 54, 74],
        "labels": ["F1: Krishna Rises", "F19: Arms Open Wide", "F37: Stepping Closer", "F55: Warm Embrace", "F75: Brotherly Bond"]
    },
    {
        "id": "preview_c",
        "title": "PREVIEW C: GIFT OPENING & EATING (60 FRAMES)",
        "frames": [0, 15, 30, 45, 59],
        "labels": ["F1: Holding Bundle", "F16: Untying Knots", "F31: Flakes Revealed", "F46: Lifting Handful", "F60: Supreme Joy"]
    },
    {
        "id": "preview_d",
        "title": "PREVIEW D: SUDAMA ASTONISHMENT & PALACE REVEAL (60 FRAMES)",
        "frames": [0, 15, 30, 45, 59],
        "labels": ["F1: Walking Home", "F16: Approaching Site", "F31: Wonder & Awe", "F46: Palace Transformed", "F60: Golden Sunrise"]
    }
]

def make_preview_sheet(preview):
    pid = preview["id"]
    title = preview["title"]
    frames = preview["frames"]
    labels = preview["labels"]
    frames_dir = os.path.join(PREVIEWS_DIR, pid, "frames")

    thumb_w, thumb_h = 360, 640
    padding = 24
    header_h = 70
    n = len(frames)
    total_w = (thumb_w * n) + (padding * (n + 1))
    total_h = thumb_h + padding * 2 + header_h

    sheet = Image.new("RGB", (total_w, total_h), (11, 9, 18))
    draw = ImageDraw.Draw(sheet)
    draw.text((padding, 22), title, fill=(248, 216, 107))

    for idx, (f_idx, label) in enumerate(zip(frames, labels)):
        fpath = os.path.join(frames_dir, f"frame_{f_idx:03d}.png")
        if os.path.exists(fpath):
            img = Image.open(fpath)
            img_thumb = img.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            x = padding + idx * (thumb_w + padding)
            y = header_h + padding
            sheet.paste(img_thumb, (x, y))
            draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(80, 65, 30), width=2)
            draw.text((x + 10, y + 12), label, fill=(255, 240, 180))

    out_path = os.path.join(PREVIEWS_DIR, f"{pid}_sheet.png")
    sheet.save(out_path, "PNG")
    print(f"Saved: {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")

    art_path = os.path.join(ARTIFACTS_DIR, f"{pid}_sheet.png")
    shutil.copy2(out_path, art_path)
    print(f"Copied to artifact: {art_path}")

for p in previews:
    make_preview_sheet(p)
