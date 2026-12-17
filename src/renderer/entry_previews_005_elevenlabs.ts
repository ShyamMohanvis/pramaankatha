/**
 * entry_previews_005_elevenlabs.ts - Browser entry point for Milestone 005A Action Previews
 * Opening (Scene 1), Reunion (Scene 4), Gift (Scene 6)
 */

import {
  renderScene1,
  renderScene4,
  renderScene6,
  ELEVENLABS_SUBTITLE_CUES,
} from './scenes/full_episode_005_elevenlabs';
import { drawSubtitleOverlay, INSTAGRAM_REELS_PROFILE } from './subtitles';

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

const PREVIEWS = [
  { id: 'preview_a_opening', title: 'Opening: The Hidden Bundle (Scene 1)', frameCount: 172, audioOffsetSec: 0.0 },
  { id: 'preview_b_reunion', title: 'Reunion: Krishna Embraces Sudama (Scene 4)', frameCount: 169, audioOffsetSec: 15.78 },
  { id: 'preview_c_gift', title: 'Gift: Krishna Accepts & Eats Chiwda (Scene 6)', frameCount: 109, audioOffsetSec: 25.36 },
];

window.getPreviewConfigs = () => PREVIEWS;

window.renderPreviewFrame = (id: string, frame: number, total: number) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let currentTime = 0;

  if (id === 'preview_a_opening') {
    renderScene1(ctx, frame, total, canvas.width, canvas.height);
    currentTime = frame / 30;
  } else if (id === 'preview_b_reunion') {
    renderScene4(ctx, frame, total, canvas.width, canvas.height);
    currentTime = 15.78 + (frame / 30);
  } else if (id === 'preview_c_gift') {
    renderScene6(ctx, frame, total, canvas.width, canvas.height);
    currentTime = 25.36 + (frame / 30);
  }

  // Draw synchronized subtitle overlay
  drawSubtitleOverlay(ctx, canvas.width, canvas.height, ELEVENLABS_SUBTITLE_CUES, currentTime, INSTAGRAM_REELS_PROFILE);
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
