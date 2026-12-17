/**
 * sculptor_premium.ts - Authoritative Master Rig for 13th-Century Konark Temple Master Sculptor
 * 100% Executable TypeScript Canvas 2D Vector Illustration. Zero raster dependencies.
 * Built strictly on the approved classical Indian anatomical standards of Shri Krishna.
 * ZERO mannequin ball joints, ZERO cylindrical primitives.
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  GOLD_METALLIC,
  SkinShading,
} from '../../illustration/materials';
import { drawGroundContactShadow } from '../../illustration/lighting';
import { drawTaperedStroke } from '../../illustration/paths';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from './face';

export const SCULPTOR_SKIN: SkinShading = {
  highlight: '#F6DDCC',
  midtone: '#DCB289',
  base: '#B78358',
  shadow: '#875630',
  deepShadow: '#543216',
  inkOutline: '#2D1808',
};

export interface SculptorPremiumParams {
  x: number;
  y: number;
  scale?: number;
  strikeProgress?: number; // 0.0 to 1.0 (mallet up -> strike on chisel)
  breath?: number;
  showFloorShadow?: boolean;
  pose?: 'chiseling' | 'inspecting' | 'reverence' | 'walking';
  headPan?: number;
  headTilt?: number;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  speechOpen?: number;
  walkProgress?: number;
}

/**
 * Draws an organic 5-finger artisan hand holding a tool or gesture
 */
function drawArtisanHand(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  tool: 'chisel' | 'mallet' | 'open' | 'pointing' | 'anjali',
  isRight: boolean,
  skin: SkinShading
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  if (!isRight) ctx.scale(-1, 1);

  const palmW = 20;
  const palmH = 26;

  // Palm
  const palmGrad = createRadialSkinGradient(ctx, 0, palmH * 0.5, palmW, -0.2, -0.2, skin);
  ctx.beginPath();
  ctx.ellipse(0, palmH * 0.45, palmW * 0.6, palmH * 0.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = palmGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  if (tool === 'chisel' || tool === 'mallet') {
    // Curled artisan gripping fingers around tool
    for (let f = 0; f < 4; f++) {
      const fy = 6 + f * 5.5;
      ctx.beginPath();
      ctx.ellipse(8, fy, 5.5, 3.2, 0.2, 0, Math.PI * 2);
      ctx.fillStyle = skin.base;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    // Thumb wrapping over fingers
    ctx.beginPath();
    ctx.ellipse(-2, 14, 5.0, 7.5, 0.4, 0, Math.PI * 2);
    ctx.fillStyle = skin.midtone;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  } else if (tool === 'anjali') {
    // Namaskar folded palms
    for (let f = 0; f < 4; f++) {
      const fx = -6 + f * 4;
      ctx.beginPath();
      ctx.moveTo(fx, 5);
      ctx.lineTo(fx + 2, 28);
      ctx.strokeStyle = skin.base;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  } else {
    // Open relaxed fingers
    for (let f = 0; f < 4; f++) {
      const fx = -6 + f * 4.2;
      const fLen = 22 - Math.abs(f - 1.5) * 3;
      ctx.beginPath();
      ctx.moveTo(fx, 10);
      ctx.lineTo(fx + 2, 10 + fLen);
      ctx.strokeStyle = skin.base;
      ctx.lineWidth = 3.8;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    // Thumb
    ctx.beginPath();
    ctx.moveTo(-7, 8);
    ctx.lineTo(-15, 18);
    ctx.strokeStyle = skin.base;
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Renders an organic, muscular arm without ball joints
 * Smooth continuous Bézier contours blending deltoid, bicep, elbow, and forearm.
 */
function drawOrganicArm(
  ctx: CanvasRenderingContext2D,
  shoulderX: number,
  shoulderY: number,
  shoulderAngle: number,
  elbowAngle: number,
  tool: 'chisel' | 'mallet' | 'open' | 'pointing' | 'anjali',
  isRight: boolean,
  skin: SkinShading
): void {
  ctx.save();
  ctx.translate(shoulderX, shoulderY);
  ctx.rotate(shoulderAngle);

  const upperLen = 120;
  const foreLen = 110;
  const upperR = 19;
  const elbowR = 15;
  const wristR = 12;

  // 1. Upper Arm (Deltoid & Bicep)
  const upperGrad = createSkinGradient(ctx, -upperR, 0, upperR, upperLen, skin);
  ctx.beginPath();
  // Deltoid curve merging into shoulder
  ctx.moveTo(-upperR * 0.85, 0);
  ctx.bezierCurveTo(-upperR * 1.15, upperLen * 0.25, -upperR * 1.1, upperLen * 0.7, -elbowR * 0.95, upperLen);
  // Seamless elbow transition
  ctx.bezierCurveTo(-elbowR * 0.5, upperLen + 6, elbowR * 0.5, upperLen + 6, elbowR * 0.95, upperLen);
  // Tricep/outer bicep contour
  ctx.bezierCurveTo(upperR * 1.1, upperLen * 0.7, upperR * 1.15, upperLen * 0.25, upperR * 0.85, 0);
  ctx.closePath();
  ctx.fillStyle = upperGrad;
  ctx.fill();

  // Natural outer & inner muscular stroke only (zero joint cuts across elbow!)
  ctx.beginPath();
  ctx.moveTo(upperR, 0);
  ctx.bezierCurveTo(upperR * 1.12, upperLen * 0.4, upperR * 1.05, upperLen * 0.8, upperR * 0.8, upperLen);
  ctx.moveTo(-upperR, 0);
  ctx.bezierCurveTo(-upperR * 1.12, upperLen * 0.4, -upperR * 1.05, upperLen * 0.8, -upperR * 0.8, upperLen);
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Bicep muscular highlight
  ctx.beginPath();
  ctx.ellipse(0, upperLen * 0.45, upperR * 0.5, upperLen * 0.28, 0, 0, Math.PI * 2);
  ctx.fillStyle = `${skin.highlight}2A`;
  ctx.fill();

  // 2. Forearm
  ctx.translate(0, upperLen);
  ctx.rotate(elbowAngle);

  const foreGrad = createSkinGradient(ctx, -elbowR, 0, elbowR, foreLen, skin);
  ctx.beginPath();
  ctx.moveTo(-elbowR * 0.95, 0);
  ctx.bezierCurveTo(-elbowR * 1.15, foreLen * 0.35, -wristR * 1.2, foreLen * 0.75, -wristR, foreLen);
  ctx.lineTo(wristR, foreLen);
  ctx.bezierCurveTo(wristR * 1.2, foreLen * 0.75, elbowR * 1.15, foreLen * 0.35, elbowR * 0.95, 0);
  ctx.closePath();
  ctx.fillStyle = foreGrad;
  ctx.fill();

  // Outer edge stroke only (no horizontal black cut across elbow)
  ctx.beginPath();
  ctx.moveTo(upperR * 0.78, 0);
  ctx.bezierCurveTo(wristR * 1.3, foreLen * 0.4, wristR * 1.15, foreLen * 0.8, wristR, foreLen);
  ctx.moveTo(-wristR, foreLen);
  ctx.bezierCurveTo(-wristR * 1.15, foreLen * 0.8, -upperR * 0.95, foreLen * 0.4, -upperR * 0.78, 0);
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Brass artisan wristband (Kada)
  ctx.beginPath();
  ctx.arc(0, 2, upperR * 0.45, 0.3, Math.PI - 0.3);
  ctx.strokeStyle = `${skin.deepShadow}44`;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Hand holding tool or gesture
  drawArtisanHand(ctx, 0, foreLen, 0, tool, isRight, skin);

  ctx.restore();
}

/**
 * Renders the master sculptor with classical Indian proportions matching Shri Krishna
 */
export function renderSculptorPremium(
  ctx: CanvasRenderingContext2D,
  params: SculptorPremiumParams
): void {
  const {
    x,
    y,
    scale = 1.0,
    strikeProgress = 0.0,
    breath = 0.5,
    showFloorShadow = true,
    pose = 'chiseling',
    headPan = -0.15,
    headTilt = -0.06,
    blink = 0.0,
    gazeX = -0.4,
    gazeY = 0.3,
    walkProgress = 0.0,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const breathOff = Math.sin(breath * Math.PI * 2) * 3;
  const ankleY = 0;
  const hipY = -390 + breathOff * 0.5;
  const torsoBaseY = -620 + breathOff;
  const shoulderY = torsoBaseY + 14 - breath * 3;
  const headCenterY = -675;

  const skin = SCULPTOR_SKIN;

  if (showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 12, 160, 30, 0.75);
  }

  // -------------------------------------------------------------
  // 1. Muscular Calves & Bare Feet (Grounded on Sandstone Plinth)
  // -------------------------------------------------------------
  const drawArtisanCalf = (legX: number, isRight: boolean, stride: number) => {
    ctx.save();
    ctx.translate(legX, hipY + 190);
    ctx.rotate(stride);

    const calfLen = 190;
    const calfW = 20;

    const calfGrad = createSkinGradient(ctx, -calfW, 0, calfW, calfLen, skin);
    ctx.beginPath();
    ctx.moveTo(-calfW * 0.7, 0);
    ctx.bezierCurveTo(-calfW * 1.2, calfLen * 0.35, -calfW * 0.9, calfLen * 0.75, -11, calfLen);
    // Foot contour
    ctx.lineTo(isRight ? 26 : -26, calfLen);
    ctx.bezierCurveTo(isRight ? 32 : -32, calfLen + 10, isRight ? 16 : -16, calfLen + 12, 0, calfLen + 12);
    ctx.bezierCurveTo(isRight ? -14 : 14, calfLen + 12, isRight ? -16 : 16, calfLen + 6, -11, calfLen);
    ctx.bezierCurveTo(calfW * 0.9, calfLen * 0.75, calfW * 1.2, calfLen * 0.35, calfW * 0.7, 0);
    ctx.closePath();
    ctx.fillStyle = calfGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    ctx.restore();
  };

  const walkStride = pose === 'walking' ? Math.sin(walkProgress * Math.PI * 2) * 0.22 : 0;
  drawArtisanCalf(-34, false, -walkStride);
  drawArtisanCalf(34, true, walkStride);

  // -------------------------------------------------------------
  // 2. Knee-Hitched Odia Artisan Dhoti (Kachha Style)
  // -------------------------------------------------------------
  const dhotiH = 260;
  ctx.save();
  ctx.translate(0, hipY);

  const dhotiGrad = ctx.createLinearGradient(0, 0, 0, dhotiH);
  dhotiGrad.addColorStop(0.0, '#E59866');
  dhotiGrad.addColorStop(0.4, '#D35400');
  dhotiGrad.addColorStop(1.0, '#7E2802');

  // Left & right draped pleats wrapping around thighs
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-38, 12, -72, 45, -74, 110);
  ctx.bezierCurveTo(-76, 175, -60, 220, -40, dhotiH);
  ctx.lineTo(-10, dhotiH);
  ctx.bezierCurveTo(-14, 190, -18, 110, 0, 40);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = '#511E02';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(38, 12, 72, 45, 74, 110);
  ctx.bezierCurveTo(76, 175, 60, 220, 40, dhotiH);
  ctx.lineTo(10, dhotiH);
  ctx.bezierCurveTo(14, 190, 18, 110, 0, 40);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = '#511E02';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Vertical gold pleats
  for (let p = -2; p <= 2; p++) {
    const px = p * 12;
    ctx.beginPath();
    ctx.moveTo(px, 12);
    ctx.quadraticCurveTo(px + p * 2, dhotiH * 0.5, px, dhotiH - 8);
    ctx.strokeStyle = 'rgba(254, 217, 150, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // Woven sash waistband with chisel holster
  ctx.beginPath();
  ctx.rect(-50, -6, 100, 14);
  ctx.fillStyle = '#6E2C00';
  ctx.fill();
  ctx.strokeStyle = '#270F02';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore(); // Dhoti

  // -------------------------------------------------------------
  // 3. Smooth Anatomical Neck (Rendered FIRST so Torso and Head overlap it seamlessly)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(headTilt);

  const neckW = 21;
  const neckTopY = 14;
  const neckBottomY = 72;
  const neckShift = headPan * 5;

  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, skin);

  ctx.beginPath();
  ctx.moveTo(-neckW + neckShift * 0.4, neckTopY);
  ctx.bezierCurveTo(-neckW - 1, 32, -neckW - 3, 52, -neckW - 5 + neckShift * 0.3, neckBottomY);
  ctx.lineTo(neckW + 5 + neckShift * 0.3, neckBottomY);
  ctx.bezierCurveTo(neckW + 3, 52, neckW + 1, 32, neckW + neckShift * 0.4, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Subtle sternocleidomastoid muscle line
  ctx.beginPath();
  ctx.moveTo(-2 + neckShift * 0.5, neckTopY + 12);
  ctx.bezierCurveTo(-4 + neckShift * 0.4, 36, -6 + neckShift * 0.3, 52, -7 + neckShift * 0.3, neckBottomY);
  ctx.strokeStyle = `${skin.shadow}55`;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Jaw drop shadow onto neck
  ctx.beginPath();
  ctx.ellipse(headPan * 3, 30, 24, 9, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(60, 25, 5, 0.32)';
  ctx.fill();

  ctx.restore(); // Neck

  // -------------------------------------------------------------
  // 4. Muscular Sculpted Torso (Rendered SECOND, covering neck base)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const effShoulderW = 76;
  const effChestW = 66;
  const effWaistW = 48;
  const effHipW = 60;
  const torsoH = 230;

  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-22, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
  ctx.bezierCurveTo(-effShoulderW - 4, 52, -effChestW - 3, 85, -effChestW, 112);
  ctx.bezierCurveTo(-effChestW + 4, 155, -effWaistW - 3, 192, -effWaistW, 210);
  ctx.bezierCurveTo(-effWaistW - 2, 225, -effHipW, 232, -effHipW, torsoH);
  ctx.lineTo(effHipW, torsoH);
  ctx.bezierCurveTo(effHipW, 232, effWaistW + 2, 225, effWaistW, 210);
  ctx.bezierCurveTo(effWaistW + 3, 192, effChestW - 4, 155, effChestW, 112);
  ctx.bezierCurveTo(effChestW + 3, 85, effShoulderW + 4, 52, effShoulderW, 28);
  ctx.bezierCurveTo(effShoulderW * 0.55, 18, 22, 12, 0, 10);
  ctx.closePath();

  const torsoGrad = createSkinGradient(ctx, -effChestW, 0, effChestW, torsoH, skin);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Clavicles (Covering the neck base seamlessly)
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.52, 24);
  ctx.bezierCurveTo(-effShoulderW * 0.26, 28, -12, 29, -2, 32);
  ctx.moveTo(2, 32);
  ctx.bezierCurveTo(12, 29, effShoulderW * 0.26, 28, effShoulderW * 0.52, 24);
  ctx.strokeStyle = `${skin.highlight}BB`;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Pectoral contours
  const pecY = 78;
  const pecW = effChestW * 0.44;
  const pecH = 36;
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 3, pecY - 10);
    ctx.quadraticCurveTo(dir * pecW * 0.5, pecY - 14, dir * (pecW + 4), pecY);
    ctx.bezierCurveTo(dir * (pecW + 6), pecY + pecH, dir * pecW * 0.4, pecY + pecH + 3, dir * 4, pecY + pecH);
    ctx.closePath();
    ctx.fillStyle = `${skin.highlight}20`;
    ctx.fill();
    ctx.strokeStyle = `${skin.shadow}55`;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // Sacred Upavita (Artisan thread) across chest
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.45, 16);
  ctx.bezierCurveTo(-effShoulderW * 0.1, 95, effWaistW * 0.35, 165, effHipW * 0.75, torsoH);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.restore(); // Torso

  // -------------------------------------------------------------
  // 5. Sculpted Head, Classical Features & Traditional Odia Sthapati Pagadi
  // (Rendered THIRD, jawline gracefully overlapping neck)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(headTilt);

  const headW = 42;
  const cheekW = 37;
  const chinY = 40;
  const browY = -20;
  const eyeY = -6;
  const noseTipY = 14;
  const mouthY = 28;

  // I. Back Hair Volume (Dense dark hair volume behind lower skull and ears)
  const hairGrad = ctx.createRadialGradient(headPan * 6, 6, 8, 0, 6, 38);
  hairGrad.addColorStop(0.0, '#271408');
  hairGrad.addColorStop(0.5, '#150A04');
  hairGrad.addColorStop(1.0, '#090401');

  ctx.beginPath();
  ctx.ellipse(headPan * 6, 6, headW * 0.72, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairGrad;
  ctx.fill();

  // II. Sculpted Head Cranium & Face Base (Chiseled Classical Indian Artisan Architecture)
  const faceGrad = createRadialSkinGradient(ctx, headPan * 6, -2, 68, -0.25, -0.25, skin);
  ctx.beginPath();
  ctx.moveTo(-headW * 0.74 + headPan * 6, browY - 18);
  ctx.bezierCurveTo(-headW * 0.4, browY - 24, headW * 0.4, browY - 24, headW * 0.74 + headPan * 6, browY - 18);
  ctx.bezierCurveTo(headW * 0.86 + headPan * 8, browY, cheekW * 0.82 + headPan * 8, 10, cheekW * 0.76 + headPan * 8, 20);
  ctx.bezierCurveTo(cheekW * 0.58 + headPan * 6, 34, 14 + headPan * 3, chinY, headPan * 3, chinY);
  ctx.bezierCurveTo(-14 + headPan * 3, chinY, -cheekW * 0.58 + headPan * 6, 34, -cheekW * 0.76 + headPan * 8, 20);
  ctx.bezierCurveTo(-cheekW * 0.82 + headPan * 8, 10, -headW * 0.86 + headPan * 8, browY, -headW * 0.74 + headPan * 6, browY - 18);
  ctx.closePath();
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Soft cheekbone warmth
  const blushGrad = ctx.createRadialGradient(headPan * 8, 8, 2, headPan * 8, 8, 18);
  blushGrad.addColorStop(0, 'rgba(215, 100, 50, 0.18)');
  blushGrad.addColorStop(1, 'rgba(215, 100, 50, 0)');
  ctx.fillStyle = blushGrad;
  ctx.beginPath();
  ctx.arc(headPan * 8, 8, 18, 0, Math.PI * 2);
  ctx.fill();

  // III. Temple Hair & Sideburns (Framing the face under turban)
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * (headW * 0.72) + headPan * 6, browY - 4);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 3, 10, dir * 2, 18, -dir * 2, 24);
    ctx.strokeStyle = '#160B04';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  // IV. Ears & Ornate Golden Bali Kundalas
  const drawEar = (earX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(earX, 0);
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.bezierCurveTo(dir * 8, -6, dir * 8, 6, dir * 2, 12);
    ctx.bezierCurveTo(dir * 1, 14, 0, 12, 0, 8);
    ctx.closePath();
    ctx.fillStyle = skin.base;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Inner ear cartilage
    ctx.beginPath();
    ctx.arc(dir * 2, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = `${skin.shadow}55`;
    ctx.fill();

    // Chased Golden Bali hoop earring
    ctx.beginPath();
    ctx.arc(dir * 2, 10, 3.4, 0, Math.PI * 2);
    ctx.strokeStyle = '#F1C40F';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Subtle ruby bead
    ctx.beginPath();
    ctx.arc(dir * 2, 13.5, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = '#C0392B';
    ctx.fill();

    ctx.restore();
  };

  if (headPan > -0.6) drawEar(-headW * 0.74 + headPan * 6, false);
  if (headPan < 0.6) drawEar(headW * 0.74 + headPan * 6, true);

  // V. Arched Noble Eyebrows (Naturally curved, warm dark charcoal)
  drawTaperedStroke(
    ctx,
    { x: -30 + headPan * 8, y: browY + 1 },
    { x: -20 + headPan * 8, y: browY - 4 },
    { x: -11 + headPan * 8, y: browY - 3 },
    { x: -3 + headPan * 9, y: browY + 1 },
    1.0,
    2.4,
    '#1B0E05'
  );
  drawTaperedStroke(
    ctx,
    { x: 3 + headPan * 9, y: browY + 1 },
    { x: 11 + headPan * 8, y: browY - 3 },
    { x: 20 + headPan * 8, y: browY - 4 },
    { x: 30 + headPan * 8, y: browY + 1 },
    2.4,
    1.0,
    '#1B0E05'
  );

  // VI. Sacred Surya Chandan Tilak (Red Vermilion Bindu over Sandalwood Crescent)
  ctx.beginPath();
  ctx.arc(headPan * 6, browY - 1, 3.8, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = '#FAD7A0';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(headPan * 6, browY - 6, 2.2, 4.0, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#C0392B';
  ctx.fill();

  // VII. Focused Kamal Nayan Lotus Eyes (Master Artisan Focused Gaze)
  drawDetailedEye(ctx, -14 + headPan * 6, eyeY, {
    isRight: false,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 11,
    eyeHeight: 5.6,
    eyeColor: 'lotus_brown',
    skin,
  });

  drawDetailedEye(ctx, 14 + headPan * 6, eyeY, {
    isRight: true,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 11,
    eyeHeight: 5.6,
    eyeColor: 'lotus_brown',
    skin,
  });

  // VIII. Sculpted Indian Aquiline Nose
  drawSculptedNose(ctx, headPan * 6, browY + 4, 14, {
    pan: headPan,
    skin,
    width: 13,
  });

  // IX. Dignified Master Sthapati Groomed Mustache
  ctx.save();
  ctx.translate(headPan * 6, mouthY - 3);
  const stacheGrad = ctx.createLinearGradient(-13, 0, 13, 0);
  stacheGrad.addColorStop(0.0, '#150A04');
  stacheGrad.addColorStop(0.5, '#2D1608');
  stacheGrad.addColorStop(1.0, '#150A04');

  ctx.beginPath();
  ctx.moveTo(0, -1);
  ctx.bezierCurveTo(-4, -2.0, -9, -0.2, -13, 2.5);
  ctx.bezierCurveTo(-9, 2.8, -4, 1.0, 0, 0.8);
  ctx.bezierCurveTo(4, 1.0, 9, 2.8, 13, 2.5);
  ctx.bezierCurveTo(9, -0.2, 4, -2.0, 0, -1);
  ctx.closePath();
  ctx.fillStyle = stacheGrad;
  ctx.fill();
  ctx.restore();

  // X. Noble Artisan Lips
  drawSculptedMouth(ctx, headPan * 6, mouthY, {
    smile: 0.22,
    width: 14,
    pan: headPan,
    lipPalette: {
      upperTop: '#A04000',
      upperBottom: '#6E2C00',
      lowerTop: '#DC7633',
      lowerBottom: '#873600',
    },
  });

  // XI. Clean Soft Jawline Warmth
  ctx.beginPath();
  ctx.moveTo(-headW * 0.5 + headPan * 6, 22);
  ctx.bezierCurveTo(-headW * 0.22, 32, -12 + headPan * 3, chinY - 3, headPan * 3, chinY - 2);
  ctx.bezierCurveTo(12 + headPan * 3, chinY - 3, headW * 0.22, 32, headW * 0.5 + headPan * 6, 22);
  ctx.strokeStyle = 'rgba(70, 30, 10, 0.18)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // XII. Magnificent Traditional Odia Master Sthapati Khandua Pagadi (Turban)
  // Organic, beautifully folded handloom silk turban with gold zari accents
  const pagadiBottomY = -22;
  const pagadiTopY = -62;
  const pagadiW = headW * 1.06;

  // Drop shadow cast by turban onto forehead
  ctx.beginPath();
  ctx.moveTo(-pagadiW * 0.85 + headPan * 6, pagadiBottomY);
  ctx.quadraticCurveTo(headPan * 6, pagadiBottomY + 5, pagadiW * 0.85 + headPan * 6, pagadiBottomY);
  ctx.quadraticCurveTo(headPan * 6, pagadiBottomY + 10, -pagadiW * 0.85 + headPan * 6, pagadiBottomY);
  ctx.fillStyle = 'rgba(30, 10, 3, 0.38)';
  ctx.fill();

  // Main Volumetric Silk Turban Body (Curved organic wrap contour)
  const pagadiGrad = ctx.createLinearGradient(-pagadiW, pagadiTopY, pagadiW, pagadiBottomY);
  pagadiGrad.addColorStop(0.0, '#78281F'); // Deep crimson madder
  pagadiGrad.addColorStop(0.3, '#922B21');
  pagadiGrad.addColorStop(0.65, '#C0392B'); // Terracotta silk
  pagadiGrad.addColorStop(0.85, '#D35400'); // Saffron amber
  pagadiGrad.addColorStop(1.0, '#641E16');

  ctx.beginPath();
  ctx.moveTo(-pagadiW * 0.88 + headPan * 6, pagadiBottomY);
  ctx.bezierCurveTo(-pagadiW * 1.05 + headPan * 5, pagadiTopY + 28, -pagadiW * 0.65 + headPan * 3, pagadiTopY + 2, headPan * 5, pagadiTopY);
  ctx.bezierCurveTo(pagadiW * 0.68 + headPan * 3, pagadiTopY + 2, pagadiW * 1.02 + headPan * 5, pagadiTopY + 28, pagadiW * 0.88 + headPan * 6, pagadiBottomY);
  ctx.quadraticCurveTo(headPan * 6, pagadiBottomY - 5, -pagadiW * 0.88 + headPan * 6, pagadiBottomY);
  ctx.closePath();
  ctx.fillStyle = pagadiGrad;
  ctx.fill();
  ctx.strokeStyle = '#4A150E';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Overlapping diagonal handloom cloth wraps
  for (let w = 1; w <= 3; w++) {
    const wy = pagadiTopY + 10 + w * 11;
    ctx.beginPath();
    ctx.moveTo(-pagadiW * 0.8 + headPan * 5, wy - 3);
    ctx.bezierCurveTo(-pagadiW * 0.25, wy + 3, pagadiW * 0.25, wy - 5, pagadiW * 0.8 + headPan * 5, wy + 2);
    ctx.strokeStyle = 'rgba(254, 217, 150, 0.45)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  // Regal Golden Zari Embroidered Border Band across brow
  ctx.beginPath();
  ctx.moveTo(-pagadiW * 0.88 + headPan * 6, pagadiBottomY);
  ctx.quadraticCurveTo(headPan * 6, pagadiBottomY - 3, pagadiW * 0.88 + headPan * 6, pagadiBottomY);
  ctx.lineTo(pagadiW * 0.88 + headPan * 6, pagadiBottomY - 6);
  ctx.quadraticCurveTo(headPan * 6, pagadiBottomY - 9, -pagadiW * 0.88 + headPan * 6, pagadiBottomY - 6);
  ctx.closePath();
  ctx.fillStyle = '#D4AC0D';
  ctx.fill();
  ctx.strokeStyle = '#7D6608';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Intricate Zari ruby motif dots
  for (let d = -5; d <= 5; d++) {
    const dx = headPan * 6 + d * 6.8;
    const dy = pagadiBottomY - 3;
    ctx.beginPath();
    ctx.arc(dx, dy, 1.1, 0, Math.PI * 2);
    ctx.fillStyle = '#78281F';
    ctx.fill();
  }

  // Chased Golden Sarpech Brooch with Ruby Center (traditional royal artisan badge)
  ctx.save();
  ctx.translate(headPan * 6, pagadiTopY + 16);
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#F1C40F';
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Ruby center
  ctx.beginPath();
  ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = '#C0392B';
  ctx.fill();
  ctx.restore();

  // Draped silk shoulder tail (Shamla) flowing behind ear
  const tailX = (headPan < 0 ? pagadiW * 0.7 : -pagadiW * 0.7) + headPan * 6;
  ctx.beginPath();
  ctx.moveTo(tailX, pagadiBottomY);
  ctx.bezierCurveTo(tailX + 10, -8, tailX + 6, 14, tailX + 3, 30);
  ctx.lineTo(tailX - 5, 28);
  ctx.bezierCurveTo(tailX - 2, 12, tailX + 2, -8, tailX - 3, pagadiBottomY);
  ctx.closePath();
  ctx.fillStyle = '#922B21';
  ctx.fill();
  ctx.strokeStyle = '#511E02';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  ctx.restore(); // Head

  // -------------------------------------------------------------
  // 6. Dynamic Articulated Arms & Craftsmanship Tools
  // -------------------------------------------------------------
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  if (pose === 'chiseling') {
    // Left hand holding steel chisel firmly against stone plinth
    drawOrganicArm(ctx, -armShoulderW - 8, armShoulderY, 0.32, 0.68, 'chisel', false, skin);

    // Chisel Tool
    const chiselX = -armShoulderW - 55;
    const chiselY = shoulderY + 155;
    ctx.save();
    ctx.translate(chiselX, chiselY);
    ctx.rotate(-0.35);

    const chiselGrad = ctx.createLinearGradient(-4, 0, 4, 60);
    chiselGrad.addColorStop(0.0, '#BDC3C7');
    chiselGrad.addColorStop(0.5, '#7F8C8D');
    chiselGrad.addColorStop(1.0, '#34495E');

    ctx.beginPath();
    ctx.moveTo(-4, -10);
    ctx.lineTo(4, -10);
    ctx.lineTo(3, 50);
    ctx.lineTo(0, 58); // Sharp hardened steel bevel tip
    ctx.lineTo(-3, 50);
    ctx.closePath();
    ctx.fillStyle = chiselGrad;
    ctx.fill();
    ctx.strokeStyle = '#2C3E50';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();

    // Right arm holding wooden mallet striking chisel
    const strikePhase = Math.sin(strikeProgress * Math.PI);
    const malletShoulder = -0.55 + strikePhase * 0.45;
    const malletElbow = 0.45 + strikePhase * 0.55;
    drawOrganicArm(ctx, armShoulderW + 8, armShoulderY, malletShoulder, malletElbow, 'mallet', true, skin);

    // Wooden Mallet Tool in right hand
    const malletX = armShoulderW + 15 - strikePhase * 40;
    const malletY = shoulderY + 85 + strikePhase * 60;
    ctx.save();
    ctx.translate(malletX, malletY);
    ctx.rotate(0.2 - strikePhase * 0.6);

    // Mallet handle
    ctx.fillStyle = '#873600';
    ctx.fillRect(-3, -25, 6, 65);

    // Mallet head
    const malletHeadGrad = ctx.createLinearGradient(-15, -35, 15, -15);
    malletHeadGrad.addColorStop(0.0, '#A04000');
    malletHeadGrad.addColorStop(0.5, '#6E2C00');
    malletHeadGrad.addColorStop(1.0, '#3E1800');
    ctx.beginPath();
    ctx.rect(-15, -38, 30, 22);
    ctx.fillStyle = malletHeadGrad;
    ctx.fill();
    ctx.strokeStyle = '#270F02';
    ctx.lineWidth = 1.0;
    ctx.stroke();
    ctx.restore();

    // Stone dust and sparks at strike
    if (strikePhase > 0.6) {
      const sparkAlpha = Math.sin((strikePhase - 0.6) * Math.PI / 0.4);
      ctx.save();
      ctx.translate(chiselX - 10, chiselY + 45);
      for (let p = 0; p < 8; p++) {
        const angle = (p / 8) * Math.PI * 1.5 - Math.PI * 0.75;
        const dist = 12 + ((p * 17) % 15);
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * dist, Math.sin(angle) * dist, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 235, 180, ${sparkAlpha * 0.95})`;
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (pose === 'reverence') {
    // Namaskar / anjali mudra
    drawOrganicArm(ctx, -armShoulderW - 8, armShoulderY, 0.28, 0.72, 'anjali', false, skin);
    drawOrganicArm(ctx, armShoulderW + 8, armShoulderY, -0.28, 0.72, 'anjali', true, skin);
  } else {
    // Natural walking or inspecting stride (gentle rhythmic swing close to hips, no scarecrow splay!)
    const swing = Math.sin(walkProgress * Math.PI * 2) * 0.12;
    drawOrganicArm(ctx, -armShoulderW + 12, armShoulderY, -0.04 + swing, 0.28, 'open', false, skin);
    drawOrganicArm(ctx, armShoulderW - 12, armShoulderY, 0.04 - swing, -0.28, 'pointing', true, skin);
  }

  ctx.restore();
}
