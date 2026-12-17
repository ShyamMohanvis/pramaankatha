import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

async function test() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const stageUrl = 'file:///' + path.resolve('D:/Video maker/reel/renders/benchmark_hanuman_jambavan/stage.html').replace(/\\/g, '/');
  await page.goto(stageUrl);
  await page.waitForFunction(() => typeof window.renderBenchmarkPose === 'function');
  await page.evaluate(() => window.renderBenchmarkPose(4));
  const canvasEl = await page.waitForSelector('#previewCanvas');
  const buf = await canvasEl.screenshot({ type: 'png' });
  const outPath = path.resolve('D:/Video maker/reel/renders/benchmark_hanuman_jambavan/poses/pose_4.png');
  fs.writeFileSync(outPath, buf);
  console.log('Saved pose_4.png:', buf.length, 'bytes');
  await browser.close();
}
test().catch(console.error);
