/**
 * render_six_beat_diagnostic.mjs
 *
 * Renders 1 diagnostic frame from each of the 6 narrative story beats
 * with the active HUD overlay (EPISODE_ID, SCENE_ID, SHOT_ID, GLOBAL_FRAME, LOCAL_FRAME).
 *
 * Combines the 6 frames into a high-resolution contact sheet using FFmpeg.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const STAGE_HTML = 'file://' + path.resolve(ROOT_DIR, 'renders/daily_full_episodes/stage.html').replace(/\\/g, '/');

const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';
function getLaunchOptions() {
  return fs.existsSync(CHROMIUM_PATH) ? { executablePath: CHROMIUM_PATH } : {};
}

// Representative mid-point frames for each of the 6 beats of Ramayana
const RAMAYANA_BEAT_FRAMES = [
  { beat: 1, frame: 45, sceneId: 'scene_01_ocean_challenge', label: 'Beat 1: Ocean Challenge' },
  { beat: 2, frame: 135, sceneId: 'scene_02_vanara_uncertainty', label: 'Beat 2: Vanara Uncertainty' },
  { beat: 3, frame: 210, sceneId: 'scene_03_hanuman_silence', label: 'Beat 3: Hanuman Silence' },
  { beat: 4, frame: 340, sceneId: 'scene_04_jambavan_reminder', label: 'Beat 4: Jambavan Reminder' },
  { beat: 5, frame: 580, sceneId: 'scene_05_hanuman_awakening', label: 'Beat 5: Hanuman Awakening' },
  { beat: 6, frame: 820, sceneId: 'scene_06_ocean_leap', label: 'Beat 6: Ocean Leap' },
];

async function runDiagnostic() {
  console.log('============================================================');
  console.log('REEL STUDIO — 6-BEAT MULTI-SCENE DIAGNOSTIC RENDER');
  console.log('Verifying independent scene dispatching and camera framing');
  console.log(`Stage URL: ${STAGE_HTML}`);
  console.log('============================================================\n');

  const outDir = path.resolve(ROOT_DIR, 'renders/daily01_ramayana_hanuman/diagnostic_beats');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch(getLaunchOptions());
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  await page.goto(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderDailyDiagnosticFrame === 'function');

  const framePaths = [];

  for (const item of RAMAYANA_BEAT_FRAMES) {
    console.log(`Rendering ${item.label} (Global Frame ${item.frame}, Expected Scene: ${item.sceneId})...`);

    await page.evaluate(({ epId, f }) => {
      window.renderDailyDiagnosticFrame(epId, f);
    }, { epId: 'daily01_ramayana_hanuman', f: item.frame });

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    const outPath = path.join(outDir, `beat_${item.beat}_frame_${item.frame}.png`);
    fs.writeFileSync(outPath, buf);
    framePaths.push(outPath);
    console.log(`  Saved: ${outPath} (${buf.length} bytes)`);
  }

  await browser.close();

  // Create 6-panel contact sheet (3 columns x 2 rows)
  const contactSheetPath = path.resolve(ROOT_DIR, 'renders/daily01_ramayana_hanuman/six_beats_diagnostic.png');
  console.log(`\nCompiling 6-panel contact sheet via FFmpeg to: ${contactSheetPath}`);

  // FFmpeg command to assemble 3x2 grid scaled down for inspection:
  // Each input scaled to 540x960, top row: 0,1,2, bottom row: 3,4,5 -> final: 1620x1920
  const filter = `
    [0:v]scale=540:960[v0];
    [1:v]scale=540:960[v1];
    [2:v]scale=540:960[v2];
    [3:v]scale=540:960[v3];
    [4:v]scale=540:960[v4];
    [5:v]scale=540:960[v5];
    [v0][v1][v2]hstack=inputs=3[row1];
    [v3][v4][v5]hstack=inputs=3[row2];
    [row1][row2]vstack=inputs=2[out]
  `.replace(/\s+/g, '');

  const inputs = framePaths.map(p => `-i "${p.replace(/\\/g, '/')}"`).join(' ');
  const cmd = `ffmpeg -y ${inputs} -filter_complex "${filter}" -map "[out]" -frames:v 1 "${contactSheetPath.replace(/\\/g, '/')}"`;

  try {
    execSync(cmd, { stdio: 'inherit' });
    console.log(`SUCCESS: 6-beat contact sheet created at: ${contactSheetPath}`);
  } catch (err) {
    console.error('FFmpeg compilation failed:', err.message);
  }
}

runDiagnostic().catch(err => {
  console.error('Diagnostic failed:', err);
  process.exit(1);
});
