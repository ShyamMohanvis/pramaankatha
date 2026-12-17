/**
 * scripts/pk_render_worker.mjs
 * Streams Canvas 2D frames from headless Chromium directly to FFmpeg stdin (zero frame disk I/O).
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (k.startsWith('--')) {
      const key = k.slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      args[key] = val;
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv);
  const stagePath = path.resolve(args.stage);
  const outMp4 = path.resolve(args.out);
  const episodeId = args.episode || '';
  const sceneIdx = Number(args['scene-idx'] ?? 0);
  const fps = Number(args.fps ?? 30);
  const frames = Number(args.frames ?? 240);
  const width = Number(args.width ?? 1080);
  const height = Number(args.height ?? 1920);
  const browserPath = args.browser || process.env.CHROME_PATH || undefined;

  fs.mkdirSync(path.dirname(outMp4), { recursive: true });
  const tmpMp4 = `${outMp4}.tmp.${process.pid}.mp4`;

  const launchOpts = {
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  };
  if (browserPath && fs.existsSync(browserPath)) {
    launchOpts.executablePath = browserPath;
  }

  const t0 = Date.now();
  const browser = await chromium.launch(launchOpts);
  let failedFrames = 0;

  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    const stageUrl = 'file://' + stagePath.replace(/\\/g, '/');
    await page.goto(stageUrl, { waitUntil: 'load' });
    await page.waitForFunction(() => typeof window.renderSceneFrame === 'function' || typeof window.renderEpisodeScene === 'function');

    const ffArgs = [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'png',
      '-r', String(fps),
      '-i', '-',
      ...(width !== 1080 || height !== 1920 ? ['-vf', `scale=${width}:${height}`] : []),
      '-c:v', 'libx264',
      '-preset', 'fast',
      '-crf', '20',
      '-pix_fmt', 'yuv420p',
      '-colorspace', 'bt709',
      '-color_primaries', 'bt709',
      '-color_trc', 'bt709',
      '-movflags', '+faststart',
      tmpMp4,
    ];

    const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'pipe', 'pipe'] });
    let ffErr = '';
    ff.stderr.on('data', (d) => { ffErr += d.toString(); });

    const ffDone = new Promise((resolve, reject) => {
      ff.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`ffmpeg exited ${code}: ${ffErr.slice(-500)}`));
      });
      ff.on('error', reject);
    });

    const canvasEl = await page.$('#previewCanvas');
    if (!canvasEl) throw new Error('Missing #previewCanvas');

    for (let f = 0; f < frames; f++) {
      try {
        await page.evaluate(
          ({ epId, sIdx, frameIdx, frameRate }) => {
            if (epId && typeof window.renderEpisodeScene === 'function') {
              window.renderEpisodeScene(epId, sIdx, frameIdx, frameRate);
            } else {
              window.renderSceneFrame(sIdx, frameIdx, frameRate);
            }
          },
          { epId: episodeId, sIdx: sceneIdx, frameIdx: f, frameRate: fps }
        );
        const buf = await canvasEl.screenshot({ type: 'png' });
        if (!ff.stdin.write(buf)) {
          await new Promise((r) => ff.stdin.once('drain', r));
        }
      } catch (err) {
        failedFrames++;
        throw err;
      }
    }

    ff.stdin.end();
    await ffDone;

    const codeOnly = await page.evaluate(() => window.verifyCodeOnlyRenderer());
    if (!codeOnly.passed) {
      throw new Error(`Code-only assertion failed: ${JSON.stringify(codeOnly)}`);
    }

    fs.renameSync(tmpMp4, outMp4);
    const elapsedS = (Date.now() - t0) / 1000;
    const mem = process.memoryUsage();
    let treeRssMb = mem.rss / (1024 * 1024);
    try {
      if (process.platform === 'linux' && fs.existsSync('/proc')) {
        let totalKb = 0;
        for (const pidDir of fs.readdirSync('/proc')) {
          if (!/^\d+$/.test(pidDir)) continue;
          try {
            const st = fs.readFileSync(`/proc/${pidDir}/status`, 'utf8');
            const ppidM = st.match(/^PPid:\s+(\d+)/m);
            const rssM = st.match(/^VmRSS:\s+(\d+)\s+kB/m);
            if (rssM && (Number(pidDir) === process.pid || (ppidM && Number(ppidM[1]) === process.pid))) {
              totalKb += Number(rssM[1]);
            }
          } catch {}
        }
        if (totalKb > 0) treeRssMb = totalKb / 1024;
      }
    } catch {}
    console.log(
      JSON.stringify({
        scene_idx: sceneIdx,
        frames,
        fps,
        width,
        height,
        elapsed_s: Number(elapsedS.toFixed(3)),
        render_fps: Number((frames / elapsedS).toFixed(2)),
        failed_frames: failedFrames,
        node_rss_mb: Number((mem.rss / (1024 * 1024)).toFixed(2)),
        process_tree_rss_mb: Number(treeRssMb.toFixed(2)),
        js_heap_mb: Number((mem.heapUsed / (1024 * 1024)).toFixed(2)),
        code_only_passed: codeOnly.passed,
        out_mp4: outMp4,
      })
    );
  } finally {
    if (fs.existsSync(tmpMp4)) {
      try { fs.unlinkSync(tmpMp4); } catch {}
    }
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
