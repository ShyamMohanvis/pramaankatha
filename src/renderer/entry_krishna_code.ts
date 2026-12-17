/**
 * entry_krishna_code.ts - Browser entry point for Krishna Code Animation Engine
 * Bundled via esbuild and executed in Playwright headless Chromium.
 */

import { renderKrishnaPoseScene, KRISHNA_5_POSES } from './scenes/krishna_poses_test';
import { renderKrishnaAnimationFrame } from './scenes/krishna_welcoming_animation';

declare global {
  interface Window {
    renderKrishnaPose: (poseIndex: number) => void;
    renderKrishnaAnimationFrame: (frameIndex: number) => void;
    verifyCodeOnlyRenderer: () => {
      passed: boolean;
      drawImageCount: number;
      imgTagCount: number;
      externalFetchCount: number;
      details: string[];
    };
  }
}

// -------------------------------------------------------------
// Runtime Instrumentation to guarantee 100% code-only rendering
// -------------------------------------------------------------
let drawImageCallCount = 0;
let externalFetchCount = 0;
const violationDetails: string[] = [];

// Intercept drawImage
const originalDrawImage = CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage = function (...args: any[]) {
  drawImageCallCount++;
  const firstArg = args[0];
  const type = firstArg ? firstArg.constructor?.name : 'unknown';
  violationDetails.push(`drawImage called with ${type}`);
  return (originalDrawImage as any).apply(this, args);
};

// Intercept fetch
if (typeof window !== 'undefined' && window.fetch) {
  const originalFetch = window.fetch;
  window.fetch = function (...args: any[]) {
    externalFetchCount++;
    violationDetails.push(`window.fetch called with ${args[0]}`);
    return originalFetch.apply(this, args as any);
  };
}

const canvas = document.getElementById('previewCanvas') as HTMLCanvasElement;
const ctx = canvas?.getContext('2d');

window.renderKrishnaPose = (poseIndex: number) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  renderKrishnaPoseScene(ctx, poseIndex, canvas.width, canvas.height);
};

window.renderKrishnaAnimationFrame = (frameIndex: number) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  renderKrishnaAnimationFrame(ctx, frameIndex, 150, canvas.width, canvas.height);
};

window.verifyCodeOnlyRenderer = () => {
  const imgTags = document.querySelectorAll('img, image, video');
  const imgTagCount = imgTags.length;

  const passed = drawImageCallCount === 0 && imgTagCount === 0 && externalFetchCount === 0;

  return {
    passed,
    drawImageCount: drawImageCallCount,
    imgTagCount,
    externalFetchCount,
    details: violationDetails,
  };
};

console.log('Krishna Code Animation Engine initialized.');
