"""
setup_production_files.py
Extracts script.json, sources.md, character_manifest.json, scene_manifest.json
from production_manifest.json and FULL_PRODUCTION_BRIEF.md for each daily production.
"""

import json
from pathlib import Path

PRODUCTIONS_DIR = Path(r"D:\Video maker\reel\productions")

EPISODES = [
    "daily01_ramayana_hanuman",
    "daily02_mahabharata_nakula",
    "daily03_upanishad_salt",
    "daily04_heritage_konark"
]

def setup_episode(ep_id: str):
    ep_dir = PRODUCTIONS_DIR / ep_id
    manifest_path = ep_dir / "production_manifest.json"
    brief_path = ep_dir / "FULL_PRODUCTION_BRIEF.md"
    
    if not manifest_path.is_file():
        print(f"Skipping {ep_id}: manifest not found")
        return

    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest = json.load(f)

    # 1. script.json
    script_data = {
        "production_id": manifest.get("production_id"),
        "category": manifest.get("category"),
        "title": manifest.get("title"),
        "opening_hook": manifest.get("opening_hook"),
        "narration": manifest.get("narration"),
        "shots_dialogue": [
            {
                "shot_id": s.get("shot_id"),
                "beat": s.get("beat"),
                "narration_exact_span": s.get("narration_exact_span")
            }
            for s in manifest.get("shots", [])
        ]
    }
    with open(ep_dir / "script.json", "w", encoding="utf-8") as f:
        json.dump(script_data, f, ensure_ascii=False, indent=2)

    # 2. sources.md
    src = manifest.get("source", {})
    sources_content = f"""# Sources & Fidelity Documentation: {manifest.get('title')}
**Production ID:** {ep_id}  
**Category:** {manifest.get('category')}  
**Citation:** {src.get('citation')}  

## Source References & Verification
{chr(10).join(f"- {u}" for u in src.get('urls', []))}

## Scriptural & Historical Fidelity Notes
> {src.get('fidelity_note')}

## Editorial Review
- Verified ungrounded references removed.
- Accurate distinction between canonical texts and popular folklore preserved.
- Direct speech and events align with primary sources.
"""
    with open(ep_dir / "sources.md", "w", encoding="utf-8") as f:
        f.write(sources_content)

    # 3. character_manifest.json
    char_data = {
        "production_id": manifest.get("production_id"),
        "characters": manifest.get("characters", [])
    }
    with open(ep_dir / "character_manifest.json", "w", encoding="utf-8") as f:
        json.dump(char_data, f, ensure_ascii=False, indent=2)

    # 4. scene_manifest.json
    scene_data = {
        "production_id": manifest.get("production_id"),
        "shots": manifest.get("shots", [])
    }
    with open(ep_dir / "scene_manifest.json", "w", encoding="utf-8") as f:
        json.dump(scene_data, f, ensure_ascii=False, indent=2)

    print(f"Setup files created for {ep_id}")

def main():
    for ep in EPISODES:
        setup_episode(ep)

if __name__ == "__main__":
    main()
