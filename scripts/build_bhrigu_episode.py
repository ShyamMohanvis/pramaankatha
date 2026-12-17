"""
build_bhrigu_episode.py - Audio Synthesis & Production Manifest Generator for Reel 09: Bhrigu Tests Trimurti
"""

import os
import sys
import json
import base64
import hashlib
import subprocess
from pathlib import Path
import requests

REEL_ROOT = Path(r"d:\Video maker\reel")
PRODUCTIONS_DIR = REEL_ROOT / "productions"
RENDERS_DIR = REEL_ROOT / "renders"
ENV_PATH = REEL_ROOT / ".env"
EP_ID = "reel_09_bhrigu_test"

EPISODE_SPEC = {
    "id": EP_ID,
    "title_hi": "जब महर्षि भृगु ने भगवान विष्णु की छाती पर प्रहार किया",
    "title_en": "Maharishi Bhrigu Tests the Trinity (Trimurti Pariksha)",
    "category": "SRIMAD_BHAGAVATAM_10_89",
    "theme": "Devotional / Shastric Canonical: Srimad Bhagavatam 10.89 & Padma Purana",
    "sources": {
        "is_scripture": True,
        "status": "CANONICAL_SHRIMAD_BHAGAVATAM",
        "citation": "Srimad Bhagavatam, Canto 10, Chapter 89, Verses 1-19 (Shuka-Parikshit Samvada); Padma Purana, Uttara Khanda, Adhyaya 255",
        "context": "Bhrigu Muni is deputed by sages performing a sacrifice on the banks of Saraswati to determine who among Brahma, Shiva, and Vishnu possesses supreme Sattva. Brahma flares in anger, Shiva raises his trident in wrath, but Lord Vishnu welcomes Bhrigu's kick with unconditional love, asking if the sage's tender foot was injured by his adamantine chest."
    },
    "moral": "सच्ची महानता शक्ति या पद में नहीं, क्षमा और धैर्य में है।",
    "shots": [
        {
            "shot_id": "01",
            "beat": "The Provocative Kick (Hook)",
            "text": "एक ऋषि ने भगवान विष्णु की छाती पर इतनी जोर से पैर मारा कि माता लक्ष्मी भी हैरान रह गई। लेकिन सबसे आश्चर्यजनक बात यह थी कि भगवान विष्णु को क्रोध नहीं आया। उल्टा वे उस ऋषि के पैर पकड़कर पूछने लगे कि कहीं उन्हें चोट तो नहीं लगी।",
            "environment": "vaikuntha_chamber",
            "characters": ["bhrigu_sage", "lord_vishnu", "mata_lakshmi"]
        },
        {
            "shot_id": "02",
            "beat": "Saraswati River Yajna & The Debate",
            "text": "आखिर उस ऋषि ने ऐसा क्यों किया था और क्यों वो तीनों देवताओं की परीक्षा लेने निकले थे। इस रहस्यमयी घटना की शुरुआत होती है सरस्वती नदी के तट से, जहां कई महान ऋषि एक विशाल यज्ञ कर रहे थे। यज्ञ के दौरान उनके बीच एक प्रश्न उठा कि ब्रह्मा, विष्णु और महादेव में सबसे महान कौन है।",
            "environment": "saraswati_banks_yajna",
            "characters": ["bhrigu_sage", "sages_assembly"]
        },
        {
            "shot_id": "03",
            "beat": "Brahma Trial (Suppressed Wrath)",
            "text": "काफी विचार-विमर्श के बाद उन्होंने इस प्रश्न का उत्तर जानने के लिए महर्षि भृगु को चुना। महर्षि भृगु सबसे पहले अपने पिता भगवान ब्रह्मा के पास पहुंचे। लेकिन उन्होंने जानबूझकर न तो अपने पिता को प्रणाम किया और न ही उनकी स्तुति की।",
            "environment": "brahmaloka_realm",
            "characters": ["bhrigu_sage", "lord_brahma"]
        },
        {
            "shot_id": "04",
            "beat": "Arrival at Kailash (Shiva's Warm Welcome)",
            "text": "यह देखकर ब्रह्मा जी क्रोधित हो गए। हालांकि उन्होंने अपने क्रोध को नियंत्रित कर लिया और भृगु को कोई नुकसान नहीं पहुंचाया। इसके बाद भृगु कैलाश पर्वत पहुंचे जहां भगवान शिव अपने भाई को देखकर प्रसन्न हुए और उन्हें गले लगाने के लिए आगे बढ़े।",
            "environment": "kailash_snow_peaks",
            "characters": ["bhrigu_sage", "lord_shiva"]
        },
        {
            "shot_id": "05",
            "beat": "Shiva Fury & Parvati Restraint",
            "text": "लेकिन भृगु ने उनका आलिंगन स्वीकार करने से इनकार कर दिया और उनका अपमान किया। यह सुनकर महादेव का क्रोध भड़क उठा। उन्होंने अपना त्रिशूल उठाया और भृगु को मारने के लिए आगे बढ़े। लेकिन तभी माता पार्वती ने हस्तक्षेप करके उन्हें शांत किया।",
            "environment": "kailash_snow_peaks",
            "characters": ["bhrigu_sage", "lord_shiva", "mata_parvati"]
        },
        {
            "shot_id": "06",
            "beat": "Vaikuntha Arrival & The Strike",
            "text": "अब भृगु के सामने अंतिम परीक्षा बाकी थी। वे सीधे भगवान विष्णु के धाम वैकुंठ पहुंचे। वहां भगवान विष्णु माता लक्ष्मी की गोद में सिर रखकर विश्राम कर रहे थे। भृगु ने बिना कुछ सोचे समझे भगवान विष्णु की छाती पर अपने पैर से प्रहार कर दिया।",
            "environment": "vaikuntha_chamber",
            "characters": ["bhrigu_sage", "lord_vishnu", "mata_lakshmi"]
        },
        {
            "shot_id": "07",
            "beat": "Lakshmi Shock & Vishnu Humility",
            "text": "यह देखकर माता लक्ष्मी भी आश्चर्यचकित रह गई। लेकिन भगवान विष्णु तुरंत अपने आसन से उठे, भृगु के सामने झुके और उनके पैर पकड़कर बोले कि हे महर्षि, मुझे क्षमा करें। मैं आपके आगमन को पहचान नहीं पाया।",
            "environment": "vaikuntha_chamber",
            "characters": ["bhrigu_sage", "lord_vishnu", "mata_lakshmi"]
        },
        {
            "shot_id": "08",
            "beat": "Tender Care & Bhrigu Tears",
            "text": "आपके कोमल चरणों को मेरी कठोर छाती से चोट तो नहीं लगी। भगवान विष्णु के इस व्यवहार को देखकर भृगु की आंखों में आंसू आ गए। जिस भगवान का उन्होंने इतना बड़ा अपमान किया था, वही भगवान उनकी चिंता कर रहे थे। भृगु भावुक हो गए और कुछ कह नहीं पाए।",
            "environment": "vaikuntha_chamber",
            "characters": ["bhrigu_sage", "lord_vishnu", "mata_lakshmi"]
        },
        {
            "shot_id": "09",
            "beat": "Assembly Consensus",
            "text": "इसके बाद वे वापस ऋषियों की सभा में पहुंचे और अपनी पूरी घटना सुनाई। तब ऋषियों ने भगवान विष्णु को सबसे महान और शांत स्वभाव वाला स्वीकार किया।",
            "environment": "saraswati_banks_yajna",
            "characters": ["bhrigu_sage", "sages_assembly"]
        },
        {
            "shot_id": "10",
            "beat": "Philosophical Moral & CTA",
            "text": "लेकिन इस कहानी में एक और महत्वपूर्ण बात छिपी है। महानता केवल शक्ति या पद से नहीं मापी जाती, बल्कि इस बात से भी मापी जाती है कि अपमान और क्रोध की परिस्थिति में कोई कितना धैर्य रख सकता है। अब आप बताइए, आपके अनुसार सबसे बड़ी शक्ति क्या है, क्रोध या क्षमा? अपना जवाब comment में जरूर लिखिए।",
            "environment": "cosmic_moral_pullback",
            "characters": ["lord_vishnu", "bhrigu_sage"]
        }
    ]
}

def load_env():
    if not ENV_PATH.exists():
        raise FileNotFoundError(f".env file not found at {ENV_PATH}")
    with open(ENV_PATH, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ[k.strip()] = v.strip().strip('"').strip("'")

def get_audio_info(wav_path: Path):
    cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_streams", "-show_format", str(wav_path)
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8")
    data = json.loads(res.stdout)
    duration = float(data.get("format", {}).get("duration", 0))
    stream = data.get("streams", [{}])[0]
    sample_rate = int(stream.get("sample_rate", 0))
    channels = int(stream.get("channels", 0))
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
    prod_dir = PRODUCTIONS_DIR / EP_ID
    render_dir = RENDERS_DIR / EP_ID
    audio_dir = render_dir / "audio"
    prod_dir.mkdir(parents=True, exist_ok=True)
    render_dir.mkdir(parents=True, exist_ok=True)
    audio_dir.mkdir(parents=True, exist_ok=True)

    concat_lines = []
    timeline_shots = []
    all_words = []
    subtitles = []
    current_time_offset = 0.0

    print(f"\n============================================================")
    print(f"SYNTHESIZING ELEVENLABS NARRATION: {EP_ID}")
    print(f"============================================================\n")

    for idx, shot in enumerate(EPISODE_SPEC["shots"]):
        shot_id = shot["shot_id"]
        beat = shot["beat"]
        text = shot["text"].strip()
        wav_path = audio_dir / f"shot_{shot_id}.wav"
        alignment_path = audio_dir / f"shot_{shot_id}_alignment.json"

        print(f"[{idx+1}/10] Synthesizing Shot {shot_id} ({beat})...")

        if not wav_path.exists() or not alignment_path.exists():
            raise SystemExit("EXTERNAL ACTION BLOCKED: independent authorization is unavailable. Cached shot audio and alignment are required.")

        else:
            print(f"  (Loaded cached shot_{shot_id}.wav)")
            with open(alignment_path, "r", encoding="utf-8") as f:
                alignment = json.load(f)

        duration, sr, ch = get_audio_info(wav_path)
        concat_lines.append(f"file '{wav_path.name}'")

        chars = alignment.get("characters", [])
        starts = alignment.get("character_start_times_seconds", [])
        ends = alignment.get("character_end_times_seconds", [])
        words = extract_words(chars, starts, ends)

        for w in words:
            all_words.append({
                "word": w["word"],
                "start": round(current_time_offset + w["start"], 3),
                "end": round(current_time_offset + w["end"], 3),
                "duration": w["duration"],
                "shot_id": shot_id
            })

        start_frame = int(round(current_time_offset * 30.0))
        end_frame = int(round((current_time_offset + duration) * 30.0))

        subtitles.append({
            "id": f"sub_{shot_id}",
            "start_sec": round(current_time_offset, 3),
            "end_sec": round(current_time_offset + duration, 3),
            "start": round(current_time_offset, 3),
            "end": round(current_time_offset + duration, 3),
            "duration_sec": round(duration, 3),
            "text": text
        })

        timeline_shots.append({
            "sceneId": f"bhrigu_scene_{shot_id}",
            "storyBeatId": f"beat_{shot_id}_{beat.lower().replace(' ', '_').replace('(', '').replace(')', '')}",
            "startFrame": start_frame,
            "endFrame": end_frame,
            "rendererId": f"bhrigu_{shot_id}",
            "cameraPreset": "default",
            "environmentId": shot["environment"],
            "characterIds": shot["characters"],
            "narrationText": text,
            "transition": {"type": "cut" if idx == 0 else "crossfade", "durationFrames": 6}
        })

        current_time_offset += duration

    # 1. Concatenate narration wavs
    concat_list = audio_dir / "concat_list.txt"
    with open(concat_list, "w", encoding="utf-8") as f:
        f.write("\n".join(concat_lines) + "\n")

    master_narration = render_dir / "narration_master.wav"
    concat_cmd = [
        "ffmpeg", "-y", "-f", "concat", "-safe", "0",
        "-i", str(concat_list),
        "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "2",
        str(master_narration)
    ]
    subprocess.run(concat_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    total_dur, sr, ch = get_audio_info(master_narration)
    total_frames = int(round(total_dur * 30.0))
    print(f"\n[OK] Master Narration: {master_narration} ({total_dur:.2f}s, {total_frames} frames @ 30fps)")

    # 2. Master Soundtrack with Devotional Drone/Tanpura Ambient Bed
    # Generate warm spiritual drone bed tuned to pitch
    soundtrack_master = render_dir / "soundtrack_master.wav"
    # Create subtle ambient pad with ffmpeg synth
    ambient_filter = (
        f"aevalsrc=sin(138.59*2*PI*t)*0.035+sin(207.65*2*PI*t)*0.025+sin(277.18*2*PI*t)*0.018:d={total_dur}[drone];"
        f"[0:a]volume=1.0[vox];"
        f"[vox][drone]amix=inputs=2:weights=1.0 0.28:duration=first[mixed];"
        f"[mixed]loudnorm=I=-15.5:TP=-1.5:LRA=7[out]"
    )
    ambient_cmd = [
        "ffmpeg", "-y", "-i", str(master_narration),
        "-filter_complex", ambient_filter,
        "-map", "[out]", "-c:a", "pcm_s16le", "-ar", "48000",
        str(soundtrack_master)
    ]
    subprocess.run(ambient_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"[OK] Master Soundtrack: {soundtrack_master} (EBU R128 mastered -15.5 LUFS)")

    # 3. Save voice alignment
    alignment_file = render_dir / "voice_alignment.json"
    with open(alignment_file, "w", encoding="utf-8") as f:
        json.dump({
            "episode_id": EP_ID,
            "total_duration": total_dur,
            "total_frames": total_frames,
            "words": all_words
        }, f, ensure_ascii=False, indent=2)

    # 4. Save production timeline
    production_timeline = {
        "episodeId": EP_ID,
        "fps": 30,
        "totalFrames": total_frames,
        "totalDurationSeconds": total_dur,
        "scenes": timeline_shots,
        "subtitles": subtitles
    }
    with open(render_dir / "production_timeline.json", "w", encoding="utf-8") as f:
        json.dump(production_timeline, f, ensure_ascii=False, indent=2)
    with open(prod_dir / "production_timeline.json", "w", encoding="utf-8") as f:
        json.dump(production_timeline, f, ensure_ascii=False, indent=2)

    # 5. Save subtitles.json and srt
    with open(render_dir / "subtitles.json", "w", encoding="utf-8") as f:
        json.dump(subtitles, f, ensure_ascii=False, indent=2)

    def to_srt_time(sec):
        hrs = int(sec // 3600)
        mins = int((sec % 3600) // 60)
        secs = int(sec % 60)
        ms = int(round((sec - int(sec)) * 1000))
        return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"

    srt_lines = []
    for i, sub in enumerate(subtitles, 1):
        srt_lines.append(str(i))
        srt_lines.append(f"{to_srt_time(sub['start_sec'])} --> {to_srt_time(sub['end_sec'])}")
        srt_lines.append(sub["text"])
        srt_lines.append("")

    with open(render_dir / "subtitles.srt", "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    # 6. Save script, sources, character & prop manifests
    with open(render_dir / "script.json", "w", encoding="utf-8") as f:
        json.dump(EPISODE_SPEC, f, ensure_ascii=False, indent=2)
    with open(prod_dir / "script.json", "w", encoding="utf-8") as f:
        json.dump(EPISODE_SPEC, f, ensure_ascii=False, indent=2)

    sources_md = f"""# Canonical Sources: {EPISODE_SPEC['title_en']}
- **Episode ID:** `{EP_ID}`
- **Theme:** {EPISODE_SPEC['theme']}
- **Status:** {EPISODE_SPEC['sources']['status']}
- **Canonical Citation:** {EPISODE_SPEC['sources']['citation']}
- **Scriptural Context:** {EPISODE_SPEC['sources']['context']}
- **Moral Payoff:** "{EPISODE_SPEC['moral']}"
"""
    with open(render_dir / "sources.md", "w", encoding="utf-8") as f:
        f.write(sources_md)
    with open(prod_dir / "sources.md", "w", encoding="utf-8") as f:
        f.write(sources_md)

    print(f"[OK] Complete production metadata, timelines, and audio generated for {EP_ID}!")

if __name__ == "__main__":
    main()
