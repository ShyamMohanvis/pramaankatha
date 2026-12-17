"""
comparative_contact_sheet.py - 3-Column Comparative Visual Contact Sheet Generator
Part of Reel Studio Reanimate Skill (reel-reanimate).
Adapted from Niaz Morshed's reanimate framework.

Generates side-by-side inspection sheets:
[ Reference Frame | Rendered Clone | Motion Difference ]
"""

import os
import glob
import math
import argparse
from typing import List
from PIL import Image, ImageChops, ImageDraw

def list_frames(directory: str) -> List[str]:
    return sorted(glob.glob(os.path.join(directory, "*.png")))

def generate_comparative_sheet(
    ref_dir: str,
    clone_dir: str,
    output_path: str,
    fps: float = 30.0,
    sample_count: int = 8,
    thumb_w: int = 320,
    thumb_h: int = 568
) -> str:
    ref_files = list_frames(ref_dir)
    clone_files = list_frames(clone_dir)

    if not ref_files or not clone_files:
        raise ValueError("Frames missing in reference or clone directory.")

    total_usable = min(len(ref_files), len(clone_files))
    step = max(1, total_usable // sample_count)
    selected_indices = [min(total_usable - 1, i * step) for i in range(sample_count)]

    # Layout: sample_count rows, 3 columns
    pad = 14
    header_h = 70
    col_hdr_h = 35

    cols = 3
    rows = len(selected_indices)

    sheet_w = pad * 4 + thumb_w * cols
    sheet_h = header_h + col_hdr_h + rows * (thumb_h + pad) + pad

    sheet = Image.new("RGB", (sheet_w, sheet_h), color=(14, 18, 26))
    draw = ImageDraw.Draw(sheet)

    # Title
    draw.text((pad, 20), "REEL STUDIO — REANIMATE COMPARATIVE VERIFICATION SHEET", fill=(230, 185, 80))
    sub_title = f"Reference vs Clone vs Motion Difference · 30 FPS · {rows} Inspection Samples"
    draw.text((pad, 42), sub_title, fill=(160, 175, 195))

    # Column Headers
    y_hdr = header_h
    col_titles = ["1. REFERENCE MOTION", "2. CANVAS 2D RENDER", "3. MOTION DELTA (DIFF)"]
    for c in range(cols):
        x = pad + c * (thumb_w + pad)
        draw.text((x, y_hdr), col_titles[c], fill=(130, 195, 230))

    # Rows
    for r, idx in enumerate(selected_indices):
        y = header_h + col_hdr_h + r * (thumb_h + pad)
        t_sec = idx / fps

        ref_im = Image.open(ref_files[idx]).convert("RGB").resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        clone_im = Image.open(clone_files[idx]).convert("RGB").resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)

        # Compute Diff
        diff_im = ImageChops.difference(ref_im, clone_im)
        # Enhance diff visibility
        diff_im = diff_im.point(lambda p: min(255, p * 4))

        # Paste 3 columns
        x_ref = pad
        x_clone = pad + thumb_w + pad
        x_diff = pad + (thumb_w + pad) * 2

        sheet.paste(ref_im, (x_ref, y))
        sheet.paste(clone_im, (x_clone, y))
        sheet.paste(diff_im, (x_diff, y))

        # Timestamp badges
        badge = f"Frame {idx:04d}  ({t_sec:.2f}s)"
        for x_pos in [x_ref, x_clone, x_diff]:
            draw.rectangle([x_pos, y + thumb_h - 26, x_pos + 150, y + thumb_h], fill=(0, 0, 0, 180))
            draw.text((x_pos + 8, y + thumb_h - 20), badge, fill=(255, 255, 255))

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    sheet.save(output_path)
    print(f"Comparative contact sheet generated: {output_path}")
    return output_path

def main():
    parser = argparse.ArgumentParser(description="Generate 3-Column Comparative Animation Contact Sheet")
    parser.add_argument("--ref", type=str, required=True, help="Reference frames directory")
    parser.add_argument("--clone", type=str, required=True, help="Rendered clone frames directory")
    parser.add_argument("--out", type=str, required=True, help="Output image file path")
    parser.add_argument("--fps", type=float, default=30.0, help="Frames per second")
    parser.add_argument("--samples", type=int, default=6, help="Number of sample rows to compare")
    args = parser.parse_args()

    generate_comparative_sheet(
        ref_dir=args.ref,
        clone_dir=args.clone,
        output_path=args.out,
        fps=args.fps,
        sample_count=args.samples
    )

if __name__ == "__main__":
    main()
