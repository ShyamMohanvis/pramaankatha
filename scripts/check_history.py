import json

transcript_path = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5/.system_generated/logs/transcript.jsonl'
with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            d = json.loads(line)
            if d.get('type') == 'USER_INPUT':
                print(f"USER: {d.get('content')}")
            elif d.get('tool_calls'):
                for tc in d['tool_calls']:
                    if tc.get('name') in ['invoke_subagent', 'call_mcp_tool']:
                        print(f"  TOOL: {tc.get('name')}, {tc.get('arguments', {}).get('Role', '')} {tc.get('arguments', {}).get('ToolName', '')}")
        except Exception:
            pass
