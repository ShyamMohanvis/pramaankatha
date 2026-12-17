import json

transcript_path = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5/.system_generated/logs/transcript.jsonl'
with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            d = json.loads(line)
            if '2026-11-22T16:29' <= d.get('created_at', '') <= '2026-11-22T16:44':
                if d.get('tool_calls'):
                    for tc in d['tool_calls']:
                        print(f"[{d.get('created_at')}] Name: {tc.get('name')}, Args keys: {list(tc.get('arguments', {}).keys())}")
                        if 'call_mcp_tool' in tc.get('name', ''):
                            print("  Server:", tc.get('arguments', {}).get('ServerName'), "Tool:", tc.get('arguments', {}).get('ToolName'))
                            print("  Arguments:", str(tc.get('arguments', {}).get('Arguments'))[:120])
        except Exception:
            pass
