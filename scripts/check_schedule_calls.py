import json

transcript_path = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5/.system_generated/logs/transcript.jsonl'
with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            d = json.loads(line)
            content = json.dumps(d)
            if 'studio.youtube.com' in content or 'business.facebook.com' in content or 'wXSydBZbXkE' in content:
                print(f"Step {d.get('step_index')}: type={d.get('type')}, role={d.get('role')}")
                if d.get('tool_calls'):
                    for tc in d['tool_calls']:
                        print("  Tool:", tc.get('name'), str(tc.get('arguments'))[:120])
                if d.get('content'):
                    print("  Content:", d.get('content')[:200])
        except Exception:
            pass
