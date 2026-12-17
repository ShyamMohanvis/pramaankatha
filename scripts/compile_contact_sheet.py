from pathlib import Path
from PIL import Image

EP_DIR = Path(r"d:\Video maker\reel\productions\reel_11_markandeya")
kf_dir = EP_DIR / "keyframes"
shots = [f"keyframe_shot_{i:02d}.png" for i in range(1, 11)]
imgs = [Image.open(kf_dir / s) for s in shots]

thumb_w, thumb_h = 360, 640
grid = Image.new("RGB", (thumb_w * 5, thumb_h * 2), (10, 10, 10))
for i, im in enumerate(imgs):
    t = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
    col = i % 5
    row = i // 5
    grid.paste(t, (col * thumb_w, row * thumb_h))

out_path = EP_DIR / "master_contact_sheet.png"
grid.save(out_path, quality=92)
print("Master contact sheet compiled successfully:", out_path)
