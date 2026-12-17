/**
 * render_krishna_code_poses.mjs - Renders the 5 Required Static Code Poses
 * and performs strict automated runtime assertions.
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const RENDER_DIR = path.resolve('reel/renders/krishna_code_poses');
const STAGE_URL = 'file://' + path.resolve(RENDER_DIR, 'stage.html').replace(/\\/g, '/');

const POSES = [
  { index: 0, file: 'pose_1_neutral.png', name: 'Pose 1: Neutral Standing Pose' },
  { index: 1, file: 'pose_2_three_quarter.png', name: 'Pose 2: Three-Quarter Pose (Tribhanga)' },
  { index: 2, file: 'pose_3_welcoming.png', name: 'Pose 3: Welcoming Open-Arm Pose' },
  { index: 3, file: 'pose_4_closeup.png', name: 'Pose 4: Gentle Smiling Close-Up' },
  { index: 4, file: 'pose_5_turned_head.png', name: 'Pose 5: Turned-Head Pose' },
];

async function main() {
  console.log('============================================================');
  console.log('Rendering 5 Required Static Code-Rendered Poses for Shri Krishna');
  console.log('============================================================');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log(`Loading stage: ${STAGE_URL}`);
  await page.goto(STAGE_URL);
  await page.waitForFunction(() => typeof window.renderKrishnaPose === 'function');

  // Initial runtime verification
  const initialVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Initial code-only verification:', initialVerification);
  if (!initialVerification.passed) {
    throw new Error(`Initial verification failed: ${JSON.stringify(initialVerification)}`);
  }

  // Render each pose
  for (const pose of POSES) {
    console.log(`Rendering [${pose.index + 1}/5] ${pose.name}...`);
    await page.evaluate((idx) => {
      window.renderKrishnaPose(idx);
    }, pose.index);

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    const outPath = path.join(RENDER_DIR, pose.file);
    fs.writeFileSync(outPath, buf);
    console.log(`  Saved: ${outPath} (${(buf.length / 1024).toFixed(1)} KB)`);
  }

  // Final runtime verification after all 5 poses rendered
  const finalVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('\nFinal code-only verification after rendering all poses:');
  console.log(`- drawImage call count: ${finalVerification.drawImageCount} (Expected: 0)`);
  console.log(`- HTML <img>/image/video tag count: ${finalVerification.imgTagCount} (Expected: 0)`);
  console.log(`- External network fetch count: ${finalVerification.externalFetchCount} (Expected: 0)`);
  console.log(`- Passed: ${finalVerification.passed}`);

  if (!finalVerification.passed) {
    throw new Error(`Code-only assertion FAILED! Bitmap artwork was detected: ${JSON.stringify(finalVerification)}`);
  }

  await browser.close();
  console.log('\nAll 5 static poses successfully rendered and verified 100% CODE-ONLY!');
}

main().catch((err) => {
  console.error('Fatal error rendering poses:', err);
  process.exit(1);
});
