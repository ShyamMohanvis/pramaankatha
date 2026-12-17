/**
 * character.ts - Complete illustrated character rig for Sudama
 * 100% executable TypeScript Canvas code. Zero external bitmaps.
 */

import { drawGroundContactShadow } from '../../illustration/lighting';
import { SUDAMA_SKIN } from '../../illustration/materials';
import { HandMudra } from '../krishna_code/hands';
import { drawKrishnaArm, drawKrishnaFoot } from '../krishna_code/limbs';
import { drawClothBundle } from './bundle';
import { drawSudamaDhoti, drawSudamaTorso } from './clothing';
import { drawSudamaHead, drawSudamaNeck } from './face';
import { drawSudamaBackHair, drawSudamaFrontHair } from './hair';

export interface SudamaRigParams {
  x: number;
  y: number;
  scale?: number;

  headPan?: number;
  headTilt?: number;
  smile?: number;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  browRaise?: number;
  concern?: number;
  astonishment?: number;

  torsoLean?: number;
  breath?: number;

  leftArm?: {
    shoulderAngle: number;
    elbowAngle: number;
    wristAngle?: number;
    mudra?: HandMudra;
  };
  rightArm?: {
    shoulderAngle: number;
    elbowAngle: number;
    wristAngle?: number;
    mudra?: HandMudra;
  };

  holdingBundle?: boolean;
  bundleOpen?: boolean;
  bundleOpenProgress?: number;
  bundleOffset?: { x: number; y: number };

  sitting?: boolean;
  closeUp?: boolean;
  showFloorShadow?: boolean;
}

export const DEFAULT_SUDAMA_POSE: SudamaRigParams = {
  x: 540,
  y: 1220,
  scale: 1.0,
  headPan: 0.0,
  headTilt: 0.0,
  smile: 0.2,
  blink: 0.0,
  gazeX: 0.0,
  gazeY: 0.0,
  browRaise: 0.0,
  concern: 0.0,
  astonishment: 0.0,
  torsoLean: 0.0,
  breath: 0.5,
  leftArm: {
    shoulderAngle: 0.12,
    elbowAngle: 0.22,
    wristAngle: -0.05,
    mudra: 'relaxed',
  },
  rightArm: {
    shoulderAngle: -0.12,
    elbowAngle: -0.22,
    wristAngle: 0.05,
    mudra: 'relaxed',
  },
  holdingBundle: false,
  sitting: false,
  closeUp: false,
  showFloorShadow: true,
};

/**
 * Renders Sudama with layered vector depth sorting
 */
export function renderSudama(
  ctx: CanvasRenderingContext2D,
  params: SudamaRigParams
): void {
  const p = { ...DEFAULT_SUDAMA_POSE, ...params };
  const scale = p.scale ?? 1.0;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const headCenterY = -470;
  const torsoBaseY = -385;
  const hipY = -145;
  const ankleY = 320;

  // -------------------------------------------------------------
  // CLOSE-UP PORTRAIT
  // -------------------------------------------------------------
  if (p.closeUp) {
    drawSudamaBackHair(ctx, 0, headCenterY, p.headPan);
    drawSudamaNeck(ctx, 0, headCenterY, p.headPan);
    drawSudamaTorso(ctx, 0, torsoBaseY, {
      breath: p.breath,
      lean: p.torsoLean,
      pan: p.headPan,
      closeUp: true,
    });
    drawSudamaHead(ctx, 0, headCenterY, {
      pan: p.headPan,
      tilt: p.headTilt,
      smile: p.smile,
      blink: p.blink,
      gazeX: p.gazeX,
      gazeY: p.gazeY,
      browRaise: p.browRaise,
      concern: p.concern,
      astonishment: p.astonishment,
    });
    drawSudamaFrontHair(ctx, 0, headCenterY, p.headPan);
    ctx.restore();
    return;
  }

  // -------------------------------------------------------------
  // FULL-BODY HERO STAGING
  // -------------------------------------------------------------
  if (p.showFloorShadow && !p.sitting) {
    drawGroundContactShadow(ctx, 0, ankleY + 20, 115, 28, 0.6);
  }

  // 1. Hair topknot (back)
  drawSudamaBackHair(ctx, 0, headCenterY, p.headPan);

  // 2. Legs & Dhoti
  if (!p.sitting) {
    drawKrishnaFoot(ctx, -36, ankleY, false, SUDAMA_SKIN, false);
    drawKrishnaFoot(ctx, 36, ankleY, true, SUDAMA_SKIN, false);
    drawSudamaDhoti(ctx, 0, hipY, p.headPan);
  } else {
    // Sitting cross-legged on earthen floor
    ctx.save();
    ctx.translate(0, hipY + 40);
    // Floor shadow
    drawGroundContactShadow(ctx, 0, 80, 140, 35, 0.7);
    // Crossed folded dhoti thighs
    ctx.beginPath();
    ctx.ellipse(0, 45, 110, 42, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#E5DDD0';
    ctx.fill();
    ctx.strokeStyle = '#5E4E3C';
    ctx.lineWidth = 1.0;
    ctx.stroke();
    // Bare feet tucked in front
    drawKrishnaFoot(ctx, -40, 55, false, SUDAMA_SKIN, false);
    drawKrishnaFoot(ctx, 40, 55, true, SUDAMA_SKIN, false);
    ctx.restore();
  }

  // 3. Neck
  drawSudamaNeck(ctx, 0, headCenterY, p.headPan);

  // 4. Torso
  drawSudamaTorso(ctx, 0, torsoBaseY, {
    breath: p.breath,
    lean: p.torsoLean,
    pan: p.headPan,
    closeUp: false,
  });

  // 5. Articulated Arms
  const shoulderW = 92 + (p.breath ?? 0.5) * 3;
  const shoulderY = torsoBaseY + 12 - (p.breath ?? 0.5) * 3;

  if (p.leftArm) {
    drawKrishnaArm(ctx, -shoulderW * 0.9 + (p.headPan ?? 0) * 8, shoulderY + 8, {
      ...p.leftArm,
      isRight: false,
      skin: SUDAMA_SKIN,
      showOrnaments: false,
      ornamentStyle: 'none',
      showAlta: false,
    });
  }

  if (p.rightArm) {
    drawKrishnaArm(ctx, shoulderW * 0.9 + (p.headPan ?? 0) * 8, shoulderY + 8, {
      ...p.rightArm,
      isRight: true,
      skin: SUDAMA_SKIN,
      showOrnaments: false,
      ornamentStyle: 'none',
      showAlta: false,
    });
  }

  // 6. Cloth Bundle (Potli) if held
  if (p.holdingBundle) {
    const bx = p.bundleOffset?.x ?? (p.headPan ? p.headPan * 20 : 0);
    const by = p.bundleOffset?.y ?? -210;
    drawClothBundle(ctx, bx, by, {
      open: p.bundleOpen,
      openProgress: p.bundleOpenProgress,
    });
  }

  // 7. Head & Face
  drawSudamaHead(ctx, 0, headCenterY, {
    pan: p.headPan,
    tilt: p.headTilt,
    smile: p.smile,
    blink: p.blink,
    gazeX: p.gazeX,
    gazeY: p.gazeY,
    browRaise: p.browRaise,
    concern: p.concern,
    astonishment: p.astonishment,
  });

  // 8. Front Hair & Forehead Hairline
  drawSudamaFrontHair(ctx, 0, headCenterY, p.headPan);

  ctx.restore();
}
