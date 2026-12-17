/**
 * run_previews_005.mjs - Renders the 4 Milestone 005 Action Previews
 * and performs strict automated code-only assertions.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('reel');
const PREVIEWS_DIR = path.resolve(ROOT_DIR, 'renders/krishna_sudama_005/previews');
const STAGE_URL = 'file://' + path.resolve(PREVIEWS_DIR, 'stage.html').replace(/\\/g, '/');

async function main() {
  console.log('============================================================');
  console.log('Rendering 4 Milestone 005 Action Previews');
  console.log('============================================================');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log(`Loading stage: ${STAGE_URL}`);
  await page.goto(STAGE_URL);
  await page.waitForFunction(() => typeof window.renderPreviewFrame === 'function');

  // Verify initial code-only status
  const initialVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Initial code-only verification:', initialVerification);
  if (!initialVerification.passed) {
    throw new Error(`Initial verification failed: ${JSON.stringify(initialVerification)}`);
  }

  const configs = await page.evaluate(() => window.getPreviewConfigs());
  console.log(`Discovered ${configs.length} preview configurations to render.`);

  for (const cfg of configs) {
    console.log(`\n--- Rendering ${cfg.id}: ${cfg.title} (${cfg.frameCount} frames) ---`);
    const framesDir = path.join(PREVIEWS_DIR, cfg.id, 'frames');
    fs.mkdirSync(framesDir, { recursive: true });

    for (let f = 0; f < cfg.frameCount; f++) {
      await page.evaluate(
        ({ id, frame, total }) => {
          window.renderPreviewFrame(id, frame, total);
        },
        { id: cfg.id, frame: f, total: cfg.frameCount }
      );

      const canvasEl = await page.$('#previewCanvas');
      const buf = await canvasEl.screenshot({ type: 'png' });
      const framePath = path.join(framesDir, `frame_${String(f).padStart(3, '0')}.png`);
      fs.writeFileSync(framePath, buf);

      if (f % 15 === 0 || f === cfg.frameCount - 1) {
        console.log(`  Rendered frame ${f + 1} / ${cfg.frameCount}`);
      }
    }

    // Encode MP4 for this preview
    const mp4Path = path.join(PREVIEWS_DIR, `${cfg.id}.mp4`);
    console.log(`  Encoding MP4: ${mp4Path}...`);
    try {
      execSync(
        `ffmpeg -y -framerate 30 -i "${path.join(framesDir, 'frame_%03d.png')}" -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart "${mp4Path}"`,
        { stdio: 'pipe' }
      );
      console.log(`  Saved: ${mp4Path} (${(fs.statSync(mp4Path).size / 1024).toFixed(1)} KB)`);
    } catch (err) {
      console.error(`  Warning: FFmpeg encoding error for ${cfg.id}:`, err.message);
    }
  }

  // Final runtime verification
  const finalVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('\n============================================================');
  console.log('Final code-only verification across all rendered preview frames:');
  console.log(`- drawImage call count: ${finalVerification.drawImageCount} (Expected: 0)`);
  console.log(`- HTML <img>/image/video tag count: ${finalVerification.imgTagCount} (Expected: 0)`);
  console.log(`- External network fetch count: ${finalVerification.externalFetchCount} (Expected: 0)`);
  console.log(`- Passed: ${finalVerification.passed}`);
  console.log('============================================================\n');

  if (!finalVerification.passed) {
    throw new Error(`Code-only assertion FAILED! Bitmap artwork detected: ${JSON.stringify(finalVerification)}`);
  }

  await browser.close();
  console.log('All 4 action previews rendered and verified 100% CODE-ONLY!');
}

main().catch((err) => {
  console.error('Fatal error rendering previews:', err);
  process.exit(1);
});
