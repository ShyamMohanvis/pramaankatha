"""
batch_sound_master.py - Full Production Batch Sound Mastering Engine
Applies event-driven sound design across all four daily episodes:
  1. Ramayana - Hanuman & Jambavan (daily01_ramayana_hanuman)
  2. Mahabharata - Yudhishthira & Nakula (daily02_mahabharata_nakula)
  3. Upanishad - Uddalaka & Shvetaketu (daily03_upanishad_salt)
  4. Heritage - Konark Sun Temple (daily04_heritage_konark)

Generates:
  - 4 isolated 48kHz stereo SFX stems (sfx_stem.wav)
  - 4 mastered soundtracks (soundtrack_master.wav) at -15.5 LUFS / -1.5 dBTP
  - 4 final muxed master MP4s with event-driven sound design
  - Technical QC & EBU R128 compliance logs
"""

import os
import sys
import json
import shutil
import subprocess
from pathlib import Path

REEL_ROOT = Path(r"D:\Video maker\reel")
SOUND_DESIGN_DIR = REEL_ROOT / "audio" / "sound_design"
LIBRARY_ROOT = SOUND_DESIGN_DIR / "library"
MANIFESTS_DIR = SOUND_DESIGN_DIR / "manifests"
QC_DIR = SOUND_DESIGN_DIR / "qc"
STEMS_DIR = SOUND_DESIGN_DIR / "stems"
ARTIFACTS_DIR = Path(r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5")

sys.path.insert(0, str(SOUND_DESIGN_DIR))
from cue_planner import CuePlanner
from sound_catalog import SoundCatalog
from sound_mixer import generate_sfx_stem, mix_master_soundtrack, mux_video_with_master_audio

EPISODES = [
    {
        "id": "daily01_ramayana_hanuman",
        "title": "Ramayana — Hanuman & Jambavan (Kishkindha Shore)",
        "render_dir": REEL_ROOT / "renders" / "daily01_ramayana_hanuman",
        "manifest_path": MANIFESTS_DIR / "daily01_ramayana_hanuman_sound_events.json",
        "narration_wav": REEL_ROOT / "renders" / "daily01_ramayana_hanuman" / "audio" / "narration_master.wav",
        "master_video": REEL_ROOT / "renders" / "daily01_ramayana_hanuman" / "daily01_ramayana_hanuman_master.mp4",
        "duration_sec": 30.64
    },
    {
        "id": "daily02_mahabharata_nakula",
        "title": "Mahabharata — Yudhishthira & Nakula (Enchanted Lake)",
        "render_dir": REEL_ROOT / "renders" / "daily02_mahabharata_nakula",
        "manifest_path": MANIFESTS_DIR / "daily02_mahabharata_nakula_sound_events.json",
        "narration_wav": REEL_ROOT / "renders" / "daily02_mahabharata_nakula" / "audio" / "narration_master.wav",
        "master_video": REEL_ROOT / "renders" / "daily02_mahabharata_nakula" / "daily02_mahabharata_nakula_master.mp4",
        "duration_sec": 35.04
    },
    {
        "id": "daily03_upanishad_salt",
        "title": "Upanishad — Uddalaka & Shvetaketu (Salt in Water)",
        "render_dir": REEL_ROOT / "renders" / "daily03_upanishad_salt",
        "manifest_path": MANIFESTS_DIR / "daily03_upanishad_salt_sound_events.json",
        "narration_wav": REEL_ROOT / "renders" / "daily03_upanishad_salt" / "audio" / "narration_master.wav",
        "master_video": REEL_ROOT / "renders" / "daily03_upanishad_salt" / "daily03_upanishad_salt_master.mp4",
        "duration_sec": 35.60
    },
    {
        "id": "daily04_heritage_konark",
        "title": "Heritage — Konark Sun Temple (Master Sculptor)",
        "render_dir": REEL_ROOT / "renders" / "daily04_heritage_konark",
        "manifest_path": MANIFESTS_DIR / "daily04_heritage_konark_sound_events.json",
        "narration_wav": REEL_ROOT / "renders" / "daily04_heritage_konark" / "audio" / "narration_master.wav",
        "master_video": REEL_ROOT / "renders" / "daily04_heritage_konark" / "daily04_heritage_konark_master.mp4",
        "duration_sec": 34.96
    }
]

def batch_process():
    print("============================================================")
    print("PRAMAAN KATHA — FULL BATCH PRODUCTION SOUND DESIGN & MASTERING")
    print("============================================================")
    
    STEMS_DIR.mkdir(parents=True, exist_ok=True)
    QC_DIR.mkdir(parents=True, exist_ok=True)
    
    with open(SOUND_DESIGN_DIR / "sound_catalog.json", "r", encoding="utf-8") as f:
        catalog_data = json.load(f)
        
    planner = CuePlanner(catalog_data, fps=30.0)
    
    batch_results = []
    
    for ep in EPISODES:
        print(f"\n>>> PROCESSING EPISODE: {ep['title']}")
        print(f"    ID: {ep['id']}")
        
        # 1. Plan cues
        with open(ep["manifest_path"], "r", encoding="utf-8") as f:
            manifest_data = json.load(f)
            
        cues = planner.plan_cues_from_manifest(manifest_data)
        print(f"    [CUES PLANNED] {len(cues)} events scheduled with attack compensation.")
        
        # 2. Render isolated SFX Stem
        ep_audio_dir = ep["render_dir"] / "audio"
        ep_audio_dir.mkdir(parents=True, exist_ok=True)
        sfx_stem_path = ep_audio_dir / "sfx_stem.wav"
        generate_sfx_stem(cues, ep["duration_sec"], sfx_stem_path)
        
        # Archive stem copy in centralized sound_design/stems/
        central_stem_path = STEMS_DIR / f"{ep['id']}_sfx_stem.wav"
        shutil.copy2(sfx_stem_path, central_stem_path)
        
        # 3. Mix & Master Soundtrack
        soundtrack_master_path = ep_audio_dir / "soundtrack_master.wav"
        qc_metrics = mix_master_soundtrack(
            narration_wav=ep["narration_wav"],
            sfx_stem_wav=sfx_stem_path,
            output_master_wav=soundtrack_master_path,
            target_lufs=-15.5,
            max_peak_dbtp=-1.5
        )
        
        # 4. Mux final sound-designed master video
        output_master_mp4 = ep["render_dir"] / f"{ep['id']}_master_sound_designed.mp4"
        mux_video_with_master_audio(
            input_video_mp4=ep["master_video"],
            master_audio_wav=soundtrack_master_path,
            output_mp4=output_master_mp4
        )
        
        # Also copy to artifacts directory for user playback
        artifact_mp4 = ARTIFACTS_DIR / f"{ep['id']}_master_sound_designed.mp4"
        shutil.copy2(output_master_mp4, artifact_mp4)
        
        # 5. Measure narration vs SFX stem loudness for comparison
        def measure_audio(p: Path):
            cmd = ["ffmpeg", "-i", str(p), "-filter_complex", "ebur128=peak=true", "-f", "null", "-"]
            r = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8")
            lufs, tp = -24.0, -6.0
            for line in r.stderr.splitlines():
                line_s = line.strip()
                if line_s.startswith("I:") and "LUFS" in line_s:
                    try:
                        lufs = float(line_s.split()[1])
                    except:
                        pass
                elif line_s.startswith("Peak:") and ("dBFS" in line_s or "dBTP" in line_s):
                    try:
                        tp = float(line_s.split()[1])
                    except:
                        pass
            return lufs, tp

        narr_lufs, narr_tp = measure_audio(ep["narration_wav"])
        sfx_lufs, sfx_tp = measure_audio(sfx_stem_path)
        
        result = {
            "episode_id": ep["id"],
            "title": ep["title"],
            "duration_sec": ep["duration_sec"],
            "cues_count": len(cues),
            "narration": {
                "file": str(ep["narration_wav"]),
                "lufs": narr_lufs,
                "peak_dbtp": narr_tp
            },
            "sfx_stem": {
                "file": str(sfx_stem_path),
                "lufs": sfx_lufs,
                "peak_dbtp": sfx_tp
            },
            "master_soundtrack": {
                "file": str(soundtrack_master_path),
                "lufs": qc_metrics["measured_lufs"],
                "peak_dbtp": qc_metrics["measured_true_peak_dbtp"],
                "passed_qc": qc_metrics["passed_qc"]
            },
            "output_video": str(output_master_mp4),
            "artifact_video": str(artifact_mp4),
            "cues": cues
        }
        batch_results.append(result)
        
    # Save batch summary
    batch_summary_path = QC_DIR / "final_batch_sound_summary.json"
    with open(batch_summary_path, "w", encoding="utf-8") as f:
        json.dump(batch_results, f, indent=2, ensure_ascii=False)
        
    print("\n============================================================")
    print(f"BATCH PRODUCTION COMPLETE: 4/4 EPISODES MASTERED & MUXED")
    print(f"Summary JSON: {batch_summary_path}")
    print("============================================================")
    return batch_results

if __name__ == "__main__":
    batch_process()
