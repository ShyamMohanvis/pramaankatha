/**
 * render_storyboards_004b.mjs
 * Renders the 5 key-pose frames for each of the 4 tests and compiles 5-pose storyboard sheets.
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';

const OUT_DIR = path.resolve('reel/renders/krishna_sudama_visual_tests_004b');
const STORY_DIR = path.join(OUT_DIR, 'storyboards');
fs.mkdirSync(STORY_DIR, { recursive: true });

const HTML_URL = 'file://' + path.resolve(OUT_DIR, 'visual_tests_004b.html').replace(/\\/g, '/');

const TESTS = ['test_a', 'test_b', 'test_c', 'test_d'];

async function main() {
  console.log('Rendering 5 Key Poses for Tests A, B, C, D...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto(HTML_URL);
  await page.waitForFunction(() => typeof window.renderStoryboard === 'function');

  for (const testId of TESTS) {
    const testDir = path.join(STORY_DIR, testId);
    fs.mkdirSync(testDir, { recursive: true });

    for (let p = 0; p < 5; p++) {
      await page.evaluate(({ testId, p }) => {
        window.renderStoryboard(testId, p);
      }, { testId, p });

      const canvas = await page.$('#previewCanvas');
      const buf = await canvas.screenshot({ type: 'png' });
      const imgPath = path.join(testDir, `pose_${p + 1}.png`);
      fs.writeFileSync(imgPath, buf);
      console.log(`Saved: [${testId}] pose_${p + 1}.png`);
    }
  }

  await browser.close();
  console.log('Key pose renderings complete.');
}

main().catch(err => {
  console.error('Storyboard render error:', err);
  process.exit(1);
});
