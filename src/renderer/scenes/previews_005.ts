/**
 * previews_005.ts - The 4 Critical Action Milestone Previews for Milestone 005
 * 100% Executable TypeScript Canvas Vector Code. Zero external bitmaps.
 *
 * Preview A: Cloth Interaction & Handover (60 frames)
 * Preview B: Emotional Embrace (75 frames)
 * Preview C: Gift Opening & Eating (60 frames)
 * Preview D: Sudama Astonishment & Palace Reveal (60 frames)
 */

import { easeInOutCubic, easeOutQuad, interpolate, lerp, smootherstep } from '../math';
import { KrishnaRigParams, renderKrishna } from '../characters/krishna_code/character';
import { SudamaRigParams, renderSudama } from '../characters/sudama_code/character';
import { SusheelaRigParams, renderSusheela } from '../characters/susheela_code/character';
import { drawClothBundle } from '../characters/sudama_code/bundle';
import {
  drawDwarkaCourt,
  drawRuralHome,
  drawTransformedPalace,
} from '../environments/code_environments';

export type PreviewId = 'preview_a' | 'preview_b' | 'preview_c' | 'preview_d';

export interface PreviewConfig {
  id: PreviewId;
  title: string;
  frameCount: number;
}

export const PREVIEW_CONFIGS: PreviewConfig[] = [
  { id: 'preview_a', title: 'Preview A: Cloth Interaction & Handover', frameCount: 60 },
  { id: 'preview_b', title: 'Preview B: Emotional Embrace', frameCount: 75 },
  { id: 'preview_c', title: 'Preview C: Gift Opening & Eating', frameCount: 60 },
  { id: 'preview_d', title: 'Preview D: Sudama Astonishment & Palace Reveal', frameCount: 60 },
];

// ============================================================================
// PREVIEW A: Cloth Interaction & Handover (60 frames)
// ============================================================================
export function renderPreviewA(
  ctx: CanvasRenderingContext2D,
  frame: number,
  totalFrames: number = 60,
  width: number = 1080,
  height: number = 1920
): void {
  const t = Math.max(0, Math.min(1, frame / (totalFrames - 1)));

  // Environment: Rural cottage
  drawRuralHome(ctx, width, height);

  // Phase 1 (0..0.4): Susheela finishes tying the bundle
  // Phase 2 (0.4..0.75): Susheela extends hands, handing bundle to Sudama
  // Phase 3 (0.75..1.0): Sudama takes bundle, clutching it with devotion
  const p1 = smootherstep(Math.min(1, t / 0.4));
  const p2 = smootherstep(Math.max(0, Math.min(1, (t - 0.4) / 0.35)));
  const p3 = smootherstep(Math.max(0, Math.min(1, (t - 0.75) / 0.25)));

  // Susheela parameters
  const susheelaX = interpolate(380, 420, p2);
  const susheelaArmL = interpolate(-0.35, -0.22, p2);
  const susheelaArmR = interpolate(0.35, 0.12, p2);
  const susheelaElbowL = interpolate(-1.2, -0.8, p2);
  const susheelaElbowR = interpolate(1.2, 0.8, p2);

  const susheelaHolding = t < 0.75;
  const sudamaHolding = t >= 0.75;

  renderSusheela(ctx, {
    x: susheelaX,
    y: 1240,
    scale: 0.95,
    headPan: 0.18,
    headTilt: interpolate(0.2, 0.05, p1),
    smile: interpolate(0.2, 0.45, p2),
    blink: t > 0.32 && t < 0.38 ? 0.9 : 0.0,
    gazeX: 0.3,
    gazeY: interpolate(0.4, 0.0, p1),
    browRaise: 0.1,
    concern: interpolate(0.3, 0.05, p2),
    torsoLean: interpolate(0.04, -0.04, p2),
    breath: Math.sin(t * Math.PI * 4) * 0.2 + 0.5,
    leftArm: {
      shoulderAngle: susheelaArmL,
      elbowAngle: susheelaElbowL,
      wristAngle: -0.15,
      mudra: p2 > 0.5 ? 'open_reach' : 'relaxed',
    },
    rightArm: {
      shoulderAngle: susheelaArmR,
      elbowAngle: susheelaElbowR,
      wristAngle: 0.15,
      mudra: p2 > 0.5 ? 'open_reach' : 'relaxed',
    },
    holdingBundle: susheelaHolding,
    bundleOffset: { x: interpolate(0, 70, p2), y: interpolate(-220, -250, p2) },
  });

  // Sudama parameters
  const sudamaX = 700;
  const sudamaArmL = interpolate(0.12, -0.28, p2);
  const sudamaArmR = interpolate(-0.12, 0.28, p2);
  const sudamaElbowL = interpolate(0.22, -1.15, p3);
  const sudamaElbowR = interpolate(-0.22, 1.15, p3);

  renderSudama(ctx, {
    x: sudamaX,
    y: 1240,
    scale: 0.96,
    headPan: -0.22,
    headTilt: interpolate(0.15, 0.08, p2),
    smile: interpolate(0.1, 0.35, p3),
    blink: t > 0.55 && t < 0.61 ? 0.85 : 0.0,
    gazeX: -0.35,
    gazeY: 0.1,
    browRaise: 0.15,
    concern: interpolate(0.4, 0.15, p3),
    torsoLean: interpolate(0.0, 0.04, p2),
    breath: Math.sin(t * Math.PI * 4 + 1.2) * 0.2 + 0.5,
    leftArm: {
      shoulderAngle: sudamaArmL,
      elbowAngle: sudamaElbowL,
      wristAngle: -0.1,
      mudra: 'relaxed',
    },
    rightArm: {
      shoulderAngle: sudamaArmR,
      elbowAngle: sudamaElbowR,
      wristAngle: 0.1,
      mudra: 'relaxed',
    },
    holdingBundle: sudamaHolding,
    bundleOffset: { x: interpolate(-60, 0, p3), y: -230 },
  });

  // Label banner
  drawPreviewBanner(ctx, 'Preview A: Cloth Interaction & Handover', frame, totalFrames, width, height);
}

// ============================================================================
// PREVIEW B: Emotional Embrace (75 frames)
// ============================================================================
export function renderPreviewB(
  ctx: CanvasRenderingContext2D,
  frame: number,
  totalFrames: number = 75,
  width: number = 1080,
  height: number = 1920
): void {
  const t = Math.max(0, Math.min(1, frame / (totalFrames - 1)));

  // Environment: Dwarka Court with royal pillars and throne
  drawDwarkaCourt(ctx, width, height, { hasThrone: true });

  // Phase 1 (0..0.35): Krishna rises, opens arms in welcoming gesture
  // Phase 2 (0.35..0.7): Krishna steps closer, embraces Sudama
  // Phase 3 (0.7..1.0): Warm emotional hold, heads close together
  const p1 = smootherstep(Math.min(1, t / 0.35));
  const p2 = smootherstep(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const p3 = smootherstep(Math.max(0, Math.min(1, (t - 0.7) / 0.3)));

  // Krishna positioning & arms
  const krishnaX = interpolate(680, 570, p2);
  const krishnaLShoulder = interpolate(0.12, 1.25, p1);
  const krishnaRShoulder = interpolate(-0.12, -1.25, p1);
  // During embrace (p2 -> p3), arms wrap around Sudama
  const kArmL = interpolate(krishnaLShoulder, 0.45, p2);
  const kArmR = interpolate(krishnaRShoulder, -0.65, p2);
  const kElbowL = interpolate(0.22, 1.35, p2);
  const kElbowR = interpolate(-0.22, -1.35, p2);

  // Sudama positioning & arms
  const sudamaX = interpolate(360, 460, p2);
  const sArmL = interpolate(-0.32, -0.55, p2);
  const sArmR = interpolate(0.32, 0.55, p2);
  const sElbowL = interpolate(-1.25, -1.45, p2);
  const sElbowR = interpolate(1.25, 1.45, p2);

  // Render Sudama first (behind Krishna's embrace)
  renderSudama(ctx, {
    x: sudamaX,
    y: 1230,
    scale: 0.96,
    headPan: interpolate(-0.1, 0.25, p2),
    headTilt: interpolate(0.1, 0.02, p2),
    smile: interpolate(0.1, 0.65, p3),
    blink: t > 0.45 && t < 0.52 ? 0.9 : 0.0,
    gazeX: interpolate(-0.1, 0.3, p2),
    gazeY: -0.1,
    browRaise: interpolate(0.3, 0.1, p3),
    concern: interpolate(0.5, 0.0, p2),
    astonishment: interpolate(0.4, 0.0, p2),
    torsoLean: interpolate(0.0, 0.06, p2),
    breath: Math.sin(t * Math.PI * 4) * 0.2 + 0.5,
    leftArm: { shoulderAngle: sArmL, elbowAngle: sElbowL, wristAngle: -0.1, mudra: 'relaxed' },
    rightArm: { shoulderAngle: sArmR, elbowAngle: sElbowR, wristAngle: 0.1, mudra: 'relaxed' },
    holdingBundle: true,
    bundleOffset: { x: interpolate(0, -30, p2), y: -230 },
  });

  // Render Krishna (embracing from front)
  renderKrishna(ctx, {
    x: krishnaX,
    y: 1220,
    scale: 1.0,
    headPan: interpolate(0.1, -0.22, p2),
    headTilt: interpolate(0.0, 0.04, p2),
    smile: interpolate(0.4, 0.85, p2),
    blink: t > 0.25 && t < 0.32 ? 0.9 : 0.0,
    gazeX: -0.3,
    gazeY: 0.05,
    browRaise: 0.2,
    torsoLean: interpolate(0.0, -0.06, p2),
    breath: Math.sin(t * Math.PI * 4 + 0.8) * 0.2 + 0.5,
    auraIntensity: interpolate(0.4, 0.75, p2),
    leftArm: {
      shoulderAngle: kArmL,
      elbowAngle: kElbowL,
      wristAngle: -0.2,
      mudra: p2 > 0.5 ? 'relaxed' : 'welcoming',
    },
    rightArm: {
      shoulderAngle: kArmR,
      elbowAngle: kElbowR,
      wristAngle: 0.2,
      mudra: p2 > 0.5 ? 'relaxed' : 'welcoming',
    },
  });

  drawPreviewBanner(ctx, 'Preview B: Emotional Embrace', frame, totalFrames, width, height);
}

// ============================================================================
// PREVIEW C: Gift Opening & Eating (60 frames)
// ============================================================================
export function renderPreviewC(
  ctx: CanvasRenderingContext2D,
  frame: number,
  totalFrames: number = 60,
  width: number = 1080,
  height: number = 1920
): void {
  const t = Math.max(0, Math.min(1, frame / (totalFrames - 1)));

  // Environment: Dwarka Court Close-up
  drawDwarkaCourt(ctx, width, height, { hasThrone: false });

  // Phase 1 (0..0.35): Untying the bundle
  // Phase 2 (0.35..0.7): Bundle unfolds, revealing white chiwda flakes
  // Phase 3 (0.7..1.0): Krishna tastes the chiwda with supreme joy
  const p1 = smootherstep(Math.min(1, t / 0.35));
  const p2 = smootherstep(Math.max(0, Math.min(1, (t - 0.35) / 0.35)));
  const p3 = smootherstep(Math.max(0, Math.min(1, (t - 0.7) / 0.3)));

  // Arm positions:
  // Right arm reaches down to bundle (p1), pinches flake, brings up to mouth (p3)
  const rShoulder = interpolate(0.45, -0.2, p3);
  const rElbow = interpolate(1.2, -1.5, p3);
  const rWrist = interpolate(0.2, -0.4, p3);

  // Left arm holds the bundle stably
  const lShoulder = -0.35;
  const lElbow = -1.15;

  // Krishna Medium Close-up
  renderKrishna(ctx, {
    x: 540,
    y: 1180,
    scale: 1.15,
    headPan: interpolate(0.0, 0.05, p3),
    headTilt: interpolate(0.18, -0.05, p3), // Looks down at bundle then lifts head in joy
    smile: interpolate(0.35, 0.9, p3),
    blink: t > 0.4 && t < 0.46 ? 0.9 : 0.0,
    gazeX: 0.0,
    gazeY: interpolate(0.5, -0.1, p3),
    browRaise: interpolate(0.1, 0.45, p3),
    torsoLean: interpolate(0.04, 0.0, p3),
    breath: Math.sin(t * Math.PI * 4) * 0.2 + 0.5,
    auraIntensity: interpolate(0.5, 0.85, p3),
    leftArm: {
      shoulderAngle: lShoulder,
      elbowAngle: lElbow,
      wristAngle: -0.15,
      mudra: 'relaxed',
    },
    rightArm: {
      shoulderAngle: rShoulder,
      elbowAngle: rElbow,
      wristAngle: rWrist,
      mudra: p3 > 0.3 ? 'relaxed' : 'open_reach',
    },
  });

  // Cloth Bundle (drawn in front of Krishna)
  const bundleY = interpolate(1180 - 240, 1180 - 230, p3);
  drawClothBundle(ctx, 540, bundleY, {
    open: t > 0.35,
    openProgress: p2,
  });

  drawPreviewBanner(ctx, 'Preview C: Gift Opening & Eating', frame, totalFrames, width, height);
}

// ============================================================================
// PREVIEW D: Sudama Astonishment & Palace Reveal (60 frames)
// ============================================================================
export function renderPreviewD(
  ctx: CanvasRenderingContext2D,
  frame: number,
  totalFrames: number = 60,
  width: number = 1080,
  height: number = 1920
): void {
  const t = Math.max(0, Math.min(1, frame / (totalFrames - 1)));

  // Environment: Swarna Mandir Transformed Palace with golden aura
  drawTransformedPalace(ctx, width, height);

  // Phase 1 (0..0.4): Sudama steps in, walking towards center
  // Phase 2 (0.4..0.75): Stops, looks up in total astonishment
  // Phase 3 (0.75..1.0): Joyful wonder, tears of gratitude, Susheela stands on steps
  const p1 = smootherstep(Math.min(1, t / 0.4));
  const p2 = smootherstep(Math.max(0, Math.min(1, (t - 0.4) / 0.35)));
  const p3 = smootherstep(Math.max(0, Math.min(1, (t - 0.75) / 0.25)));

  // Susheela standing gracefully by palace entrance in royal gratitude
  renderSusheela(ctx, {
    x: 680,
    y: 1200,
    scale: 0.82,
    headPan: -0.15,
    headTilt: 0.05,
    smile: 0.65,
    gazeX: -0.3,
    gazeY: 0.1,
    leftArm: { shoulderAngle: -0.15, elbowAngle: -0.3, mudra: 'relaxed' },
    rightArm: { shoulderAngle: 0.15, elbowAngle: 0.3, mudra: 'relaxed' },
    holdingBundle: false,
  });

  // Sudama in foreground
  const sudamaX = interpolate(340, 470, p1);
  const sHeadTilt = interpolate(0.05, -0.22, p2);
  const sAstonish = interpolate(0.0, 0.95, p2);
  const sBrowRaise = interpolate(0.0, 0.9, p2);
  const sSmile = interpolate(0.1, 0.55, p3);

  // Arm reaction: hands rise slightly in awe
  const sArmL = interpolate(0.12, 0.32, p2);
  const sArmR = interpolate(-0.12, -0.32, p2);
  const sElbowL = interpolate(0.22, 0.75, p2);
  const sElbowR = interpolate(-0.22, -0.75, p2);

  renderSudama(ctx, {
    x: sudamaX,
    y: 1250,
    scale: 0.98,
    headPan: interpolate(0.15, 0.0, p2),
    headTilt: sHeadTilt,
    smile: sSmile,
    blink: t > 0.48 && t < 0.54 ? 0.9 : 0.0,
    gazeX: 0.0,
    gazeY: interpolate(0.0, -0.6, p2),
    browRaise: sBrowRaise,
    concern: 0.0,
    astonishment: sAstonish,
    torsoLean: interpolate(0.04, -0.05, p2),
    breath: Math.sin(t * Math.PI * 4) * 0.25 + 0.55,
    leftArm: {
      shoulderAngle: sArmL,
      elbowAngle: sElbowL,
      wristAngle: 0.15,
      mudra: 'open_reach',
    },
    rightArm: {
      shoulderAngle: sArmR,
      elbowAngle: sElbowR,
      wristAngle: -0.15,
      mudra: 'open_reach',
    },
    holdingBundle: false,
  });

  drawPreviewBanner(ctx, 'Preview D: Sudama Astonishment & Palace Reveal', frame, totalFrames, width, height);
}

// ============================================================================
// Helper: Draw label banner at top
// ============================================================================
function drawPreviewBanner(
  ctx: CanvasRenderingContext2D,
  title: string,
  frame: number,
  totalFrames: number,
  width: number,
  height: number
): void {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 8, 16, 0.82)';
  ctx.fillRect(80, 70, width - 160, 56);
  ctx.strokeStyle = '#D8A027';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(80, 70, width - 160, 56);

  ctx.fillStyle = '#FFF5BD';
  ctx.font = 'bold 24px "Noto Sans Devanagari", "Tiro Devanagari Hindi", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 110, 98);

  ctx.textAlign = 'right';
  ctx.font = '20px sans-serif';
  ctx.fillStyle = '#E5DDD0';
  ctx.fillText(`Frame ${frame + 1} / ${totalFrames}`, width - 110, 98);
  ctx.restore();
}

/**
 * Master dispatcher for preview rendering
 */
export function renderPreviewScene(
  ctx: CanvasRenderingContext2D,
  previewId: PreviewId,
  frame: number,
  totalFrames: number,
  width: number = 1080,
  height: number = 1920
): void {
  ctx.clearRect(0, 0, width, height);
  switch (previewId) {
    case 'preview_a':
      renderPreviewA(ctx, frame, totalFrames, width, height);
      break;
    case 'preview_b':
      renderPreviewB(ctx, frame, totalFrames, width, height);
      break;
    case 'preview_c':
      renderPreviewC(ctx, frame, totalFrames, width, height);
      break;
    case 'preview_d':
      renderPreviewD(ctx, frame, totalFrames, width, height);
      break;
  }
}
