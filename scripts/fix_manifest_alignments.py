import json
from pathlib import Path

ROOT = Path(r"d:\Video maker\reel")
PROD_MANIFEST = ROOT / "productions" / "reel_11_markandeya" / "production_manifest.json"
AUDIO_DIR = ROOT / "renders" / "reel_11_markandeya" / "audio"

def extract_words(chars, starts, ends):
    words = []
    curr = ""
    ws, we = None, None
    for c, s, e in zip(chars, starts, ends):
        if c.isspace():
            if curr:
                words.append({
                    "word": curr,
                    "start": round(ws, 3),
                    "end": round(we, 3),
                    "duration": round(we - ws, 3)
                })
                curr, ws, we = "", None, None
        else:
            if ws is None: ws = s
            we = e
            curr += c
    if curr:
        words.append({
            "word": curr,
            "start": round(ws, 3),
            "end": round(we, 3),
            "duration": round(we - ws, 3)
        })
    return words

def main():
    with open(PROD_MANIFEST, "r", encoding="utf-8") as f:
        manifest = json.load(f)

    all_words = []
    for s in manifest["timeline"]:
        s_id = s["shot_id"]
        align_path = AUDIO_DIR / f"shot_{s_id}_alignment.json"
        with open(align_path, "r", encoding="utf-8") as f:
            align_data = json.load(f)

        raw = align_data["raw_alignment"]
        chars = raw["characters"]
        starts = raw["character_start_times_seconds"] # ALREADY in seconds!
        ends = raw["character_end_times_seconds"]     # ALREADY in seconds!

        shot_words = extract_words(chars, starts, ends)
        # Save updated alignment
        with open(align_path, "w", encoding="utf-8") as f:
            json.dump({"words": shot_words, "raw_alignment": raw}, f, indent=2, ensure_ascii=False)

        offset = s["start_time"]
        for w in shot_words:
            all_words.append({
                "shot_id": s_id,
                "word": w["word"],
                "start": round(offset + w["start"], 3),
                "end": round(offset + w["end"], 3),
                "duration": w["duration"]
            })
        s["words_count"] = len(shot_words)

    manifest["word_alignment"] = all_words
    manifest["audio"]["total_words"] = len(all_words)

    with open(PROD_MANIFEST, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print(f"Successfully fixed all {len(all_words)} word alignments in production_manifest.json!")
    print(f"Sample words: {all_words[:6]}")

if __name__ == "__main__":
    main()
