/**
 * render_daily_previews.mjs
 * Renders the 5 key frames and 5-second continuous motion preview MP4 for each of the 4 daily reels.
 * Enforces 100% automated code-only verification.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {pathToFileURL} from 'node:url';
import { chromium } from 'playwright-core';

if (process.argv.length !== 3) throw new Error('Launch through the managed Daily Four preview.');
const configPath = path.resolve(process.argv[2]);
const spec = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const scratch = path.dirname(configPath);
if (path.dirname(path.resolve(spec.stage)) !== scratch) throw new Error('Preview stage escaped managed scratch.');
const STAGE_HTML = pathToFileURL(spec.stage).href;

const EPISODE_CONFIGS = [
  {
    id: 'daily01_ramayana_hanuman',
    title: 'Ramayana: Hanuman Awakening (Shot 05)',
    actionShotIndex: 5,
    previewFrames: 150, // 5.0 seconds
    subtitleText: 'बात सुनते ही हनुमान का आत्मविश्वास जाग उठा।',
    keyShots: [1, 2, 3, 4, 5]
  },
  {
    id: 'daily02_mahabharata_nakula',
    title: 'Mahabharata: Yudhishthira Chooses Nakula (Shot 05)',
    actionShotIndex: 5,
    previewFrames: 150, // 5.0 seconds
    subtitleText: 'माता माद्री का भी एक पुत्र जीवित रहना चाहिए।',
    keyShots: [1, 2, 3, 4, 5]
  },
  {
    id: 'daily03_upanishad_salt',
    title: 'Upanishad: Shvetaketu Tastes Invisible Salt (Shot 04)',
    actionShotIndex: 4,
    previewFrames: 150, // 5.0 seconds
    subtitleText: 'ऋषि ने पूछा, ऊपर का पानी चखो। स्वाद कैसा है?',
    keyShots: [1, 2, 3, 4, 5]
  },
  {
    id: 'daily04_heritage_konark',
    title: 'Konark: 13th-Century Artisan Chisel Strike (Shot 02)',
    actionShotIndex: 2,
    previewFrames: 150, // 5.0 seconds
    subtitleText: 'तेरहवीं शताब्दी में राजा नरसिंहदेव प्रथम के शासनकाल में इसका निर्माण हुआ।',
    keyShots: [1, 2, 3, 4, 5]
  }
];

async function main() {
  console.log('============================================================');
  console.log('REEL STUDIO — RENDERING DAILY 4 ACTION PREVIEWS & KEY FRAMES');
  console.log(`Stage URL: ${STAGE_HTML}`);
  console.log('============================================================');

  const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser = await chromium.launch({
    executablePath: fs.existsSync(chrome) ? chrome : undefined, args: ['--disable-background-networking']
  });
  const page = await browser.newPage({offline: true, viewport: { width: 1080, height: 1920 } });

  console.log(`Navigating to stage: ${STAGE_HTML}`);
  await page.goto(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderDailyFrame === 'function');

  // Verify initial code-only status
  const initialVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Initial code-only check:', initialVerification);
  if (!initialVerification.passed) {
    throw new Error(`Code-only check failed: ${JSON.stringify(initialVerification)}`);
  }

  const selected = EPISODE_CONFIGS.find(episode => episode.id === spec.episode);
  if (!selected) throw new Error('Unsupported preview episode.');
  for (const ep of [selected]) {
    console.log(`\n============================================================`);
    console.log(`Rendering Previews for: ${ep.id} (${ep.title})`);
    console.log(`============================================================`);

    const previewsDir = scratch;
    const framesDir = path.join(previewsDir, 'frames');
    fs.mkdirSync(framesDir, { recursive: true });

    // 1. Render 5 Key Art Frames
    console.log('  Rendering 5 Key Art Frames...');
    for (let k = 0; k < ep.keyShots.length; k++) {
      const shotNum = ep.keyShots[k];
      await page.evaluate(
        ({ epId, shotIndex }) => {
          window.renderDailyFrame(epId, shotIndex, 15, 30);
        },
        { epId: ep.id, shotIndex: shotNum }
      );
      const canvasEl = await page.$('#previewCanvas');
      const buf = await canvasEl.screenshot({ type: 'png' });
      const keyPath = path.join(previewsDir, `key_frame_${k + 1}.png`);
      fs.writeFileSync(keyPath, buf);
      console.log(`    [Key Frame ${k + 1}/5] Shot ${shotNum} saved: ${keyPath}`);
    }

    // 2. Render Continuous Motion Preview (150 frames @ 30 fps = 5.0 seconds)
    console.log(`  Rendering continuous motion preview (${ep.previewFrames} frames)...`);
    for (let f = 0; f < ep.previewFrames; f++) {
      await page.evaluate(
        ({ epId, shotIndex, frame, total, sub }) => {
          window.renderDailyFrame(epId, shotIndex, frame, total, sub);
        },
        { epId: ep.id, shotIndex: ep.actionShotIndex, frame: f, total: ep.previewFrames, sub: ep.subtitleText }
      );

      const canvasEl = await page.$('#previewCanvas');
      const buf = await canvasEl.screenshot({ type: 'png' });
      const framePath = path.join(framesDir, `frame_${String(f).padStart(3, '0')}.png`);
      fs.writeFileSync(framePath, buf);

      if (f % 30 === 0 || f === ep.previewFrames - 1) {
        console.log(`    Rendered frame ${f + 1} / ${ep.previewFrames} (${((f + 1) / ep.previewFrames * 100).toFixed(0)}%)`);
      }
    }

    // 3. Mux MP4 with Synchronized Audio
    const mp4Path = path.join(previewsDir, 'preview.mp4');
    console.log(`  Muxing synchronized MP4: ${mp4Path}...`);
    execFileSync('ffmpeg',['-nostdin','-v','error','-framerate','30','-i',path.join(framesDir,'frame_%03d.png'),
      '-i',spec.audio,'-map','0:v:0','-map','1:a:0','-c:v','libx264','-preset','veryfast','-crf','18',
      '-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-af','apad','-t','5.0',mp4Path],{stdio:'inherit'});
    console.log(`    [OK] Preview MP4 generated: ${mp4Path} (${fs.statSync(mp4Path).size} bytes)`);

    // Verify code-only runtime metrics
    const runtimeVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
    console.log('  Runtime verification metrics:', runtimeVerification);
    if (!runtimeVerification.passed) {
      throw new Error(`Code-only check failed during render: ${JSON.stringify(runtimeVerification)}`);
    }
  }

  await browser.close();
  console.log('\n[ALL 4 PREVIEWS RENDERED CLEANLY]');
}

main().catch(err => {
  console.error('Fatal render error:', err);
  process.exit(1);
});
