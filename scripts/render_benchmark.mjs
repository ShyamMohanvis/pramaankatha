/**
 * render_benchmark.mjs - Renders the Hanuman-Jambavan 5-Second Benchmark Scene
 * 1. 5 Key Art Poses @ 1080x1920
 * 2. 150 Animation Frames (5.0s @ 30 FPS)
 * 3. Strict Runtime Code-Only Assertions (0 drawImage, 0 img tags, 0 fetch)
 * 4. FFmpeg Video Encoding with Rec.709 VUI tags & aligned 5s audio
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const REEL_ROOT = path.resolve('D:/Video maker/reel');
const OUT_DIR = path.join(REEL_ROOT, 'renders/benchmark_hanuman_jambavan');
const POSES_DIR = path.join(OUT_DIR, 'poses');
const FRAMES_DIR = path.join(OUT_DIR, 'frames');
const STAGE_URL = 'file://' + path.join(OUT_DIR, 'stage.html').replace(/\\/g, '/');
const TOTAL_FRAMES = 150;
const FPS = 30;

function runCommand(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'inherit'] });
    p.on('close', code => (code === 0 ? resolve() : reject(new Error(`${cmd} exited with ${code}`))));
    p.on('error', reject);
  });
}

async function main() {
  console.log('============================================================');
  console.log('BENCHMARK: Hanuman–Jambavan 5-Second Scene & Key Poses');
  console.log('============================================================');

  fs.mkdirSync(POSES_DIR, { recursive: true });
  fs.mkdirSync(FRAMES_DIR, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log(`Loading stage: ${STAGE_URL}`);
  await page.goto(STAGE_URL);
  await page.waitForFunction(() => typeof window.renderBenchmarkFrame === 'function');

  // Verify initial code-only status
  const initialVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Initial code-only assertion:', initialVerification);
  if (!initialVerification.passed) {
    throw new Error(`Initial verification failed: ${JSON.stringify(initialVerification)}`);
  }

  // -------------------------------------------------------------
  // PART 1: Render 5 Key Poses (1080x1920)
  // -------------------------------------------------------------
  console.log('\n--- Rendering 5 Benchmark Key Poses ---');
  for (let pIdx = 0; pIdx < 5; pIdx++) {
    await page.evaluate((idx) => {
      window.renderBenchmarkPose(idx);
    }, pIdx);

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    const posePath = path.join(POSES_DIR, `pose_${pIdx}.png`);
    fs.writeFileSync(posePath, buf);
    console.log(`  [OK] Saved Key Pose ${pIdx + 1}/5: ${posePath} (${buf.length} bytes)`);
  }

  // -------------------------------------------------------------
  // PART 2: Render 150 Continuous Animation Frames (5.0s @ 30 FPS)
  // -------------------------------------------------------------
  console.log(`\n--- Rendering 150 Continuous Animation Frames (${FPS} FPS) ---`);
  const t0 = Date.now();

  for (let f = 0; f < TOTAL_FRAMES; f++) {
    await page.evaluate((frameIdx) => {
      window.renderBenchmarkFrame(frameIdx);
    }, f);

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    const framePath = path.join(FRAMES_DIR, `frame_${String(f).padStart(4, '0')}.png`);
    fs.writeFileSync(framePath, buf);

    if (f % 25 === 0 || f === TOTAL_FRAMES - 1) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      const timeSec = (f / FPS).toFixed(2);
      console.log(`  Frame ${f + 1}/${TOTAL_FRAMES} (t=${timeSec}s, ${elapsed}s elapsed)`);
    }
  }

  // Final code-only verification
  const finalVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('\nFinal code-only verification after 155 renders:');
  console.log(`- drawImage call count: ${finalVerification.drawImageCount} (Required: 0)`);
  console.log(`- HTML <img>/image/video tag count: ${finalVerification.imgTagCount} (Required: 0)`);
  console.log(`- External network fetch count: ${finalVerification.externalFetchCount} (Required: 0)`);
  console.log(`- Strict Code-Only Passed: ${finalVerification.passed}`);

  if (!finalVerification.passed) {
    throw new Error(`Code-only assertion FAILED! ${JSON.stringify(finalVerification)}`);
  }

  await browser.close();

  // -------------------------------------------------------------
  // PART 3: Encode MP4 with Aligned Audio & Rec.709 VUI Tags
  // -------------------------------------------------------------
  const mp4Path = path.join(OUT_DIR, 'hanuman_jambavan_benchmark.mp4');
  console.log(`\nMuxing MP4 with aligned audio: ${mp4Path}...`);

  // Audio source: first 5 seconds of the approved ElevenLabs Bunty narration
  const masterAudio = path.join(REEL_ROOT, 'renders/daily01_ramayana_hanuman/audio/narration_master.wav');
  const tempAudio5s = path.join(OUT_DIR, 'audio_5s.wav');

  if (fs.existsSync(masterAudio)) {
    console.log(`Extracting 5.0s audio clip from: ${masterAudio}`);
    await runCommand('ffmpeg', [
      '-y', '-v', 'error',
      '-i', masterAudio,
      '-t', '5.0',
      '-af', 'afade=t=out:st=4.6:d=0.4',
      tempAudio5s
    ]);

    await runCommand('ffmpeg', [
      '-y', '-v', 'error',
      '-framerate', String(FPS),
      '-i', path.join(FRAMES_DIR, 'frame_%04d.png'),
      '-i', tempAudio5s,
      '-c:v', 'libx264',
      '-pix_fmt', 'yuv420p',
      '-color_primaries', 'bt709',
      '-color_trc', 'bt709',
      '-colorspace', 'bt709',
      '-crf', '17',
      '-preset', 'slow',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-shortest',
      '-movflags', '+faststart',
      mp4Path
    ]);
  } else {
    console.log('Master audio not found, encoding video only...');
    await runCommand('ffmpeg', [
      '-y', '-v', 'error',
      '-framerate', String(FPS),
      '-i', path.join(FRAMES_DIR, 'frame_%04d.png'),
      '-c:v', 'libx264',
      '-pix_fmt', 'yuv420p',
      '-color_primaries', 'bt709',
      '-color_trc', 'bt709',
      '-colorspace', 'bt709',
      '-crf', '17',
      '-preset', 'slow',
      '-movflags', '+faststart',
      mp4Path
    ]);
  }

  console.log(`[OK] Benchmark MP4 rendered successfully: ${fs.statSync(mp4Path).size} bytes`);
}

main().catch(err => {
  console.error('Fatal error rendering benchmark:', err);
  process.exit(1);
});
