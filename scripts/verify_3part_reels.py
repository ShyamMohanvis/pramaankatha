import subprocess
import os
from PIL import Image

video_dir = 'd:/Video maker/reel/productions/reel_11_markandeya/viral_series'
artifacts_dir = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5'
temp_dir = 'd:/Video maker/reel/productions/reel_11_markandeya/tmp_verify'
os.makedirs(temp_dir, exist_ok=True)

parts = [
    ('part_01_16_year_death_curse.mp4', 20.0, 'part_1_snap.jpg'),
    ('part_02_ocean_tapasya_fatal_noose.mp4', 40.0, 'part_2_snap.jpg'),
    ('part_03_mahakaal_kicks_death_eternal_boon.mp4', 25.0, 'part_3_snap.jpg')
]

snaps = []
for fname, seek_sec, snap_name in parts:
    in_mp4 = os.path.join(video_dir, fname)
    out_snap = os.path.join(temp_dir, snap_name)
    cmd = [
        'ffmpeg', '-y', '-loglevel', 'error',
        '-ss', str(seek_sec),
        '-i', in_mp4,
        '-vframes', '1',
        '-q:v', '2',
        out_snap
    ]
    subprocess.check_call(cmd)
    snaps.append(out_snap)
    # Also copy individual snapshot to artifacts
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', out_snap, os.path.join(artifacts_dir, snap_name)])

# Create 1x3 horizontal comparison strip (each scaled down to 540x960 for artifact viewing)
target_w, target_h = 540, 960
strip = Image.new('RGB', (target_w * 3, target_h), (10, 10, 10))

for idx, snap_path in enumerate(snaps):
    im = Image.open(snap_path)
    im_resized = im.resize((target_w, target_h), Image.Resampling.LANCZOS)
    strip.paste(im_resized, (idx * target_w, 0))

strip_path = os.path.join(artifacts_dir, 'reel_11_3part_verification_strip.png')
strip.save(strip_path, quality=95)
print(f"SUCCESS: Verification strip saved to {strip_path}")
