import { chromium } from 'playwright-core';
import fs from 'node:fs';

async function test() {
  const browser = await chromium.launch({ executablePath: 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  
  // We can render krishna into stage
  await page.goto('file://D:/Video maker/reel/renders/daily_full_episodes/stage.html');
  await page.evaluate(() => {
    // Let's see what's on window
    console.log(Object.keys(window));
  });
  await browser.close();
}
test();
