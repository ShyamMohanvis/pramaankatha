/**
 * entry_daily_previews.ts - Browser entry point for Pramaan Katha Daily 4 Reels Previews
 * Supports 100% code-only rendering of key art poses and 4-8s continuous motion previews.
 */

import { renderRamayanaShot } from './scenes/daily_scenes/scene_ramayana_hanuman';
import { renderMahabharataShot } from './scenes/daily_scenes/scene_mahabharata_nakula';
import { renderUpanishadShot } from './scenes/daily_scenes/scene_upanishad_salt';
import { renderKonarkShot } from './scenes/daily_scenes/scene_heritage_konark';
import { drawSubtitleOverlay, INSTAGRAM_REELS_PROFILE } from './subtitles';

declare global {
  interface Window {
    renderDailyFrame: (epId: string, shotIndex: number, frame: number, total: number, subtitleText?: string) => void;
    verifyCodeOnlyRenderer: () => {
      passed: boolean;
      drawImageCount: number;
      imgTagCount: number;
      externalFetchCount: number;
      details: string[];
    };
  }
}

// Runtime Instrumentation for Code-Only Verification
let drawImageCallCount = 0;
let externalFetchCount = 0;
const violationDetails: string[] = [];

const originalDrawImage = CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage = function (...args: any[]) {
  drawImageCallCount++;
  const firstArg = args[0];
  const type = firstArg ? firstArg.constructor?.name : 'unknown';
  violationDetails.push(`drawImage called with ${type}`);
  return (originalDrawImage as any).apply(this, args);
};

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

window.renderDailyFrame = (epId: string, shotIndex: number, frame: number, total: number, subtitleText?: string) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (epId === 'daily01_ramayana_hanuman') {
    renderRamayanaShot(ctx, shotIndex, frame, total, canvas.width, canvas.height);
  } else if (epId === 'daily02_mahabharata_nakula') {
    renderMahabharataShot(ctx, shotIndex, frame, total, canvas.width, canvas.height);
  } else if (epId === 'daily03_upanishad_salt') {
    renderUpanishadShot(ctx, shotIndex, frame, total, canvas.width, canvas.height);
  } else if (epId === 'daily04_heritage_konark') {
    renderKonarkShot(ctx, shotIndex, frame, total, canvas.width, canvas.height);
  } else {
    throw new Error(`Unknown episode ID: ${epId}`);
  }

  // Draw mobile-safe subtitle overlay if text provided
  if (subtitleText && subtitleText.trim()) {
    drawSubtitleOverlay(
      ctx,
      canvas.width,
      canvas.height,
      [{ id: 'cue_1', start_sec: 0, end_sec: 100, text: subtitleText }],
      1.0,
      INSTAGRAM_REELS_PROFILE
    );
  }
};

window.verifyCodeOnlyRenderer = () => {
  const imgTags = document.querySelectorAll('img, video, svg image');
  const passed = drawImageCallCount === 0 && imgTags.length === 0 && externalFetchCount === 0;
  return {
    passed,
    drawImageCount: drawImageCallCount,
    imgTagCount: imgTags.length,
    externalFetchCount,
    details: [...violationDetails],
  };
};
