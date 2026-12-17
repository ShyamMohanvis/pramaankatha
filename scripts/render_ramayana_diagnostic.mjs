/**
 * render_ramayana_diagnostic.mjs
 * Renders all 919 frames of Ramayana with Diagnostic HUD enabled.
 * Encodes low-res/fast preview MP4 at 540x960 @ 30 FPS muxed with Bunty narration audio.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const STAGE_HTML = 'file://' + path.resolve(ROOT_DIR, 'renders/daily_full_episodes/stage.html').replace(/\\/g, '/');
const OUTPUT_DIR = path.resolve(ROOT_DIR, 'renders/daily_scene_dispatch_repair');
const FRAMES_DIR = path.join(OUTPUT_DIR, 'diagnostic_frames_ramayana');
const AUDIO_WAV = path.resolve(ROOT_DIR, 'renders/daily01_ramayana_hanuman/audio/narration_master.wav');
const OUTPUT_MP4 = path.join(OUTPUT_DIR, 'ramayana_six_scene_diagnostic.mp4');

const TOTAL_FRAMES = 919;
const EPISODE_ID = 'daily01_ramayana_hanuman';

async function renderDiagnostic() {
  console.log('============================================================');
  console.log('RENDERING RAMAYANA 6-SCENE DIAGNOSTIC VIDEO (HUD ENABLED)');
  console.log(`Frames: ${TOTAL_FRAMES} (30.64s @ 30 FPS)`);
  console.log(`Audio: ${AUDIO_WAV}`);
  console.log(`Output: ${OUTPUT_MP4}`);
  console.log('============================================================\n');

  fs.mkdirSync(FRAMES_DIR, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log(`Loading stage: ${STAGE_HTML}`);
  await page.goto(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderDailyDiagnosticFrame === 'function');

  // Verify code-only
  const codeOnlyCheck = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Code-only verification check:', codeOnlyCheck);
  if (!codeOnlyCheck.passed) {
    throw new Error(`Code-only check failed: ${JSON.stringify(codeOnlyCheck)}`);
  }

  // Get audit log
  const auditLog = await page.evaluate((epId) => window.generateSceneActivationAudit(epId), EPISODE_ID);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'ramayana_scene_activation_audit.json'), JSON.stringify(auditLog, null, 2));
  console.log(`Scene activation audit written (${auditLog.length} frames).`);

  const startTime = Date.now();
  const canvasEl = await page.$('#previewCanvas');

  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const frameFile = path.join(FRAMES_DIR, `frame_${String(f).padStart(5, '0')}.png`);
    if (fs.existsSync(frameFile) && fs.statSync(frameFile).size > 1000) {
      continue;
    }

    await page.evaluate(
      ({ epId, frameIndex }) => {
        window.renderDailyDiagnosticFrame(epId, frameIndex);
      },
      { epId: EPISODE_ID, frameIndex: f }
    );

    await canvasEl.screenshot({ path: frameFile });

    if (f % 60 === 0 || f === TOTAL_FRAMES - 1) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (f / ((Date.now() - startTime) / 1000)).toFixed(1);
      const sceneInfo = auditLog[f];
      console.log(`[Frame ${f}/${TOTAL_FRAMES}] ${elapsed}s elapsed (${fps} fps) | Scene: ${sceneInfo?.sceneId} | Beat: ${sceneInfo?.storyBeatId}`);
    }
  }

  await browser.close();
  console.log(`All ${TOTAL_FRAMES} frames captured in ${((Date.now() - startTime) / 1000).toFixed(1)}s.`);

  // FFmpeg encoding to 540x960 30fps with audio
  console.log(`\nEncoding diagnostic MP4 with FFmpeg...`);
  const ffmpegCmd = [
    'ffmpeg', '-y',
    '-framerate', '30',
    '-i', `"${path.join(FRAMES_DIR, 'frame_%05d.png')}"`,
    '-i', `"${AUDIO_WAV}"`,
    '-vf', '"scale=540:960"',
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '22',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    `"${OUTPUT_MP4}"`
  ].join(' ');

  console.log(`Running: ${ffmpegCmd}`);
  execSync(ffmpegCmd, { stdio: 'inherit' });

  console.log(`\nDiagnostic video successfully generated: ${OUTPUT_MP4}`);
}

renderDiagnostic().catch((err) => {
  console.error('Fatal error during diagnostic render:', err);
  process.exit(1);
});
