"""
build_benchmark.py - Bundles entry_benchmark.ts with esbuild and prepares stage.html
"""

import os
import pathlib
import subprocess

REEL_ROOT = pathlib.Path("D:/Video maker/reel")
OUT_DIR = REEL_ROOT / "renders" / "benchmark_hanuman_jambavan"
OUT_DIR.mkdir(parents=True, exist_ok=True)
(OUT_DIR / "poses").mkdir(exist_ok=True)
(OUT_DIR / "frames").mkdir(exist_ok=True)

stage_html = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Hanuman-Jambavan Benchmark Stage</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #07050C;
      width: 1080px;
      height: 1920px;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    #previewCanvas {
      width: 1080px;
      height: 1920px;
      display: block;
      background: #000;
    }
  </style>
</head>
<body>
  <canvas id="previewCanvas" width="1080" height="1920"></canvas>
  <script src="benchmark_bundle.js"></script>
</body>
</html>"""

with open(OUT_DIR / "stage.html", "w", encoding="utf-8") as f:
    f.write(stage_html)

entry_ts = str(REEL_ROOT / "src" / "renderer" / "entry_benchmark.ts")
out_js = str(OUT_DIR / "benchmark_bundle.js")

cmd = ["npx.cmd", "esbuild", entry_ts, "--bundle", f"--outfile={out_js}", "--format=iife", "--target=chrome120"]
print("Running esbuild...")
res = subprocess.run(cmd, capture_output=True, text=True)
print("STDOUT:", res.stdout)
print("STDERR:", res.stderr)
if res.returncode == 0:
    print(f"[OK] Bundled successfully: {os.path.getsize(out_js)} bytes")
else:
    print(f"[ERROR] esbuild failed with returncode {res.returncode}")
    exit(res.returncode)
