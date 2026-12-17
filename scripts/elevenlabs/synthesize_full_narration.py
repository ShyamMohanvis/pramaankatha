"""
synthesize_full_narration.py - Synthesize full Hindi narration with ElevenLabs
Voice: Bunty - Fun Podcast Host (3OUAuH7CeDSQhCCijs1Y)
Model: eleven_v4
Endpoint: /v1/text-to-speech/{voice_id}/with-timestamps
Generates scene-by-scene audio, alignment data, subtitle cues, and production timeline.
"""

import os
import json
import base64
import subprocess
from pathlib import Path
import requests

SCENES = [
    {
        "id": "scene_01",
        "title": "The Hidden Bundle",
        "text": "द्वारका के महल में एक अतिथि अपनी छोटी-सी पोटली छिपा रहा था। क्यों?"
    },
    {
        "id": "scene_02",
        "title": "Sudama's Poverty",
        "text": "वे थे सुदामा—श्रीकृष्ण के बचपन के मित्र। घर में भोजन तक की कमी थी।"
    },
    {
        "id": "scene_03",
        "title": "A Wife's Small Gift",
        "text": "पत्नी ने पड़ोस से थोड़ा चिवड़ा जुटाकर कपड़े में बाँध दिया।"
    },
    {
        "id": "scene_04",
        "title": "Krishna Recognizes His Friend",
        "text": "सुदामा द्वारका पहुँचे। कृष्ण ने उन्हें देखा और आसन छोड़कर गले लगा लिया।"
    },
    {
        "id": "scene_05",
        "title": "Hesitation",
        "text": "लेकिन सुदामा अपना उपहार देने में झिझक रहे थे।"
    },
    {
        "id": "scene_06",
        "title": "Krishna Accepts the Gift",
        "text": "कृष्ण ने पोटली खोली और प्रेम से चिवड़ा खाया।"
    },
    {
        "id": "scene_07",
        "title": "The Unexpected Return",
        "text": "सुदामा ने कुछ नहीं माँगा। लौटकर देखा—उनकी झोपड़ी की जगह भव्य घर था।"
    },
    {
        "id": "scene_08",
        "title": "Emotional Conclusion",
        "text": "इस कथा में सबसे बड़ा उपहार चिवड़ा नहीं, सच्चे मित्र का प्रेम था।"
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

def extract_words(characters, start_times, end_times):
    words = []
    curr_word = ""
    w_start = None
    w_end = None
    
    for c, s, e in zip(characters, start_times, end_times):
        if c.isspace():
            if curr_word:
                words.append({
                    "word": curr_word,
                    "start": round(w_start, 3),
                    "end": round(w_end, 3),
                    "duration": round(w_end - w_start, 3)
                })
                curr_word = ""
                w_start, w_end = None, None
        else:
            if w_start is None:
                w_start = s
            w_end = e
            curr_word += c
            
    if curr_word:
        words.append({
            "word": curr_word,
            "start": round(w_start, 3),
            "end": round(w_end, 3),
            "duration": round(w_end - w_start, 3)
        })
    return words

def main():
    import sys
    repo_root = Path(__file__).resolve().parent.parent.parent
    if str(repo_root) not in sys.path:
        sys.path.insert(0, str(repo_root))

    from tools.elevenlabs_client import (
        ExternalActionBlockedError,
        SanctionedElevenLabsClient,
        convert_to_master_wav,
        estimate_word_timings,
        fail_closed_exit,
    )

    voice_id = os.environ.get('ELEVENLABS_VOICE_ID', '3OUAuH7CeDSQhCCijs1Y')
    model_id = os.environ.get('ELEVENLABS_MODEL_ID', 'eleven_v4')
    voice_settings = {
        "stability": 0.5,
        "similarity_boost": 0.75,
        "style": 0.0,
        "use_speaker_boost": True
    }
    client = SanctionedElevenLabsClient(workspace_root=repo_root)

    out_dir = repo_root / 'renders' / 'krishna_sudama_005_elevenlabs'
    audio_dir = out_dir / 'audio'
    audio_dir.mkdir(parents=True, exist_ok=True)

    print(f"[Synthesize] Target Voice ID: {voice_id}")
    print(f"[Synthesize] Target Model ID: {model_id}")
    print(f"[Synthesize] Output Audio Directory: {audio_dir}")

    scene_results = []

    for sc in SCENES:
        sid = sc["id"]
        title = sc["title"]
        text = sc["text"]
        print(f"\n--- Synthesizing {sid} ({title}) ---")
        print(f"Text: {text}")

        try:
            result = client.synthesize(
                production_id="krishna_sudama_005_elevenlabs",
                text=text,
                voice_id=voice_id,
                model_id=model_id,
                voice_settings=voice_settings,
            )
        except ExternalActionBlockedError as exc:
            fail_closed_exit(exc)

        wav_path = audio_dir / f"{sid}.wav"
        info = convert_to_master_wav(result["audio_bytes"], wav_path)
        duration = float(info["duration_seconds"])
        sr = int(info["sample_rate"])
        ch = int(info["channels"])
        print(f"Generated {wav_path.name}: {duration:.3f}s, {sr}Hz, {ch}ch")

        chars = []
        starts = []
        ends = []
        words = estimate_word_timings(text, duration)
        print(f"Estimated {len(words)} words across {duration:.3f}s")

        scene_results.append({
            "id": sid,
            "title": title,
            "text": text,
            "wav_file": wav_path.name,
            "audio_duration_sec": round(duration, 3),
            "characters": chars,
            "char_starts": starts,
            "char_ends": ends,
            "words": words
        })
        
    # Now let's calculate timeline shot allocation
    # Total episode target: 44.000s (1,320 frames @ 30 FPS)
    # Give a small lead-in buffer (0.25s) before scene 1 speech starts
    # Give an inter-scene pause (approx 0.3s) and an outro hold (3-4s)
    
    current_time = 0.0
    lead_in = 0.25
    shots = []
    
    # Calculate sum of audio durations
    total_audio_speech_duration = sum(s["audio_duration_sec"] for s in scene_results)
    print(f"\nTotal raw speech duration: {total_audio_speech_duration:.3f}s")
    
    # Target total duration: 44.0s
    # Allocate shot boundaries smoothly
    current_shot_start = 0.0
    for idx, sc in enumerate(scene_results):
        audio_dur = sc["audio_duration_sec"]
        
        if idx == 0:
            speech_start = 0.25
            shot_dur = round(speech_start + audio_dur + 0.35, 3)
        elif idx == len(scene_results) - 1:
            speech_start = round(current_shot_start + 0.15, 3)
            # Last scene holds till 44.000s
            shot_dur = round(44.000 - current_shot_start, 3)
        else:
            speech_start = round(current_shot_start + 0.15, 3)
            shot_dur = round(audio_dur + 0.35, 3)
            
        shot_end = round(current_shot_start + shot_dur, 3)
        if idx == len(scene_results) - 1:
            shot_end = 44.000
            shot_dur = round(shot_end - current_shot_start, 3)
            
        speech_end = round(speech_start + audio_dur, 3)
        start_frame = int(round(current_shot_start * 30))
        end_frame = int(round(shot_end * 30))
        
        # Adjust words with global timeline offset
        offset_words = []
        for w in sc["words"]:
            offset_words.append({
                "word": w["word"],
                "start": round(speech_start + w["start"], 3),
                "end": round(speech_start + w["end"], 3),
                "duration": w["duration"]
            })
            
        shots.append({
            "id": sc["id"],
            "title": sc["title"],
            "narration": sc["text"],
            "wav_file": sc["wav_file"],
            "shot_start_sec": current_shot_start,
            "shot_end_sec": shot_end,
            "duration_sec": shot_dur,
            "speech_start_sec": speech_start,
            "speech_end_sec": speech_end,
            "start_frame": start_frame,
            "end_frame": end_frame,
            "words": offset_words
        })
        current_shot_start = shot_end

    # Adjust last shot frame so total frames is exactly 1320
    shots[-1]["end_frame"] = 1320
    shots[-1]["shot_end_sec"] = 44.000
    shots[-1]["duration_sec"] = round(44.000 - shots[-1]["shot_start_sec"], 3)
    
    # Build assembled master narration audio:
    # We place each scene's audio at its exact speech_start_sec in a 44.0s silent canvas
    print("\n--- Assembling master narration audio ---")
    filter_inputs = []
    filter_parts = []
    
    for i, s in enumerate(shots):
        wav_path = audio_dir / s["wav_file"]
        filter_inputs.extend(["-i", str(wav_path)])
        delay_ms = int(round(s["speech_start_sec"] * 1000))
        filter_parts.append(f"[{i}:a]adelay={delay_ms}|{delay_ms}[a{i}]")
        
    amix_inputs = "".join(f"[a{i}]" for i in range(len(shots)))
    filter_str = ";".join(filter_parts) + f";{amix_inputs}amix=inputs={len(shots)}:dropout_transition=0,volume={len(shots)}[outa]"
    
    master_narration_wav = audio_dir / "narration_master.wav"
    concat_cmd = [
        "ffmpeg", "-y",
        *filter_inputs,
        "-filter_complex", filter_str,
        "-map", "[outa]",
        "-t", "44.000",
        "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
        str(master_narration_wav)
    ]
    subprocess.run(concat_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Master narration audio created: {master_narration_wav}")
    
    # Save voice_alignment.json
    alignment_file = out_dir / "voice_alignment.json"
    alignment_data = {
        "production_id": "krishna_sudama_005_elevenlabs",
        "voice_id": voice_id,
        "voice_name": "Bunty - Fun Podcast Host",
        "model_id": model_id,
        "total_speech_duration_sec": round(total_audio_speech_duration, 3),
        "total_episode_duration_sec": 44.000,
        "scenes": scene_results
    }
    with open(alignment_file, "w", encoding="utf-8") as f:
        json.dump(alignment_data, f, indent=2, ensure_ascii=False)
    print(f"Saved alignment file: {alignment_file}")
    
    # Save production_timeline.json
    timeline_file = out_dir / "production_timeline.json"
    timeline_data = {
        "production_id": "krishna_sudama_005_elevenlabs",
        "voice_id": voice_id,
        "voice_name": "Bunty - Fun Podcast Host",
        "fps": 30,
        "total_frames": 1320,
        "total_duration_sec": 44.000,
        "shots": shots
    }
    with open(timeline_file, "w", encoding="utf-8") as f:
        json.dump(timeline_data, f, indent=2, ensure_ascii=False)
    print(f"Saved timeline file: {timeline_file}")
    
    # Print scene summary table
    print("\n=== Final Scene Allocation ===")
    for s in shots:
        print(f"{s['id']}: {s['shot_start_sec']}s -> {s['shot_end_sec']}s ({s['duration_sec']}s, frames {s['start_frame']}..{s['end_frame']}) | speech: {s['speech_start_sec']}s..{s['speech_end_sec']}s")

if __name__ == "__main__":
    main()
