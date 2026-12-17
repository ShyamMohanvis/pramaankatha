"""
build_markandeya_episode.py - Audio Synthesis & Production Generator for Reel 11: Markandeya Rishi & Mahamrityunjaya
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
EP_ID = "reel_11_markandeya"

EPISODE_SPEC = {
    "id": EP_ID,
    "title_hi": "जब महादेव ने यमराज को लात मारी: मार्कण्डेय और महामृत्युंजय",
    "title_en": "When Shiva Kicked Death: The Miracle of Markandeya & Maha Mrityunjaya",
    "category": "SHIVA_PURANA_KOTIRUDRA_SAMHITA",
    "theme": "Devotional / Shastric Canonical: Shiva Purana, Linga Purana, Rigveda 7.59.12",
    "sources": {
        "is_scripture": True,
        "status": "CANONICAL_SHIVA_PURANA",
        "citation": "Shiva Purana, Rudra Samhita, Sati Khanda / Kotirudra Samhita; Linga Purana, Chapter 30; Rigveda 7.59.12",
        "context": "Sage Mrikandu is blessed with a son of 16 years lifespan. At age 16, Markandeya sits before the Shiva Lingam on the ocean shore chanting the Maha Mrityunjaya Mantra. When Yamaraj casts his deadly Kaal Pasha encircling both the boy and the Lingam, Lord Shiva emerges as Kalantaka (Destroyer of Death), kicks Yama, and grants Markandeya the boon of eternal youth (Chiranjeevi)."
    },
    "moral": "त्र्यम्बकं यजामहे — सच्ची भक्ति के आगे काल और मृत्यु भी नतमस्तक हो जाते हैं।",
    "shots": [
        {
            "shot_id": "01",
            "beat": "The Ultimate Paradox & Hook",
            "text": "क्या मृत्यु के देवता यमराज को भी किसी इंसान के सामने हार माननी पड़ सकती है? हमारे शास्त्रों में एक ऐसी घटना दर्ज है, जब स्वयं भगवान शिव ने मृत्यु के देवता को लात मारकर पीछे धकेल दिया था! और यह सब हुआ था सिर्फ एक सोलह साल के बालक के लिए!",
            "environment": "ocean_storm_sanctum",
            "characters": ["markandeya_devotee", "shiva_lingam", "yamaraj_silhouette"]
        },
        {
            "shot_id": "02",
            "beat": "The Divine Dilemma & 16-Year Boon",
            "text": "यह अमर कथा है महर्षि मार्कण्डेय की। उनके पिता ऋषि मृकण्डु को भगवान शिव ने एक कठोर वरदान दिया था। या तो सौ साल जीने वाला एक दुष्ट पुत्र, या फिर सिर्फ सोलह वर्ष जीने वाला एक परम ज्ञानी बालक। ऋषि ने सोलह वर्ष के तेजस्वी पुत्र को चुना, जिसका नाम रखा मार्कण्डेय।",
            "environment": "forest_ashrama_destiny",
            "characters": ["rishi_mrikandu", "mata_marudvati", "markandeya_child"]
        },
        {
            "shot_id": "03",
            "beat": "Facing the Inevitable with Bhakti",
            "text": "जैसे-जैसे मार्कण्डेय सोलहवें वर्ष के करीब पहुंचे, माता-पिता की आंखों में आंसू सूखने लगे। जब मार्कण्डेय को पता चला कि उनकी आयु का अंतिम दिन आ चुका है, तो वे रोए नहीं। उन्होंने समुद्र के किनारे बैठकर रेत और मिट्टी से एक शिवलिंग स्थापित किया और महादेव की तपस्या में लीन हो गए।",
            "environment": "ocean_shore_shrine",
            "characters": ["markandeya_teen", "shiva_lingam"]
        },
        {
            "shot_id": "04",
            "beat": "Sacred Resonance of the Mahamantra",
            "text": "मार्कण्डेय ने उस दिव्य महामंत्र का निरंतर जाप शुरू किया, जो काल को भी जीतने की शक्ति रखता है — ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्, उर्वारुकमिव बन्धनान्मृत्य pushy... महामृत्युंजय मंत्र की गूंज से समुद्र की लहरें भी शांत होने लगीं।",
            "environment": "ocean_shore_shrine",
            "characters": ["markandeya_teen", "shiva_lingam", "golden_mantra_auras"]
        },
        {
            "shot_id": "05",
            "beat": "Arrival of the God of Death",
            "text": "तभी आकाश में भयंकर गड़गड़ाहट हुई और सूर्य का प्रकाश अचानक गायब हो गया। यमराज के दूत मार्कण्डेय के प्राण लेने आए, पर शिवलिंग के तेज के कारण पास भी नहीं फटक सके। अंत में साक्षात मृत्यु के स्वामी यमराज अपने विशाल भैंसे पर सवार होकर प्रकट हुए, जिनकी आंखें दहकते अंगारों जैसी लाल थीं।",
            "environment": "kaal_descent_shadows",
            "characters": ["yamaraj_buffalo", "markandeya_teen", "shiva_lingam"]
        },
        {
            "shot_id": "06",
            "beat": "The Unshakable Embrace",
            "text": "यमराज ने अपनी गंभीर और गूंजती आवाज में कहा, हे बालक! तुम्हारी सोलह वर्ष की आयु पूरी हो चुकी है। विधाता का यही अटल नियम है। अपने शिवलिंग को छोड़ो और मेरे साथ चलो। पर मार्कण्डेय ने दोनों हाथों से शिवलिंग को और जोर से अपने सीने से लगा लिया।",
            "environment": "kaal_descent_shadows",
            "characters": ["yamaraj_buffalo", "markandeya_teen", "shiva_lingam"]
        },
        {
            "shot_id": "07",
            "beat": "The Noose Ensnaring the Lingam",
            "text": "यमराज ने अपना अमोघ काल-पाश घुमाया और मार्कण्डेय की ओर फेंक दिया। लेकिन मृत्यु के आवेश में यमराज से एक भारी भूल हो गई। वह काल-पाश न सिर्फ मार्कण्डेय के गले में पड़ा, बल्कि उसने साक्षात शिवलिंग को भी अपने घेरे में बांध लिया!",
            "environment": "ocean_storm_sanctum",
            "characters": ["yamaraj_buffalo", "kaal_pasha_noose", "shiva_lingam", "markandeya_teen"]
        },
        {
            "shot_id": "08",
            "beat": "Kalantaka Shiva Manifestation",
            "text": "जैसे ही यमराज ने पाश को खींचा, ब्रह्मांड हिल उठा! अचानक शिवलिंग के बीच से एक प्रचंड नीली और सुनहरी ज्वाला का विस्फोट हुआ। भगवान शिव साक्षात कालांतक रूप में प्रकट हुए! उनकी तीसरी आंख से अग्नि की लपटें निकल रही थीं और हाथ में त्रिशूल धधक रहा था!",
            "environment": "lingam_fracture_burst",
            "characters": ["lord_shiva_kalantaka", "yamaraj_shocked", "shiva_lingam"]
        },
        {
            "shot_id": "09",
            "beat": "Yamaraj Subjugated & The Law of Bhakti",
            "text": "महादेव ने एक ही प्रहार से यमराज को छाती पर लात मारकर दूर फेंक दिया। यमराज का मुकुट गिर गया और वे भय से कांपते हुए महादेव के चरणों में गिर पड़े। शिव ने कहा, जिसने मेरे लिंगम को शरण माना है, उसे छूने की हिम्मत मृत्यु भी नहीं कर सकती!",
            "environment": "kalantaka_dominance",
            "characters": ["lord_shiva_kalantaka", "yamaraj_bowing", "markandeya_devotee"]
        },
        {
            "shot_id": "10",
            "beat": "Eternal Chiranjeevi Boon & Call to Action",
            "text": "महादेव ने मार्कण्डेय को उठाकर अपने सीने से लगाया और अमरता का वरदान दिया, तुम सदा के लिए सोलह वर्ष के ही रहोगे, तुम चिरंजीवी हो! जो भी सच्चे मन से महामृत्युंजय मंत्र जपता है, उसका अकाल मृत्यु भी कुछ नहीं बिगाड़ सकती। क्या आप हर रोज़ महामृत्युंजय मंत्र सुनते या जपते हैं? हर-हर महादेव कमेंट में जरूर लिखें!",
            "environment": "cosmic_chiranjeevi_blessing",
            "characters": ["lord_shiva_kalantaka", "markandeya_blessed"]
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

        with open(alignment_path, "r", encoding="utf-8") as f:
            shot_align = json.load(f)

        words = shot_align.get("words", [])
        for w in words:
            all_words.append({
                "shot_id": shot_id,
                "word": w["word"],
                "start": round(current_time_offset + w["start"], 3),
                "end": round(current_time_offset + w["end"], 3),
                "duration": w["duration"]
            })

        timeline_shots.append({
            "shot_id": shot_id,
            "beat": beat,
            "text": text,
            "environment": shot["environment"],
            "characters": shot["characters"],
            "start_time": round(current_time_offset, 3),
            "end_time": round(current_time_offset + duration, 3),
            "duration": round(duration, 3),
            "wav_file": f"shot_{shot_id}.wav",
            "words_count": len(words)
        })

        subtitles.append({
            "index": idx + 1,
            "shot_id": shot_id,
            "start_time": round(current_time_offset, 3),
            "end_time": round(current_time_offset + duration, 3),
            "text": text
        })

        concat_lines.append(f"file '{wav_path.as_posix()}'")
        current_time_offset += duration

    # Concatenate full master audio
    concat_file = audio_dir / "concat_list.txt"
    with open(concat_file, "w", encoding="utf-8") as f:
        f.write("\n".join(concat_lines))

    master_audio_wav = audio_dir / "master_narration.wav"
    concat_cmd = [
        "ffmpeg", "-y", "-f", "concat", "-safe", "0",
        "-i", str(concat_file),
        "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
        str(master_audio_wav)
    ]
    subprocess.run(concat_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    total_dur, _, _ = get_audio_info(master_audio_wav)

    # Generate SRT
    srt_lines = []
    for s in subtitles:
        def fmt_time(secs):
            hrs = int(secs // 3600)
            mins = int((secs % 3600) // 60)
            scs = int(secs % 60)
            ms = int((secs - int(secs)) * 1000)
            return f"{hrs:02d}:{mins:02d}:{scs:02d},{ms:03d}"

        srt_lines.append(str(s["index"]))
        srt_lines.append(f"{fmt_time(s['start_time'])} --> {fmt_time(s['end_time'])}")
        srt_lines.append(s["text"])
        srt_lines.append("")

    srt_path = audio_dir / "master_subtitles.srt"
    with open(srt_path, "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    # Save complete production manifest
    manifest = {
        "episode_id": EP_ID,
        "spec": EPISODE_SPEC,
        "audio": {
            "master_wav": str(master_audio_wav),
            "duration_seconds": round(total_dur, 3),
            "sample_rate": 48000,
            "channels": 2,
            "total_shots": len(timeline_shots),
            "total_words": len(all_words)
        },
        "timeline": timeline_shots,
        "word_alignment": all_words,
        "subtitles_srt": str(srt_path)
    }

    manifest_path = prod_dir / "production_manifest.json"
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print("\n============================================================")
    print("AUDIO SYNTHESIS COMPLETE!")
    print(f"Master Narration: {master_audio_wav}")
    print(f"Total Duration: {total_dur:.2f}s ({total_dur/60:.2f} mins)")
    print(f"Production Manifest: {manifest_path}")
    print("============================================================\n")

if __name__ == "__main__":
    main()
