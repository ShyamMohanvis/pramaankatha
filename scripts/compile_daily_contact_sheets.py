"""
compile_daily_contact_sheets.py
Compiles 5-shot key frame contact sheets for each daily episode and a master 4-episode batch sheet.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REEL_ROOT = Path(r"D:\Video maker\reel")
RENDERS_DIR = REEL_ROOT / "renders"

EPISODES = [
    ("daily01_ramayana_hanuman", "Ramayana: Hanuman's Awakening (Kishkindha 66)"),
    ("daily02_mahabharata_nakula", "Mahabharata: Yudhishthira's Choice (Yaksha Prashna)"),
    ("daily03_upanishad_salt", "Upanishad: Salt in Water (Chandogya 6.13)"),
    ("daily04_heritage_konark", "Heritage: Konark Sun Temple Chariot Wheel")
]

def compile_episode_sheet(ep_id: str, ep_title: str, renders_dir=RENDERS_DIR):
    ep_dir = renders_dir / ep_id
    previews_dir = ep_dir / "previews"
    key_frames = [previews_dir / f"key_frame_{i}.png" for i in range(1, 6)]
    
    # Check that all 5 exist
    existing = [p for p in key_frames if p.is_file()]
    if len(existing) < 5:
        print(f"Skipping {ep_id}: only {len(existing)}/5 key frames found")
        return None

    # Load and downsample for contact sheet (width: 360, height: 640)
    w_thumb, h_thumb = 360, 640
    thumbs = [Image.open(p).resize((w_thumb, h_thumb), Image.Resampling.LANCZOS) for p in existing]

    # Create sheet (5 columns, 1 row + header)
    header_h = 80
    sheet_w = 5 * w_thumb + 6 * 20
    sheet_h = h_thumb + header_h + 40

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#0F1117")
    draw = ImageDraw.Draw(sheet)

    # Title
    draw.text((30, 24), f"PRAMAAN KATHA — {ep_title.upper()}", fill="#F4D03F")
    draw.text((30, 52), f"5 Key Art Poses • 100% Procedural Vector Code • 1080x1920 Base", fill="#BDC3C7")

    for i, thumb in enumerate(thumbs):
        tx = 20 + i * (w_thumb + 20)
        ty = header_h + 20
        sheet.paste(thumb, (tx, ty))
        draw.rectangle([tx, ty, tx + w_thumb, ty + h_thumb], outline="#4A235A", width=2)
        draw.text((tx + 10, ty + 10), f"Key Pose {i+1}", fill="#FDFEFE")

    out_path = ep_dir / "contact_sheet.png"
    sheet.save(out_path)
    print(f"  [OK] Saved episode contact sheet: {out_path}")
    return out_path

def compile_batch_master_sheet(renders_dir=RENDERS_DIR):
    # 4 rows (1 row per episode), each with 5 key frames
    w_thumb, h_thumb = 216, 384
    header_h = 100
    row_gap = 40
    col_gap = 16
    sheet_w = 5 * w_thumb + 6 * col_gap + 200 # extra margin for labels
    sheet_h = header_h + 4 * (h_thumb + row_gap) + 20

    sheet = Image.new("RGB", (sheet_w, sheet_h), color="#07090E")
    draw = ImageDraw.Draw(sheet)

    draw.text((40, 25), "PRAMAAN KATHA — DAILY 4 REELS BATCH PREVIEWS", fill="#F4D03F")
    draw.text((40, 60), "Production ID: daily_four_20261120 • 100% Code-Only Canvas 2D Vector Animation", fill="#BDC3C7")

    for row_idx, (ep_id, ep_title) in enumerate(EPISODES):
        ep_dir = renders_dir / ep_id
        previews_dir = ep_dir / "previews"
        key_frames = [previews_dir / f"key_frame_{i}.png" for i in range(1, 6)]
        existing = [p for p in key_frames if p.is_file()]
        if len(existing) < 5:
            continue

        ry = header_h + row_idx * (h_thumb + row_gap)
        draw.text((40, ry + 15), f"Episode {row_idx+1}:\n{ep_title}", fill="#58D68D")

        for col_idx, kf in enumerate(existing):
            thumb = Image.open(kf).resize((w_thumb, h_thumb), Image.Resampling.LANCZOS)
            cx = 240 + col_idx * (w_thumb + col_gap)
            sheet.paste(thumb, (cx, ry))
            draw.rectangle([cx, ry, cx + w_thumb, ry + h_thumb], outline="#2E4053", width=2)

    master_sheet_path = renders_dir / "daily_batch_contact_sheet.png"
    sheet.save(master_sheet_path)
    print(f"\n[OK] Master batch contact sheet saved: {master_sheet_path}")
    return master_sheet_path

def main():
    print("Compiling contact sheets for all daily episodes...")
    for ep_id, title in EPISODES:
        compile_episode_sheet(ep_id, title)
    compile_batch_master_sheet()

if __name__ == "__main__":
    main()
