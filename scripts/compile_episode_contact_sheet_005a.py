"""
compile_episode_contact_sheet_005a.py
Extracts 40 evenly distributed frames (8 columns x 5 rows) from the 1,320 rendered frames
of Milestone 005A and compiles a master contact sheet for visual inspection.
"""

import os
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT / "renders" / "krishna_sudama_005_elevenlabs"
FRAMES_DIR = OUTPUT_DIR / "frames"
BRAIN_DIR = Path("C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5")

TOTAL_FRAMES = 1320
NUM_SAMPLES = 40
COLS = 8
ROWS = 5

def main():
    if not FRAMES_DIR.exists():
        print(f"Frames directory {FRAMES_DIR} does not exist.")
        return

    # 40 evenly distributed indices
    step = (TOTAL_FRAMES - 1) / (NUM_SAMPLES - 1)
    indices = [int(round(i * step)) for i in range(NUM_SAMPLES)]
    print(f"Sampling {len(indices)} frames: {indices[:8]} ... {indices[-4:]}")

    # Scale each frame down to 135x240 (maintaining 9:16 aspect ratio)
    # 8 columns x 135px = 1080px width
    # 5 rows x 240px = 1200px height
    inputs = []
    filter_scales = []
    
    for i, idx in enumerate(indices):
        frame_path = FRAMES_DIR / f"frame_{idx:04d}.png"
        if not frame_path.exists():
            print(f"Error: frame {frame_path} not found.")
            return
        inputs.extend(["-i", str(frame_path)])
        filter_scales.append(f"[{i}:v]scale=135:240[v{i}]")

    # Build 5 rows of 8 columns each
    row_filters = []
    for r in range(ROWS):
        row_inputs = "".join(f"[v{r * COLS + c}]" for c in range(COLS))
        row_filters.append(f"{row_inputs}hstack=inputs={COLS}[row{r}]")

    stack_inputs = "".join(f"[row{r}]" for r in range(ROWS))
    master_filter = ";".join(filter_scales) + ";" + ";".join(row_filters) + f";{stack_inputs}vstack=inputs={ROWS}[outv]"

    contact_sheet_path = OUTPUT_DIR / "episode_005a_contact_sheet.png"
    cmd = [
        "ffmpeg", "-y",
        *inputs,
        "-filter_complex", master_filter,
        "-map", "[outv]",
        str(contact_sheet_path)
    ]

    print("Executing FFmpeg grid assembly...")
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Saved master contact sheet: {contact_sheet_path}")

    # Copy to brain
    brain_contact = BRAIN_DIR / "episode_005a_contact_sheet.png"
    subprocess.run(["ffmpeg", "-y", "-i", str(contact_sheet_path), str(brain_contact)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Copied to brain: {brain_contact}")

if __name__ == "__main__":
    main()
