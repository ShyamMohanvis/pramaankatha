/**
 * entry_pilot_comparison.ts
 *
 * Browser bundle entry point for the Hanuman 5.0-Second Pilot Comparison (Versions A, B, C).
 * 100% Vector Canvas 2D Code. Zero Bitmaps. Zero External Assets.
 */

import { renderPilotComparisonFrame, PilotFrameResult } from './animation/hanuman_pilot_timeline';

declare global {
  interface Window {
    renderPilotFrame: (version: 'A' | 'B' | 'C', frame: number) => PilotFrameResult;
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

if (typeof CanvasRenderingContext2D !== 'undefined') {
  const originalDrawImage = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (...args: any[]) {
    drawImageCallCount++;
    const firstArg = args[0];
    const type = firstArg ? firstArg.constructor?.name : 'unknown';
    violationDetails.push(`drawImage called with ${type}`);
    return (originalDrawImage as any).apply(this, args);
  };
}

if (typeof window !== 'undefined' && window.fetch) {
  const originalFetch = window.fetch;
  window.fetch = function (...args: any[]) {
    externalFetchCount++;
    violationDetails.push(`window.fetch called with ${args[0]}`);
    return originalFetch.apply(this, args as any);
  };
}

let activeCanvas: HTMLCanvasElement | null = null;
let activeCtx: CanvasRenderingContext2D | null = null;

function getCanvasContext(): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  if (!activeCanvas || !activeCtx) {
    let canvas = document.getElementById('previewCanvas') as HTMLCanvasElement;
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'previewCanvas';
      canvas.width = 1080;
      canvas.height = 1920;
      document.body.appendChild(canvas);
    }
    activeCanvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Failed to get 2D context');
    activeCtx = ctx;
  }
  return { canvas: activeCanvas, ctx: activeCtx };
}

export function renderPilotFrame(version: 'A' | 'B' | 'C', frame: number): PilotFrameResult {
  const { canvas, ctx } = getCanvasContext();
  return renderPilotComparisonFrame(ctx, version, frame, canvas.width, canvas.height, true);
}

if (typeof window !== 'undefined') {
  window.renderPilotFrame = renderPilotFrame;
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
}
