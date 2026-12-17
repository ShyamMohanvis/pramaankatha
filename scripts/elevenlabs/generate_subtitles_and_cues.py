"""
generate_subtitles_and_cues.py
Generates accurate phrase-level subtitles.json, subtitles.srt, subtitles.vtt,
and TypeScript cues for Milestone 005A based on ElevenLabs alignment.
"""

import json
from pathlib import Path

PHRASE_MAPPINGS = [
    # Scene 1
    {"scene_id": "scene_01", "text": "द्वारका के महल में एक अतिथि", "word_indices": [0, 1, 2, 3, 4, 5]},
    {"scene_id": "scene_01", "text": "अपनी छोटी-सी पोटली छिपा रहा था।", "word_indices": [6, 7, 8, 9, 10, 11]},
    {"scene_id": "scene_01", "text": "क्यों?", "word_indices": [12]},
    
    # Scene 2
    {"scene_id": "scene_02", "text": "वे थे सुदामा—", "word_indices": [0, 1, 2]},
    {"scene_id": "scene_02", "text": "श्रीकृष्ण के बचपन के मित्र।", "word_indices": [3, 4, 5, 6, 7]},
    {"scene_id": "scene_02", "text": "घर में भोजन तक की कमी थी।", "word_indices": [8, 9, 10, 11, 12, 13]},
    
    # Scene 3
    {"scene_id": "scene_03", "text": "पत्नी ने पड़ोस से", "word_indices": [0, 1, 2, 3]},
    {"scene_id": "scene_03", "text": "थोड़ा चिवड़ा जुटाकर", "word_indices": [4, 5, 6]},
    {"scene_id": "scene_03", "text": "कपड़े में बाँध दिया।", "word_indices": [7, 8, 9, 10]},
    
    # Scene 4
    {"scene_id": "scene_04", "text": "सुदामा द्वारका पहुँचे।", "word_indices": [0, 1, 2]},
    {"scene_id": "scene_04", "text": "कृष्ण ने उन्हें देखा और", "word_indices": [3, 4, 5, 6, 7]},
    {"scene_id": "scene_04", "text": "आसन छोड़कर गले लगा लिया।", "word_indices": [8, 9, 10, 11, 12]},
    
    # Scene 5
    {"scene_id": "scene_05", "text": "लेकिन सुदामा", "word_indices": [0, 1]},
    {"scene_id": "scene_05", "text": "अपना उपहार देने में", "word_indices": [2, 3, 4, 5]},
    {"scene_id": "scene_05", "text": "झिझक रहे थे।", "word_indices": [6, 7, 8]},
    
    # Scene 6
    {"scene_id": "scene_06", "text": "कृष्ण ने पोटली खोली और", "word_indices": [0, 1, 2, 3, 4]},
    {"scene_id": "scene_06", "text": "प्रेम से चिवड़ा खाया।", "word_indices": [5, 6, 7, 8]},
    
    # Scene 7
    {"scene_id": "scene_07", "text": "सुदामा ने कुछ नहीं माँगा।", "word_indices": [0, 1, 2, 3, 4]},
    {"scene_id": "scene_07", "text": "लौटकर देखा—", "word_indices": [5, 6]},
    {"scene_id": "scene_07", "text": "उनकी झोपड़ी की जगह", "word_indices": [7, 8, 9, 10]},
    {"scene_id": "scene_07", "text": "भव्य घर था।", "word_indices": [11, 12]},
    
    # Scene 8
    {"scene_id": "scene_08", "text": "इस कथा में सबसे बड़ा उपहार", "word_indices": [0, 1, 2, 3, 4, 5]},
    {"scene_id": "scene_08", "text": "चिवड़ा नहीं,", "word_indices": [6, 7]},
    {"scene_id": "scene_08", "text": "सच्चे मित्र का प्रेम था।", "word_indices": [8, 9, 10, 11, 12]}
]

def format_timestamp_srt(seconds):
    hrs = int(seconds // 3600)
    mins = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    mils = int(round((seconds - int(seconds)) * 1000))
    if mils >= 1000:
        mils = 999
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{mils:03d}"

def format_timestamp_vtt(seconds):
    hrs = int(seconds // 3600)
    mins = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    mils = int(round((seconds - int(seconds)) * 1000))
    if mils >= 1000:
        mils = 999
    return f"{hrs:02d}:{mins:02d}:{secs:02d}.{mils:03d}"

def main():
    root = Path(__file__).resolve().parent.parent.parent
    timeline_path = root / "renders" / "krishna_sudama_005_elevenlabs" / "production_timeline.json"
    with open(timeline_path, "r", encoding="utf-8") as f:
        timeline = json.load(f)
        
    shot_by_id = {s["id"]: s for s in timeline["shots"]}
    
    cues = []
    srt_entries = []
    vtt_entries = ["WEBVTT\n"]
    
    cue_index = 1
    for mapping in PHRASE_MAPPINGS:
        sid = mapping["scene_id"]
        shot = shot_by_id[sid]
        words = shot["words"]
        indices = mapping["word_indices"]
        
        # Guard indices
        valid_indices = [i for i in indices if i < len(words)]
        if not valid_indices:
            continue
            
        start_sec = words[valid_indices[0]]["start"]
        end_sec = words[valid_indices[-1]]["end"]
        # Give small tail hold (0.15s) so subtitle doesn't vanish prematurely
        end_sec = round(min(shot["shot_end_sec"], end_sec + 0.15), 3)
        duration_sec = round(end_sec - start_sec, 3)
        
        cue = {
            "index": cue_index,
            "scene_id": sid,
            "start_sec": start_sec,
            "end_sec": end_sec,
            "duration_sec": duration_sec,
            "text": mapping["text"],
            "lines": [mapping["text"]]
        }
        cues.append(cue)
        
        # SRT
        srt_entries.append(
            f"{cue_index}\n{format_timestamp_srt(start_sec)} --> {format_timestamp_srt(end_sec)}\n{mapping['text']}\n"
        )
        
        # VTT
        vtt_entries.append(
            f"{cue_index}\n{format_timestamp_vtt(start_sec)} --> {format_timestamp_vtt(end_sec)}\n{mapping['text']}\n"
        )
        cue_index += 1

    out_dir = root / "renders" / "krishna_sudama_005_elevenlabs"
    
    # Save subtitles.json
    subtitles_json_path = out_dir / "subtitles.json"
    with open(subtitles_json_path, "w", encoding="utf-8") as f:
        json.dump(cues, f, indent=2, ensure_ascii=False)
    print(f"Saved: {subtitles_json_path}")
    
    # Save subtitles.srt
    subtitles_srt_path = out_dir / "subtitles.srt"
    subtitles_srt_path.write_text("\n".join(srt_entries), encoding="utf-8")
    print(f"Saved: {subtitles_srt_path}")
    
    # Save subtitles.vtt
    subtitles_vtt_path = out_dir / "subtitles.vtt"
    subtitles_vtt_path.write_text("\n".join(vtt_entries), encoding="utf-8")
    print(f"Saved: {subtitles_vtt_path}")

    # Generate TypeScript export snippet
    ts_export_path = out_dir / "subtitles_cues.ts"
    ts_code = "// Auto-generated ElevenLabs subtitle cues for Milestone 005A\n"
    ts_code += "import { SubtitleCue } from '../types';\n\n"
    ts_code += "export const ELEVENLABS_SUBTITLE_CUES: SubtitleCue[] = " + json.dumps(cues, indent=2, ensure_ascii=False) + ";\n"
    ts_export_path.write_text(ts_code, encoding="utf-8")
    print(f"Saved TypeScript cues: {ts_export_path}")

if __name__ == "__main__":
    main()
