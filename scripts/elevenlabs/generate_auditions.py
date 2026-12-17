"""
Generate ElevenLabs Hindi Male Voice Auditions for Milestone 005A.
Synthesizes the approved 10-second audition text across candidate Hindi male voices,
converts to standardized 48kHz stereo WAV, analyzes audio loudness/peaks via FFmpeg,
and outputs voice_audition_comparison.json.
"""

import os
import json
import subprocess
from pathlib import Path
import requests

AUDITION_TEXT = "द्वारका के महल में एक अतिथि अपनी छोटी-सी पोटली छिपा रहा था। क्यों? वे थे सुदामा, श्रीकृष्ण के बचपन के मित्र।"

CANDIDATES = [
    {
        "id": "voice_audition_01",
        "name": "Sunil Narnauliya",
        "voice_id": "n4jGuG5wrMvqWCjMtnMS",
        "description": "Natural, expressive Indian male voice with clear Hindi pronunciation, warm and emotive storytelling tone.",
        "model_id": "eleven_multilingual_v2",
        "settings": {
            "stability": 0.52,
            "similarity_boost": 0.80,
            "style": 0.15,
            "use_speaker_boost": True
        }
    },
    {
        "id": "voice_audition_02",
        "name": "Shivam - Narration",
        "voice_id": "nzAfMLWbcsRz3lvui57b",
        "description": "Specialized Hindi male storytelling voice for audiobooks, literature, and mythological narratives.",
        "model_id": "eleven_multilingual_v2",
        "settings": {
            "stability": 0.55,
            "similarity_boost": 0.82,
            "style": 0.12,
            "use_speaker_boost": True
        }
    },
    {
        "id": "voice_audition_03",
        "name": "Sumit Kumar",
        "voice_id": "CtvqkcjjyPgth6vnAOCd",
        "description": "Crisp, resonant, deep male voice with excellent pacing and emotional gravity for cinematic narrations.",
        "model_id": "eleven_multilingual_v2",
        "settings": {
            "stability": 0.50,
            "similarity_boost": 0.80,
            "style": 0.18,
            "use_speaker_boost": True
        }
    }
]

def load_env():
    env_path = Path(__file__).resolve().parent.parent.parent / '.env'
    if not env_path.exists():
        raise FileNotFoundError(f".env file not found at {env_path}")
    
    with open(env_path, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                k, v = line.split('=', 1)
                os.environ[k.strip()] = v.strip().strip('"').strip("'")

def measure_ebur128(wav_path: Path):
    cmd = [
        "ffmpeg", "-nostats", "-i", str(wav_path),
        "-filter_complex", "ebur128=peak=true",
        "-f", "null", "-"
    ]
    res = subprocess.run(cmd, stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True, encoding="utf-8", errors="ignore")
    lines = res.stderr.splitlines()
    lufs = None
    true_peak = None
    
    in_summary = False
    in_true_peak = False
    for line in lines:
        if "Summary:" in line:
            in_summary = True
        if in_summary:
            if "Integrated loudness:" in line:
                in_true_peak = False
            elif "True peak:" in line:
                in_true_peak = True
            elif "I:" in line and "LUFS" in line:
                parts = line.split("I:")[1].split("LUFS")[0].strip()
                try:
                    lufs = float(parts)
                except ValueError:
                    pass
            elif in_true_peak and "Peak:" in line:
                parts = line.split("Peak:")[1].replace("dBFS", "").replace("dBTP", "").strip()
                try:
                    true_peak = float(parts)
                except ValueError:
                    pass
    return lufs, true_peak

def get_audio_info(wav_path: Path):
    cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_streams", "-show_format", str(wav_path)
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8")
    data = json.loads(res.stdout)
    duration = float(data.get("format", {}).get("duration", 0))
    sample_rate = int(data.get("streams", [{}])[0].get("sample_rate", 0))
    channels = int(data.get("streams", [{}])[0].get("channels", 0))
    return duration, sample_rate, channels

def main():
    import sys
    repo_root = Path(__file__).resolve().parent.parent.parent
    if str(repo_root) not in sys.path:
        sys.path.insert(0, str(repo_root))

    from tools.elevenlabs_client import (
        ExternalActionBlockedError,
        SanctionedElevenLabsClient,
        convert_to_master_wav,
        fail_closed_exit,
    )

    client = SanctionedElevenLabsClient(workspace_root=repo_root)
    out_dir = repo_root / 'renders' / 'krishna_sudama_005_elevenlabs' / 'auditions'
    out_dir.mkdir(parents=True, exist_ok=True)

    print(f"[Auditions] Output directory: {out_dir}")
    print(f"[Auditions] Hindi Test Text: {AUDITION_TEXT}")
    print(f"[Auditions] Text length: {len(AUDITION_TEXT)} characters")

    results = []

    for cand in CANDIDATES:
        audition_id = cand["id"]
        voice_id = cand["voice_id"]
        name = cand["name"]
        print(f"\n--- Synthesizing {audition_id} ({name} - {voice_id}) ---")

        try:
            res = client.synthesize(
                production_id="krishna_sudama_005_elevenlabs_auditions",
                text=AUDITION_TEXT,
                voice_id=voice_id,
                model_id=cand["model_id"],
                voice_settings=cand["settings"],
                output_format="mp3_44100_128",
            )
        except ExternalActionBlockedError as exc:
            fail_closed_exit(exc)

        wav_path = out_dir / f"{audition_id}.wav"
        info = convert_to_master_wav(res["audio_bytes"], wav_path)
        duration = float(info["duration_seconds"])
        sample_rate = int(info["sample_rate"])
        channels = int(info["channels"])
        lufs, true_peak = measure_ebur128(wav_path)
        
        print(f"Generated {wav_path.name}: {duration:.3f}s, {sample_rate}Hz, {channels}ch, {lufs} LUFS, {true_peak} dBTP")
        
        result_item = {
            "audition_id": audition_id,
            "file": wav_path.name,
            "voice_name": name,
            "voice_id": voice_id,
            "description": cand["description"],
            "model_id": cand["model_id"],
            "settings": cand["settings"],
            "duration_seconds": round(duration, 3),
            "sample_rate_hz": sample_rate,
            "channels": channels,
            "integrated_lufs": lufs,
            "true_peak_dbtp": true_peak,
            "characters_synthesized": len(AUDITION_TEXT)
        }
        results.append(result_item)
        
        # Clean up temporary raw mp3
        if raw_mp3_path.exists():
            raw_mp3_path.unlink()

    # Save comparison manifest
    comparison_file = out_dir / "voice_audition_comparison.json"
    manifest_data = {
        "production_id": "krishna_sudama_005_elevenlabs",
        "milestone": "005A",
        "audition_text": AUDITION_TEXT,
        "character_count": len(AUDITION_TEXT),
        "target_sample_rate": 48000,
        "target_channels": 2,
        "auditions": results,
        "voice_approved": False,
        "selected_voice_id": None
    }
    
    with open(comparison_file, "w", encoding="utf-8") as f:
        json.dump(manifest_data, f, indent=2, ensure_ascii=False)
    
    print(f"\n[Auditions] Comparison JSON saved to {comparison_file}")
    print("[Auditions] Completed successfully.")

if __name__ == "__main__":
    main()
