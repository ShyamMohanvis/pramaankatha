import subprocess
import os

seriesParts = [
    {
        'part': 1,
        'name': 'part_01_16_year_death_curse',
        'startSec': 0.0,
        'endSec': 57.04
    },
    {
        'part': 2,
        'name': 'part_02_ocean_tapasya_fatal_noose',
        'startSec': 57.04,
        'endSec': 131.60
    },
    {
        'part': 3,
        'name': 'part_03_mahakaal_kicks_death_eternal_boon',
        'startSec': 131.60,
        'endSec': 191.12
    }
]

dir_path = 'd:/Video maker/reel/productions/reel_11_markandeya'
wav_path = f'{dir_path}/audio/master_narration.wav'
bgm_path = f'{dir_path}/audio/user_background_music.mp3'
artifacts_dir = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5'

for p in seriesParts:
    part_dur = p['endSec'] - p['startSec']
    fade_out_st = part_dur - 1.5
    aac_tmp = f"{dir_path}/audio/temp_{p['name']}.aac"
    mp4_in = f"{dir_path}/viral_series/{p['name']}.mp4"
    mp4_remux = f"{dir_path}/viral_series/{p['name']}_boosted.mp4"

    filter_str = (
        f"[0:a]volume=1.0[voice];"
        f"[1:a]volume=0.09,afade=t=in:ss=0:d=1,afade=t=out:st={fade_out_st:.3f}:d=1.5[bgm];"
        f"[voice][bgm]amix=inputs=2:duration=first:dropout_transition=2:normalize=0,atempo=1.05[aout]"
    )
    
    mix_cmd = [
        'ffmpeg', '-y', '-loglevel', 'error',
        '-ss', f"{p['startSec']:.3f}", '-t', f"{part_dur:.3f}", '-i', wav_path,
        '-stream_loop', '-1', '-i', bgm_path,
        '-filter_complex', filter_str,
        '-map', '[aout]',
        '-c:a', 'aac', '-b:a', '256k', '-ar', '48000',
        aac_tmp
    ]
    subprocess.check_call(mix_cmd)

    remux_cmd = [
        'ffmpeg', '-y', '-loglevel', 'error',
        '-i', mp4_in,
        '-i', aac_tmp,
        '-c:v', 'copy',
        '-c:a', 'copy',
        '-map', '0:v:0',
        '-map', '1:a:0',
        '-movflags', '+faststart',
        mp4_remux
    ]
    subprocess.check_call(remux_cmd)

    os.replace(mp4_remux, mp4_in)
    if os.path.exists(aac_tmp):
        os.remove(aac_tmp)

    art_path = f"{artifacts_dir}/reel_11_{p['name']}.mp4"
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp4_in, '-c', 'copy', art_path])

    res = subprocess.run(['ffmpeg', '-i', mp4_in, '-filter:a', 'volumedetect', '-f', 'null', '-'], stderr=subprocess.PIPE, stdout=subprocess.DEVNULL)
    lines = res.stderr.decode('utf-8', errors='ignore').splitlines()
    print(f"=== {p['name']} ===")
    for l in lines:
        if 'mean_volume' in l or 'max_volume' in l:
            print(" ", l.strip())

print("\nALL 3 PARTS PERFECTLY REMUXED & BOOSTED WITH USER BGM!")
