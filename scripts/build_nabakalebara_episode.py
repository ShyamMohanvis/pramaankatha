"""
build_nabakalebara_episode.py - Audio Synthesis & Production Manifest Generator for Reel 10: Nabakalebara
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
EP_ID = "reel_10_nabakalebara"

EPISODE_SPEC = {
    "id": EP_ID,
    "title_hi": "पुरी जगन्नाथ नबकलेबर: जब भगवान की मृत्यु होती है",
    "title_en": "Nabakalebara: When God Dies in Puri Jagannath Temple",
    "category": "SKANDA_PURANA_UTKALA_KHANDA",
    "theme": "Sacred Mythological & Ritual Canon: Skanda Purana, Brahma Purana, Madala Panji, Bhagavad Gita 2.22",
    "sources": {
        "is_scripture": True,
        "status": "CANONICAL_PURANIC_TRADITION",
        "citation": "Skanda Purana, Utkala Khanda; Brahma Purana; Madala Panji (Puri Jagannath Temple Chronicle); Srimad Bhagavad Gita 2.22",
        "context": "The ancient ritual of Nabakalebara occurring during double Ashadha (Adhika Masa), where Lord Jagannath, Balabhadra, Subhadra, and Sudarshana leave their old neem wood bodies. The sacred search for the Daru Brahma tree bearing 8 shastric signs, guarded by a live cobra, secret midnight transfer of the pulsating Brahma Padartha during total blackout, burial in Koili Baikuntha, and 10 days of mourning observed by Daitapati servitors."
    },
    "moral": "वासांसि जीर्णानि यथा विहाय — देह नश्वर है, काष्ठ नश्वर है, पर ब्रह्म अमर और सनातन है।",
    "shots": [
        {
            "shot_id": "01",
            "beat": "The Mortal Enigma & Hook",
            "text": "दुनिया में करोड़ों मंदिर हैं, पर पूरी पृथ्वी पर सिर्फ एक ही मंदिर ऐसा है जहां भगवान की मृत्यु होती है, जहां उनका अंतिम संस्कार होता है और जहां उनके सेवक अपने सिर मुंडवा कर दस दिन तक शोक मनाते हैं। बिल्कुल वैसे ही जैसे घर का कोई अपना चला गया हो। वह मंदिर है पुरी का जगन्नाथ मंदिर और उस रहस्यमय परंपरा का नाम है नबकलेबर।",
            "environment": "garbhagriha_shadows",
            "characters": ["lord_jagannath", "mourning_daitapati"]
        },
        {
            "shot_id": "02",
            "beat": "The Immortal Heart vs Mortal Body",
            "text": "पिछली कथा में हमने जाना था कि प्रभु जगन्नाथ के सीने में श्रीकृष्ण का हृदय है। वह हृदय जो चिता में नहीं जला। पर आज का सवाल उससे भी गहरा है। अगर भगवान का हृदय अमर है तो उनकी देह की मृत्यु क्यों होती है? और जब होती है तो उस रात पुरी में क्या होता है?",
            "environment": "ratnavedi_sanctum",
            "characters": ["lord_jagannath", "krishna_cosmic_heart"]
        },
        {
            "shot_id": "03",
            "beat": "The Rule of Neem Wood & Joda Ashadha",
            "text": "प्रभु जगन्नाथ, बलभद्र और देवी सुभद्रा की मूर्तियां पत्थर की नहीं, नीम की लकड़ी की हैं और लकड़ी हमेशा नहीं रहती। इसलिए एक खास वर्ष में जब पंचांग में आषाढ़ का महीना दो बार आता है, जिसे जोड़ा आषाढ़ कहते हैं, तब प्रभु पुरानी देह छोड़कर नई देह धारण करते हैं। ऐसा संयोग कभी आठ साल में आता है, कभी बारह में, कभी उन्नीस में।",
            "environment": "ratnavedi_sanctum",
            "characters": ["lord_jagannath", "lord_balabhadra", "devi_subhadra", "sudarshana"]
        },
        {
            "shot_id": "04",
            "beat": "Agyamala & Banajaga Yatra",
            "text": "पर नई देह बनाने के लिए कोई भी पेड़ नहीं चलेगा। वो पेड़ प्रभु खुद चुनते हैं। चैत्र के महीने में शुक्ल पक्ष की दशमी को मंदिर में एक खास घड़ी आती है। प्रभु के चरणों से एक माला उतारी जाती है। इसे कहते हैं आज्ञामाला, भगवान की आज्ञा। यह माला उन सेवकों को दी जाती है जो अब एक लंबी यात्रा पर निकलने वाले हैं। इस यात्रा का नाम है बनजगा यात्रा।",
            "environment": "singhadwara_puri",
            "characters": ["lord_jagannath", "daitapati_barefoot"]
        },
        {
            "shot_id": "05",
            "beat": "Kin of God & Maa Mangala Dream",
            "text": "इस यात्रा की अगुवाई करते हैं दैतापति सेवक, सबर वंश के विश्वावसु और ब्राह्मण विद्यापति के वंशज। पुरी में उन्हें प्रभु का परिवार माना जाता है, भगवान के रिश्तेदार। नंगे पैर, सादा वस्त्र, हाथ में आज्ञामाला लिए वे पहले जाते हैं काकटपुर। वहां मां मंगला के चरणों में प्रार्थना करते हैं और एक रात मां मंगला उनके सपने में आकर बता देती हैं कि प्रभु का पेड़ किस गांव में छिपा है।",
            "environment": "kakatpur_mangala_shrine",
            "characters": ["daitapati_praying", "maa_mangala_vision"]
        },
        {
            "shot_id": "06",
            "beat": "8 Shastric Signs & The Cobra Guard",
            "text": "अब शुरू होती है असली खोज। पेड़ नीम का होना चाहिए, तना श्रीकृष्ण के रंग जैसा गहरा सांवला हो, चार मुख्य शाखाएं हों, और तने पर शंख और चक्र के प्राकृतिक निशान हों। पास में नदी, श्मशान, शिव मंदिर हो और जड़ों के पास बांबी में एक काला नाग रहता हो जो पेड़ की रक्षा करे। उस पेड़ पर कभी किसी पक्षी का घोंसला ना हो।",
            "environment": "sacred_prachi_grove",
            "characters": ["daru_brahma_tree", "hooded_black_cobra", "daitapati_searchers"]
        },
        {
            "shot_id": "07",
            "beat": "The 3 Axes Strike & Chariot of Faith",
            "text": "जैसे ही पेड़ मिल जाता है, वह पेड़ अब दारू ब्रह्म कहलाता है। उसके नीचे कई दिन तक महायज्ञ होता है। फिर आता है पहला वार। पेड़ पर पहला वार सोने की कुल्हाड़ी से होता है, फिर चांदी की कुल्हाड़ी से और सबसे आखिर में लोहे की कुल्हाड़ी से। एक नई लकड़ी की गाड़ी बनती है और भक्त खुद रस्सी खींचकर उसे भजन-कीर्तन के साथ पुरी लाते हैं।",
            "environment": "sacred_grove_yajna",
            "characters": ["daru_tree_axes", "devotees_pulling_cart"]
        },
        {
            "shot_id": "08",
            "beat": "Koili Baikuntha & Muffled Chisels",
            "text": "पुरी में मंदिर के अंदर एक शांत जगह है, कोयली बैकुंठ। वहीं एक गुप्त मंडप में विश्वकर्मा वंश के कारीगर नई मूर्तियां बनाते हैं। मंडप के अंदर किसी को जाने की अनुमति नहीं होती और बाहर घंटे और शंख लगातार बजते रहते हैं ताकि छेनी की आवाज किसी के कानों तक ना पहुंचे। ठक, ठक, ठक। उस आवाज को कोई नहीं सुन पाता।",
            "environment": "koili_baikuntha_mandap",
            "characters": ["sealed_mandap_door", "vishwakarma_artisans", "ringing_temple_bells"]
        },
        {
            "shot_id": "09",
            "beat": "Snana Purnima & Anasara Divine Fever",
            "text": "इसी बीच स्नान पूर्णिमा के दिन प्रभु को एक सौ आठ घड़ों के जल से नहलाया जाता है और प्रभु को बुखार आ जाता है। पंद्रह दिन तक मंदिर के दरवाजे बंद हो जाते हैं, इसे कहते हैं अनासर। इस समय प्रभु की सेवा सिर्फ दैतापति करते हैं जैसे बीमार पिता की सेवा हो। पर नबकलेबर के वर्ष में यह बीमारी साधारण नहीं होती, इस बार प्रभु देह त्यागने वाले हैं।",
            "environment": "snana_bedi_temple",
            "characters": ["lord_jagannath_bathing", "closed_anasara_doors"]
        },
        {
            "shot_id": "10",
            "beat": "Midnight Blackout & Brahma Parivartan",
            "text": "आषाढ़ की कृष्ण चतुर्दशी की रात पूरे पुरी की बिजली काट दी जाती है। सड़कों पर सन्नाटा, मंदिर पर पहरा। सिर्फ चार सबसे वरिष्ठ दैतापति आंखों पर मोटी पट्टी और हाथों पर कई परतें लपेटकर गर्भगृह जाते हैं। वे कांपते हाथों से पुरानी मूर्ति से ब्रह्म पदार्थ निकालकर नई मूर्ति में स्थापित करते हैं। छूने वाले कहते हैं कि हाथों में लगा जैसे कोई जीवित खरगोश उछल रहा हो।",
            "environment": "midnight_blackout_sanctum",
            "characters": ["blindfolded_daitapati", "pulsating_brahma_padartha"]
        },
        {
            "shot_id": "11",
            "beat": "Midnight Samadhi & 10 Days Mourning",
            "text": "अब पुरानी देह खाली है, प्रभु चले गए। रात के अंधेरे में ही पुरानी मूर्तियों को कोयली बैकुंठ में गहरा गड्ढा खोदकर समाधि दे दी जाती है, उनका अंतिम संस्कार। अगली सुबह दैतापति सेवक शोक में डूब जाते हैं। दस दिन तक घरों में चूल्हा नहीं जलता। न उत्सव, न श्रृंगार। उनके लिए यह पिता की मृत्यु है। दस दिन बाद वे सिर मुंडवाकर शुद्धि करते हैं।",
            "environment": "koili_baikuntha_gravesite",
            "characters": ["old_deities_samadhi", "shaved_daitapati_mourning"]
        },
        {
            "shot_id": "12",
            "beat": "Navayauvana Darshan & Gita Eternal Truth",
            "text": "पंद्रह दिन पूरे होते हैं, कपाट खुलते हैं और भक्तों के सामने आते हैं नए प्रभु जगन्नाथ, नवयौवन दर्शन! गीता में श्रीकृष्ण ने कहा था: वासांसि जीर्णानि यथा विहाय, जैसे मनुष्य पुराने वस्त्र बदलकर नए पहनता है, वैसे आत्मा नया शरीर लेती है। पुरी में प्रभु हर कुछ साल में यही साक्षात करके दिखाते हैं। देह बदलती है, पर अंदर का ब्रह्म कभी नहीं मरता। बोलिए, जय जगन्नाथ!",
            "environment": "navayauvana_chariot_cosmic",
            "characters": ["radiant_new_jagannath", "chariot_nandighosha", "krishna_kurukshetra_vision"]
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

        print(f"[{idx+1}/12] Synthesizing Shot {shot_id} ({beat})...")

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
            "sceneId": f"nabakalebara_scene_{shot_id}",
            "storyBeatId": f"beat_{shot_id}_{beat.lower().replace(' ', '_').replace('(', '').replace(')', '').replace('&', 'and')}",
            "startFrame": start_frame,
            "endFrame": end_frame,
            "rendererId": f"nabakalebara_{shot_id}",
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

    # 2. Master Soundtrack with Devotional Drone/Tanpura Ambient Bed & EBU R128 mastering
    soundtrack_master = render_dir / "soundtrack_master.wav"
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
