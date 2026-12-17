/** Existing Canvas stage driven by a managed job. */
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {chromium} from 'playwright-core';

if (process.argv.length !== 3) throw new Error('Launch through the managed Daily Four renderer.');
const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const scratch = path.dirname(path.resolve(process.argv[2]));
for (const file of [spec.stage, spec.output]) {
  if (path.dirname(path.resolve(file)) !== scratch) throw new Error('Render path escaped managed job.');
}
const fallback = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const opts = {args: ['--disable-background-networking', '--disable-component-update']};
if (fs.existsSync(fallback)) opts.executablePath = fallback;
const browser = await chromium.launch(opts);
try {
  const ctx = await browser.newContext({offline: true, viewport: {width: 1080, height: 1920}});
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(spec.stage).href);
  await page.waitForFunction(() => typeof window.renderDailyFullFrame === 'function');
  const canvas = page.locator('#previewCanvas');
  const frames = path.join(scratch, 'frames');
  fs.mkdirSync(frames);
  for (let i = 0; i < spec.frames; i++) {
    await page.evaluate(({episode, i}) => window.renderDailyFullFrame(episode, i),
                         {episode: spec.episode, i});
    await canvas.screenshot({path: path.join(frames, 'frame_' + String(i).padStart(4, '0') + '.png')});
    if (i % 100 === 0) console.log('Rendered frame ' + (i + 1) + ' / ' + spec.frames);
  }
  const result = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  if (!result.passed || result.drawImageCount || result.imgTagCount || result.externalFetchCount) {
    throw new Error('Code-only renderer verification failed: ' + JSON.stringify(result));
  }
  fs.writeFileSync(path.join(scratch, 'runtime_code_only_verification.json'), JSON.stringify(result));
  execFileSync('ffmpeg', ['-nostdin','-v','error','-framerate','30','-i',
    path.join(frames,'frame_%04d.png'),'-i',spec.audio,'-af','apad','-c:v','libx264',
    '-preset','slow','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k',
    '-ar','48000','-t',String(spec.frames/30),'-movflags','+faststart',spec.output], {stdio:'inherit'});
} finally {
  await browser.close();
}

