import re

with open("reel/src/renderer/scenes/daily_scenes/scenes_moon_disappears.ts", "r", encoding="utf-8") as f:
    code = f.read()

# Add lighting imports
code = code.replace(
    "import { SceneSpec } from '../../scene_registry';",
    "import { SceneSpec } from '../../scene_registry';\nimport { drawCinematicVignette, drawAtmosphericParticles } from '../../illustration/lighting';"
)

# Replace the crude stick figure in Beat 1
old_stick_figure = """  // Human Observer Silhouette on Shore
  ctx.save();
  const ox = width * 0.28;
  const oy = height * 0.84;
  ctx.fillStyle = '#060A10';

  // Body
  ctx.beginPath();
  ctx.ellipse(ox, oy - 45, 16, 42, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Head tilted up looking at moon
  ctx.beginPath();
  ctx.arc(ox + 4, oy - 96, 14, 0, Math.PI * 2);
  ctx.fill();

  // Arm pointing up towards moon
  if (progress > 0.15) {
    ctx.strokeStyle = '#060A10';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(ox + 8, oy - 65);
    ctx.lineTo(ox + 42, oy - 105);
    ctx.stroke();
  }
  ctx.restore();

  // Scientific Label
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 36px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('सोचो, चाँद अचानक गायब हो जाए!', width * 0.5, height * 0.12);
  ctx.restore();"""

new_stargazer = """  // Sophisticated Coastal Stargazer & Refractor Telescope Silhouette
  ctx.save();
  const ox = width * 0.26;
  const oy = height * 0.82;
  ctx.fillStyle = '#05080E';
  ctx.strokeStyle = '#05080E';

  // 1. Wooden Tripod Legs
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(ox + 75, oy - 130);
  ctx.lineTo(ox + 35, oy + 10);
  ctx.moveTo(ox + 75, oy - 130);
  ctx.lineTo(ox + 75, oy + 10);
  ctx.moveTo(ox + 75, oy - 130);
  ctx.lineTo(ox + 115, oy + 10);
  ctx.stroke();

  // 2. Brass Telescope Tube angled upward towards Moon
  ctx.save();
  ctx.translate(ox + 75, oy - 132);
  ctx.rotate(-0.52);
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.lineTo(80, 0);
  ctx.stroke();
  // Lens shade
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(55, 0);
  ctx.lineTo(85, 0);
  ctx.stroke();
  // Eyepiece
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.lineTo(-65, 0);
  ctx.stroke();
  ctx.restore();

  // 3. Stargazer Silhouette beside telescope
  ctx.beginPath();
  ctx.moveTo(ox - 10, oy - 145);
  ctx.bezierCurveTo(ox + 10, oy - 148, ox + 32, oy - 145, ox + 42, oy - 135);
  ctx.bezierCurveTo(ox + 46, oy - 95, ox + 38, oy - 55, ox + 45, oy);
  ctx.lineTo(ox - 18, oy);
  ctx.bezierCurveTo(ox - 12, oy - 55, ox - 18, oy - 95, ox - 10, oy - 145);
  ctx.closePath();
  ctx.fill();

  // Head with warm winter beanie tilted up in awe
  ctx.beginPath();
  ctx.arc(ox + 16, oy - 165, 17, 0, Math.PI * 2);
  ctx.fill();

  // Arm resting gently on telescope altitude mount
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(ox + 20, oy - 128);
  ctx.lineTo(ox + 50, oy - 124);
  ctx.lineTo(ox + 68, oy - 134);
  ctx.stroke();
  ctx.restore();"""

code = code.replace(old_stick_figure, new_stargazer)

# For each renderMoonScene function, inject particles & vignette before closing brace
pattern = r"(export function renderMoonScene\d_[A-Za-z0-9_]+\s*\([^)]*\):\s*void\s*\{[\s\S]*?)(\n\})"

def add_fx(match):
    body = match.group(1)
    if "drawAtmosphericParticles" in body:
        return match.group(0)
    fx = "\n  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');\n  drawCinematicVignette(ctx, width, height, 0.45);\n}"
    return body + fx

code = re.sub(pattern, add_fx, code)

with open("reel/src/renderer/scenes/daily_scenes/scenes_moon_disappears.ts", "w", encoding="utf-8") as f:
    f.write(code)

print("Updated scenes_moon_disappears.ts with astronomer and cinematic FX.")
