import { chromium } from 'playwright-core';
import path from 'node:path';

async function test() {
  const browser = await chromium.launch({ executablePath: 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://D:/Video maker/reel/renders/daily_full_episodes/stage.html');
  
  const results = await page.evaluate(() => {
    const timelines = window.EPISODE_TIMELINES;
    const report = [];
    const canvas = document.getElementById('previewCanvas');
    const ctx = canvas.getContext('2d');
    
    for (const [epId, tl] of Object.entries(timelines)) {
      for (const cue of tl.subtitles) {
        ctx.font = '600 28px "Segoe UI", "Noto Sans Devanagari", sans-serif';
        const singleW = ctx.measureText(cue.text).width;
        report.push({
          epId,
          cueId: cue.id,
          text: cue.text,
          singleW: Math.round(singleW)
        });
      }
    }
    return report;
  });
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
}
test();
