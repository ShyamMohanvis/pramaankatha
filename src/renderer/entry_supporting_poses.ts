/**
 * entry_supporting_poses.ts - Browser entry point for Sudama and Susheela Poses
 * Bundled via esbuild and executed in Playwright headless Chromium.
 */

import { SUPPORTING_POSES, renderSupportingPose } from './scenes/supporting_poses_test';

declare global {
  interface Window {
    renderSupportingPoseByIndex: (poseIndex: number) => { id: string; title: string; character: string };
    getSupportingPosesList: () => { id: string; title: string; character: string }[];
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

window.getSupportingPosesList = () => {
  return SUPPORTING_POSES.map((p) => ({ id: p.id, title: p.title, character: p.character }));
};

window.renderSupportingPoseByIndex = (poseIndex: number) => {
  if (!ctx) throw new Error('Canvas 2D context not available');
  const pose = SUPPORTING_POSES[poseIndex];
  if (!pose) throw new Error(`Invalid pose index: ${poseIndex}`);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  renderSupportingPose(ctx, pose.id, canvas.width, canvas.height);
  return { id: pose.id, title: pose.title, character: pose.character };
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
