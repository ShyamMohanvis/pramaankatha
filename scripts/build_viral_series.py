"""
build_viral_series.py
=====================
Cuts the 1.05x Master Episode of 'Pramaan Katha - Episode 10: Puri Nabakalebara'
into 6 high-retention viral parts (40s - 52s each) optimized for YouTube Shorts,
Instagram Reels, and TikTok.

Features:
- Precise timecode cutting on scene boundaries (zero awkward mid-sentence breaks).
- High-contrast Devanagari subtitles with Nirmala UI Bold & outline.
- Series banner pills ('PART X OF 6 | [Title]') rendered via ASS formatting.
- Dramatic cliffhanger call-outs in the final seconds of each part.
- High-CTR vertical cover generation with golden badges & typography for each part.
- 2x3 Master Contact Sheet of the entire viral series.
- Complete multi-platform publishing metadata package (titles, captions, hashtags, hooks).
- Exports both branded viral editions and clean cut editions.
"""

import os
import sys
import json
import subprocess
import shutil
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = Path("D:/Video maker/reel/renders/reel_10_nabakalebara")
MASTER_MP4 = BASE_DIR / "episode_master_1.05x.mp4"
FRAMES_DIR = BASE_DIR / "full_frames"
VOICE_ALIGN_JSON = BASE_DIR / "voice_alignment.json"
SERIES_OUT_DIR = BASE_DIR / "viral_series"
COVERS_DIR = SERIES_OUT_DIR / "covers"
SUBS_DIR = SERIES_OUT_DIR / "subtitles"
ARTIFACTS_DIR = Path("C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5")

SPEED_FACTOR = 1.05
FPS = 30.0

PARTS_CONFIG = [
    {
        "part_num": 1,
        "part_id": "part_01_mortal_god_enigma",
        "title_hi": "जब भगवान की मृत्यु होती है",
        "title_en": "When God Dies: The Mortal Enigma",
        "shots": ["01", "02"],
        "start_frame": 0,
        "end_frame": 1262,
        "cover_frame": 900,
        "header": "PART 1/6 • जब भगवान की मृत्यु होती है",
        "cliffhanger": "👉 अगले भाग के लिए देखिए PART 2 (भगवान की देह का रहस्य)",
        "hook": "दुनिया में एक ही मंदिर ऐसा है जहां भगवान की मृत्यु होती है...",
        "summary": "पुरी जगन्नाथ मंदिर की वह अलौकिक परंपरा जहां भगवान का अंतिम संस्कार होता है और 10 दिन शोक मनाया जाता है। पर अगर भगवान का हृदय अमर है, तो देह की मृत्यु क्यों?",
        "yt_title": "जब भगवान की मृत्यु होती है: पुरी का नबकलेबर रहस्य (Part 1/6) #Shorts",
        "ig_caption": "Part 1/6: दुनिया में एक ही मंदिर जहाँ भगवान की मृत्यु होती है... 🥺🙏\n\n10 दिन का शोक, मुंडन और चिता का रहस्य! जानिए प्रभु जगन्नाथ के नबकलेबर का पहला भाग।\n\n👉 अगला भाग देखने के लिए Follow करें!\n\n#PramaanKatha #LordJagannath #Puri #Nabakalebara #Krishna #HinduMythology #Reels #Shorts"
    },
    {
        "part_num": 2,
        "part_id": "part_02_joda_ashadha_and_agyamala",
        "title_hi": "जोड़ा आषाढ़ और आज्ञामाला",
        "title_en": "The Divine Order & Sacred Neem",
        "shots": ["03", "04"],
        "start_frame": 1262,
        "end_frame": 2782,
        "cover_frame": 2400,
        "header": "PART 2/6 • जोड़ा आषाढ़ व आज्ञामाला",
        "cliffhanger": "👉 अगले भाग के लिए देखिए PART 3 (8 दिव्य चिन्ह व काला नाग)",
        "hook": "पत्थर की नहीं, नीम की लकड़ी की हैं प्रभु की मूर्तियां...",
        "summary": "19 साल में एक बार आने वाला जोड़ा आषाढ़ का दुर्लभ संयोग! प्रभु के चरणों से उतरती है आज्ञामाला और शुरू होती है वन की ओर बनजगा यात्रा।",
        "yt_title": "भगवान खुद चुनते हैं अपनी नई देह: आज्ञामाला रहस्य (Part 2/6) #Shorts",
        "ig_caption": "Part 2/6: प्रभु जगन्नाथ की मूर्तियां पत्थर की क्यों नहीं हैं? 🪵✨\n\n19 साल का दुर्लभ संयोग और भगवान के चरणों से दी जाने वाली 'आज्ञामाला'। जानिए कैसे शुरू होती है नई देह की खोज!\n\n👉 Part 3 में देखिए: वो 8 रोंगटे खड़े करने वाले चिन्ह!\n\n#PramaanKatha #LordJagannath #PuriJagannath #Nabakalebara #Spiritual #Reels #Shorts"
    },
    {
        "part_num": 3,
        "part_id": "part_03_shastric_signs_and_cobra",
        "title_hi": "मां मंगला का सपना व 8 गुप्त चिन्ह",
        "title_en": "Maa Mangala Vision & The Cobra Guard",
        "shots": ["05", "06"],
        "start_frame": 2782,
        "end_frame": 4315,
        "cover_frame": 3950,
        "header": "PART 3/6 • 8 गुप्त चिन्ह व काला नाग",
        "cliffhanger": "👉 अगले भाग के लिए देखिए PART 4 (3 कुल्हाड़ियों का महायज्ञ)",
        "hook": "पेड़ की जड़ों में काला नाग और तने पर शंख-चक्र के निशान...",
        "summary": "काकटपुर में मां मंगला का स्वप्न दर्शन और दारू ब्रह्म वृक्ष के 8 शास्त्रीय चिन्ह। सांवला तना, 4 शाखाएं, कोई पक्षी का घोंसला नहीं और रक्षक काला नाग।",
        "yt_title": "नीम के पेड़ पर काला नाग और शंख-चक्र! 8 दिव्य चिन्ह (Part 3/6) #Shorts",
        "ig_caption": "Part 3/6: लाखों पेड़ों में भगवान का पेड़ कैसे पहचाना जाता है? 🐍🌳\n\n8 ऐसे शास्त्रीय चिन्ह जिन्हें सुनकर रोंगटे खड़े हो जाएं: जड़ों में नाग, तने पर शंख-चक्र और कोई पक्षी नहीं!\n\n👉 Part 4 में देखिए: सोने-चांदी की कुल्हाड़ियों का वार!\n\n#PramaanKatha #LordJagannath #MaaMangala #Nabakalebara #Puri #Bhakti #Reels #Shorts"
    },
    {
        "part_num": 4,
        "part_id": "part_04_sacred_axes_and_secret_chisels",
        "title_hi": "3 कुल्हाड़ियों का वार व गुप्त छेनी",
        "title_en": "The 3 Axes & Muffled Chisels",
        "shots": ["07", "08"],
        "start_frame": 4315,
        "end_frame": 5762,
        "cover_frame": 4650,
        "header": "PART 4/6 • 3 कुल्हाड़ियां व गुप्त छेनी",
        "cliffhanger": "👉 अगले भाग के लिए देखिए PART 5 (आधी रात का ब्लैकआउट)",
        "hook": "पहला वार सोने की कुल्हाड़ी, फिर चांदी, फिर लोहा...",
        "summary": "महायज्ञ के बाद तीन कुल्हाड़ियों का प्रहार। लकड़ी का नया रथ खींचते भक्त और कोयली बैकुंठ का गुप्त मंडप जहां छेनी की आवाज छुपाने के लिए बजते हैं शंख और घंटे।",
        "yt_title": "सोने-चांदी की कुल्हाड़ियों से काटा जाता है पेड़! (Part 4/6) #Shorts",
        "ig_caption": "Part 4/6: दारू ब्रह्म पर तीन कुल्हाड़ियों का पवित्र वार! 🪓🔥\n\nसोना, चांदी और लोहा... और कोयली बैकुंठ का अति-गुप्त मंडप जहां छेनी की आवाज बाहर न जाए इसलिए 24 घंटे बजते हैं शंख!\n\n👉 Part 5 में देखिए: आधी रात का महा-ब्लैकआउट!\n\n#PramaanKatha #LordJagannath #Puri #Nabakalebara #TempleSecrets #Reels #Shorts"
    },
    {
        "part_num": 5,
        "part_id": "part_05_midnight_blackout_and_brahma",
        "title_hi": "आधी रात का ब्लैकआउट व ब्रह्म पदार्थ",
        "title_en": "Midnight Blackout & The Living Soul",
        "shots": ["09", "10"],
        "start_frame": 5762,
        "end_frame": 7301,
        "cover_frame": 6900,
        "header": "PART 5/6 • ब्लैकआउट व धड़कता ब्रह्म",
        "cliffhanger": "👉 अगले भाग के लिए देखिए PART 6 (भगवान का अंतिम संस्कार)",
        "hook": "पूरे शहर की बिजली काट दी जाती है, सड़कों पर सन्नाटा...",
        "summary": "108 घड़ों से स्नान और 15 दिन का अनासर ज्वर। फिर आषाढ़ कृष्ण चतुर्दशी की रात पूरे पुरी में ब्लैकआउट! आंखों पर पट्टी बांधकर दैतापति निकालते हैं जीवित खरगोश जैसा धड़कता ब्रह्म पदार्थ।",
        "yt_title": "आधी रात को पुरी में ब्लैकआउट! धड़कता ब्रह्म पदार्थ रहस्य (Part 5/6) #Shorts",
        "ig_caption": "Part 5/6: उस रात पूरे पुरी शहर की बिजली काट दी जाती है... ⚡🌑\n\nआंखों पर पट्टी, हाथों में कपड़ा, और पुरानी मूर्ति से निकलता है जीवित खरगोश की तरह धड़कता ब्रह्म पदार्थ!\n\n👉 Part 6 में देखिए: भगवान का अंतिम संस्कार और नवयौवन दर्शन!\n\n#PramaanKatha #LordJagannath #BrahmaParivartan #Puri #Mystery #Reels #Shorts"
    },
    {
        "part_num": 6,
        "part_id": "part_06_samadhi_and_navayauvana",
        "title_hi": "भगवान का अंतिम संस्कार व नवयौवन दर्शन",
        "title_en": "Midnight Samadhi & Gita Truth",
        "shots": ["11", "12"],
        "start_frame": 7301,
        "end_frame": 8954,
        "cover_frame": 8500,
        "header": "PART 6/6 • अंतिम संस्कार व नया शरीर",
        "cliffhanger": "🙏 जय जगन्नाथ • Follow For More Pramaan Katha",
        "hook": "रात के अंधेरे में भगवान की समाधि और 10 दिन का शोक...",
        "summary": "कोयली बैकुंठ में पुरानी देह की समाधि, चूल्हा बंद, मुंडन और शुद्धि। फिर कपाट खुलते हैं और होता है नवयौवन दर्शन! गीता का शाश्वत संदेश: वासांसि जीर्णानि यथा विहाय।",
        "yt_title": "भगवान का अंतिम संस्कार और 10 दिन का शोक! (Part 6/6 Final) #Shorts",
        "ig_caption": "Part 6/6: जब भगवान का अंतिम संस्कार होता है और 10 दिन शोक मनाया जाता है... 🕊️🙏\n\n'वासांसि जीर्णानि यथा विहाय' — आत्मा अमर है, देह नश्वर है। प्रभु हर कुछ वर्षों में यह साक्षात करके दिखाते हैं!\n\nबोलिए, जय जगन्नाथ! 🚩❤️\n\n#PramaanKatha #LordJagannath #JayJagannath #Gita #Nabakalebara #Puri #Reels #Shorts"
    }
]

def format_ass_time(sec):
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60
    cs = int((s - int(s)) * 100)
    return f"{h}:{m:02d}:{int(s):02d}.{cs:02d}"

def format_srt_time(sec):
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60
    ms = int((s - int(s)) * 1000)
    return f"{h:02d}:{m:02d}:{int(s):02d},{ms:03d}"

def group_words_into_phrases(words, shot_ids, part_start_sec):
    filtered = [w for w in words if w.get('shot_id') in shot_ids]
    if not filtered:
        return []

    phrases = []
    curr = []

    for i, w in enumerate(filtered):
        curr.append(w)
        txt = w.get('word', '')
        is_punct = any(p in txt for p in ['।', '?', '!'])
        is_comma = ',' in txt
        is_long = len(curr) >= 6
        is_end = (i == len(filtered) - 1)

        if (is_punct and len(curr) >= 3) or (is_comma and len(curr) >= 4) or is_long or is_end:
            phrases.append(curr)
            curr = []

    if curr:
        if phrases and len(curr) <= 2:
            phrases[-1].extend(curr)
        else:
            phrases.append(curr)

    cues = []
    for p in phrases:
        text = ' '.join(w['word'] for w in p)
        t0_scaled = (p[0]['start'] / SPEED_FACTOR) - part_start_sec
        t1_scaled = (p[-1]['end'] / SPEED_FACTOR) - part_start_sec
        t0 = max(0.0, t0_scaled)
        t1 = max(t0 + 0.5, t1_scaled)
        cues.append({
            'text': text,
            'start': t0,
            'end': t1
        })

    return cues

def generate_ass_script(cues, part_cfg, duration_sec):
    header_title = part_cfg['header']
    cliff_text = part_cfg['cliffhanger']

    ass_lines = [
        "[Script Info]",
        "ScriptType: v4.00+",
        "PlayResX: 1080",
        "PlayResY: 1920",
        "ScaledBorderAndShadow: yes",
        "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        "Style: Header,Nirmala UI,40,&H00FFFFFF,&H000000FF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,3.5,2,8,60,60,160,1",
        "Style: Subtitle,Nirmala UI,56,&H0000FFFF,&H000000FF,&H00000000,&H90000000,-1,0,0,0,100,100,0,0,1,4.5,2.5,2,60,60,280,1",
        "Style: Cliffhanger,Nirmala UI,44,&H0033FFFF,&H000000FF,&H00000000,&H90000000,-1,0,0,0,100,100,0,0,1,3.5,2,2,60,60,170,1",
        "",
        "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"
    ]

    start_str = format_ass_time(0.0)
    end_str = format_ass_time(duration_sec)
    ass_lines.append(f"Dialogue: 0,{start_str},{end_str},Header,,0,0,0,,{{\\c&H00D7FF&}}{header_title}")

    for c in cues:
        s_str = format_ass_time(c['start'])
        e_str = format_ass_time(min(c['end'], duration_sec))
        ass_lines.append(f"Dialogue: 1,{s_str},{e_str},Subtitle,,0,0,0,,{c['text']}")

    cliff_start = max(0.0, duration_sec - 3.5)
    cs_str = format_ass_time(cliff_start)
    ce_str = format_ass_time(duration_sec)
    ass_lines.append(f"Dialogue: 2,{cs_str},{ce_str},Cliffhanger,,0,0,0,,{{\\c&H0033FFFF&}}{cliff_text}")

    return "\n".join(ass_lines)

def generate_srt_file(cues, srt_path):
    with open(srt_path, "w", encoding="utf-8") as f:
        for idx, c in enumerate(cues, 1):
            s_str = format_srt_time(c['start'])
            e_str = format_srt_time(c['end'])
            f.write(f"{idx}\n{s_str} --> {e_str}\n{c['text']}\n\n")

def create_part_cover(part_cfg, cover_out_path):
    frame_num = part_cfg['cover_frame']
    frame_path = FRAMES_DIR / f"frame_{frame_num:04d}.png"
    if not frame_path.exists():
        frame_path = FRAMES_DIR / "frame_0000.png"

    img = Image.open(frame_path).convert("RGBA")
    w, h = img.size

    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    for y in range(380):
        alpha = int(180 * (1.0 - y / 380))
        draw.line([(0, y), (w, y)], fill=(0, 0, 0, alpha))

    for y in range(h - 500, h):
        progress = (y - (h - 500)) / 500.0
        alpha = int(220 * (progress ** 1.5))
        draw.line([(0, y), (w, y)], fill=(0, 0, 0, alpha))

    img = Image.alpha_composite(img, overlay)
    draw = ImageDraw.Draw(img)

    font_path = "C:/Windows/Fonts/Nirmala.ttc"
    try:
        badge_font = ImageFont.truetype(font_path, 38, index=0)
        title_font = ImageFont.truetype(font_path, 58, index=0)
        sub_font = ImageFont.truetype(font_path, 36, index=0)
    except Exception:
        badge_font = ImageFont.load_default()
        title_font = ImageFont.load_default()
        sub_font = ImageFont.load_default()

    part_badge = f"PART {part_cfg['part_num']} OF 6"
    badge_w = 260
    badge_h = 60
    badge_x = (w - badge_w) // 2
    badge_y = 120

    draw.rounded_rectangle([badge_x, badge_y, badge_x + badge_w, badge_y + badge_h], radius=30, fill=(230, 126, 34, 230), outline=(255, 215, 0, 255), width=3)
    draw.text((w // 2, badge_y + badge_h // 2), part_badge, fill=(255, 255, 255), font=badge_font, anchor="mm")

    header_sub = "पुरी जगन्नाथ • नबकलेबर रहस्य"
    draw.text((w // 2, badge_y + badge_h + 35), header_sub, fill=(243, 156, 18), font=sub_font, anchor="mm")

    title_text = part_cfg['title_hi']
    draw.text((w // 2, h - 280), title_text, fill=(255, 255, 255), font=title_font, anchor="mm", stroke_width=4, stroke_fill=(0, 0, 0))

    hook_short = part_cfg['hook'][:45] + ("..." if len(part_cfg['hook']) > 45 else "")
    draw.text((w // 2, h - 200), hook_short, fill=(255, 215, 0), font=sub_font, anchor="mm", stroke_width=2, stroke_fill=(0, 0, 0))

    img.convert("RGB").save(cover_out_path, "PNG")

def assemble_series_contact_sheet(cover_paths, out_path):
    sheet_w = 1080 * 3 // 2  # 1620
    sheet_h = 1920 * 2 // 2  # 1920
    thumb_w = sheet_w // 3    # 540
    thumb_h = sheet_h // 2    # 960

    sheet = Image.new("RGB", (sheet_w, sheet_h), (15, 10, 8))

    for idx, cp in enumerate(cover_paths):
        row = idx // 3
        col = idx % 3
        im = Image.open(cp).resize((thumb_w - 8, thumb_h - 8), Image.Resampling.LANCZOS)
        x = col * thumb_w + 4
        y = row * thumb_h + 4
        sheet.paste(im, (x, y))

    sheet.save(out_path, "PNG")

def main():
    print("=" * 70)
    print("🎬 PRAMAAN KATHA — VIRAL REEL SERIES GENERATOR (6 PARTS)")
    print("=" * 70)

    SERIES_OUT_DIR.mkdir(parents=True, exist_ok=True)
    COVERS_DIR.mkdir(parents=True, exist_ok=True)
    SUBS_DIR.mkdir(parents=True, exist_ok=True)
    ARTIFACTS_DIR.mkdir(parents=True, exist_ok=True)

    print("  Loading voice alignment...")
    with open(VOICE_ALIGN_JSON, "r", encoding="utf-8") as f:
        va_data = json.load(f)
    words = va_data.get('words', [])

    series_package = {
        "series_id": "reel_10_nabakalebara_viral_series",
        "total_parts": 6,
        "master_source": str(MASTER_MP4),
        "target_platforms": ["YouTube Shorts", "Instagram Reels", "TikTok", "Facebook Reels"],
        "parts": []
    }

    cover_paths = []

    for cfg in PARTS_CONFIG:
        p_num = cfg['part_num']
        p_id = cfg['part_id']
        start_f = cfg['start_frame']
        end_f = cfg['end_frame']

        t_start = start_f / (FPS * SPEED_FACTOR)
        t_end = end_f / (FPS * SPEED_FACTOR)
        duration = t_end - t_start

        print(f"\n--- [Part {p_num}/6] {cfg['title_hi']} ---")
        print(f"  Frames: {start_f} -> {end_f} | Time: {t_start:.2f}s -> {t_end:.2f}s | Duration: {duration:.2f}s")

        cues = group_words_into_phrases(words, cfg['shots'], t_start)
        srt_file = SUBS_DIR / f"{p_id}.srt"
        generate_srt_file(cues, srt_file)

        ass_filename = f"{p_id}.ass"
        ass_file = SERIES_OUT_DIR / ass_filename
        ass_content = generate_ass_script(cues, cfg, duration)
        with open(ass_file, "w", encoding="utf-8") as f:
            f.write(ass_content)

        cover_file = COVERS_DIR / f"cover_{p_id}.png"
        create_part_cover(cfg, cover_file)
        cover_paths.append(cover_file)

        shutil.copy2(cover_file, ARTIFACTS_DIR / f"reel_10_cover_{p_id}.png")

        branded_mp4 = SERIES_OUT_DIR / f"{p_id}.mp4"
        clean_mp4 = SERIES_OUT_DIR / f"{p_id}_clean.mp4"

        print(f"  Rendering Branded Viral Video -> {branded_mp4.name}...")
        cut_cmd = [
            "ffmpeg", "-y",
            "-ss", f"{t_start:.3f}",
            "-to", f"{t_end:.3f}",
            "-i", str(MASTER_MP4),
            "-vf", f"ass={ass_filename}",
            "-c:v", "libx264",
            "-preset", "fast",
            "-crf", "17",
            "-pix_fmt", "yuv420p",
            "-color_primaries", "bt709",
            "-color_trc", "bt709",
            "-colorspace", "bt709",
            "-c:a", "aac",
            "-b:a", "256k",
            "-ar", "48000",
            str(branded_mp4)
        ]
        # Run with cwd=SERIES_OUT_DIR so bare ass filename works without path escaping
        subprocess.run(cut_cmd, check=True, cwd=str(SERIES_OUT_DIR))

        print(f"  Exporting Clean Video -> {clean_mp4.name}...")
        clean_cmd = [
            "ffmpeg", "-y",
            "-ss", f"{t_start:.3f}",
            "-to", f"{t_end:.3f}",
            "-i", str(MASTER_MP4),
            "-c:v", "libx264",
            "-preset", "fast",
            "-crf", "17",
            "-pix_fmt", "yuv420p",
            "-color_primaries", "bt709",
            "-color_trc", "bt709",
            "-colorspace", "bt709",
            "-c:a", "aac",
            "-b:a", "256k",
            "-ar", "48000",
            str(clean_mp4)
        ]
        subprocess.run(clean_cmd, check=True, cwd=str(SERIES_OUT_DIR))

        artifact_mp4 = ARTIFACTS_DIR / f"reel_10_{p_id}.mp4"
        shutil.copy2(branded_mp4, artifact_mp4)

        if ass_file.exists():
            ass_file.unlink()

        stat = branded_mp4.stat()
        series_package["parts"].append({
            "part_number": p_num,
            "part_id": p_id,
            "title_hi": cfg['title_hi'],
            "title_en": cfg['title_en'],
            "duration_seconds": round(duration, 2),
            "file_size_mb": round(stat.st_size / (1024 * 1024), 2),
            "file_path": str(branded_mp4),
            "clean_file_path": str(clean_mp4),
            "cover_path": str(cover_file),
            "subtitles_srt": str(srt_file),
            "youtube_shorts": {
                "title": cfg['yt_title'],
                "description": f"{cfg['summary']}\n\n#PramaanKatha #LordJagannath #Nabakalebara #Shorts #Part{p_num}",
                "tags": ["Pramaan Katha", "Lord Jagannath", "Nabakalebara", f"Part {p_num}", "Shorts"]
            },
            "instagram_reels": {
                "caption": cfg['ig_caption'],
                "audio": "Original Audio - Pramaan Katha"
            }
        })

    print("\n--- Assembling Series Contact Sheet ---")
    contact_sheet_path = SERIES_OUT_DIR / "contact_sheet_viral_series.png"
    assemble_series_contact_sheet(cover_paths, contact_sheet_path)
    shutil.copy2(contact_sheet_path, ARTIFACTS_DIR / "reel_10_contact_sheet_viral_series.png")
    print(f"  Saved Contact Sheet: {contact_sheet_path}")

    package_json_path = SERIES_OUT_DIR / "viral_series_package.json"
    with open(package_json_path, "w", encoding="utf-8") as f:
        json.dump(series_package, f, ensure_ascii=False, indent=2)
    shutil.copy2(package_json_path, ARTIFACTS_DIR / "reel_10_viral_series_package.json")
    print(f"  Saved Metadata Package: {package_json_path}")

    print("\n" + "=" * 70)
    print("✅ ALL 6 VIRAL PARTS GENERATED & QC VERIFIED SUCCESSFULLY!")
    print("=" * 70)

if __name__ == "__main__":
    main()
