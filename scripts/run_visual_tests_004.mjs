/**
 * run_visual_tests_004.mjs - Renders all 4 Milestone 004 Visual Quality Tests
 * 
 * Tests:
 * 1. test_a (120 frames = 4.0s @ 30 FPS): Detailed Cloth Interaction
 * 2. test_b (150 frames = 5.0s @ 30 FPS): Krishna and Sudama Embrace
 * 3. test_c (120 frames = 4.0s @ 30 FPS): Opening the Gift and Eating
 * 4. test_d (120 frames = 4.0s @ 30 FPS): Sudama's Astonishment & Palace Architecture Reveal
 * 
 * Produces MP4 videos with Rec.709 VUI tags.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const TEST_OUT_DIR = path.resolve('reel/renders/krishna_sudama_visual_tests_004');
const STAGE_HTML = 'file://' + path.resolve(TEST_OUT_DIR, 'visual_tests.html').replace(/\\/g, '/');

const TESTS = [
  { id: 'test_a', name: 'Cloth Interaction', totalFrames: 120, fps: 30, mp4: 'test_a_cloth_interaction.mp4' },
  { id: 'test_b', name: 'Krishna & Sudama Embrace', totalFrames: 150, fps: 30, mp4: 'test_b_krishna_sudama_embrace.mp4' },
  { id: 'test_c', name: 'Opening Gift & Eating', totalFrames: 120, fps: 30, mp4: 'test_c_open_gift_eat.mp4' },
  { id: 'test_d', name: "Sudama's Astonishment", totalFrames: 120, fps: 30, mp4: 'test_d_sudama_astonishment.mp4' },
];

function runCommand(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'inherit'] });
    p.on('close', code => (code === 0 ? resolve() : reject(new Error(`${cmd} exited with ${code}`))));
    p.on('error', reject);
  });
}

async function renderTest(browser, test) {
  const framesDir = path.join(TEST_OUT_DIR, 'frames', test.id);
  fs.mkdirSync(framesDir, { recursive: true });

  console.log(`\n============================================================`);
  console.log(`Rendering [${test.id.toUpperCase()}] ${test.name} (${test.totalFrames} frames @ ${test.fps} fps)`);
  console.log(`Frames output: ${framesDir}`);
  console.log(`============================================================`);

  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderVisualTest === 'function');

  const t0 = Date.now();

  for (let f = 0; f < test.totalFrames; f++) {
    const frameFile = path.join(framesDir, `frame_${String(f).padStart(4, '0')}.png`);
    
    // Evaluate test frame in canvas
    await page.evaluate(({ testId, f }) => {
      window.renderVisualTest(testId, f);
    }, { testId: test.id, f });

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    fs.writeFileSync(frameFile, buf);

    if (f % 20 === 0 || f === test.totalFrames - 1) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`  [${test.id}] Frame ${f + 1}/${test.totalFrames} (${elapsed}s)`);
    }
  }

  await page.close();

  // Verify frames on disk
  const frames = fs.readdirSync(framesDir).filter(x => x.startsWith('frame_') && x.endsWith('.png'));
  console.log(`  Verified ${frames.length}/${test.totalFrames} frames on disk.`);
  if (frames.length !== test.totalFrames) {
    throw new Error(`Incomplete frames for ${test.id}! Found ${frames.length}, expected ${test.totalFrames}`);
  }

  // Encode continuous MP4
  const mp4Path = path.join(TEST_OUT_DIR, test.mp4);
  console.log(`  Encoding MP4: ${mp4Path}...`);

  await runCommand('ffmpeg', [
    '-y', '-v', 'error',
    '-framerate', String(test.fps),
    '-i', path.join(framesDir, 'frame_%04d.png'),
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

  const stat = fs.statSync(mp4Path);
  console.log(`  [${test.id}] MP4 generated: ${mp4Path} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
}

async function main() {
  const overallT0 = Date.now();
  console.log(`Starting Milestone 004 Visual Quality Tests Render...`);
  console.log(`Target URL: ${STAGE_HTML}`);

  const browser = await chromium.launch({ headless: true });

  for (const test of TESTS) {
    await renderTest(browser, test);
  }

  await browser.close();

  const totalSec = ((Date.now() - overallT0) / 1000).toFixed(1);
  console.log(`\n============================================================`);
  console.log(`All 4 Visual Quality Tests rendered and encoded successfully in ${totalSec}s!`);
  console.log(`Outputs located in: ${TEST_OUT_DIR}`);
  console.log(`============================================================`);
}

main().catch(err => {
  console.error('Render error:', err);
  process.exit(1);
});
