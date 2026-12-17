/**
 * character.ts - Complete illustrated character rig for Shri Krishna
 * Assembles face, hair, crown, peacock feather, torso, dhoti, limbs, and hands
 * into a single unified, parametrically animatable vector entity.
 * 100% executable TypeScript Canvas code. Zero external image assets.
 */

import { drawDivineAuraGlow, drawGroundContactShadow } from '../../illustration/lighting';
import { drawPitambaraDhoti, drawAngavastram } from './clothing';
import { drawGoldenMukut } from './crown';
import { drawKrishnaHead, drawKrishnaNeck } from './face';
import { drawBackHair, drawFrontHair } from './hair';
import { HandMudra } from './hands';
import { drawKrishnaArm, drawKrishnaFoot } from './limbs';
import { drawKrishnaTorso } from './torso';

export interface KrishnaRigParams {
  x: number;
  y: number;
  scale?: number;

  // Head and Expression
  headPan?: number;
  headTilt?: number;
  smile?: number;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  browRaise?: number;

  // Torso and Stance
  torsoLean?: number;
  breath?: number;
  weightShift?: number;

  // Articulated Arms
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

  // Secondary Physics Motion
  sashSway?: number;
  hairSway?: number;
  featherSway?: number;

  // Framing & Atmosphere
  closeUp?: boolean;
  auraIntensity?: number;
  showFloorShadow?: boolean;
}

export const DEFAULT_KRISHNA_POSE: KrishnaRigParams = {
  x: 540,
  y: 1220,
  scale: 1.0,
  headPan: 0.0,
  headTilt: 0.0,
  smile: 0.28,
  blink: 0.0,
  gazeX: 0.0,
  gazeY: 0.0,
  browRaise: 0.0,
  torsoLean: 0.0,
  breath: 0.5,
  weightShift: 0.0,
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
  sashSway: 0.0,
  hairSway: 0.0,
  featherSway: 0.0,
  closeUp: false,
  auraIntensity: 0.35,
  showFloorShadow: true,
};

/**
 * Renders Shri Krishna with layered vector depth sorting
 */
export function renderKrishna(
  ctx: CanvasRenderingContext2D,
  params: KrishnaRigParams
): void {
  const p = { ...DEFAULT_KRISHNA_POSE, ...params };
  const scale = p.scale ?? 1.0;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const headCenterY = -480;
  const browLevelY = headCenterY - 28;
  const torsoBaseY = -395;
  const hipY = -145;
  const ankleY = 325;

  // -------------------------------------------------------------
  // CLOSE-UP CINEMATIC PORTRAIT FRAMING
  // -------------------------------------------------------------
  if (p.closeUp) {
    // 1. Divine Aura Glow
    drawDivineAuraGlow(ctx, 0, headCenterY - 35, 320, p.auraIntensity ?? 0.55);

    // 2. Back Hair
    drawBackHair(ctx, 0, headCenterY, {
      pan: p.headPan,
      sway: p.hairSway,
    });

    // 3. Neck (rendered behind torso collar)
    drawKrishnaNeck(ctx, 0, headCenterY, p.headPan);

    // 4. Upper Torso & Pearl Necklaces (extends down past bottom)
    drawKrishnaTorso(ctx, 0, torsoBaseY, {
      breath: p.breath,
      lean: p.torsoLean,
      pan: p.headPan,
      weightShift: p.weightShift,
      closeUp: true,
    });

    // 5. Saffron Shawl (Angavastram)
    drawAngavastram(ctx, 0, torsoBaseY + 10, p.sashSway);

    // 6. Sculpted Head & Face
    drawKrishnaHead(ctx, 0, headCenterY, {
      pan: p.headPan,
      tilt: p.headTilt,
      smile: p.smile,
      blink: p.blink,
      gazeX: p.gazeX,
      gazeY: p.gazeY,
      browRaise: p.browRaise,
    });

    // 7. Front Hair Ringlets
    drawFrontHair(ctx, 0, headCenterY, {
      pan: p.headPan,
    });

    // 8. Golden Mukut & Peacock Feather
    drawGoldenMukut(ctx, 0, browLevelY, {
      pan: p.headPan,
      featherSway: p.featherSway,
    });

    ctx.restore();
    return;
  }

  // -------------------------------------------------------------
  // FULL-BODY HERO STAGING
  // -------------------------------------------------------------
  // 1. Floor Grounding Contact Shadow
  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 22, 125, 30, 0.65);
  }

  // 2. Divine Aura Glow
  if (p.auraIntensity && p.auraIntensity > 0) {
    drawDivineAuraGlow(ctx, 0, headCenterY - 35, 270, p.auraIntensity);
  }

  // 3. Back Hair
  drawBackHair(ctx, 0, headCenterY, {
    pan: p.headPan,
    sway: p.hairSway,
  });

  // 4. Lower Body (Feet & Pitambara Dhoti)
  drawKrishnaFoot(ctx, -38 - (p.weightShift ?? 0) * 8, ankleY, false);
  drawKrishnaFoot(ctx, 38 - (p.weightShift ?? 0) * 8, ankleY, true);

  drawPitambaraDhoti(ctx, 0, hipY, {
    weightShift: p.weightShift,
    pan: p.headPan,
    sashSway: p.sashSway,
  });

  // 5. Neck (Rendered behind torso collar so necklaces drape cleanly)
  drawKrishnaNeck(ctx, 0, headCenterY, p.headPan);

  // 6. Torso & Sacred Ornaments
  drawKrishnaTorso(ctx, 0, torsoBaseY, {
    breath: p.breath,
    lean: p.torsoLean,
    pan: p.headPan,
    weightShift: p.weightShift,
    closeUp: false,
  });

  // 7. Saffron Shawl (Angavastram)
  drawAngavastram(ctx, 0, torsoBaseY + 10, p.sashSway);

  // 8. Articulated Arms
  const shoulderW = 96 + (p.breath ?? 0.5) * 4;
  const shoulderY = torsoBaseY + 12 - (p.breath ?? 0.5) * 4;

  if (p.leftArm) {
    drawKrishnaArm(ctx, -shoulderW * 0.92 + (p.headPan ?? 0) * 8, shoulderY + 8, {
      ...p.leftArm,
      isRight: false,
    });
  }

  if (p.rightArm) {
    drawKrishnaArm(ctx, shoulderW * 0.92 + (p.headPan ?? 0) * 8, shoulderY + 8, {
      ...p.rightArm,
      isRight: true,
    });
  }

  // 9. Sculpted Head & Face
  drawKrishnaHead(ctx, 0, headCenterY, {
    pan: p.headPan,
    tilt: p.headTilt,
    smile: p.smile,
    blink: p.blink,
    gazeX: p.gazeX,
    gazeY: p.gazeY,
    browRaise: p.browRaise,
  });

  // 10. Front Hair Ringlets
  drawFrontHair(ctx, 0, headCenterY, {
    pan: p.headPan,
  });

  // 11. Golden Mukut & Peacock Feather
  drawGoldenMukut(ctx, 0, browLevelY, {
    pan: p.headPan,
    featherSway: p.featherSway,
  });

  ctx.restore();
}
