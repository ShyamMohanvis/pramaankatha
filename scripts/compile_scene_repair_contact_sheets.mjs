/**
 * compile_scene_repair_contact_sheets.mjs
 * Renders the exact sample frames needed for:
 * 1. Four 18-frame scene contact sheets (6 scenes x 3 samples: first, mid, last)
 * 2. Scene boundary transition contact sheet (5 boundaries x 5 frames: N-2, N-1, N, N+1, N+2)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const STAGE_HTML = 'file://' + path.resolve(ROOT_DIR, 'renders/daily_full_episodes/stage.html').replace(/\\/g, '/');
const OUTPUT_DIR = path.resolve(ROOT_DIR, 'renders/daily_scene_dispatch_repair');
const FRAMES_CACHE_DIR = path.join(OUTPUT_DIR, 'contact_sheet_frames');

async function main() {
  console.log('============================================================');
  console.log('EXTRACTING HIGH-RES FRAMES FOR SCENE CONTACT SHEETS');
  console.log(`Stage: ${STAGE_HTML}`);
  console.log('============================================================\n');

  fs.mkdirSync(FRAMES_CACHE_DIR, { recursive: true });

  const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe';
  const launchOpts = fs.existsSync(CHROMIUM_PATH) ? { executablePath: CHROMIUM_PATH } : {};
  const browser = await chromium.launch(launchOpts);
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderDailyFullFrame === 'function');

  const timelines = await page.evaluate(() => window.EPISODE_TIMELINES);
  const canvasEl = await page.$('#previewCanvas');

  const frameMetadata = {
    eighteenFrames: {},
    boundaryFrames: {},
  };

  // 1. Extract 18 frames per episode (6 scenes x 3: first, mid, last)
  for (const [epId, timeline] of Object.entries(timelines)) {
    console.log(`Extracting 18 frames for ${epId}...`);
    frameMetadata.eighteenFrames[epId] = [];

    const epDir = path.join(FRAMES_CACHE_DIR, epId);
    fs.mkdirSync(epDir, { recursive: true });

    for (let sIdx = 0; sIdx < timeline.scenes.length; sIdx++) {
      const s = timeline.scenes[sIdx];
      const firstF = s.startFrame;
      const lastF = s.endFrame - 1;
      const midF = Math.floor((firstF + lastF) / 2);

      const samples = [
        { type: 'first', frame: firstF, label: `S${sIdx + 1} START (f${firstF})` },
        { type: 'mid', frame: midF, label: `S${sIdx + 1} MID (f${midF})` },
        { type: 'last', frame: lastF, label: `S${sIdx + 1} END (f${lastF})` },
      ];

      for (const sample of samples) {
        await page.evaluate(
          ({ ep, f }) => window.renderDailyFullFrame(ep, f),
          { ep: epId, f: sample.frame }
        );
        const fileName = `${epId}_s${sIdx + 1}_${sample.type}_f${sample.frame}.png`;
        const filePath = path.join(epDir, fileName);
        await canvasEl.screenshot({ path: filePath });

        frameMetadata.eighteenFrames[epId].push({
          sceneIndex: sIdx + 1,
          sceneId: s.sceneId,
          storyBeatId: s.storyBeatId,
          cameraPreset: s.cameraPreset,
          sampleType: sample.type,
          frame: sample.frame,
          label: sample.label,
          filePath,
        });
      }
    }
  }

  // 2. Extract Boundary Frames for Ramayana (5 boundaries x 5 frames: N-2, N-1, N, N+1, N+2)
  console.log(`Extracting transition boundary frames for Ramayana...`);
  const ramayanaTimeline = timelines['daily01_ramayana_hanuman'];
  frameMetadata.boundaryFrames['daily01_ramayana_hanuman'] = [];
  const boundDir = path.join(FRAMES_CACHE_DIR, 'ramayana_boundaries');
  fs.mkdirSync(boundDir, { recursive: true });

  for (let sIdx = 0; sIdx < ramayanaTimeline.scenes.length - 1; sIdx++) {
    const sCurrent = ramayanaTimeline.scenes[sIdx];
    const sNext = ramayanaTimeline.scenes[sIdx + 1];
    const boundaryFrame = sCurrent.endFrame; // boundary point N

    const boundaryOffsets = [-2, -1, 0, 1, 2];
    for (const offset of boundaryOffsets) {
      const f = boundaryFrame + offset;
      await page.evaluate(
        ({ ep, frame }) => window.renderDailyFullFrame(ep, frame),
        { ep: 'daily01_ramayana_hanuman', frame: f }
      );
      const tag = offset < 0 ? `N${offset}` : (offset === 0 ? `N` : `N+${offset}`);
      const fileName = `bound_s${sIdx + 1}_to_s${sIdx + 2}_${tag}_f${f}.png`;
      const filePath = path.join(boundDir, fileName);
      await canvasEl.screenshot({ path: filePath });

      frameMetadata.boundaryFrames['daily01_ramayana_hanuman'].push({
        boundaryIndex: sIdx + 1,
        transition: `${sCurrent.sceneId} -> ${sNext.sceneId}`,
        transitionType: sNext.transition ? sNext.transition.type : 'cut',
        offset,
        tag,
        frame: f,
        filePath,
      });
    }
  }

  await browser.close();

  const metaPath = path.join(FRAMES_CACHE_DIR, 'frame_metadata.json');
  fs.writeFileSync(metaPath, JSON.stringify(frameMetadata, null, 2));
  console.log(`Frame metadata written to ${metaPath}`);

  // 3. Trigger Python compiler to stitch contact sheets
  console.log('Stitching contact sheets with Python...');
  const pythonScript = path.join(ROOT_DIR, 'scripts/assemble_scene_contact_sheets.py');
  execSync(`python "${pythonScript}"`, { stdio: 'inherit' });
}

main().catch((err) => {
  console.error('Extraction failed:', err);
  process.exit(1);
});
