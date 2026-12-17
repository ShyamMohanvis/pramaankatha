/**
 * hands.ts - Illustrated 5-fingered hands with traditional Alta accents
 * Palm mounds, articulated fingers, knuckles, fingernails, and authentic mudras.
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  KRISHNA_SKIN,
  SkinShading,
} from '../../illustration/materials';

export type HandMudra = 'welcoming' | 'relaxed' | 'abhaya' | 'open_reach';

export interface HandOptions {
  mudra?: HandMudra;
  isRight?: boolean;
  scale?: number;
  skin?: SkinShading;
  showAlta?: boolean;
}

/**
 * Draws an articulated finger with knuckles, fingernail, and auspicious red alta fingertip
 */
function drawArticulatedFinger(
  ctx: CanvasRenderingContext2D,
  rootX: number,
  rootY: number,
  length: number,
  angle: number,
  thickness: number,
  curl: number = 0,
  skin: SkinShading = KRISHNA_SKIN,
  showAlta: boolean = true
): void {
  ctx.save();
  ctx.translate(rootX, rootY);
  ctx.rotate(angle);

  const seg1 = length * 0.42;
  const seg2 = length * 0.33;
  const seg3 = length * 0.25;

  const bend1 = curl * 0.35;
  const bend2 = curl * 0.55;

  const x1 = Math.cos(bend1) * seg1;
  const y1 = Math.sin(bend1) * seg1;

  const x2 = x1 + Math.cos(bend1 + bend2) * seg2;
  const y2 = y1 + Math.sin(bend1 + bend2) * seg2;

  const tipX = x2 + Math.cos(bend1 + bend2 * 1.4) * seg3;
  const tipY = y2 + Math.sin(bend1 + bend2 * 1.4) * seg3;

  // Smooth finger contour
  ctx.beginPath();
  ctx.moveTo(0, -thickness * 0.48);
  ctx.lineTo(x1, -thickness * 0.42);
  ctx.lineTo(x2, -thickness * 0.36);
  ctx.arc(tipX, tipY, thickness * 0.32, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(x2, thickness * 0.36);
  ctx.lineTo(x1, thickness * 0.42);
  ctx.lineTo(0, thickness * 0.48);
  ctx.closePath();

  const fingerGrad = createSkinGradient(ctx, 0, -thickness, tipX, tipY, skin);
  ctx.fillStyle = fingerGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Subtle red alta dye on fingertip pad (traditional Indian divine art)
  if (showAlta) {
    ctx.beginPath();
    ctx.arc(tipX - 1, tipY, thickness * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(211, 47, 47, 0.45)';
    ctx.fill();
  }

  // Knuckle crease lines
  ctx.beginPath();
  ctx.moveTo(x1 - 1, -thickness * 0.28);
  ctx.lineTo(x1 - 1, thickness * 0.28);
  ctx.moveTo(x2 - 1, -thickness * 0.24);
  ctx.lineTo(x2 - 1, thickness * 0.24);
  ctx.strokeStyle = `${skin.deepShadow}66`;
  ctx.lineWidth = 0.7;
  ctx.stroke();

  // Fingernail highlight
  ctx.beginPath();
  ctx.ellipse(tipX - 2.5, tipY, thickness * 0.22, thickness * 0.18, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(240, 246, 255, 0.55)';
  ctx.fill();

  ctx.restore();
}

/**
 * Renders a full 5-fingered hand with anatomical mudras
 */
export function drawKrishnaHand(
  ctx: CanvasRenderingContext2D,
  wristX: number,
  wristY: number,
  rotation: number = 0,
  options: HandOptions = {}
): void {
  const mudra = options.mudra ?? 'welcoming';
  const isRight = options.isRight ?? true;
  const scale = options.scale ?? 1.0;
  const skin = options.skin ?? KRISHNA_SKIN;
  const showAlta = options.showAlta ?? true;

  ctx.save();
  ctx.translate(wristX, wristY);
  ctx.rotate(rotation);
  if (!isRight) {
    ctx.scale(-1, 1);
  }
  ctx.scale(scale, scale);

  // 1. Palm (Thenar & Hypothenar Mounds)
  const palmW = 26;
  const palmH = 32;

  const palmGrad = createRadialSkinGradient(ctx, 0, palmH * 0.5, palmW, -0.2, -0.2, skin);

  ctx.beginPath();
  ctx.moveTo(-palmW * 0.45, 0);
  ctx.bezierCurveTo(-palmW * 0.72, palmH * 0.3, -palmW * 0.68, palmH * 0.7, -palmW * 0.38, palmH);
  ctx.bezierCurveTo(-palmW * 0.18, palmH * 1.06, palmW * 0.18, palmH * 1.06, palmW * 0.38, palmH);
  ctx.bezierCurveTo(palmW * 0.62, palmH * 0.7, palmW * 0.58, palmH * 0.3, palmW * 0.45, 0);
  ctx.closePath();
  ctx.fillStyle = palmGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle circular red alta mandala in palm center (traditional auspicious mark)
  if (showAlta) {
    ctx.beginPath();
    ctx.arc(0, palmH * 0.52, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(211, 47, 47, 0.32)';
    ctx.fill();
  }

  // Palm life line
  ctx.beginPath();
  ctx.moveTo(-palmW * 0.32, palmH * 0.35);
  ctx.quadraticCurveTo(-palmW * 0.08, palmH * 0.6, -palmW * 0.12, palmH * 0.88);
  ctx.strokeStyle = `${skin.deepShadow}55`;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 2. Five Articulated Fingers
  if (mudra === 'welcoming') {
    // Thumb
    drawArticulatedFinger(ctx, -palmW * 0.48, palmH * 0.42, 23, -0.72, 6.8, 0.15, skin, showAlta);
    // Index
    drawArticulatedFinger(ctx, -palmW * 0.28, palmH, 35, 0.04, 6.0, 0.18, skin, showAlta);
    // Middle
    drawArticulatedFinger(ctx, -palmW * 0.06, palmH + 2, 40, 0.08, 6.2, 0.2, skin, showAlta);
    // Ring
    drawArticulatedFinger(ctx, palmW * 0.15, palmH + 1, 36, 0.12, 5.8, 0.24, skin, showAlta);
    // Pinky
    drawArticulatedFinger(ctx, palmW * 0.33, palmH - 1, 28, 0.2, 5.0, 0.3, skin, showAlta);

  } else if (mudra === 'abhaya') {
    drawArticulatedFinger(ctx, -palmW * 0.42, palmH * 0.4, 21, -0.38, 6.5, 0.28, skin, showAlta);
    drawArticulatedFinger(ctx, -palmW * 0.24, palmH, 34, -0.02, 5.8, 0.05, skin, showAlta);
    drawArticulatedFinger(ctx, -0.04, palmH + 2, 38, 0.0, 6.0, 0.05, skin, showAlta);
    drawArticulatedFinger(ctx, palmW * 0.15, palmH + 1, 35, 0.02, 5.6, 0.05, skin, showAlta);
    drawArticulatedFinger(ctx, palmW * 0.33, palmH, 28, 0.05, 4.8, 0.08, skin, showAlta);

  } else if (mudra === 'open_reach') {
    drawArticulatedFinger(ctx, -palmW * 0.52, palmH * 0.4, 24, -0.82, 7.0, 0.1, skin, showAlta);
    drawArticulatedFinger(ctx, -palmW * 0.26, palmH, 36, -0.04, 6.2, 0.12, skin, showAlta);
    drawArticulatedFinger(ctx, -palmW * 0.04, palmH + 3, 42, 0.02, 6.4, 0.14, skin, showAlta);
    drawArticulatedFinger(ctx, palmW * 0.17, palmH + 2, 38, 0.07, 6.0, 0.16, skin, showAlta);
    drawArticulatedFinger(ctx, palmW * 0.36, palmH, 30, 0.14, 5.2, 0.2, skin, showAlta);

  } else {
    // Relaxed
    drawArticulatedFinger(ctx, -palmW * 0.42, palmH * 0.38, 20, -0.48, 6.4, 0.4, skin, showAlta);
    drawArticulatedFinger(ctx, -palmW * 0.24, palmH, 29, 0.1, 5.6, 0.45, skin, showAlta);
    drawArticulatedFinger(ctx, -0.04, palmH + 1, 34, 0.12, 5.8, 0.5, skin, showAlta);
    drawArticulatedFinger(ctx, palmW * 0.15, palmH, 31, 0.15, 5.4, 0.55, skin, showAlta);
    drawArticulatedFinger(ctx, palmW * 0.33, palmH - 2, 25, 0.2, 4.6, 0.65, skin, showAlta);
  }

  ctx.restore();
}
