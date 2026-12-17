import json

transcript_path = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5/.system_generated/logs/transcript.jsonl'
with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            d = json.loads(line)
            if d.get('type') == 'PLANNER_RESPONSE' and '# 🚀 Cross-Platform Series Scheduling Complete' in d.get('content', ''):
                print(d.get('content'))
        except Exception:
            pass
