# compile_animation_contact_sheet.py - 15-frame action contact sheet for Krishna welcoming animation
import os
from PIL import Image, ImageDraw, ImageFont

RENDER_DIR = r"D:\Video maker\reel\renders\krishna_welcoming_prototype"
FRAMES_DIR = os.path.join(RENDER_DIR, "frames")
OUT_PATH = os.path.join(RENDER_DIR, "krishna_welcoming_contact_sheet.png")

# 15 frames spaced across 5.0 seconds (30 fps: 0 to 149)
frame_indices = [
    (0, "t=0.00s (f0): Calm breathing"),
    (10, "t=0.33s (f10): Subtle chest expansion"),
    (20, "t=0.67s (f20): Sash micro-sway"),
    (30, "t=1.00s (f30): Senses friend's arrival"),
    (42, "t=1.40s (f42): Eyes turn towards door"),
    (55, "t=1.83s (f55): Lotus eyes lock in focus"),
    (68, "t=2.27s (f68): Warm smile begins"),
    (78, "t=2.60s (f78): Head turns to entrance"),
    (90, "t=3.00s (f90): Radiant smile & shoulders lift"),
    (102, "t=3.40s (f102): Arms sweeping open wide"),
    (114, "t=3.80s (f114): Hands open into welcoming mudra"),
    (125, "t=4.17s (f125): Welcoming embrace reached"),
    (135, "t=4.50s (f135): Secondary fabric settling"),
    (142, "t=4.73s (f142): Gentle breathing hold"),
    (149, "t=4.97s (f149): Divine hold & camera push-in"),
]

cols = 5
rows = 3
thumb_w, thumb_h = 270, 480
padding = 16
header_h = 60

total_w = (thumb_w * cols) + (padding * (cols + 1))
total_h = (thumb_h * rows) + (padding * (rows + 1)) + header_h

sheet = Image.new("RGB", (total_w, total_h), (9, 7, 15))
draw = ImageDraw.Draw(sheet)

# Header
title = "SHRI KRISHNA WELCOMES AN OLD FRIEND — 5-SECOND CONTINUOUS ACTION (150 FRAMES @ 30 FPS)"
draw.text((padding, 20), title, fill=(248, 216, 107))

for idx, (fidx, label) in enumerate(frame_indices):
    r = idx // cols
    c = idx % cols
    x = padding + c * (thumb_w + padding)
    y = header_h + padding + r * (thumb_h + padding)

    fname = f"frame_{fidx:04d}.png"
    fpath = os.path.join(FRAMES_DIR, fname)
    if os.path.exists(fpath):
        img = Image.open(fpath)
        thumb = img.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (x, y))
        draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(70, 55, 25), width=2)
        # Label card overlay
        draw.rectangle([x, y + thumb_h - 26, x + thumb_w, y + thumb_h], fill=(12, 10, 20))
        draw.text((x + 6, y + thumb_h - 22), label, fill=(255, 235, 170))

sheet.save(OUT_PATH, "PNG")
print(f"Action contact sheet saved: {OUT_PATH} ({os.path.getsize(OUT_PATH) / 1024:.1f} KB)")
