/**
 * entry_004b.ts - Entry point for Milestone 004b Storyboards & Animations
 */

import { renderKeyPose, KeyPoseIndex } from './storyboards.js';
import { renderTestA004bFrame } from './test_a_cloth_004b.js';
import { renderTestB004bFrame } from './test_b_embrace_004b.js';
import { renderTestC004bFrame } from './test_c_eating_004b.js';
import { renderTestD004bFrame } from './test_d_reaction_004b.js';

export const TESTS_004B = {
  test_a: { name: 'Cloth Interaction & Tying', durationSec: 4.0, totalFrames: 120, fps: 30, render: renderTestA004bFrame },
  test_b: { name: 'Krishna & Sudama Emotional Embrace', durationSec: 5.0, totalFrames: 150, fps: 30, render: renderTestB004bFrame },
  test_c: { name: 'Opening Gift and Eating', durationSec: 4.0, totalFrames: 120, fps: 30, render: renderTestC004bFrame },
  test_d: { name: "Sudama's Reaction & Palace Reveal", durationSec: 4.0, totalFrames: 120, fps: 30, render: renderTestD004bFrame },
};

(window as any).renderStoryboard = function(
  testId: 'test_a' | 'test_b' | 'test_c' | 'test_d',
  poseIdx: KeyPoseIndex,
  width = 1080,
  height = 1920
) {
  const canvas = document.getElementById('previewCanvas') as HTMLCanvasElement;
  if (!canvas) throw new Error('Canvas #previewCanvas not found');
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D context not available');

  renderKeyPose(ctx, width, height, testId, poseIdx);
  return { testId, poseIdx };
};

(window as any).renderVisualTest004b = function(
  testId: 'test_a' | 'test_b' | 'test_c' | 'test_d',
  frame: number,
  width = 1080,
  height = 1920
) {
  const canvas = document.getElementById('previewCanvas') as HTMLCanvasElement;
  if (!canvas) throw new Error('Canvas #previewCanvas not found');
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D context not available');

  const conf = (TESTS_004B as any)[testId];
  if (!conf) throw new Error(`Unknown test ID: ${testId}`);

  const timeSec = frame / conf.fps;
  conf.render(ctx, width, height, frame, conf.totalFrames, conf.fps, timeSec);
  return { testId, frame, totalFrames: conf.totalFrames, timeSec };
};
