/**
 * render_supporting_poses.mjs - Renders Canonical Poses for Sudama and Susheela
 * and enforces strict 100% code-only runtime assertions.
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('reel');
const POSES_DIR = path.resolve(ROOT_DIR, 'renders/krishna_sudama_005/poses');
const STAGE_URL = 'file://' + path.resolve(POSES_DIR, 'stage.html').replace(/\\/g, '/');

async function main() {
  console.log('============================================================');
  console.log('Rendering Canonical Code Poses for Sudama & Susheela');
  console.log('============================================================');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log(`Loading stage: ${STAGE_URL}`);
  await page.goto(STAGE_URL);
  await page.waitForFunction(() => typeof window.renderSupportingPoseByIndex === 'function');

  // Verify initial code-only status
  const initialVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Initial code-only verification:', initialVerification);
  if (!initialVerification.passed) {
    throw new Error(`Initial verification failed: ${JSON.stringify(initialVerification)}`);
  }

  // Get list of poses
  const poses = await page.evaluate(() => window.getSupportingPosesList());
  console.log(`Discovered ${poses.length} poses to render.`);

  for (let i = 0; i < poses.length; i++) {
    const p = poses[i];
    console.log(`Rendering [${i + 1}/${poses.length}] ${p.id}: ${p.title}...`);
    await page.evaluate((idx) => {
      window.renderSupportingPoseByIndex(idx);
    }, i);

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    const outPath = path.join(POSES_DIR, `${p.id}.png`);
    fs.writeFileSync(outPath, buf);
    console.log(`  Saved: ${outPath} (${(buf.length / 1024).toFixed(1)} KB)`);
  }

  // Final runtime verification
  const finalVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('\nFinal code-only verification after rendering all supporting poses:');
  console.log(`- drawImage call count: ${finalVerification.drawImageCount} (Expected: 0)`);
  console.log(`- HTML <img>/image/video tag count: ${finalVerification.imgTagCount} (Expected: 0)`);
  console.log(`- External network fetch count: ${finalVerification.externalFetchCount} (Expected: 0)`);
  console.log(`- Passed: ${finalVerification.passed}`);

  if (!finalVerification.passed) {
    throw new Error(`Code-only assertion FAILED! Bitmap artwork detected: ${JSON.stringify(finalVerification)}`);
  }

  await browser.close();
  console.log('\nAll supporting character poses rendered and verified 100% CODE-ONLY!');
}

main().catch((err) => {
  console.error('Fatal error rendering supporting poses:', err);
  process.exit(1);
});
