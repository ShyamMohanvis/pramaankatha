import json

transcript_path = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5/.system_generated/logs/transcript.jsonl'
found = False
with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            d = json.loads(line)
            if d.get('type') == 'USER_INPUT' and 'on instgram and others' in d.get('content', ''):
                found = True
                print("FOUND TARGET USER INPUT")
                continue
            if found:
                if d.get('type') == 'USER_INPUT':
                    print("NEXT USER INPUT REACHED:", d.get('content')[:60])
                    break
                if d.get('tool_calls'):
                    for tc in d['tool_calls']:
                        print(f"TOOL: {tc.get('name')}, Server: {tc.get('arguments', {}).get('ServerName')}, Tool: {tc.get('arguments', {}).get('ToolName')}")
                        if 'navigate' in str(tc) or 'click' in str(tc) or 'tabs' in str(tc):
                            print("  ARGS:", str(tc.get('arguments'))[:140])
                if d.get('content') and not d.get('tool_calls'):
                    print("AGENT CONTENT:", d.get('content')[:160])
        except Exception as e:
            print("Error:", e)
