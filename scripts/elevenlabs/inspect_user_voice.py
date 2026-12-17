import os
from pathlib import Path
import requests

def load_env():
    env_path = Path("D:/Video maker/reel/.env")
    with open(env_path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ[k.strip()] = v.strip().strip('"').strip("'")

def main():
    raise SystemExit("EXTERNAL ACTION BLOCKED: independent authorization is unavailable.")


    load_env()
    api_key = os.environ.get("ELEVENLABS_API_KEY")
    headers = {"xi-api-key": api_key}
    voice_id = "3OUAuH7CeDSQhCCijs1Y"

    res = requests.get(f"https://api.elevenlabs.io/v1/voices/{voice_id}", headers=headers)
    print("Status:", res.status_code)
    if res.status_code == 200:
        data = res.json()
        print("Voice Name:", data.get("name"))
        print("Category:", data.get("category"))
        print("Labels:", data.get("labels"))
        print("Description:", data.get("description"))
        print("Settings:", data.get("settings"))
        print("High quality base models:", data.get("high_quality_base_model_ids", []))
    else:
        print("Error:", res.text)

if __name__ == "__main__":
    main()
