/**
 * entry_previews_005.ts - Browser entry point for 4 Milestone 005 Previews
 * Bundled via esbuild and executed in Playwright headless Chromium.
 */

import { PREVIEW_CONFIGS, PreviewId, renderPreviewScene } from './scenes/previews_005';

declare global {
  interface Window {
    renderPreviewFrame: (previewId: any, frameIndex: number, totalFrames: number) => void;
    getPreviewConfigs: () => any[];
    verifyCodeOnlyRenderer: () => {
      passed: boolean;
      drawImageCount: number;
      imgTagCount: number;
      externalFetchCount: number;
      details: string[];
    };
  }
}

// Runtime Instrumentation to guarantee 100% code-only rendering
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

window.getPreviewConfigs = () => PREVIEW_CONFIGS;

window.renderPreviewFrame = (previewId: PreviewId, frameIndex: number, totalFrames: number) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  renderPreviewScene(ctx, previewId, frameIndex, totalFrames, canvas.width, canvas.height);
};

window.verifyCodeOnlyRenderer = () => {
  const imgTags = document.getElementsByTagName('img').length;
  const passed = drawImageCallCount === 0 && imgTags === 0 && externalFetchCount === 0;
  return {
    passed,
    drawImageCount: drawImageCallCount,
    imgTagCount: imgTags,
    externalFetchCount,
    details: violationDetails,
  };
};
