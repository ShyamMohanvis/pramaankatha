"""Smoke-test the existing Canvas stage and decode a local media sample."""
import json
from pathlib import Path
import os
import shutil
import subprocess
import tempfile

root = Path(__file__).resolve().parents[1]
node = shutil.which("node")
if not node:
    raise RuntimeError("Node missing")
program = r"""
const path = require('node:path');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
(async () => {
  const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser = await chromium.launch({
    executablePath: fs.existsSync(chrome) ? chrome : undefined,
    args: ['--disable-background-networking', '--disable-component-update', '--disable-accelerated-2d-canvas']
  });
  try {
    const context = await browser.newContext({offline:true, viewport:{width:1080,height:1920}});
    assert.throws(() => require('node:net').connect(443, 'fixture.invalid'), /PK_OFFLINE_NETWORK_DENIED/);
    const negative = await context.newPage();
    let intercepted = false;
    await negative.route('https://fixture.invalid/', route => {
      intercepted = true;
      return route.abort();
    });
    await assert.rejects(negative.goto('https://fixture.invalid/'));
    assert.ok(intercepted);
    await negative.close();
    const page = await context.newPage();
    const blocked = [];
    await page.route(/^https?:/, route => {blocked.push(route.request().url()); return route.abort();});
    await page.goto(pathToFileURL(process.argv[1]).href);
    const evidence = await page.evaluate(() => {
      const canvas = document.querySelector('canvas');
      const id = 'daily01_ramayana_hanuman';
      const time = window.EPISODE_TIMELINES[id];
      const hashPixels = () => {
        const data = canvas.getContext('2d').getImageData(0,0,1080,1920).data;
        let hash = 2166136261, lit = 0;
        for (let i=0;i<data.length;i+=132) {
          hash = Math.imul(hash ^ data[i] ^ (data[i+1]<<8) ^ (data[i+2]<<16), 16777619);
          lit += data[i] + data[i+1] + data[i+2];
        }
        return {hash,lit};
      };
      const frames = [0, 15, 29];
      const before = frames.map(frame => {window.renderDailyFullFrame(id, frame); return hashPixels();});
      window.renderDailyFullFrame(id, frames[0]);
      return {width:canvas.width,height:canvas.height,fps:time.fps,frames,
              samples:before,repeat:hashPixels(),codeOnly:window.verifyCodeOnlyRenderer()};
    });
    assert.equal(evidence.width,1080);
    assert.equal(evidence.height,1920);
    assert.equal(evidence.fps,30);
    assert.ok(evidence.samples.every(s=>s.lit > 0));
    assert.ok(new Set(evidence.samples.map(s=>s.hash)).size > 1);
    assert.deepEqual(evidence.samples[0],evidence.repeat);
    assert.ok(evidence.codeOnly.passed);
    assert.equal(blocked.length,0);
    const canvas = page.locator('canvas');
    for (let frame = 0; frame < 30; frame++) {
      await page.evaluate(frame => window.renderDailyFullFrame('daily01_ramayana_hanuman', frame), frame);
      await canvas.screenshot({path: path.join(process.argv[2], String(frame).padStart(4, '0') + '.png')});
    }
    console.log(JSON.stringify(evidence));
  } finally { await browser.close(); }
})().catch(error=>{ console.error(error.message); process.exitCode=1; });
"""
cached = Path(os.environ["LOCALAPPDATA"]) / "npm-cache/_npx"
installed = sorted(cached.glob("*/node_modules/@esbuild/win32-x64/esbuild.exe"))
esbuild = shutil.which("esbuild") or (str(installed[0]) if installed else None)
if not esbuild:
    raise RuntimeError("Installed esbuild unavailable")
with tempfile.TemporaryDirectory(prefix="pk-renderer-") as temporary:
    stage = Path(temporary) / "stage.html"
    shutil.copyfile(root / "renders/daily_full_episodes/stage.html", stage)
    subprocess.run([esbuild, "src/renderer/entry_daily_full_episodes.ts", "--bundle", "--format=iife",
                    "--platform=browser", f"--outfile={stage.parent / 'daily_full_bundle.js'}"],
                   cwd=root, check=True, timeout=30)
    subprocess.run([node, "--require", str(root / "tools/deny_node_network.cjs"),
                    "-e", program, str(stage), temporary], cwd=root, check=True, timeout=95)
    candidate = stage.parent / "fixture.mp4"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-framerate", "30",
                    "-i", str(stage.parent / "%04d.png"), "-f", "lavfi",
                    "-i", "sine=frequency=440:sample_rate=48000:duration=1",
                    "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-ac", "2", "-t", "1", str(candidate)],
                   check=True, timeout=45)
    probe = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
        "stream=codec_type,width,height,avg_frame_rate,nb_frames,sample_rate,channels:format=duration", "-of", "json", str(candidate)],
        capture_output=True, check=True, timeout=20)
    data = json.loads(probe.stdout)
    video = next(s for s in data["streams"] if s["codec_type"] == "video")
    assert (video["width"], video["height"], video["avg_frame_rate"]) == (1080, 1920, "30/1")
    assert video["nb_frames"] == "30"
    audio = next(s for s in data["streams"] if s["codec_type"] == "audio")
    assert (audio["sample_rate"], audio["channels"]) == ("48000", 2)
    assert float(data["format"]["duration"]) == 1.0
    subprocess.run(["ffmpeg", "-v", "error", "-xerror", "-i", str(candidate),
                    "-map", "0:v:0", "-map", "0:a:0", "-f", "null", "-"],
                   check=True, timeout=30)
    print(json.dumps({"decoded": "fresh offline Canvas fixture", "sample_seconds": 1,
                      "format": data}))
