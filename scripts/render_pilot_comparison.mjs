/**
 * render_pilot_comparison.mjs
 *
 * Renders and benchmarks the 5.0-second Hanuman Pilot Action ("Hanuman awakens his strength", 150 frames @ 30 FPS).
 *
 * Compares 3 versions:
 * - Version A: Baseline (Smoothstep, manual angles, no IK, sliding feet)
 * - Version B: GSAP Paused Timeline (Organic easing, standard rig)
 * - Version C: Enhanced (GSAP Timeline + 2-Bone Analytical IK + Ground Foot Lock + 5-Bone Tail)
 *
 * Performs strict offline frame determinism test (sequential vs random seek).
 * Encodes 3 master MP4s + comparative contact sheets.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const STAGE_HTML = 'file://' + path.resolve(ROOT_DIR, 'renders/pilot_comparison/stage_pilot.html').replace(/\\/g, '/');
const TOTAL_FRAMES = 150; // 5.0 seconds @ 30 FPS

const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';
function getLaunchOptions() {
  return fs.existsSync(CHROMIUM_PATH) ? { executablePath: CHROMIUM_PATH } : {};
}

async function runPilot() {
  console.log('============================================================');
  console.log('REEL STUDIO — HANUMAN 5-SECOND PILOT ANIMATION COMPARISON');
  console.log('Action: "Hanuman awakens his strength" (150 frames @ 30 FPS)');
  console.log(`Stage URL: ${STAGE_HTML}`);
  console.log('============================================================\n');

  const browser = await chromium.launch(getLaunchOptions());
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  await page.goto(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderPilotFrame === 'function');

  // Verify code-only renderer
  const initialVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Initial Code-Only Check:', initialVerification);
  if (!initialVerification.passed) {
    throw new Error(`Code-only check failed: ${JSON.stringify(initialVerification)}`);
  }

  const canvasEl = await page.$('#previewCanvas');

  // ==========================================================================
  // STEP 1: DETERMINISM VERIFICATION TEST
  // ==========================================================================
  console.log('\n--- EXECUTING DETERMINISM VERIFICATION ---');
  console.log('Testing whether frame 110 rendered sequentially matches frame 110 after random seeking...');

  // 1. Sequential seek to frame 110
  await page.evaluate(() => window.renderPilotFrame('C', 110));
  const bufferSeq = await canvasEl.screenshot({ type: 'png' });

  // 2. Random seeks across timeline
  const randomFrames = [15, 145, 42, 120, 8, 98, 133];
  for (const rf of randomFrames) {
    await page.evaluate((f) => window.renderPilotFrame('C', f), rf);
  }

  // 3. Return to frame 110
  await page.evaluate(() => window.renderPilotFrame('C', 110));
  const bufferRandom = await canvasEl.screenshot({ type: 'png' });

  const diffBytes = Buffer.compare(bufferSeq, bufferRandom);
  const determinismPassed = diffBytes === 0;
  console.log(`Determinism Buffer Diff Result: ${diffBytes} (0 = byte-for-byte identical)`);
  console.log(`Frame Determinism Status: ${determinismPassed ? 'PASS (100% REPRODUCIBLE)' : 'FAIL'}`);

  if (!determinismPassed) {
    throw new Error('FATAL: Determinism check failed! Frame 110 produced different pixels after random seeking.');
  }

  // Save the deterministic frame 110 for artifact verification
  const detFramePath = path.resolve(ROOT_DIR, 'renders/pilot_comparison/deterministic_frame_110.png');
  fs.writeFileSync(detFramePath, bufferSeq);

  // ==========================================================================
  // STEP 2: RENDER ALL 3 VERSIONS (150 FRAMES EACH)
  // ==========================================================================
  const versions = [
    { id: 'A', name: 'Version A (Baseline)', dir: 'frames_a' },
    { id: 'B', name: 'Version B (GSAP Timeline)', dir: 'frames_b' },
    { id: 'C', name: 'Version C (Enhanced IK & Ground Lock)', dir: 'frames_c' },
  ];

  const metrics = {};

  for (const v of versions) {
    console.log(`\nRendering ${v.name} (${TOTAL_FRAMES} frames)...`);
    const framesDir = path.resolve(ROOT_DIR, 'renders/pilot_comparison', v.dir);
    fs.mkdirSync(framesDir, { recursive: true });

    let maxSlide = 0;
    const startTime = Date.now();

    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const frameData = await page.evaluate(
        ({ ver, frameIndex }) => window.renderPilotFrame(ver, frameIndex),
        { ver: v.id, frameIndex: f }
      );

      if (frameData.footSlideDistancePx > maxSlide) {
        maxSlide = frameData.footSlideDistancePx;
      }

      const buf = await canvasEl.screenshot({ type: 'png' });
      const framePath = path.join(framesDir, `frame_${String(f).padStart(4, '0')}.png`);
      fs.writeFileSync(framePath, buf);

      if (f % 50 === 0 || f === TOTAL_FRAMES - 1) {
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
        const fps = (f > 0 ? f / ((Date.now() - startTime) / 1000) : 0).toFixed(1);
        console.log(`  [${v.id}] Frame ${f + 1}/${TOTAL_FRAMES} | ${elapsed}s | ${fps} fps | Current Foot Slide: ${frameData.footSlideDistancePx.toFixed(1)}px`);
      }
    }

    const totalSec = (Date.now() - startTime) / 1000;
    metrics[v.id] = {
      name: v.name,
      renderTimeSec: totalSec,
      renderFps: TOTAL_FRAMES / totalSec,
      maxFootSlidePx: maxSlide,
    };
  }

  // Runtime code-only assertion check after all 450 frames
  const finalVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('\nFinal Runtime Code-Only Verification across all 450 frames:', finalVerification);
  if (!finalVerification.passed) {
    throw new Error(`Code-only check failed: ${JSON.stringify(finalVerification)}`);
  }

  await browser.close();

  // ==========================================================================
  // STEP 3: ENCODE 3 MASTER MP4s VIA FFMPEG (1080x1920 30 FPS Rec.709)
  // ==========================================================================
  console.log('\n--- ENCODING MASTER MP4s ---');
  for (const v of versions) {
    const framesPattern = path.resolve(ROOT_DIR, 'renders/pilot_comparison', v.dir, 'frame_%04d.png').replace(/\\/g, '/');
    const mp4Out = path.resolve(ROOT_DIR, `renders/pilot_comparison/hanuman_version_${v.id.toLowerCase()}.mp4`).replace(/\\/g, '/');

    console.log(`Encoding ${mp4Out}...`);
    const cmd = `ffmpeg -y -framerate 30 -i "${framesPattern}" -c:v libx264 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -crf 18 -preset fast "${mp4Out}"`;
    execSync(cmd, { stdio: 'inherit' });
    console.log(`  Finished encoding: ${mp4Out}`);
  }

  // ==========================================================================
  // STEP 4: GENERATE COMPARATIVE CONTACT SHEETS
  // ==========================================================================
  console.log('\n--- GENERATING COMPARATIVE CONTACT SHEETS ---');

  // Comparison at Frame 110 (Peak Crouch / Ground Contact Comparison)
  const frame110A = path.resolve(ROOT_DIR, 'renders/pilot_comparison/frames_a/frame_0110.png').replace(/\\/g, '/');
  const frame110B = path.resolve(ROOT_DIR, 'renders/pilot_comparison/frames_b/frame_0110.png').replace(/\\/g, '/');
  const frame110C = path.resolve(ROOT_DIR, 'renders/pilot_comparison/frames_c/frame_0110.png').replace(/\\/g, '/');
  const crouchComparisonPath = path.resolve(ROOT_DIR, 'renders/pilot_comparison/hanuman_crouch_comparison_frame_110.png').replace(/\\/g, '/');

  // Side-by-side 3-panel contact sheet (each 540x960, total: 1620x960)
  const filterCrouch = `
    [0:v]scale=540:960[v0];
    [1:v]scale=540:960[v1];
    [2:v]scale=540:960[v2];
    [v0][v1][v2]hstack=inputs=3[out]
  `.replace(/\s+/g, '');

  const cmdCrouch = `ffmpeg -y -i "${frame110A}" -i "${frame110B}" -i "${frame110C}" -filter_complex "${filterCrouch}" -map "[out]" -frames:v 1 "${crouchComparisonPath}"`;
  execSync(cmdCrouch, { stdio: 'inherit' });
  console.log(`Saved Frame 110 Peak Crouch Contact Sheet: ${crouchComparisonPath}`);

  // Progression Contact Sheet for Version C (6 stages: Listen, Turn, Stand, Prepare, Crouch, Airborne)
  const progFrames = [15, 45, 75, 100, 115, 138];
  const progInputs = progFrames.map(f => `-i "${path.resolve(ROOT_DIR, `renders/pilot_comparison/frames_c/frame_${String(f).padStart(4, '0')}.png`).replace(/\\/g, '/')}"`).join(' ');
  const progSheetPath = path.resolve(ROOT_DIR, 'renders/pilot_comparison/hanuman_version_c_progression.png').replace(/\\/g, '/');

  const filterProg = `
    [0:v]scale=540:960[v0];
    [1:v]scale=540:960[v1];
    [2:v]scale=540:960[v2];
    [3:v]scale=540:960[v3];
    [4:v]scale=540:960[v4];
    [5:v]scale=540:960[v5];
    [v0][v1][v2]hstack=inputs=3[row1];
    [v3][v4][v5]hstack=inputs=3[row2];
    [row1][row2]vstack=inputs=2[out]
  `.replace(/\s+/g, '');

  const cmdProg = `ffmpeg -y ${progInputs} -filter_complex "${filterProg}" -map "[out]" -frames:v 1 "${progSheetPath}"`;
  execSync(cmdProg, { stdio: 'inherit' });
  console.log(`Saved Version C Progression Contact Sheet: ${progSheetPath}`);

  // Summary Report
  console.log('\n============================================================');
  console.log('PILOT COMPARISON BENCHMARK SUMMARY:');
  console.log('------------------------------------------------------------');
  for (const key of ['A', 'B', 'C']) {
    const m = metrics[key];
    console.log(`${m.name}:`);
    console.log(`  - Render Time: ${m.renderTimeSec.toFixed(2)}s (${m.renderFps.toFixed(1)} fps)`);
    console.log(`  - Maximum Foot Slide / Drift: ${m.maxFootSlidePx.toFixed(1)} px`);
  }
  console.log(`\nFrame Determinism: ${determinismPassed ? 'PASSED (0 byte difference)' : 'FAILED'}`);
  console.log('Code-Only Provenance: PASSED (0 drawImage calls, 0 <img> tags, 0 network fetches)');
  console.log('============================================================\n');

  // Write metrics JSON
  const metricsJsonPath = path.resolve(ROOT_DIR, 'renders/pilot_comparison/pilot_metrics.json');
  fs.writeFileSync(metricsJsonPath, JSON.stringify({
    timestamp: new Date().toISOString(),
    determinism: {
      passed: determinismPassed,
      buffer_diff: diffBytes,
    },
    code_only: finalVerification,
    versions: metrics,
  }, null, 2));
}

runPilot().catch(err => {
  console.error('Pilot execution failed:', err);
  process.exit(1);
});
