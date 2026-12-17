/**
 * visual_tests_entry.ts - Entry point for Milestone 004 Visual Quality Tests
 * Bundled via esbuild to visual_tests_bundle.js
 */

import { renderTestAFrame } from './test_a_cloth.js';
import { renderTestBFrame } from './test_b_embrace.js';
import { renderTestCFrame } from './test_c_eating.js';
import { renderTestDFrame } from './test_d_astonishment.js';

export const TESTS: Record<string, {
  name: string;
  durationSec: number;
  totalFrames: number;
  render: typeof renderTestAFrame;
}> = {
  test_a: {
    name: "Test A: Detailed Cloth Interaction",
    durationSec: 4.0,
    totalFrames: 120,
    render: renderTestAFrame
  },
  test_b: {
    name: "Test B: Krishna and Sudama Embrace",
    durationSec: 5.0,
    totalFrames: 150,
    render: renderTestBFrame
  },
  test_c: {
    name: "Test C: Opening the Gift and Eating",
    durationSec: 4.0,
    totalFrames: 120,
    render: renderTestCFrame
  },
  test_d: {
    name: "Test D: Sudama's Astonishment & Palace Architecture Reveal",
    durationSec: 4.0,
    totalFrames: 120,
    render: renderTestDFrame
  }
};

(window as any).renderVisualTest = function(testId: string, frame: number, width = 1080, height = 1920) {
  const canvas = document.getElementById('previewCanvas') as HTMLCanvasElement;
  if (!canvas) throw new Error('Canvas #previewCanvas not found in DOM');
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2d context from canvas');

  const testConfig = TESTS[testId];
  if (!testConfig) {
    throw new Error(`Unknown test ID: ${testId}. Available: ${Object.keys(TESTS).join(', ')}`);
  }

  const fps = 30;
  const timeSec = frame / fps;
  testConfig.render(ctx, width, height, frame, testConfig.totalFrames, fps, timeSec);

  return {
    testId,
    name: testConfig.name,
    frame,
    totalFrames: testConfig.totalFrames,
    fps,
    timeSec
  };
};

(window as any).getTestMetadata = function() {
  return Object.fromEntries(
    Object.entries(TESTS).map(([k, v]) => [k, {
      name: v.name,
      durationSec: v.durationSec,
      totalFrames: v.totalFrames,
      fps: 30
    }])
  );
};
