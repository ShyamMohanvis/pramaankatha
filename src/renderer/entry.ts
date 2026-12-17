/**
 * entry.ts - Browser entrypoint for esbuild bundle
 * Exports renderFrame to window object.
 */

import { ProductionRenderer } from './main.js';
import { TimelineData, SubtitleCue } from './types.js';

declare global {
  interface Window {
    initRenderer: (timeline: TimelineData, subtitles: SubtitleCue[]) => void;
    renderFrame: (frameIndex: number, totalFrames: number, fps: number, timeSec: number) => void;
    rendererInstance?: ProductionRenderer;
  }
}

window.initRenderer = (timeline: TimelineData, subtitles: SubtitleCue[]) => {
  const canvas = document.getElementById('stage') as HTMLCanvasElement;
  if (!canvas) throw new Error('Stage canvas not found');
  window.rendererInstance = new ProductionRenderer(canvas, timeline, subtitles);
};

window.renderFrame = (frameIndex: number, totalFrames: number, fps: number, timeSec: number) => {
  if (!window.rendererInstance) throw new Error('Renderer not initialized');
  window.rendererInstance.renderFrame(frameIndex, totalFrames, fps, timeSec);
};
