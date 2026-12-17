/**
 * render_krishna_welcoming_animation.mjs - Renders the 5-Second Animation Prototype
 * Scene: "Krishna welcomes an old friend" (150 frames @ 30 FPS)
 * Purely executable TypeScript Canvas code. Zero bitmap artwork.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const RENDER_DIR = path.resolve('reel/renders/krishna_welcoming_prototype');
const FRAMES_DIR = path.join(RENDER_DIR, 'frames');
const STAGE_URL = 'file://' + path.resolve('reel/renders/krishna_code_poses/stage.html').replace(/\\/g, '/');
const TOTAL_FRAMES = 150;
const FPS = 30;

function runCommand(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'inherit'] });
    p.on('close', code => (code === 0 ? resolve() : reject(new Error(`${cmd} exited with ${code}`))));
    p.on('error', reject);
  });
}

async function main() {
  console.log('============================================================');
  console.log(`Rendering Krishna 5-Second Animation Prototype (${TOTAL_FRAMES} frames @ ${FPS} FPS)`);
  console.log('============================================================');

  fs.mkdirSync(FRAMES_DIR, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });

  console.log(`Loading stage: ${STAGE_URL}`);
  await page.goto(STAGE_URL);
  await page.waitForFunction(() => typeof window.renderKrishnaAnimationFrame === 'function');

  const initialVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('Initial code-only assertion:', initialVerification);
  if (!initialVerification.passed) {
    throw new Error(`Initial verification failed: ${JSON.stringify(initialVerification)}`);
  }

  const t0 = Date.now();

  for (let f = 0; f < TOTAL_FRAMES; f++) {
    await page.evaluate((frameIdx) => {
      window.renderKrishnaAnimationFrame(frameIdx);
    }, f);

    const canvasEl = await page.$('#previewCanvas');
    const buf = await canvasEl.screenshot({ type: 'png' });
    const framePath = path.join(FRAMES_DIR, `frame_${String(f).padStart(4, '0')}.png`);
    fs.writeFileSync(framePath, buf);

    if (f % 25 === 0 || f === TOTAL_FRAMES - 1) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      const timeSec = (f / FPS).toFixed(2);
      console.log(`  Frame ${f + 1}/${TOTAL_FRAMES} (t=${timeSec}s, ${elapsed}s elapsed)`);
    }
  }

  // Final code-only verification
  const finalVerification = await page.evaluate(() => window.verifyCodeOnlyRenderer());
  console.log('\nFinal code-only verification after 150 frames rendered:');
  console.log(`- drawImage call count: ${finalVerification.drawImageCount} (Expected: 0)`);
  console.log(`- HTML <img>/image/video tag count: ${finalVerification.imgTagCount} (Expected: 0)`);
  console.log(`- External network fetch count: ${finalVerification.externalFetchCount} (Expected: 0)`);
  console.log(`- Passed: ${finalVerification.passed}`);

  if (!finalVerification.passed) {
    throw new Error(`Code-only assertion FAILED! ${JSON.stringify(finalVerification)}`);
  }

  await browser.close();

  // Verify frames on disk
  const frames = fs.readdirSync(FRAMES_DIR).filter(x => x.startsWith('frame_') && x.endsWith('.png'));
  console.log(`\nVerified ${frames.length}/${TOTAL_FRAMES} frames rendered.`);

  // Encode MP4 with Rec.709 VUI tags
  const mp4Path = path.join(RENDER_DIR, 'krishna_welcoming_prototype.mp4');
  console.log(`\nEncoding MP4: ${mp4Path}...`);

  await runCommand('ffmpeg', [
    '-y', '-v', 'error',
    '-framerate', String(FPS),
    '-i', path.join(FRAMES_DIR, 'frame_%04d.png'),
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-color_primaries', 'bt709',
    '-color_trc', 'bt709',
    '-colorspace', 'bt709',
    '-crf', '17',
    '-preset', 'slow',
    '-movflags', '+faststart',
    mp4Path
  ]);

  const stat = fs.statSync(mp4Path);
  console.log(`MP4 successfully generated: ${mp4Path} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
}

main().catch(err => {
  console.error('Fatal error rendering animation:', err);
  process.exit(1);
});
