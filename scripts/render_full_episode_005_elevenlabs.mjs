/**
 * render_full_episode_005_elevenlabs.mjs
 * Renders all 1,320 frames of Krishna & Sudama (Milestone 005A)
 * with ElevenLabs Bunty narration and masters the final high-definition MP4.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = fs.existsSync(path.resolve('reel')) ? path.resolve('reel') : path.resolve('.');
const OUTPUT_DIR = path.resolve(ROOT_DIR, 'renders/krishna_sudama_005_elevenlabs');
const FRAMES_DIR = path.resolve(OUTPUT_DIR, 'frames');
const STAGE_URL = 'file://' + path.resolve(OUTPUT_DIR, 'stage.html').replace(/\\/g, '/');
const AUDIO_PATH = path.resolve(OUTPUT_DIR, 'audio/narration_master.wav');
const MASTER_MP4 = path.resolve(OUTPUT_DIR, 'krishna_sudama_elevenlabs_master.mp4');

const TOTAL_FRAMES = 1320;

async function main() {
  console.log('============================================================');
  console.log('REEL STUDIO — RENDERING MILESTONE 005A MASTER EPISODE');
  console.log('Voice: Bunty - Fun Podcast Host (Eleven v4)');
  console.log(`Total Frames: ${TOTAL_FRAMES} (44.000s @ 30 FPS)`);
  console.log(`Stage URL: ${STAGE_URL}`);
  console.log('============================================================');

  fs.mkdirSync(FRAMES_DIR, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log('Navigating to stage...');
  await page.goto(STAGE_URL);
  await page.waitForFunction(() => typeof window.renderEpisodeFrame === 'function');

  // Verify initial code-only status
  const initialVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Initial code-only verification:', initialVerification);
  if (!initialVerification.passed) {
    throw new Error(`Initial verification failed: ${JSON.stringify(initialVerification)}`);
  }

  const startTime = Date.now();
  console.log('\n--- Beginning Frame Rendering ---');

  for (let f = 0; f < TOTAL_FRAMES; f++) {
    await page.evaluate((frameIdx) => {
      window.renderEpisodeFrame(frameIdx);
    }, f);

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    const frameFilename = `frame_${String(f).padStart(4, '0')}.png`;
    const framePath = path.join(FRAMES_DIR, frameFilename);
    fs.writeFileSync(framePath, buf);

    if (f % 50 === 0 || f === TOTAL_FRAMES - 1) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (f > 0 ? f / ((Date.now() - startTime) / 1000) : 0).toFixed(1);
      const estTotal = (TOTAL_FRAMES / (f > 0 ? f / ((Date.now() - startTime) / 1000) : 1)).toFixed(0);
      console.log(`  Frame ${f + 1} / ${TOTAL_FRAMES} (${((f + 1) / TOTAL_FRAMES * 100).toFixed(1)}%) | Elapsed: ${elapsed}s | ${fps} fps | Est total: ${estTotal}s`);
    }
  }

  // Final runtime verification across all 1,320 frames
  const finalVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('\n============================================================');
  console.log('Final code-only verification across all 1,320 rendered frames:');
  console.log(`- drawImage call count: ${finalVerification.drawImageCount} (Expected: 0)`);
  console.log(`- HTML <img>/image/video tag count: ${finalVerification.imgTagCount} (Expected: 0)`);
  console.log(`- External network fetch count: ${finalVerification.externalFetchCount} (Expected: 0)`);
  console.log(`- Passed: ${finalVerification.passed}`);
  console.log('============================================================\n');

  if (!finalVerification.passed) {
    throw new Error(`Code-only assertion FAILED! Bitmap artwork detected: ${JSON.stringify(finalVerification)}`);
  }

  await browser.close();

  // Save verification report
  const reportPath = path.join(OUTPUT_DIR, 'runtime_code_only_verification.json');
  fs.writeFileSync(
    reportPath,
    JSON.stringify(
      {
        production_id: 'krishna_sudama_005_elevenlabs',
        total_frames_rendered: TOTAL_FRAMES,
        code_only_verified: finalVerification.passed,
        drawImage_calls: finalVerification.drawImageCount,
        html_img_tags: finalVerification.imgTagCount,
        network_fetches: finalVerification.externalFetchCount,
        violations: finalVerification.details,
        timestamp: new Date().toISOString(),
      },
      null,
      2
    )
  );
  console.log(`Saved verification report: ${reportPath}`);

  // Mux Master Video
  console.log(`\n--- Muxing Master MP4 with Synchronized ElevenLabs Audio ---`);
  const ffmpegCmd = [
    'ffmpeg -y',
    `-framerate 30 -i "${path.join(FRAMES_DIR, 'frame_%04d.png')}"`,
    `-i "${AUDIO_PATH}"`,
    '-c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p',
    '-c:a aac -b:a 256k',
    '-shortest',
    '-movflags +faststart',
    `"${MASTER_MP4}"`
  ].join(' ');

  console.log(`Executing: ${ffmpegCmd}`);
  execSync(ffmpegCmd, { stdio: 'inherit' });
  const stat = fs.statSync(MASTER_MP4);
  console.log(`\n============================================================`);
  console.log(`SUCCESS: Master MP4 rendered: ${MASTER_MP4}`);
  console.log(`File Size: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`============================================================`);
}

main().catch((err) => {
  console.error('Fatal error rendering master episode:', err);
  process.exit(1);
});
