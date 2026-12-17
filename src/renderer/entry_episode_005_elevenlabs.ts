/**
 * entry_episode_005_elevenlabs.ts - Master Browser Entry Point for Krishna-Sudama 005A
 * Narration: Bunty - Fun Podcast Host (Eleven v4)
 * 100% Vector Canvas Code. Zero Bitmaps.
 */

import {
  renderEpisodeFrameElevenLabs,
  TOTAL_EPISODE_FRAMES,
} from './scenes/full_episode_005_elevenlabs';

declare global {
  interface Window {
    renderEpisodeFrame: (frameIndex: number) => void;
    getTotalFrames: () => number;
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

window.getTotalFrames = () => TOTAL_EPISODE_FRAMES;

window.renderEpisodeFrame = (frameIndex: number) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  renderEpisodeFrameElevenLabs(ctx, frameIndex, canvas.width, canvas.height);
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
