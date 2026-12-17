import json
from pathlib import Path

p = Path("D:/Video maker/reel/renders/krishna_sudama_005/production_timeline.json")
data = json.loads(p.read_text(encoding="utf-8"))
for s in data["shots"]:
    print(f"{s['id']} | {s['title']} ({s['duration_sec']}s): {s['narration']}")
