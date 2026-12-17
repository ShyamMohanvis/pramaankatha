"""
assemble_scene_contact_sheets.py
Stitches extracted frames into publication-quality contact sheets:
- Four 18-frame scene contact sheets (6 scenes x 3 frames: first, mid, last)
- One 25-frame scene boundary contact sheet (5 boundaries x 5 frames: N-2, N-1, N, N+1, N+2)
"""

import os
import json
import re
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR = r"D:\Video maker\reel"
OUTPUT_DIR = os.path.join(ROOT_DIR, "renders", "daily_scene_dispatch_repair")
CACHE_DIR = os.path.join(OUTPUT_DIR, "contact_sheet_frames")
AUDIT_PATH = os.path.join(OUTPUT_DIR, "scene_registry_audit.json")

def get_font(size):
    try:
        return ImageFont.truetype("arial.ttf", size)
    except:
        return ImageFont.load_default()

def create_18frame_sheet(ep_id, scenes_meta, output_path):
    print(f"Creating 18-frame contact sheet for {ep_id}...")
    ep_dir = os.path.join(CACHE_DIR, ep_id)
    if not os.path.exists(ep_dir):
        print(f"Directory {ep_dir} not found!")
        return

    # Thumbnails: 270 x 480 (1/4 scale of 1080x1920)
    thumb_w, thumb_h = 270, 480
    cols = 3
    rows = 6
    padding = 24
    label_h = 50
    header_h = 90

    sheet_w = cols * thumb_w + (cols + 1) * padding
    sheet_h = header_h + rows * (thumb_h + label_h) + (rows + 1) * padding

    img = Image.new("RGB", (sheet_w, sheet_h), color=(18, 18, 22))
    draw = ImageDraw.Draw(img)

    title_font = get_font(28)
    sub_font = get_font(18)
    label_font = get_font(15)

    title = f"PRAMAAN KATHA — 6-SCENE ARCHITECTURE AUDIT: {ep_id.upper()}"
    subtitle = "Proof of 6 Discrete Story Beats (18 Sample Frames: Scene Start, Midpoint, and End)"
    draw.text((padding, 18), title, fill=(255, 215, 0), font=title_font)
    draw.text((padding, 56), subtitle, fill=(200, 200, 200), font=sub_font)

    # List files in ep_dir
    files = os.listdir(ep_dir)

    for s_idx in range(1, 7):
        scene_meta = scenes_meta[s_idx - 1] if s_idx - 1 < len(scenes_meta) else {}
        cam_preset = scene_meta.get("cameraPreset", "N/A")
        scene_id = scene_meta.get("sceneId", f"scene_{s_idx}")

        sample_types = ["first", "mid", "last"]
        for c_idx, stype in enumerate(sample_types):
            pattern = rf"{ep_id}_s{s_idx}_{stype}_f(\d+)\.png"
            matched_file = None
            frame_num = "?"

            for f in files:
                m = re.match(pattern, f)
                if m:
                    matched_file = os.path.join(ep_dir, f)
                    frame_num = m.group(1)
                    break

            r = s_idx - 1
            c = c_idx
            x = padding + c * (thumb_w + padding)
            y = header_h + padding + r * (thumb_h + label_h + padding)

            if matched_file and os.path.exists(matched_file):
                with Image.open(matched_file) as im:
                    thumb = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
                    img.paste(thumb, (x, y))
            else:
                draw.rectangle([x, y, x + thumb_w, y + thumb_h], fill=(40, 40, 40))

            draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(230, 161, 92), width=2)

            label_y = y + thumb_h + 6
            label_text = f"S{s_idx} ({stype.upper()}): f{frame_num} | {scene_id[:20]}"
            detail_text = f"Cam: {cam_preset[:26]}"
            draw.text((x + 4, label_y), label_text, fill=(255, 255, 255), font=label_font)
            draw.text((x + 4, label_y + 20), detail_text, fill=(160, 220, 255), font=label_font)

    img.save(output_path, "PNG", quality=95)
    print(f"Saved: {output_path}")

def create_boundary_sheet(output_path):
    print("Creating scene boundary contact sheet...")
    bound_dir = os.path.join(CACHE_DIR, "ramayana_boundaries")
    if not os.path.exists(bound_dir):
        print(f"Directory {bound_dir} not found!")
        return

    thumb_w, thumb_h = 240, 426
    cols = 5
    rows = 5
    padding = 20
    label_h = 46
    header_h = 90

    sheet_w = cols * thumb_w + (cols + 1) * padding
    sheet_h = header_h + rows * (thumb_h + label_h) + (rows + 1) * padding

    img = Image.new("RGB", (sheet_w, sheet_h), color=(15, 15, 18))
    draw = ImageDraw.Draw(img)

    title_font = get_font(28)
    sub_font = get_font(18)
    label_font = get_font(14)

    title = "PRAMAAN KATHA — SCENE TRANSITION BOUNDARY AUDIT (RAMAYANA)"
    subtitle = "5 Boundaries x 5 Frames (N-2, N-1, N, N+1, N+2) Demonstrating Exact Cut/Crossfade Switch"
    draw.text((padding, 18), title, fill=(255, 215, 0), font=title_font)
    draw.text((padding, 56), subtitle, fill=(200, 200, 200), font=sub_font)

    files = os.listdir(bound_dir)
    offsets = [
        ("-2", "N-2"),
        ("-1", "N-1"),
        ("", "N"),
        ("+1", "N+1"),
        ("+2", "N+2"),
    ]

    for b_idx in range(1, 6):
        for c_idx, (off_str, tag) in enumerate(offsets):
            # Filename pattern: bound_s{b_idx}_to_s{b_idx+1}_{tag}_f{f}.png
            # e.g., bound_s1_to_s2_N_f96.png or bound_s1_to_s2_N-1_f95.png or bound_s1_to_s2_N+1_f97.png
            escaped_tag = re.escape(tag)
            pattern = rf"bound_s{b_idx}_to_s{b_idx+1}_{escaped_tag}_f(\d+)\.png"

            matched_file = None
            frame_num = "?"
            for f in files:
                m = re.match(pattern, f)
                if m:
                    matched_file = os.path.join(bound_dir, f)
                    frame_num = m.group(1)
                    break

            r = b_idx - 1
            c = c_idx
            x = padding + c * (thumb_w + padding)
            y = header_h + padding + r * (thumb_h + label_h + padding)

            if matched_file and os.path.exists(matched_file):
                with Image.open(matched_file) as im:
                    thumb = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
                    img.paste(thumb, (x, y))
            else:
                draw.rectangle([x, y, x + thumb_w, y + thumb_h], fill=(40, 40, 40))

            border_color = (0, 255, 200) if c == 2 else (180, 140, 90)
            border_w = 3 if c == 2 else 1
            draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=border_color, width=border_w)

            label_y = y + thumb_h + 4
            draw.text((x + 4, label_y), f"[{tag}] Frame {frame_num}", fill=(255, 255, 255) if c != 2 else (0, 255, 200), font=label_font)
            draw.text((x + 4, label_y + 18), f"Bound {b_idx}: S{b_idx} -> S{b_idx+1}", fill=(180, 180, 180), font=label_font)

    img.save(output_path, "PNG", quality=95)
    print(f"Saved: {output_path}")

def main():
    if not os.path.exists(AUDIT_PATH):
        print(f"Audit not found at {AUDIT_PATH}")
        return

    with open(AUDIT_PATH, "r", encoding="utf-8") as f:
        audit = json.load(f)

    episodes = audit.get("episodes", {})

    name_map = {
        "daily01_ramayana_hanuman": "ramayana_18frame_contact_sheet.png",
        "daily02_mahabharata_nakula": "mahabharata_18frame_contact_sheet.png",
        "daily03_upanishad_salt": "upanishad_18frame_contact_sheet.png",
        "daily04_heritage_konark": "konark_18frame_contact_sheet.png",
    }

    for ep_id, ep_info in episodes.items():
        out_name = name_map.get(ep_id, f"{ep_id}_18frame_contact_sheet.png")
        out_path = os.path.join(OUTPUT_DIR, out_name)
        create_18frame_sheet(ep_id, ep_info.get("scenes", []), out_path)

    # Scene boundary contact sheet
    out_path = os.path.join(OUTPUT_DIR, "scene_boundary_contact_sheet.png")
    create_boundary_sheet(out_path)

if __name__ == "__main__":
    main()
