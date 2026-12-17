/**
 * render_previews_005_elevenlabs.mjs
 * Renders the 3 action previews for Milestone 005A with Bunty (Eleven v4) voiceover
 * and executes 100% automated code-only verification.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('reel');
const OUT_DIR = path.resolve(ROOT_DIR, 'renders/krishna_sudama_005_elevenlabs');
const PREVIEWS_DIR = path.resolve(OUT_DIR, 'previews');
const STAGE_URL = 'file://' + path.resolve(PREVIEWS_DIR, 'stage.html').replace(/\\/g, '/');
const AUDIO_DIR = path.resolve(OUT_DIR, 'audio');

const AUDIO_DELAYS = {
  preview_a_opening: { wav: path.resolve(AUDIO_DIR, 'scene_01.wav'), delayMs: 250 },
  preview_b_reunion: { wav: path.resolve(AUDIO_DIR, 'scene_04.wav'), delayMs: 150 },
  preview_c_gift: { wav: path.resolve(AUDIO_DIR, 'scene_06.wav'), delayMs: 150 },
};

async function main() {
  console.log('============================================================');
  console.log('REEL STUDIO — RENDERING MILESTONE 005A ACTION PREVIEWS');
  console.log('Voice: Bunty - Fun Podcast Host (Eleven v4)');
  console.log(`Stage URL: ${STAGE_URL}`);
  console.log('============================================================');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log(`Navigating to stage: ${STAGE_URL}`);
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

  const previewSummaries = [];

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

      if (f % 30 === 0 || f === cfg.frameCount - 1) {
        console.log(`  Rendered frame ${f + 1} / ${cfg.frameCount} (${((f + 1) / cfg.frameCount * 100).toFixed(0)}%)`);
      }
    }

    // Encode MP4 muxed with synchronized audio
    const mp4Path = path.join(PREVIEWS_DIR, `${cfg.id}.mp4`);
    const audioCfg = AUDIO_DELAYS[cfg.id];
    console.log(`  Muxing synchronized MP4: ${mp4Path}...`);
    
    const ffmpegCmd = [
      'ffmpeg -y',
      `-framerate 30 -i "${path.join(framesDir, 'frame_%03d.png')}"`,
      `-i "${audioCfg.wav}"`,
      `-filter_complex "[1:a]adelay=${audioCfg.delayMs}|${audioCfg.delayMs}[aout]"`,
      '-map 0:v -map "[aout]"',
      '-c:v libx264 -pix_fmt yuv420p -crf 18',
      '-c:a aac -b:a 192k',
      '-shortest',
      `"${mp4Path}"`
    ].join(' ');

    try {
      execSync(ffmpegCmd, { stdio: 'pipe' });
      const stat = fs.statSync(mp4Path);
      console.log(`  Saved MP4: ${mp4Path} (${(stat.size / 1024).toFixed(1)} KB)`);
      previewSummaries.push({
        id: cfg.id,
        title: cfg.title,
        frameCount: cfg.frameCount,
        durationSec: (cfg.frameCount / 30).toFixed(2),
        mp4File: path.basename(mp4Path),
        sizeKb: (stat.size / 1024).toFixed(1),
      });
    } catch (err) {
      console.error(`  Warning: FFmpeg encoding error for ${cfg.id}:`, err.message);
    }
  }

  // Final runtime verification across all rendered preview frames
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

  // Save verification report
  const reportPath = path.join(PREVIEWS_DIR, 'previews_verification.json');
  fs.writeFileSync(
    reportPath,
    JSON.stringify(
      {
        production_id: 'krishna_sudama_005_elevenlabs',
        voice_id: '3OUAuH7CeDSQhCCijs1Y',
        voice_name: 'Bunty - Fun Podcast Host',
        code_only_verified: finalVerification.passed,
        drawImage_calls: finalVerification.drawImageCount,
        html_img_tags: finalVerification.imgTagCount,
        network_fetches: finalVerification.externalFetchCount,
        previews: previewSummaries,
        timestamp: new Date().toISOString(),
      },
      null,
      2
    )
  );
  console.log(`Saved preview verification report: ${reportPath}`);
}

main().catch((err) => {
  console.error('Fatal error rendering previews:', err);
  process.exit(1);
});
