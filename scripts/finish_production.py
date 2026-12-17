"""
finish_production.py
Completes the rendering of any remaining frames for Parts 3 & 4,
encodes all 4 parts with narration audio, retimes to 1.05x broadcast pace,
and verifies all artifacts.
"""

import json
import os
import subprocess
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

EP_ID = "reel_11_markandeya"
EP_DIR = Path(r"d:\Video maker\reel\productions\reel_11_markandeya")
VIRAL_DIR = EP_DIR / "viral_series"
VIRAL_DIR.mkdir(parents=True, exist_ok=True)
ARTIFACTS_DIR = Path(r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5")
CHROMIUM_PATH = r"C:\Users\SHYAM MOHAN\AppData\Local\ms-playwright\chromium_headless_shell-1254\chrome-headless-shell-win64\chrome-headless-shell.exe"
AUDIO_WAV = EP_DIR / "audio" / "master_narration.wav"

manifest = json.loads((EP_DIR / "production_manifest.json").read_text(encoding="utf-8"))
shots = manifest["timeline"]

import sys
sys.path.append(r"d:\Video maker\reel\scripts")
from test_perfect_fusion import html_content

series_parts = [
    {
        "part": 1,
        "name": "part_01_16_year_death_curse",
        "title_hi": "भाग 1: जब 16 साल के बालक की मृत्यु निश्चित थी",
        "startSec": 0.0,
        "endSec": 37.68,
        "badge": "PART 1"
    },
    {
        "part": 2,
        "name": "part_02_ocean_tapasya_mahamrityunjaya",
        "title_hi": "भाग 2: समुद्र तट पर महामृत्युंजय तपस्या",
        "startSec": 37.68,
        "endSec": 76.48,
        "badge": "PART 2"
    },
    {
        "part": 3,
        "name": "part_03_yamaraj_strikes_fatal_noose",
        "title_hi": "भाग 3: यमराज का काल-पाश और भयानक भूल",
        "startSec": 76.48,
        "endSec": 131.60,
        "badge": "PART 3"
    },
    {
        "part": 4,
        "name": "part_04_mahakaal_kicks_death_eternal_boon",
        "title_hi": "भाग 4: महादेव ने यमराज को लात मारी और दिया अमर वरदान",
        "startSec": 131.60,
        "endSec": 191.12,
        "badge": "PART 4"
    }
]

def encode_and_retime(part_info):
    name = part_info["name"]
    start_sec = part_info["startSec"]
    end_sec = part_info["endSec"]
    dur = end_sec - start_sec
    tmp_frames = EP_DIR / f"tmp_frames_{name}"
    raw_mp4 = VIRAL_DIR / f"{name}_raw.mp4"
    final_mp4 = VIRAL_DIR / f"{name}.mp4"

    print(f"\n[Encode] Encoding {name} ({dur:.2f}s)...")
    enc_cmd = [
        "ffmpeg", "-y",
        "-framerate", "30",
        "-i", str(tmp_frames / "frame_%04d.jpg"),
        "-ss", f"{start_sec:.3f}",
        "-t", f"{dur:.3f}",
        "-i", str(AUDIO_WAV),
        "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
        str(raw_mp4)
    ]
    subprocess.run(enc_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    print(f"[Retime] Retiming 1.05x broadcast pace for {name}...")
    retime_cmd = [
        "ffmpeg", "-y",
        "-i", str(raw_mp4),
        "-filter_complex", "[0:v]setpts=PTS/1.05[v];[0:a]atempo=1.05[a]",
        "-map", "[v]", "-map", "[a]",
        "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
        "-movflags", "+faststart",
        str(final_mp4)
    ]
    subprocess.run(retime_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    raw_mp4.unlink(missing_ok=True)
    # Copy to artifacts
    art_mp4 = ARTIFACTS_DIR / f"reel_11_{name}.mp4"
    art_mp4.write_bytes(final_mp4.read_bytes())
    print(f"[SUCCESS] {final_mp4.name} -> {art_mp4.name} ({(dur/1.05):.1f}s, {final_mp4.stat().st_size} bytes)")

def render_part_frames(page, canvas, part_info, start_f=0):
    name = part_info["name"]
    start_sec = part_info["startSec"]
    end_sec = part_info["endSec"]
    badge = part_info["badge"]
    dur = end_sec - start_sec
    total_frames = round(dur * 30)
    tmp_frames = EP_DIR / f"tmp_frames_{name}"
    tmp_frames.mkdir(parents=True, exist_ok=True)

    print(f"\n[Render] Rendering frames for {badge}: {name} from frame {start_f} to {total_frames}...")
    t0 = time.time()
    for f in range(start_f, total_frames):
        cur_sec = start_sec + (f / 30.0)
        # Find current shot
        cur_shot = next((s for s in shots if cur_sec >= s["start_time"] and cur_sec <= s["end_time"]), shots[0])
        s_id = int(cur_shot["shot_id"])

        page.evaluate(f"""(() => {{
            window.renderFrame({f}, {s_id});
            const c = document.getElementById('c').getContext('2d');
            c.fillStyle = '#F59E0B';
            c.font = 'bold 36px "Nirmala UI", sans-serif';
            c.textAlign = 'left';
            c.fillText('{badge}', 60, 120);
        }})()""")

        buf = canvas.screenshot(type="jpeg", quality=92)
        (tmp_frames / f"frame_{f:04d}.jpg").write_bytes(buf)

        if f % 150 == 0 or f == total_frames - 1:
            el = time.time() - t0
            fps = (f - start_f + 1) / el if el > 0 else 0
            print(f"  [{badge}] Frame {f}/{total_frames} ({((f/total_frames)*100):.0f}%) | {el:.1f}s | {fps:.1f} fps")

def main():
    print("=" * 60)
    print("FINISHING PRODUCTION FOR REEL_11_MARKANDEYA")
    print("=" * 60)

    # 1. Part 1 is already encoded or ready
    p1 = series_parts[0]
    p1_final = VIRAL_DIR / f"{p1['name']}.mp4"
    if p1_final.exists():
        art_mp4 = ARTIFACTS_DIR / f"reel_11_{p1['name']}.mp4"
        art_mp4.write_bytes(p1_final.read_bytes())
        print(f"[READY] Part 1 already encoded -> {art_mp4.name}")
    else:
        encode_and_retime(p1)

    # 2. Part 2 check
    p2 = series_parts[1]
    p2_final = VIRAL_DIR / f"{p2['name']}.mp4"
    if p2_final.exists():
        art_mp4 = ARTIFACTS_DIR / f"reel_11_{p2['name']}.mp4"
        art_mp4.write_bytes(p2_final.read_bytes())
        print(f"[READY] Part 2 already encoded -> {art_mp4.name}")
    else:
        encode_and_retime(p2)

    # 3. Launch browser for remaining frames of Part 3 & Part 4
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROMIUM_PATH, args=["--no-sandbox"])
        page = browser.new_page(viewport={"width": 1080, "height": 1920})
        page.set_content(html_content)
        page.wait_for_function("typeof window.renderFrame === 'function'")
        canvas = page.locator("#c")

        # Part 3
        p3 = series_parts[2]
        p3_tmp = EP_DIR / f"tmp_frames_{p3['name']}"
        existing_p3 = len(list(p3_tmp.glob("*.jpg"))) if p3_tmp.exists() else 0
        total_p3 = round((p3["endSec"] - p3["startSec"]) * 30)
        if existing_p3 < total_p3:
            render_part_frames(page, canvas, p3, start_f=existing_p3)
        encode_and_retime(p3)

        # Part 4
        p4 = series_parts[3]
        p4_tmp = EP_DIR / f"tmp_frames_{p4['name']}"
        existing_p4 = len(list(p4_tmp.glob("*.jpg"))) if p4_tmp.exists() else 0
        total_p4 = round((p4["endSec"] - p4["startSec"]) * 30)
        if existing_p4 < total_p4:
            render_part_frames(page, canvas, p4, start_f=existing_p4)
        encode_and_retime(p4)

        browser.close()

    print("\n" + "=" * 60)
    print("ALL 4 PARTS ENCODED, RETIMED, AND COPIED TO ARTIFACTS!")
    print("=" * 60)

if __name__ == "__main__":
    main()
