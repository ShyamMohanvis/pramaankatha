"""
compile_previews_contact_sheets_005a.py
Stitches 5 representative keyframes from each of the 3 action previews into
horizontal contact strips and a stacked master contact sheet for visual review.
"""

import os
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PREVIEWS_DIR = ROOT / "renders" / "krishna_sudama_005_elevenlabs" / "previews"
BRAIN_DIR = Path("C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5")

PREVIEWS = [
    {
        "id": "preview_a_opening",
        "title": "Scene 1: Opening - The Hidden Bundle",
        "total_frames": 172,
        "indices": [0, 42, 85, 128, 171]
    },
    {
        "id": "preview_b_reunion",
        "title": "Scene 4: Reunion - Krishna Embraces Sudama",
        "total_frames": 169,
        "indices": [0, 42, 84, 126, 168]
    },
    {
        "id": "preview_c_gift",
        "title": "Scene 6: Gift - Krishna Accepts & Eats Chiwda",
        "total_frames": 109,
        "indices": [0, 27, 54, 81, 108]
    }
]

def main():
    strips = []
    
    for prev in PREVIEWS:
        pid = prev["id"]
        frames_dir = PREVIEWS_DIR / pid / "frames"
        if not frames_dir.exists():
            print(f"Frames directory not found for {pid}")
            continue
            
        inputs = []
        filter_scales = []
        for i, idx in enumerate(prev["indices"]):
            frame_file = frames_dir / f"frame_{idx:03d}.png"
            if not frame_file.exists():
                print(f"Warning: frame {frame_file} does not exist")
                continue
            inputs.extend(["-i", str(frame_file)])
            filter_scales.append(f"[{i}:v]scale=216:384[v{i}]")
            
        hstack_inputs = "".join(f"[v{i}]" for i in range(len(filter_scales)))
        filter_str = ";".join(filter_scales) + f";{hstack_inputs}hstack=inputs={len(filter_scales)}[outv]"
        
        strip_path = PREVIEWS_DIR / f"{pid}_contact_sheet.png"
        cmd = [
            "ffmpeg", "-y",
            *inputs,
            "-filter_complex", filter_str,
            "-map", "[outv]",
            str(strip_path)
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"Created strip: {strip_path}")
        strips.append(strip_path)
        
        # Also copy to brain
        brain_dest = BRAIN_DIR / f"{pid}_contact_sheet.png"
        subprocess.run(["ffmpeg", "-y", "-i", str(strip_path), str(brain_dest)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    if len(strips) == 3:
        # Stack all 3 vertically
        master_sheet = PREVIEWS_DIR / "previews_sync_contact_sheet.png"
        stack_cmd = [
            "ffmpeg", "-y",
            "-i", str(strips[0]),
            "-i", str(strips[1]),
            "-i", str(strips[2]),
            "-filter_complex", "vstack=inputs=3",
            str(master_sheet)
        ]
        subprocess.run(stack_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"Created master previews contact sheet: {master_sheet}")
        
        # Copy master sheet to brain
        brain_master = BRAIN_DIR / "previews_sync_contact_sheet.png"
        subprocess.run(["ffmpeg", "-y", "-i", str(master_sheet), str(brain_master)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"Copied master sheet to brain: {brain_master}")

if __name__ == "__main__":
    main()
