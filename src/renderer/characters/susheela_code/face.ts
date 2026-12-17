/**
 * face.ts - Illustrated facial anatomy for Susheela (Sudama's wife)
 * Gentle compassionate expression, golden-wheat complexion, auspicious bindi,
 * delicate gold nose pin (nath), and soft almond eyes.
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  GOLD_METALLIC,
  SUSHEELA_SKIN,
} from '../../illustration/materials';
import { drawTaperedStroke } from '../../illustration/paths';

export interface SusheelaFaceOptions {
  pan?: number;
  tilt?: number;
  smile?: number;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  browRaise?: number;
  concern?: number;
}

export function drawSusheelaNeck(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, headY);

  const neckW = 22;
  const neckTopY = 16;
  const neckBottomY = 94;
  const neckShift = pan * 5;

  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, SUSHEELA_SKIN);
  ctx.beginPath();
  ctx.moveTo(-neckW + neckShift * 0.4, neckTopY);
  ctx.bezierCurveTo(-neckW - 2, 45, -neckW - 5, 75, -neckW - 10 + neckShift * 0.3, neckBottomY);
  ctx.lineTo(neckW + 10 + neckShift * 0.3, neckBottomY);
  ctx.bezierCurveTo(neckW + 5, 75, neckW + 2, 45, neckW + neckShift * 0.4, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(pan * 3, 36, 32, 12, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(60, 32, 15, 0.38)';
  ctx.fill();

  ctx.restore();
}

export function drawSusheelaHead(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  options: SusheelaFaceOptions = {}
): void {
  const pan = options.pan ?? 0;
  const tilt = options.tilt ?? 0;
  const smile = options.smile ?? 0.3;
  const blink = options.blink ?? 0;
  const gazeX = options.gazeX ?? 0;
  const gazeY = options.gazeY ?? 0;
  const browRaise = options.browRaise ?? 0;
  const concern = options.concern ?? 0;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  // 1. Head Contour (Soft rounded feminine heart/oval shape)
  const headW = 50;
  const cheekW = 47;
  const chinY = 44;
  const browY = -26;

  const facePath = (c: CanvasRenderingContext2D) => {
    c.moveTo(-headW * 0.8 + pan * 8, browY - 24);
    c.bezierCurveTo(-headW * 0.5, browY - 36, headW * 0.5, browY - 36, headW * 0.8 + pan * 8, browY - 24);
    c.bezierCurveTo(headW + 3 + pan * 10, browY - 4, cheekW + 4 + pan * 10, 10, cheekW + pan * 10, 24);
    c.bezierCurveTo(cheekW - 8 + pan * 8, 40, 18 + pan * 4, chinY, pan * 4, chinY);
    c.bezierCurveTo(-18 + pan * 4, chinY, -cheekW + 8 + pan * 8, 40, -cheekW + pan * 10, 24);
    c.bezierCurveTo(-cheekW - 4 + pan * 10, 10, -headW - 3 + pan * 10, browY - 4, -headW * 0.8 + pan * 8, browY - 24);
    c.closePath();
  };

  const faceGrad = createRadialSkinGradient(ctx, pan * 10, -4, 76, -0.25, -0.25, SUSHEELA_SKIN);
  ctx.beginPath();
  facePath(ctx);
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = SUSHEELA_SKIN.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Soft feminine cheek blush
  const drawBlush = (bx: number, by: number) => {
    const bGrad = ctx.createRadialGradient(bx, by, 2, bx, by, 20);
    bGrad.addColorStop(0.0, 'rgba(235, 120, 135, 0.26)');
    bGrad.addColorStop(1.0, 'rgba(235, 120, 135, 0)');
    ctx.beginPath();
    ctx.arc(bx, by, 20, 0, Math.PI * 2);
    ctx.fillStyle = bGrad;
    ctx.fill();
  };
  drawBlush(-28 + pan * 9, 12);
  drawBlush(28 + pan * 9, 12);

  // 2. Ears & Gold Jhumka/Stud
  const drawEar = (earX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(earX, 0);
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.bezierCurveTo(dir * 12, -12, dir * 13, 10, dir * 4, 18);
    ctx.bezierCurveTo(dir * 2, 20, 0, 18, 0, 14);
    ctx.closePath();
    ctx.fillStyle = SUSHEELA_SKIN.base;
    ctx.fill();
    ctx.strokeStyle = SUSHEELA_SKIN.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Gold earring stud
    ctx.beginPath();
    ctx.arc(dir * 4, 16, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = GOLD_METALLIC.brightSpecular;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.restore();
  };

  if (pan > -0.65) drawEar(-headW + pan * 8 + 5, false);
  if (pan < 0.65) drawEar(headW + pan * 8 - 5, true);

  // 3. Auspicious Red Bindi on Forehead
  const bindiX = pan * 10;
  const bindiY = browY - 6;
  ctx.beginPath();
  ctx.arc(bindiX, bindiY, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = '#C62828';
  ctx.fill();

  // 4. Eyebrows
  const browShiftY = -browRaise * 5;
  const concernAngle = concern * 0.22;

  drawTaperedStroke(
    ctx,
    { x: -32 + pan * 9, y: browY + browShiftY + 1 + concernAngle * 8 },
    { x: -21 + pan * 9, y: browY - 5 + browShiftY },
    { x: -12 + pan * 10, y: browY - 4 + browShiftY - concernAngle * 10 },
    { x: -5 + pan * 11, y: browY + browShiftY - concernAngle * 6 },
    1.0,
    2.4,
    '#26150B'
  );

  drawTaperedStroke(
    ctx,
    { x: 5 + pan * 11, y: browY + browShiftY - concernAngle * 6 },
    { x: 12 + pan * 10, y: browY - 4 + browShiftY - concernAngle * 10 },
    { x: 21 + pan * 9, y: browY - 5 + browShiftY },
    { x: 32 + pan * 9, y: browY + browShiftY + 1 + concernAngle * 8 },
    2.4,
    1.0,
    '#26150B'
  );

  // 5. Large, Kind Lotus Eyes
  const eyeY = -9;
  const drawEye = (centerX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(centerX, eyeY);

    const eyeW = 16.5;
    const eyeH = 10.0 * (1 - blink);

    if (eyeH <= 0.8) {
      ctx.beginPath();
      ctx.moveTo(-eyeW, 0);
      ctx.bezierCurveTo(-eyeW * 0.5, 3.5, eyeW * 0.5, 3.5, eyeW, 0);
      ctx.strokeStyle = '#26150B';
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
    ctx.fillStyle = '#FAF7F2';
    ctx.fill();

    // Top lid shadow
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.rect(-eyeW - 2, -eyeH * 1.5, (eyeW + 2) * 2, eyeH * 0.9);
    ctx.fillStyle = 'rgba(75, 45, 25, 0.25)';
    ctx.fill();

    // Iris (Warm chocolate brown)
    const irisX = gazeX * 4.5;
    const irisY = gazeY * 2.8;
    const irisR = 6.4;

    const irisGrad = ctx.createRadialGradient(irisX - 1, irisY - 1, 1, irisX, irisY, irisR);
    irisGrad.addColorStop(0.0, '#6D4C41');
    irisGrad.addColorStop(0.5, '#4E342E');
    irisGrad.addColorStop(1.0, '#21120B');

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
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.fill();

    ctx.restore();

    // Upper eyeliner with soft flick
    ctx.beginPath();
    ctx.moveTo(-eyeW - 1, 0);
    ctx.bezierCurveTo(-eyeW * 0.5, -eyeH * 1.3, eyeW * 0.5, -eyeH * 1.3, eyeW, -0.5);
    const flickDir = isRight ? 1 : -1;
    ctx.bezierCurveTo(eyeW + flickDir * 2, -1.2, eyeW + flickDir * 3, -2.5, eyeW + flickDir * 4, -3.0);
    ctx.strokeStyle = '#26150B';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.restore();
  };

  drawEye(-20 + pan * 9, false);
  drawEye(20 + pan * 9, true);

  // 6. Refined Nose & Gold Nose Pin (Nath/Laung)
  const noseX = pan * 10;
  const noseTipY = 15;

  ctx.save();
  ctx.translate(noseX, 0);
  ctx.beginPath();
  ctx.moveTo(pan * 2, -13);
  ctx.bezierCurveTo(pan * 2.2, -2, pan * 2, 7, 0, noseTipY);
  ctx.strokeStyle = SUSHEELA_SKIN.highlight;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-5, noseTipY + 1);
  ctx.bezierCurveTo(-2, noseTipY - 2, 2, noseTipY - 2, 5, noseTipY + 1);
  ctx.bezierCurveTo(3, noseTipY + 3.5, -3, noseTipY + 3.5, -5, noseTipY + 1);
  ctx.fillStyle = SUSHEELA_SKIN.shadow;
  ctx.fill();

  // Delicate gold nose pin on left nostril
  ctx.beginPath();
  ctx.arc(-5.5, noseTipY - 1, 1.4, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 0.5;
  ctx.stroke();

  ctx.restore();

  // 7. Gentle, Compassionate Lips
  const mouthX = pan * 8;
  const mouthY = 30;

  ctx.save();
  ctx.translate(mouthX, mouthY);

  const lipW = 14;
  const smileLift = smile * 3.8;

  ctx.beginPath();
  ctx.moveTo(-lipW, -smileLift);
  ctx.bezierCurveTo(-lipW * 0.5, -2.5 - smileLift * 0.5, -2.5, -3.8, 0, -2.2);
  ctx.bezierCurveTo(2.5, -3.8, lipW * 0.5, -2.5 - smileLift * 0.5, lipW, -smileLift);
  ctx.bezierCurveTo(lipW * 0.5, 0, -lipW * 0.5, 0, -lipW, -smileLift);
  ctx.closePath();

  const upperGrad = ctx.createLinearGradient(0, -3.5, 0, 0);
  upperGrad.addColorStop(0.0, '#C24A58');
  upperGrad.addColorStop(1.0, '#9A2A38');
  ctx.fillStyle = upperGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-lipW * 0.85, -smileLift * 0.6);
  ctx.bezierCurveTo(-lipW * 0.45, 1, lipW * 0.45, 1, lipW * 0.85, -smileLift * 0.6);
  ctx.bezierCurveTo(lipW * 0.5, 6 + smile * 1.2, -lipW * 0.5, 6 + smile * 1.2, -lipW * 0.85, -smileLift * 0.6);
  ctx.closePath();

  const lowerGrad = ctx.createLinearGradient(0, 0, 0, 7);
  lowerGrad.addColorStop(0.0, '#E57380');
  lowerGrad.addColorStop(0.5, '#D34858');
  lowerGrad.addColorStop(1.0, '#A32838');
  ctx.fillStyle = lowerGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(0, 2.8, 3.5, 1.3, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.fill();

  ctx.restore();

  ctx.restore();
}
