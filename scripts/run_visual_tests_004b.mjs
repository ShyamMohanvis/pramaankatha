/**
 * run_visual_tests_004b.mjs - Renders all 4 Milestone 004b Tests & Inspection Frames
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('reel/renders/krishna_sudama_visual_tests_004b');
const HTML_URL = 'file://' + path.resolve(ROOT_DIR, 'visual_tests_004b.html').replace(/\\/g, '/');

const TESTS = [
  { id: 'test_a', name: 'Cloth Interaction & Tying', totalFrames: 120, fps: 30, mp4: 'test_a_cloth_interaction.mp4' },
  { id: 'test_b', name: 'Krishna & Sudama Emotional Embrace', totalFrames: 150, fps: 30, mp4: 'test_b_krishna_sudama_embrace.mp4' },
  { id: 'test_c', name: 'Opening Gift and Eating', totalFrames: 120, fps: 30, mp4: 'test_c_open_gift_eat.mp4' },
  { id: 'test_d', name: "Sudama's Reaction & Palace Reveal", totalFrames: 120, fps: 30, mp4: 'test_d_sudama_astonishment.mp4' },
];

function runCommand(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'inherit'] });
    p.on('close', code => (code === 0 ? resolve() : reject(new Error(`${cmd} exited with ${code}`))));
    p.on('error', reject);
  });
}

async function renderTest(browser, test) {
  const framesDir = path.join(ROOT_DIR, 'frames', test.id);
  const inspectDir = path.join(ROOT_DIR, 'inspection_025s', test.id);
  fs.mkdirSync(framesDir, { recursive: true });
  fs.mkdirSync(inspectDir, { recursive: true });

  console.log(`\n============================================================`);
  console.log(`Rendering [${test.id.toUpperCase()}] ${test.name} (${test.totalFrames} frames)`);
  console.log(`============================================================`);

  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto(HTML_URL);
  await page.waitForFunction(() => typeof window.renderVisualTest004b === 'function');

  const t0 = Date.now();

  for (let f = 0; f < test.totalFrames; f++) {
    const frameFile = path.join(framesDir, `frame_${String(f).padStart(4, '0')}.png`);

    await page.evaluate(({ testId, f }) => {
      window.renderVisualTest004b(testId, f);
    }, { testId: test.id, f });

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    fs.writeFileSync(frameFile, buf);

    // Save inspection frames at ~0.25s intervals (approx every 7-8 frames)
    const timeSec = f / test.fps;
    const isQuarterSec = Math.round(timeSec * 4) === Math.round((f / test.fps) * 4) && f % 7 === 0;
    if (isQuarterSec || f === test.totalFrames - 1) {
      const inspectFile = path.join(inspectDir, `inspect_t${timeSec.toFixed(2)}s_f${String(f).padStart(3, '0')}.png`);
      fs.writeFileSync(inspectFile, buf);
    }

    if (f % 25 === 0 || f === test.totalFrames - 1) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`  [${test.id}] Frame ${f + 1}/${test.totalFrames} (${elapsed}s)`);
    }
  }

  await page.close();

  // Verify frames
  const frames = fs.readdirSync(framesDir).filter(x => x.startsWith('frame_') && x.endsWith('.png'));
  console.log(`  Verified ${frames.length}/${test.totalFrames} frames.`);

  // Encode MP4
  const mp4Path = path.join(ROOT_DIR, test.mp4);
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
  const t0 = Date.now();
  console.log('Starting Milestone 004b Render & 0.25s Inspection Pipeline...');

  const browser = await chromium.launch({ headless: true });

  for (const test of TESTS) {
    await renderTest(browser, test);
  }

  await browser.close();

  const totalSec = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`\nAll 4 tests rendered, inspected, and encoded in ${totalSec}s!`);
}

main().catch(err => {
  console.error('Render error:', err);
  process.exit(1);
});
