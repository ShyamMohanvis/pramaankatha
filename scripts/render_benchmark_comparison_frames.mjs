/**
 * render_benchmark_comparison_frames.mjs
 * Renders key benchmark frames from all 4 upgraded episodes at 1080x1920.
 * Enforces strict runtime code-only assertions (0 drawImage, 0 bitmaps, 0 external fetches).
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const OUT_DIR = path.resolve(ROOT_DIR, 'renders/batch_2026_11_21/benchmark_frames');
const STAGE_HTML = 'file://' + path.resolve(ROOT_DIR, 'renders/daily_full_episodes/stage.html').replace(/\\/g, '/');

const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';
function getLaunchOptions() {
  return fs.existsSync(CHROMIUM_PATH) ? { executablePath: CHROMIUM_PATH } : {};
}

const FRAMES_TO_CAPTURE = [
  // Reel 06: Karna and the Kavach-Kundal
  { epId: 'reel_06_karna_daan', frame: 50, name: 'karna_hero_kavach' },
  { epId: 'reel_06_karna_daan', frame: 240, name: 'indra_brahmin_disguise' },
  { epId: 'reel_06_karna_daan', frame: 680, name: 'karna_donation_offer' },
  { epId: 'reel_06_karna_daan', frame: 800, name: 'indra_divine_reveal' },

  // Reel 05: Mahadev Neelkanth
  { epId: 'reel_05_neelkanth', frame: 80, name: 'shiva_ocean_churning' },
  { epId: 'reel_05_neelkanth', frame: 380, name: 'shiva_padmasana_kailash' },
  { epId: 'reel_05_neelkanth', frame: 520, name: 'shiva_cupping_halahala' },
  { epId: 'reel_05_neelkanth', frame: 700, name: 'shiva_neelkanth_drinking_glow' },
  { epId: 'reel_05_neelkanth', frame: 840, name: 'shiva_abhaya_blessing' },

  // Reel 08: The Little Clay Elephant
  { epId: 'reel_08_clay_elephant', frame: 80, name: 'tara_workbench_accident' },
  { epId: 'reel_08_clay_elephant', frame: 350, name: 'tara_grandfather_guidance' },
  { epId: 'reel_08_clay_elephant', frame: 520, name: 'tara_macro_repair' },
  { epId: 'reel_08_clay_elephant', frame: 980, name: 'tara_grandfather_pride' },

  // Reel 07: What If the Moon Disappeared?
  { epId: 'reel_07_moon_disappears', frame: 40, name: 'moon_starry_coast_night' },
  { epId: 'reel_07_moon_disappears', frame: 180, name: 'moon_vanished_coast' },
  { epId: 'reel_07_moon_disappears', frame: 320, name: 'moon_tidal_force_diagram' },
  { epId: 'reel_07_moon_disappears', frame: 820, name: 'earth_atmospheric_axial_tilt' },
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  console.log('Launching browser for keyframe capture...');
  const browser = await chromium.launch(getLaunchOptions());
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log(`Navigating to stage: ${STAGE_HTML}`);
  await page.goto(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderDailyFullFrame === 'function');

  console.log(`\n--- Capturing ${FRAMES_TO_CAPTURE.length} Benchmark Keyframes ---`);

  for (let i = 0; i < FRAMES_TO_CAPTURE.length; i++) {
    const item = FRAMES_TO_CAPTURE[i];
    console.log(`[${i + 1}/${FRAMES_TO_CAPTURE.length}] Rendering ${item.epId} Frame ${item.frame} (${item.name})...`);

    await page.evaluate(({ epId, frame }) => {
      window.renderDailyFullFrame(epId, frame);
    }, item);

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    const outPath = path.join(OUT_DIR, `${item.name}.png`);
    fs.writeFileSync(outPath, buf);
    console.log(`  -> Saved ${outPath} (${buf.length} bytes)`);
  }

  // Runtime code-only assertion check
  const verification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('\nFinal code-only verification check:');
  console.log(`- drawImage call count: ${verification.drawImageCount} (Must be 0)`);
  console.log(`- <img> / media tag count: ${verification.imgTagCount} (Must be 0)`);
  console.log(`- External fetch count: ${verification.externalFetchCount} (Must be 0)`);
  console.log(`- Passed: ${verification.passed}`);

  await browser.close();

  if (!verification.passed) {
    throw new Error('Code-only assertion failed!');
  }
  console.log('\nAll benchmark frames successfully captured and verified code-only!');
}

main().catch(err => {
  console.error('Fatal error during benchmark frame capture:', err);
  process.exit(1);
});
