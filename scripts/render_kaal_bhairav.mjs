/**
 * render_kaal_bhairav.mjs - Deterministic Renderer for Reel 12: Kaal Bhairav Avatara
 * Bundles TypeScript Canvas2D code-only engine via esbuild, renders keyframes / full 1260 frames @ 30fps,
 * verifies 0 drawImage / 0 <img> / 0 external fetch, builds contact sheet, and muxes 1080x1920 MP4.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const EP_ID = 'reel_12_kaal_bhairav';
const RENDER_DIR = path.join(ROOT_DIR, 'renders', EP_ID);
const IS_CANDIDATE = process.argv.includes('--candidate');
const KEYFRAMES_DIR = path.join(RENDER_DIR, IS_CANDIDATE ? 'candidate_keyframes' : 'keyframes');
const FRAMES_DIR = path.join(RENDER_DIR, IS_CANDIDATE ? 'candidate_frames' : 'full_frames');
const BUNDLE_OUT = path.join(ROOT_DIR, 'renders', 'daily_full_episodes', 'daily_full_bundle.js');
const STAGE_HTML = path.join(ROOT_DIR, 'renders', 'daily_full_episodes', 'stage.html');
const AUDIO_WAV = IS_CANDIDATE
  ? path.join(ROOT_DIR, 'productions', EP_ID, 'audio', 'mix_master.wav')
  : path.join(RENDER_DIR, 'audio', 'soundscape_master.wav');
const OUTPUT_MP4 = path.join(RENDER_DIR, `${EP_ID}_${IS_CANDIDATE ? 'candidate' : 'master'}.mp4`);
const ARTIFACTS_DIR = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/3cdb528d-6957-40e4-a611-728cadb816c3';

const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';
const FALLBACK_CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

function getBrowserExecutable() {
  if (fs.existsSync(CHROMIUM_PATH)) return CHROMIUM_PATH;
  if (fs.existsSync(FALLBACK_CHROME)) return FALLBACK_CHROME;
  return undefined;
}

function findEsbuild() {
  const npmCache = path.join(process.env.LOCALAPPDATA || '', 'npm-cache', '_npx');
  if (fs.existsSync(npmCache)) {
    for (const sub of fs.readdirSync(npmCache)) {
      const candidate = path.join(npmCache, sub, 'node_modules', '@esbuild', 'win32-x64', 'esbuild.exe');
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return 'esbuild';
}

async function main() {
  const keyframesOnly = process.argv.includes('--keyframes-only');
  const skipBundle = process.argv.includes('--skip-bundle');

  fs.mkdirSync(KEYFRAMES_DIR, { recursive: true });
  fs.mkdirSync(FRAMES_DIR, { recursive: true });

  if (!skipBundle) {
    const esbuildBin = findEsbuild();
    console.log(`[Bundle] Using esbuild: ${esbuildBin}`);
    execSync(
      `"${esbuildBin}" src/renderer/entry_daily_full_episodes.ts --bundle --format=iife --platform=browser --outfile="${BUNDLE_OUT}"`,
      { cwd: ROOT_DIR, stdio: 'inherit' }
    );
  }

  const exe = getBrowserExecutable();
  const browser = await chromium.launch({
    executablePath: exe,
    args: ['--disable-background-networking', '--disable-component-update', '--disable-accelerated-2d-canvas'],
  });

  const context = await browser.newContext({
    offline: true,
    viewport: { width: 1080, height: 1920 },
  });
  const page = await context.newPage();

  const blockedRequests = [];
  await page.route(/^https?:/, (route) => {
    blockedRequests.push(route.request().url());
    return route.abort();
  });

  await page.goto(pathToFileURL(STAGE_HTML).href);
  await page.waitForFunction(() => typeof window.renderDailyFullFrame === 'function');
  const timeline = await page.evaluate((id) => window.EPISODE_TIMELINES[id], EP_ID);
  if (!timeline) throw new Error(`Timeline missing for ${EP_ID}`);

  const canvasEl = await page.$('#previewCanvas');

  // Render keyframe midpoint for each of the 7 shots (plus boundary shot 4 impact peek)
  console.log('[Keyframes] Rendering representative scene midpoints...');
  for (const scene of timeline.scenes) {
    const midFrame = Math.floor((scene.startFrame + scene.endFrame) / 2);
    const keyData = await page.evaluate(
      ({ id, f }) => {
        window.renderDailyFullFrame(id, f);
        const canvas = document.getElementById('previewCanvas') || document.getElementById('render-canvas');
        return canvas.toDataURL('image/png');
      },
      { id: EP_ID, f: midFrame }
    );
    fs.writeFileSync(
      path.join(KEYFRAMES_DIR, `${scene.sceneId}_frame_${String(midFrame).padStart(4, '0')}.png`),
      Buffer.from(keyData.slice(22), 'base64')
    );
    console.log(`  Saved keyframe: ${scene.sceneId} @ frame ${midFrame}`);
  }

  // Render clean cover image (Beat 07 Kashi Kotwal hero calm portrait frame)
  const coverFrame = Math.min(1185, Math.floor(timeline.totalFrames * 0.9));
  const coverData = await page.evaluate(
    ({ id, f }) => {
      window.renderDailyFullFrame(id, f);
      const canvas = document.getElementById('previewCanvas') || document.getElementById('render-canvas');
      return canvas.toDataURL('image/png');
    },
    { id: EP_ID, f: coverFrame }
  );
  fs.writeFileSync(path.join(RENDER_DIR, 'cover_frame.png'), Buffer.from(coverData.slice(22), 'base64'));

  if (!keyframesOnly) {
    const totalFrames = timeline.totalFrames;
    console.log(`[Render] Rendering all ${totalFrames} frames @ 1080x1920 30fps (fast batch mode)...`);
    const t0 = Date.now();
    const batchSize = 6;
    for (let f = 0; f < totalFrames; f += batchSize) {
      const endF = Math.min(f + batchSize, totalFrames);
      const count = endF - f;
      const batchData = await page.evaluate(
        ({ id, startFrame, batchCount }) => {
          const canvas = document.getElementById('previewCanvas') || document.getElementById('render-canvas');
          const frames = [];
          for (let i = 0; i < batchCount; i++) {
            window.renderDailyFullFrame(id, startFrame + i);
            frames.push(canvas.toDataURL('image/png'));
          }
          return frames;
        },
        { id: EP_ID, startFrame: f, batchCount: count }
      );

      for (let i = 0; i < batchData.length; i++) {
        const frameNum = f + i;
        const buf = Buffer.from(batchData[i].slice(22), 'base64');
        fs.writeFileSync(path.join(FRAMES_DIR, `frame_${String(frameNum).padStart(4, '0')}.png`), buf);
      }

      if (endF % 120 === 0 || endF >= totalFrames) {
        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        const fps = endF > 0 ? (endF / ((Date.now() - t0) / 1000)).toFixed(1) : '0.0';
        console.log(`  Frame ${endF}/${totalFrames} (${(((endF) / totalFrames) * 100).toFixed(1)}%) | ${elapsed}s | ${fps} fps`);
      }
    }
  }

  const verification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  await browser.close();

  if (!verification.passed || blockedRequests.length > 0) {
    throw new Error(`Code-only audit FAILED: ${JSON.stringify({ verification, blockedRequests })}`);
  }

  fs.writeFileSync(
    path.join(RENDER_DIR, 'runtime_code_only_verification.json'),
    JSON.stringify({ episode_id: EP_ID, ...verification, blockedRequests, timestamp: new Date().toISOString() }, null, 2)
  );
  console.log('[Code-Only Audit] PASS:', verification);

  if (!keyframesOnly) {
    if (!fs.existsSync(AUDIO_WAV)) {
      throw new Error(`Missing soundscape audio WAV: ${AUDIO_WAV}`);
    }
    const exactSec = (timeline.totalFrames / timeline.fps).toFixed(3);
    console.log(`[Mux] Encoding Rec.709 H.264 1080x1920 30fps MP4 with exact ${timeline.totalFrames} video frames (${exactSec}s)...`);
    const cmd = [
      'ffmpeg -y',
      `-framerate ${timeline.fps} -i "${path.join(FRAMES_DIR, 'frame_%04d.png')}"`,
      `-i "${AUDIO_WAV}"`,
      '-vf "scale=1080:1920,format=yuv420p"',
      '-c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p',
      '-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv',
      '-c:a aac -b:a 256k -ar 48000',
      `-map 0:v:0 -map 1:a:0 -t ${exactSec}`,
      '-movflags +faststart',
      `"${OUTPUT_MP4}"`,
    ].join(' ');
    execSync(cmd, { stdio: 'inherit' });

    if (fs.existsSync(ARTIFACTS_DIR)) {
      const artifactName = `${EP_ID}_${IS_CANDIDATE ? 'candidate' : 'master'}.mp4`;
      fs.copyFileSync(OUTPUT_MP4, path.join(ARTIFACTS_DIR, artifactName));
      console.log(`[Artifact] Copied video to ${path.join(ARTIFACTS_DIR, artifactName)}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
