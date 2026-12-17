/**
 * scene_registry.ts - Central Multi-Scene Registry & Frame Dispatcher
 *
 * Implements strict frame-accurate multi-scene dispatch for Pramaan Katha Daily Reels.
 * Guarantees every story beat executes its dedicated scene renderer with distinct
 * camera presets, environments, character compositions, and visual transitions.
 */

import { SubtitleCue } from './types';
import { drawSubtitleOverlay, drawSeriesHeader, INSTAGRAM_REELS_PROFILE } from './subtitles';

const EPISODE_TITLES: Record<string, string> = {
  reel_12_kaal_bhairav: 'Kaal Bhairav Avatara — Kashi Kotwal',
  reel_06_karna_daan: 'Karna Aur Kavach-Kundal',
  reel_05_neelkanth: 'Mahadev Neelkanth',
  reel_08_clay_elephant: 'Mitti Ka Chhota Haathi',
  reel_07_moon_disappears: 'Agar Chand Gayab Ho Jaye?',
  daily01_ramayana_hanuman: 'Ramayana — Hanuman',
  daily02_mahabharata_nakula: 'Mahabharata — Yaksha Prashna',
  daily03_upanishad_salt: 'Chandogya — Namak Aur Paani',
  daily04_heritage_konark: 'Konark Surya Mandir',
};

export interface SceneSpec {
  sceneId: string;
  storyBeatId: string;
  startFrame: number;
  endFrame: number;
  rendererId: string;
  cameraPreset?: string;
  environmentId?: string;
  characterIds?: string[];
  narrationText?: string;
  transition?: {
    type: 'cut' | 'crossfade' | 'fade_black';
    durationFrames?: number;
  };
}

export type SceneRenderer = (
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
) => void;

export interface ProductionTimeline {
  episodeId: string;
  fps: number;
  totalFrames: number;
  scenes: SceneSpec[];
  subtitles: SubtitleCue[];
}

export interface RenderOptions {
  diagnosticOverlay?: boolean;
  showSubtitles?: boolean;
}

export const sceneRegistry: Record<string, SceneRenderer> = {};

export function registerSceneRenderer(rendererId: string, renderer: SceneRenderer): void {
  sceneRegistry[rendererId] = renderer;
}

/**
 * Diagnostic Scene Activation Logger
 */
export interface SceneActivationRecord {
  globalFrame: number;
  episodeId: string;
  sceneId: string;
  storyBeatId: string;
  rendererId: string;
  localFrame: number;
  localTimeSeconds: number;
  totalSceneFrames: number;
}

let lastLoggedSceneId = '';
const activationLog: SceneActivationRecord[] = [];

export function getSceneActivationLog(): SceneActivationRecord[] {
  return [...activationLog];
}

export function clearSceneActivationLog(): void {
  activationLog.length = 0;
  lastLoggedSceneId = '';
}

/**
 * Renders a single frame through the central multi-scene dispatcher.
 */
export function renderFrame(
  ctx: CanvasRenderingContext2D,
  frameIndex: number,
  timeline: ProductionTimeline,
  options: RenderOptions = {}
): SceneActivationRecord {
  if (!Number.isInteger(frameIndex) || frameIndex < 0 || frameIndex >= timeline.totalFrames) {
    throw new Error(`[DISPATCH ERROR] Invalid global frame ${frameIndex} for episode ${timeline.episodeId} (total: ${timeline.totalFrames})`);
  }

  // 1. Locate active scene
  const scene = timeline.scenes.find(s => frameIndex >= s.startFrame && frameIndex < s.endFrame);
  if (!scene) {
    throw new Error(`[DISPATCH ERROR] No scene assigned at global frame ${frameIndex} in episode ${timeline.episodeId}`);
  }

  // 2. Resolve renderer
  const renderer = sceneRegistry[scene.rendererId];
  if (!renderer) {
    throw new Error(`[DISPATCH ERROR] Missing scene renderer '${scene.rendererId}' for scene '${scene.sceneId}' in episode ${timeline.episodeId}`);
  }

  const localFrame = frameIndex - scene.startFrame;
  const totalSceneFrames = scene.endFrame - scene.startFrame;
  const localTimeSeconds = localFrame / timeline.fps;

  // Log transition on scene switch
  if (scene.sceneId !== lastLoggedSceneId) {
    lastLoggedSceneId = scene.sceneId;
    activationLog.push({
      globalFrame: frameIndex,
      episodeId: timeline.episodeId,
      sceneId: scene.sceneId,
      storyBeatId: scene.storyBeatId,
      rendererId: scene.rendererId,
      localFrame,
      localTimeSeconds: roundNum(localTimeSeconds, 3),
      totalSceneFrames,
    });
  }

  const width = ctx.canvas.width;
  const height = ctx.canvas.height;

  // 3. Clear Canvas completely and reset transform - zero previous scene or frame residue
  // Reset the complete drawing state so frame output is independent of render order.
  ctx.reset();
  ctx.beginPath();

  // 4. Handle boundary transition compositing
  const transition = scene.transition;
  const transDuration = transition?.durationFrames || 0;

  if (transition?.type === 'crossfade' && localFrame < transDuration && scene.startFrame > 0) {
    // Crossfade: Render previous scene beneath outgoing fade
    const prevSceneIndex = timeline.scenes.findIndex(s => s.sceneId === scene.sceneId) - 1;
    if (prevSceneIndex >= 0) {
      const prevScene = timeline.scenes[prevSceneIndex];
      const prevRenderer = sceneRegistry[prevScene.rendererId];
      if (prevRenderer) {
        const prevTotalFrames = prevScene.endFrame - prevScene.startFrame;
        const prevLocalFrame = prevTotalFrames - transDuration + localFrame;
        const prevLocalTime = prevLocalFrame / timeline.fps;
        
        ctx.save();
        prevRenderer(ctx, prevLocalTime, prevLocalFrame, prevTotalFrames, prevScene, width, height);
        ctx.restore();

        // Alpha overlay incoming scene
        const alpha = localFrame / transDuration;
        ctx.save();
        ctx.globalAlpha = alpha;
        renderer(ctx, localTimeSeconds, localFrame, totalSceneFrames, scene, width, height);
        ctx.restore();
      } else {
        renderer(ctx, localTimeSeconds, localFrame, totalSceneFrames, scene, width, height);
      }
    } else {
      renderer(ctx, localTimeSeconds, localFrame, totalSceneFrames, scene, width, height);
    }
  } else if (transition?.type === 'fade_black' && localFrame < transDuration) {
    renderer(ctx, localTimeSeconds, localFrame, totalSceneFrames, scene, width, height);
    const blackAlpha = 1.0 - (localFrame / transDuration);
    ctx.save();
    ctx.fillStyle = `rgba(0, 0, 0, ${blackAlpha})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  } else {
    // Direct cut (default)
    renderer(ctx, localTimeSeconds, localFrame, totalSceneFrames, scene, width, height);
  }

  // 5. Draw mobile-safe subtitles and series header if enabled
  if (options.showSubtitles !== false) {
    if (timeline.subtitles && timeline.subtitles.length > 0) {
      const currentTimeSec = frameIndex / timeline.fps;
      drawSubtitleOverlay(
        ctx,
        width,
        height,
        timeline.subtitles,
        currentTimeSec,
        INSTAGRAM_REELS_PROFILE
      );
    }
    const epTitle = EPISODE_TITLES[timeline.episodeId] || '';
    drawSeriesHeader(ctx, 'PRAMAAN KATHA', epTitle);
  }

  // 6. Draw Diagnostic Debug Overlay (if requested)
  if (options.diagnosticOverlay) {
    drawDiagnosticOverlay(ctx, {
      episodeId: timeline.episodeId,
      sceneId: scene.sceneId,
      storyBeatId: scene.storyBeatId,
      rendererId: scene.rendererId,
      cameraPreset: scene.cameraPreset || 'DEFAULT',
      globalFrame: frameIndex,
      totalGlobalFrames: timeline.totalFrames,
      localFrame,
      totalSceneFrames,
      localTimeSeconds,
      fps: timeline.fps,
    }, width, height);
  }

  return {
    globalFrame: frameIndex,
    episodeId: timeline.episodeId,
    sceneId: scene.sceneId,
    storyBeatId: scene.storyBeatId,
    rendererId: scene.rendererId,
    localFrame,
    localTimeSeconds,
    totalSceneFrames,
  };
}

export const timelineRegistry: Record<string, ProductionTimeline> = {};

export function registerTimeline(timeline: ProductionTimeline): void {
  timelineRegistry[timeline.episodeId] = timeline;
}

export function getTimeline(episodeId: string): ProductionTimeline | undefined {
  return timelineRegistry[episodeId];
}

/**
 * Diagnostic HUD Box
 */
export function drawDiagnosticOverlay(
  ctx: CanvasRenderingContext2D,
  info: {
    episodeId: string;
    sceneId: string;
    storyBeatId: string;
    rendererId: string;
    cameraPreset: string;
    globalFrame: number;
    totalGlobalFrames: number;
    localFrame: number;
    totalSceneFrames: number;
    localTimeSeconds: number;
    fps: number;
  },
  width: number,
  height: number
): void {
  ctx.save();
  ctx.resetTransform();

  const hudHeight = 120;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.88)';
  ctx.fillRect(24, 24, width - 48, hudHeight);

  ctx.strokeStyle = '#E6A15C';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(24, 24, width - 48, hudHeight);

  // Line 1: Primary Scene Routing & Frame Counters
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  const line1 = `EPISODE: ${info.episodeId} | SCENE: ${info.sceneId} (${info.storyBeatId})`;
  ctx.fillText(line1, 44, 42);

  // Line 2: Renderer & Camera Preset
  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 20px monospace';
  const line2 = `RENDERER: ${info.rendererId} | CAM: ${info.cameraPreset}`;
  ctx.fillText(line2, 44, 74);

  // Line 3: Frame Metrics & Timing
  ctx.fillStyle = '#00FFCC';
  ctx.font = '19px monospace';
  const line3 = `GLOBAL_FRAME: ${info.globalFrame}/${info.totalGlobalFrames - 1} | LOCAL_FRAME: ${info.localFrame}/${info.totalSceneFrames} (${info.localTimeSeconds.toFixed(2)}s @ ${info.fps}fps)`;
  ctx.fillText(line3, 44, 104);

  ctx.restore();
}

export const renderDiagnosticHUD = drawDiagnosticOverlay;

function roundNum(n: number, decimals: number): number {
  const p = Math.pow(10, decimals);
  return Math.round(n * p) / p;
}
