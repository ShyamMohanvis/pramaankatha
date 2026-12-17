# compile_episode_contact_sheet.py
import os
import shutil
from PIL import Image, ImageDraw, ImageFont

OUTPUT_DIR = r"D:\Video maker\reel\renders\krishna_sudama_005"
FRAMES_DIR = os.path.join(OUTPUT_DIR, "frames")
ARTIFACTS_DIR = r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5"

scenes = [
    {
        "id": "scene_01",
        "title": "Scene 1: The Mysterious Bundle (Dwarka Entrance)",
        "frames": [0, 48, 96, 144, 193],
    },
    {
        "id": "scene_02",
        "title": "Scene 2: Sudama's Simple Home (Humble Hearth)",
        "frames": [194, 243, 292, 341, 390],
    },
    {
        "id": "scene_03",
        "title": "Scene 3: The Humble Gift (Tying Chiwda)",
        "frames": [391, 423, 455, 487, 520],
    },
    {
        "id": "scene_04",
        "title": "Scene 4: Krishna Recognizes & Embraces Sudama",
        "frames": [521, 570, 619, 668, 718],
    },
    {
        "id": "scene_05",
        "title": "Scene 5: Sudama's Hesitation & Divine Reassurance",
        "frames": [719, 747, 775, 803, 833],
    },
    {
        "id": "scene_06",
        "title": "Scene 6: Krishna Accepts Gift & Eats with Love",
        "frames": [834, 861, 888, 915, 941],
    },
    {
        "id": "scene_07",
        "title": "Scene 7: The Unexpected Return (Swarna Mandir)",
        "frames": [942, 992, 1042, 1092, 1142],
    },
    {
        "id": "scene_08",
        "title": "Scene 8: True Value of Friendship & Moral Ending",
        "frames": [1143, 1187, 1231, 1275, 1319],
    },
]

def main():
    thumb_w = 270
    thumb_h = 480
    cols = 5
    rows = len(scenes)

    pad_x = 20
    pad_y = 20
    row_header_h = 36
    main_header_h = 70

    total_w = pad_x * 2 + cols * thumb_w + (cols - 1) * pad_x
    total_h = main_header_h + rows * (row_header_h + thumb_h + pad_y) + pad_y

    sheet = Image.new("RGB", (total_w, total_h), (8, 6, 14))
    draw = ImageDraw.Draw(sheet)

    # Main Header
    draw.text(
        (pad_x, 22),
        "REEL STUDIO — KRISHNA & SUDAMA (MILESTONE 005) — 40-FRAME FULL EPISODE CONTACT SHEET",
        fill=(248, 216, 107),
    )

    for r_idx, sc in enumerate(scenes):
        row_y = main_header_h + r_idx * (row_header_h + thumb_h + pad_y)
        # Scene Row Header
        draw.text(
            (pad_x, row_y + 8),
            sc["title"].upper(),
            fill=(255, 235, 170),
        )

        # 5 Thumbnails
        for c_idx, f_num in enumerate(sc["frames"]):
            frame_fname = f"frame_{f_num:04d}.png"
            frame_path = os.path.join(FRAMES_DIR, frame_fname)
            x = pad_x + c_idx * (thumb_w + pad_x)
            y = row_y + row_header_h

            if os.path.exists(frame_path):
                img = Image.open(frame_path)
                thumb = img.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
                sheet.paste(thumb, (x, y))
                draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(80, 65, 30), width=2)
                # Frame number tag
                draw.rectangle([x + 6, y + 6, x + 110, y + 28], fill=(12, 10, 20))
                draw.text((x + 10, y + 8), f"F{f_num + 1} ({f_num/30:.2f}s)", fill=(240, 240, 240))
            else:
                draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(120, 30, 30), width=1)
                draw.text((x + 10, y + 10), f"Frame {f_num} missing", fill=(200, 100, 100))

    out_path = os.path.join(OUTPUT_DIR, "episode_005_contact_sheet.png")
    sheet.save(out_path, "PNG")
    print(f"Contact sheet saved: {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")

    art_path = os.path.join(ARTIFACTS_DIR, "episode_005_contact_sheet.png")
    shutil.copy2(out_path, art_path)
    print(f"Copied to artifact: {art_path}")

if __name__ == "__main__":
    main()
