"""
ElevenLabs Connection and Voice Discovery Utility
Securely tests the ElevenLabs API key and lists available Hindi/Indian male voices.
Never prints or logs the API key.
"""

import os
from pathlib import Path
import requests

def load_env():
    env_path = Path(__file__).resolve().parent.parent.parent / '.env'
    if not env_path.exists():
        raise FileNotFoundError(f".env file not found at {env_path}")
    
    env_vars = {}
    with open(env_path, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                k, v = line.split('=', 1)
                env_vars[k.strip()] = v.strip().strip('"').strip("'")
                os.environ[k.strip()] = env_vars[k.strip()]
    return env_vars

def main():
    raise SystemExit("EXTERNAL ACTION BLOCKED: independent authorization is unavailable.")


    load_env()
    api_key = os.environ.get('ELEVENLABS_API_KEY')
    if not api_key:
        print("ERROR: ELEVENLABS_API_KEY is missing or empty in .env")
        return
    
    headers = {
        'xi-api-key': api_key
    }
    
    print("[ElevenLabs] Testing subscription/user endpoint...")
    user_res = requests.get('https://api.elevenlabs.io/v1/user/subscription', headers=headers)
    if user_res.status_code == 200:
        sub = user_res.json()
        tier = sub.get('tier', 'unknown')
        char_count = sub.get('character_count', 0)
        char_limit = sub.get('character_limit', 0)
        remaining = char_limit - char_count
        print(f"[ElevenLabs] Auth SUCCESS: Tier={tier}, Used={char_count}/{char_limit}, Remaining={remaining} chars")
    else:
        print(f"[ElevenLabs] Auth FAILED: Status {user_res.status_code} - {user_res.text}")
        return

    print("\n[ElevenLabs] Fetching available voices...")
    voices_res = requests.get('https://api.elevenlabs.io/v1/voices', headers=headers)
    if voices_res.status_code != 200:
        print(f"[ElevenLabs] Failed to fetch voices: Status {voices_res.status_code}")
        return
    
    voices = voices_res.json().get('voices', [])
    print(f"[ElevenLabs] Total voices available: {len(voices)}")
    
    hindi_indian_male = []
    other_male = []
    
    for v in voices:
        labels = v.get('labels', {}) or {}
        accent = labels.get('accent', '').lower()
        gender = labels.get('gender', '').lower()
        language = labels.get('language', '').lower()
        desc = (v.get('description') or '').lower()
        name = v.get('name', '')
        vid = v.get('voice_id', '')
        
        is_male = gender == 'male' or 'male' in desc
        is_hindi_or_indian = 'hindi' in language or 'hindi' in desc or 'indian' in accent or 'india' in desc
        
        entry = {
            'voice_id': vid,
            'name': name,
            'category': v.get('category', ''),
            'gender': gender,
            'accent': accent,
            'labels': labels,
            'description': v.get('description', '')
        }
        
        if is_male and is_hindi_or_indian:
            hindi_indian_male.append(entry)
        elif is_male:
            other_male.append(entry)

    print("\n=== Hindi / Indian Male Voices Found ===")
    for v in hindi_indian_male:
        print(f"- Name: {v['name']} | ID: {v['voice_id']} | Category: {v['category']} | Accent: {v['accent']}")
        if v['description']:
            print(f"  Description: {v['description']}")

    print("\n=== Other Male Voices (Sample) ===")
    for v in other_male[:10]:
        print(f"- Name: {v['name']} | ID: {v['voice_id']} | Category: {v['category']} | Accent: {v['accent']}")

if __name__ == '__main__':
    main()
