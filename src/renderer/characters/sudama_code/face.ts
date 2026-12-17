/**
 * face.ts - Illustrated facial anatomy for Sudama
 * Warm bronze complexion, gentle kind eyes, light beard, ascetic tilak,
 * and expressive emotional states (hesitation, humility, astonishment, warm smile).
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  SUDAMA_SKIN,
} from '../../illustration/materials';
import { drawTaperedStroke } from '../../illustration/paths';

export interface SudamaFaceOptions {
  pan?: number;
  tilt?: number;
  smile?: number;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  browRaise?: number;
  concern?: number;      // 0.0 to 1.0 (worried furrowed brow)
  astonishment?: number; // 0.0 to 1.0 (wide eyes & dropped jaw)
}

/**
 * Draws Sudama's neck connecting behind jaw into clavicle collar
 */
export function drawSudamaNeck(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, headY);

  const neckW = 24;
  const neckTopY = 15;
  const neckBottomY = 96;
  const neckShift = pan * 6;

  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, SUDAMA_SKIN);
  ctx.beginPath();
  ctx.moveTo(-neckW + neckShift * 0.4, neckTopY);
  ctx.bezierCurveTo(-neckW - 3, 45, -neckW - 6, 75, -neckW - 12 + neckShift * 0.3, neckBottomY);
  ctx.lineTo(neckW + 12 + neckShift * 0.3, neckBottomY);
  ctx.bezierCurveTo(neckW + 6, 75, neckW + 3, 45, neckW + neckShift * 0.4, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Sternocleidomastoid shadow
  ctx.beginPath();
  ctx.moveTo(-4 + neckShift * 0.5, neckTopY + 15);
  ctx.bezierCurveTo(-6 + neckShift * 0.4, 55, -9 + neckShift * 0.3, 75, -12 + neckShift * 0.3, neckBottomY);
  ctx.strokeStyle = 'rgba(78, 47, 22, 0.35)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Ambient occlusion shadow under jaw
  ctx.beginPath();
  ctx.ellipse(pan * 4, 38, 34, 14, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(50, 28, 12, 0.42)';
  ctx.fill();

  ctx.restore();
}

/**
 * Renders Sudama's sculpted face, eyes, beard, and sacred tilak
 */
export function drawSudamaHead(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  options: SudamaFaceOptions = {}
): void {
  const pan = options.pan ?? 0;
  const tilt = options.tilt ?? 0;
  const smile = options.smile ?? 0.2;
  const blink = options.blink ?? 0;
  const gazeX = options.gazeX ?? 0;
  const gazeY = options.gazeY ?? 0;
  const browRaise = options.browRaise ?? 0;
  const concern = options.concern ?? 0;
  const astonish = options.astonishment ?? 0;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  // 1. Head Contour (Lean, dignified ascetic Brahmin)
  const headW = 53;
  const cheekW = 48;
  const chinY = 47 + astonish * 5; // Jaw drops slightly in astonishment
  const browY = -27;

  const facePath = (c: CanvasRenderingContext2D) => {
    c.moveTo(-headW * 0.8 + pan * 8, browY - 26);
    c.bezierCurveTo(-headW * 0.5, browY - 38, headW * 0.5, browY - 38, headW * 0.8 + pan * 8, browY - 26);
    c.bezierCurveTo(headW + 3 + pan * 10, browY - 5, cheekW + 4 + pan * 10, 10, cheekW + pan * 10, 26);
    c.bezierCurveTo(cheekW - 8 + pan * 8, 42, 18 + pan * 4, chinY, pan * 4, chinY);
    c.bezierCurveTo(-18 + pan * 4, chinY, -cheekW + 8 + pan * 8, 42, -cheekW + pan * 10, 26);
    c.bezierCurveTo(-cheekW - 4 + pan * 10, 10, -headW - 3 + pan * 10, browY - 5, -headW * 0.8 + pan * 8, browY - 26);
    c.closePath();
  };

  const faceGrad = createRadialSkinGradient(ctx, pan * 10, -4, 78, -0.25, -0.25, SUDAMA_SKIN);
  ctx.beginPath();
  facePath(ctx);
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = SUDAMA_SKIN.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 2. Ears
  const drawEar = (earX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(earX, 0);
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.bezierCurveTo(dir * 13, -14, dir * 14, 12, dir * 4, 20);
    ctx.bezierCurveTo(dir * 2, 22, 0, 20, 0, 16);
    ctx.closePath();
    ctx.fillStyle = SUDAMA_SKIN.base;
    ctx.fill();
    ctx.strokeStyle = SUDAMA_SKIN.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(dir * 4, -2, 5, 0, Math.PI * 2);
    ctx.fillStyle = SUDAMA_SKIN.shadow;
    ctx.fill();
    ctx.restore();
  };

  if (pan > -0.65) drawEar(-headW + pan * 8 + 5, false);
  if (pan < 0.65) drawEar(headW + pan * 8 - 5, true);

  // 3. Sacred Sandalwood Tilak on Forehead
  const tilakX = pan * 10;
  const tilakY = browY - 6;

  ctx.save();
  ctx.translate(tilakX, tilakY);
  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 3.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFF8E1'; // Chandan paste
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = '#C62828'; // Red kumkum dot
  ctx.fill();
  ctx.restore();

  // 4. Eyebrows (Arched, expressive of concern/astonishment)
  const browShiftY = -browRaise * 5 - astonish * 8;
  const concernAngle = concern * 0.25;

  // Left eyebrow
  drawTaperedStroke(
    ctx,
    { x: -33 + pan * 9, y: browY + browShiftY + 2 + concernAngle * 10 },
    { x: -22 + pan * 9, y: browY - 5 + browShiftY },
    { x: -12 + pan * 10, y: browY - 4 + browShiftY - concernAngle * 12 },
    { x: -5 + pan * 11, y: browY + browShiftY - concernAngle * 8 },
    1.1,
    2.5,
    '#211208'
  );

  // Right eyebrow
  drawTaperedStroke(
    ctx,
    { x: 5 + pan * 11, y: browY + browShiftY - concernAngle * 8 },
    { x: 12 + pan * 10, y: browY - 4 + browShiftY - concernAngle * 12 },
    { x: 22 + pan * 9, y: browY - 5 + browShiftY },
    { x: 33 + pan * 9, y: browY + browShiftY + 2 + concernAngle * 10 },
    2.5,
    1.1,
    '#211208'
  );

  // 5. Kind, Soulful Eyes
  const eyeY = -10;
  const drawEye = (centerX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(centerX, eyeY);

    const eyeW = 16 + astonish * 2;
    const eyeH = (9 + astonish * 3.5) * (1 - blink);

    if (eyeH <= 0.8) {
      ctx.beginPath();
      ctx.moveTo(-eyeW, 0);
      ctx.bezierCurveTo(-eyeW * 0.5, 3.5, eyeW * 0.5, 3.5, eyeW, 0);
      ctx.strokeStyle = '#211208';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      return;
    }

    // Sclera
    ctx.beginPath();
    ctx.moveTo(-eyeW, 0);
    ctx.bezierCurveTo(-eyeW * 0.5, -eyeH * 1.3, eyeW * 0.5, -eyeH * 1.3, eyeW, 0);
    ctx.bezierCurveTo(eyeW * 0.5, eyeH * 0.8, -eyeW * 0.5, eyeH * 0.8, -eyeW, 0);
    ctx.closePath();
    ctx.fillStyle = '#F5F2EB';
    ctx.fill();

    // Sclera top shadow
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.rect(-eyeW - 2, -eyeH * 1.5, (eyeW + 2) * 2, eyeH * 0.9);
    ctx.fillStyle = 'rgba(70, 45, 25, 0.28)';
    ctx.fill();

    // Iris (Warm chestnut brown)
    const irisX = gazeX * 4.5;
    const irisY = gazeY * 2.8;
    const irisR = 6.2 + astonish * 0.8;

    const irisGrad = ctx.createRadialGradient(irisX - 1, irisY - 1, 1, irisX, irisY, irisR);
    irisGrad.addColorStop(0.0, '#5D4037');
    irisGrad.addColorStop(0.5, '#3E2723');
    irisGrad.addColorStop(1.0, '#1B0E09');

    ctx.beginPath();
    ctx.arc(irisX, irisY, irisR, 0, Math.PI * 2);
    ctx.fillStyle = irisGrad;
    ctx.fill();

    // Pupil
    ctx.beginPath();
    ctx.arc(irisX, irisY, 3.0, 0, Math.PI * 2);
    ctx.fillStyle = '#0B0604';
    ctx.fill();

    // Highlights
    ctx.beginPath();
    ctx.arc(irisX - 1.8, irisY - 1.8, 1.4, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(irisX + 1.5, irisY + 1.5, 0.8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fill();

    ctx.restore();

    // Upper lash line
    ctx.beginPath();
    ctx.moveTo(-eyeW - 1, 0);
    ctx.bezierCurveTo(-eyeW * 0.5, -eyeH * 1.3, eyeW * 0.5, -eyeH * 1.3, eyeW, -0.5);
    ctx.strokeStyle = '#211208';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.restore();
  };

  drawEye(-20 + pan * 9, false);
  drawEye(20 + pan * 9, true);

  // 6. Refined Nose
  const noseX = pan * 10;
  const noseTipY = 16;

  ctx.save();
  ctx.translate(noseX, 0);
  ctx.beginPath();
  ctx.moveTo(pan * 2, -14);
  ctx.bezierCurveTo(pan * 2.2, -2, pan * 2, 8, 0, noseTipY);
  ctx.strokeStyle = SUDAMA_SKIN.highlight;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pan * 2 - 4, -8);
  ctx.bezierCurveTo(pan * 2.2 - 5, 2, -5, 10, -4, noseTipY + 2);
  ctx.strokeStyle = 'rgba(78, 47, 22, 0.32)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-6, noseTipY + 1);
  ctx.bezierCurveTo(-2, noseTipY - 2, 2, noseTipY - 2, 6, noseTipY + 1);
  ctx.bezierCurveTo(3, noseTipY + 4, -3, noseTipY + 4, -6, noseTipY + 1);
  ctx.fillStyle = SUDAMA_SKIN.shadow;
  ctx.fill();
  ctx.restore();

  // 7. Light Trimmed Beard & Mustache
  const beardColor = 'rgba(38, 22, 12, 0.88)';
  ctx.save();
  ctx.translate(pan * 6, 26);

  // Mustache
  ctx.beginPath();
  ctx.moveTo(-16, 2);
  ctx.quadraticCurveTo(-8, -4, 0, 0);
  ctx.quadraticCurveTo(8, -4, 16, 2);
  ctx.quadraticCurveTo(8, 6, 0, 3);
  ctx.quadraticCurveTo(-8, 6, -16, 2);
  ctx.fillStyle = beardColor;
  ctx.fill();

  // Chin and jaw beard
  ctx.beginPath();
  ctx.moveTo(-cheekW * 0.65 + pan * 6, 4);
  ctx.bezierCurveTo(-20, chinY - 22, -12, chinY - 18, 0, chinY - 16);
  ctx.bezierCurveTo(12, chinY - 16, 20, chinY - 22, cheekW * 0.65 + pan * 6, 4);
  ctx.bezierCurveTo(18, chinY - 14, -18, chinY - 14, -cheekW * 0.65 + pan * 6, 4);
  ctx.fillStyle = beardColor;
  ctx.fill();

  ctx.restore();

  // 8. Expressive Mouth (Astonishment drop, gentle smile, or hesitation)
  const mouthX = pan * 8;
  const mouthY = 32;

  ctx.save();
  ctx.translate(mouthX, mouthY);

  const lipW = 14;
  const smileLift = smile * 3.8;

  if (astonish > 0.4) {
    // Open mouth in awe/astonishment
    const openH = astonish * 8;
    ctx.beginPath();
    ctx.ellipse(0, openH * 0.4, lipW * 0.65, openH * 0.7, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#2C1408';
    ctx.fill();
    ctx.strokeStyle = '#4A2510';
    ctx.lineWidth = 1.0;
    ctx.stroke();
  } else {
    // Gentle smile or humble closed lips
    ctx.beginPath();
    ctx.moveTo(-lipW, -smileLift);
    ctx.bezierCurveTo(-lipW * 0.5, -2.5 - smileLift * 0.5, lipW * 0.5, -2.5 - smileLift * 0.5, lipW, -smileLift);
    ctx.bezierCurveTo(lipW * 0.5, 4 + smile * 1.2, -lipW * 0.5, 4 + smile * 1.2, -lipW, -smileLift);
    ctx.closePath();

    const lipGrad = ctx.createLinearGradient(0, -3, 0, 5);
    lipGrad.addColorStop(0.0, '#B35A4B');
    lipGrad.addColorStop(1.0, '#8A3B2F');
    ctx.fillStyle = lipGrad;
    ctx.fill();
    ctx.strokeStyle = '#4A1D16';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  ctx.restore();

  ctx.restore();
}
