import { chromium } from 'playwright-core';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// 1. Bundle krishna_poses_test
execSync('npx esbuild src/renderer/scenes/krishna_welcoming_animation.ts --bundle --outfile=renders/krishna_benchmark.js --format=iife --platform=browser --global-name=KrishnaAnim', { cwd: 'd:/Video maker/reel', stdio: 'inherit' });

// 2. HTML to render it
const htmlContent = `<!DOCTYPE html>
<html>
<body>
<canvas id="c" width="1080" height="1920"></canvas>
<script src="krishna_benchmark.js"></script>
<script>
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  KrishnaAnim.renderKrishnaAnimationFrame(ctx, 75, 150, 1080, 1920);
</script>
</body>
</html>`;
fs.writeFileSync('d:/Video maker/reel/renders/krishna_test.html', htmlContent);

async function run() {
  const browser = await chromium.launch({ executablePath: 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://D:/Video maker/reel/renders/krishna_test.html');
  await page.waitForTimeout(500);
  const canvas = await page.$('#c');
  await canvas.screenshot({ path: 'd:/Video maker/reel/renders/krishna_benchmark_frame.png' });
  await browser.close();
  console.log('Saved krishna_benchmark_frame.png');
}
run();
