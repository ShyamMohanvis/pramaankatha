/**
 * entry_benchmark.ts - Browser entry point for Hanuman–Jambavan Benchmark Animation Engine
 * Bundled via esbuild and executed in Playwright headless Chromium.
 * 100% executable TypeScript Canvas code. Zero raster dependencies.
 */

import { renderBenchmarkFrame } from './scenes/hanuman_jambavan_benchmark';
import { renderBenchmarkPoseScene, BENCHMARK_5_POSES } from './scenes/hanuman_poses_benchmark';

declare global {
  interface Window {
    renderBenchmarkFrame: (frameIndex: number) => void;
    renderBenchmarkPose: (poseIndex: number) => void;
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

window.renderBenchmarkPose = (poseIndex: number) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  renderBenchmarkPoseScene(ctx, poseIndex, canvas.width, canvas.height);
};

window.renderBenchmarkFrame = (frameIndex: number) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  renderBenchmarkFrame(ctx, frameIndex, 150, canvas.width, canvas.height);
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

console.log('Hanuman-Jambavan Benchmark Animation Engine initialized.');
