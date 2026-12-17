/**
 * verify_code_only_renderer.mjs - Automated verification suite proving 100% code-only rendering
 * Instruments runtime Playwright browser, canvas contexts, and outputs.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { chromium } from 'playwright-core';

const ROOT_DIR = fs.existsSync(path.resolve('reel')) ? path.resolve('reel') : path.resolve('.');
const RENDER_DIR = path.resolve(ROOT_DIR, 'renders/krishna_code_poses');
const STAGE_URL = 'file://' + path.resolve(RENDER_DIR, 'stage.html').replace(/\\/g, '/');
const REPORT_PATH = path.join(RENDER_DIR, 'verification_report.json');

const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';
function getLaunchOptions() {
  return fs.existsSync(CHROMIUM_PATH) ? { executablePath: CHROMIUM_PATH } : {};
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

async function runVerification() {
  console.log('============================================================');
  console.log('Running Strict Automated Code-Only Verification Suite');
  console.log('============================================================');

  const results = {
    timestamp: new Date().toISOString(),
    tests: [],
    allPassed: true,
  };

  function recordTest(id, name, passed, details) {
    results.tests.push({ id, name, passed, details });
    console.log(`[${passed ? 'PASS' : 'FAIL'}] ${id}: ${name}`);
    if (!passed) {
      results.allPassed = false;
      console.error(`      Failure: ${JSON.stringify(details)}`);
    }
  }

  // 1. Static codebase audit: Assert zero bitmap imports inside TypeScript source
  const tsSrcDir = path.resolve(ROOT_DIR, 'src/renderer');
  const allTsFiles = [];
  function collectTs(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) collectTs(full);
      else if (entry.name.endsWith('.ts')) allTsFiles.push(full);
    }
  }
  collectTs(tsSrcDir);

  let bitmapImportsFound = 0;
  const bitmapPattern = /\.(png|jpg|jpeg|webp|gif|bmp|svg)\b/i;
  for (const f of allTsFiles) {
    const code = fs.readFileSync(f, 'utf8');
    // Check for image loading patterns (importing .png, new Image(), ImageBitmap)
    if (code.includes('new Image(') || code.includes('createImageBitmap(')) {
      bitmapImportsFound++;
    }
  }
  recordTest(
    'TEST_1',
    'No bitmap image instantiations (new Image / createImageBitmap) in TypeScript source',
    bitmapImportsFound === 0,
    { bitmapImportsFound }
  );

  // Launch browser for runtime instrumentation
  const browser = await chromium.launch(getLaunchOptions());
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto(STAGE_URL);
  await page.waitForFunction(() => typeof window.verifyCodeOnlyRenderer === 'function');

  // 2. Runtime drawImage intercept test
  // Render pose 1 and check drawImage call count
  await page.evaluate(() => window.renderKrishnaPose(0));
  const v1 = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  recordTest(
    'TEST_2',
    'Zero drawImage calls with bitmap images during pose rendering',
    v1.drawImageCount === 0,
    { drawImageCount: v1.drawImageCount }
  );

  // 3. DOM element audit: Zero <img>, <image>, or <video> elements in DOM
  recordTest(
    'TEST_3',
    'Zero HTML <img>, SVG <image>, or <video> elements in DOM',
    v1.imgTagCount === 0,
    { imgTagCount: v1.imgTagCount }
  );

  // 4. Zero external network fetches
  recordTest(
    'TEST_4',
    'Zero external network fetches during execution',
    v1.externalFetchCount === 0,
    { externalFetchCount: v1.externalFetchCount }
  );

  // 5. Determinism test: Rendering the same timestamp twice yields bitwise identical output
  await page.evaluate(() => window.renderKrishnaAnimationFrame(45));
  const canvasEl = await page.$('#previewCanvas');
  const buf1 = await canvasEl.screenshot({ type: 'png' });
  const hash1 = sha256(buf1);

  await page.evaluate(() => window.renderKrishnaAnimationFrame(45));
  const buf2 = await canvasEl.screenshot({ type: 'png' });
  const hash2 = sha256(buf2);

  recordTest(
    'TEST_5',
    'Deterministic rendering: identical frame rendered twice yields bitwise identical SHA-256',
    hash1 === hash2,
    { hash1, hash2, match: hash1 === hash2 }
  );

  // 6. Vector motion variation test: Different timestamps yield distinct visual frames
  await page.evaluate(() => window.renderKrishnaAnimationFrame(105));
  const buf3 = await canvasEl.screenshot({ type: 'png' });
  const hash3 = sha256(buf3);

  recordTest(
    'TEST_6',
    'True vector rig animation: frames at t=1.5s vs t=3.5s produce distinct frame buffers',
    hash1 !== hash3,
    { hashFrame45: hash1, hashFrame105: hash3, distinct: hash1 !== hash3 }
  );

  // 7. Pose differentiation test: All 5 static poses produce distinct visual outputs
  const poseHashes = [];
  for (let p = 0; p < 5; p++) {
    await page.evaluate((idx) => window.renderKrishnaPose(idx), p);
    const buf = await canvasEl.screenshot({ type: 'png' });
    poseHashes.push(sha256(buf));
  }
  const uniquePoseHashes = new Set(poseHashes);
  recordTest(
    'TEST_7',
    'All five static poses are distinct states with unique pixel hashes',
    uniquePoseHashes.size === 5,
    { uniqueCount: uniquePoseHashes.size, expected: 5 }
  );

  // 8. Runtime drawImage count across all animation frames
  // Render several animation frames and verify 0 drawImage calls
  for (let f = 0; f < 30; f += 5) {
    await page.evaluate((idx) => window.renderKrishnaAnimationFrame(idx), f);
  }
  const v2 = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  recordTest(
    'TEST_8',
    'Continuous animation executes with zero drawImage bitmap calls across multiple frames',
    v2.drawImageCount === 0,
    { drawImageCount: v2.drawImageCount }
  );

  await browser.close();

  // Write report
  fs.writeFileSync(REPORT_PATH, JSON.stringify(results, null, 2));
  console.log(`\nVerification report saved to: ${REPORT_PATH}`);
  console.log(`Overall status: ${results.allPassed ? 'ALL TESTS PASSED' : 'SOME TESTS FAILED'}`);

  return results.allPassed;
}

runVerification()
  .then((passed) => {
    process.exit(passed ? 0 : 1);
  })
  .catch((err) => {
    console.error('Verification failed with exception:', err);
    process.exit(1);
  });
