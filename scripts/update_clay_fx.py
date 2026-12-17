import re

with open("reel/src/renderer/scenes/daily_scenes/scenes_clay_elephant.ts", "r", encoding="utf-8") as f:
    code = f.read()

# Make sure imports are present
if "drawCinematicVignette" not in code:
    code = code.replace(
        "import { drawClayElephant } from '../../props/daily_props/clay_elephant';",
        "import { drawClayElephant } from '../../props/daily_props/clay_elephant';\nimport { drawCinematicVignette, drawAtmosphericParticles } from '../../illustration/lighting';"
    )

# For each renderClayElephantScene function, inject before the closing brace
pattern = r"(export function renderClayElephantScene\d_[A-Za-z0-9_]+\s*\([^)]*\):\s*void\s*\{[\s\S]*?)(\n\})"

def add_fx(match):
    body = match.group(1)
    if "drawAtmosphericParticles" in body:
        return match.group(0)
    fx = "\n  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'workshop_dust');\n  drawCinematicVignette(ctx, width, height, 0.42);\n}"
    return body + fx

code = re.sub(pattern, add_fx, code)

with open("reel/src/renderer/scenes/daily_scenes/scenes_clay_elephant.ts", "w", encoding="utf-8") as f:
    f.write(code)

print("Updated scenes_clay_elephant.ts with FX.")
