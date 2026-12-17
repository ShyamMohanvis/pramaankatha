/**
 * character.ts - Complete illustrated character rig for Susheela
 * 100% executable TypeScript Canvas code. Zero external bitmaps.
 */

import { drawGroundContactShadow } from '../../illustration/lighting';
import { SUSHEELA_SKIN } from '../../illustration/materials';
import { HandMudra } from '../krishna_code/hands';
import { drawKrishnaArm, drawKrishnaFoot } from '../krishna_code/limbs';
import { drawClothBundle } from '../sudama_code/bundle';
import {
  drawSusheelaBackHair,
  drawSusheelaFrontHair,
  drawSusheelaSari,
  drawSusheelaTorso,
} from './clothing';
import { drawSusheelaHead, drawSusheelaNeck } from './face';

export interface SusheelaRigParams {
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
  bundleOffset?: { x: number; y: number };
  sitting?: boolean;
  closeUp?: boolean;
  showFloorShadow?: boolean;
}

export const DEFAULT_SUSHEELA_POSE: SusheelaRigParams = {
  x: 540,
  y: 1220,
  scale: 1.0,
  headPan: 0.0,
  headTilt: 0.0,
  smile: 0.3,
  blink: 0.0,
  gazeX: 0.0,
  gazeY: 0.0,
  browRaise: 0.0,
  concern: 0.0,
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

export function renderSusheela(
  ctx: CanvasRenderingContext2D,
  params: SusheelaRigParams
): void {
  const p = { ...DEFAULT_SUSHEELA_POSE, ...params };
  const scale = p.scale ?? 1.0;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const headCenterY = -460;
  const torsoBaseY = -380;
  const hipY = -145;
  const ankleY = 320;

  // CLOSE-UP PORTRAIT
  if (p.closeUp) {
    drawSusheelaBackHair(ctx, 0, headCenterY, p.headPan);
    drawSusheelaNeck(ctx, 0, headCenterY, p.headPan);
    drawSusheelaTorso(ctx, 0, torsoBaseY, {
      breath: p.breath,
      lean: p.torsoLean,
      pan: p.headPan,
      closeUp: true,
    });
    drawSusheelaHead(ctx, 0, headCenterY, {
      pan: p.headPan,
      tilt: p.headTilt,
      smile: p.smile,
      blink: p.blink,
      gazeX: p.gazeX,
      gazeY: p.gazeY,
      browRaise: p.browRaise,
      concern: p.concern,
    });
    drawSusheelaFrontHair(ctx, 0, headCenterY, p.headPan);
    ctx.restore();
    return;
  }

  // FULL-BODY HERO STAGING
  if (p.showFloorShadow && !p.sitting) {
    drawGroundContactShadow(ctx, 0, ankleY + 20, 110, 26, 0.6);
  }

  // 1. Hair bun (back)
  drawSusheelaBackHair(ctx, 0, headCenterY, p.headPan);

  // 2. Legs & Sari
  if (!p.sitting) {
    drawKrishnaFoot(ctx, -34, ankleY, false, SUSHEELA_SKIN, false);
    drawKrishnaFoot(ctx, 34, ankleY, true, SUSHEELA_SKIN, false);
    drawSusheelaSari(ctx, 0, hipY, p.headPan);
  } else {
    // Sitting posture
    ctx.save();
    ctx.translate(0, hipY + 40);
    drawGroundContactShadow(ctx, 0, 80, 135, 34, 0.7);
    ctx.beginPath();
    ctx.ellipse(0, 45, 105, 40, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#C62828';
    ctx.fill();
    ctx.strokeStyle = '#4A0000';
    ctx.lineWidth = 1.0;
    ctx.stroke();
    drawKrishnaFoot(ctx, -36, 52, false, SUSHEELA_SKIN, false);
    drawKrishnaFoot(ctx, 36, 52, true, SUSHEELA_SKIN, false);
    ctx.restore();
  }

  // 3. Neck
  drawSusheelaNeck(ctx, 0, headCenterY, p.headPan);

  // 4. Torso
  drawSusheelaTorso(ctx, 0, torsoBaseY, {
    breath: p.breath,
    lean: p.torsoLean,
    pan: p.headPan,
    closeUp: false,
  });

  // 5. Articulated Arms
  const shoulderW = 86 + (p.breath ?? 0.5) * 3;
  const shoulderY = torsoBaseY + 12 - (p.breath ?? 0.5) * 3;

  if (p.leftArm) {
    drawKrishnaArm(ctx, -shoulderW * 0.9 + (p.headPan ?? 0) * 8, shoulderY + 8, {
      ...p.leftArm,
      isRight: false,
      skin: SUSHEELA_SKIN,
      showOrnaments: true,
      ornamentStyle: 'glass_bangles',
      showAlta: false,
    });
  }

  if (p.rightArm) {
    drawKrishnaArm(ctx, shoulderW * 0.9 + (p.headPan ?? 0) * 8, shoulderY + 8, {
      ...p.rightArm,
      isRight: true,
      skin: SUSHEELA_SKIN,
      showOrnaments: true,
      ornamentStyle: 'glass_bangles',
      showAlta: false,
    });
  }

  // 6. Cloth Bundle if held
  if (p.holdingBundle) {
    const bx = p.bundleOffset?.x ?? (p.headPan ? p.headPan * 18 : 0);
    const by = p.bundleOffset?.y ?? -200;
    drawClothBundle(ctx, bx, by);
  }

  // 7. Head & Face
  drawSusheelaHead(ctx, 0, headCenterY, {
    pan: p.headPan,
    tilt: p.headTilt,
    smile: p.smile,
    blink: p.blink,
    gazeX: p.gazeX,
    gazeY: p.gazeY,
    browRaise: p.browRaise,
    concern: p.concern,
  });

  // 8. Front Hair & Sindoor
  drawSusheelaFrontHair(ctx, 0, headCenterY, p.headPan);

  ctx.restore();
}
