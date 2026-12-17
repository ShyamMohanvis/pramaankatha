/**
 * face.ts - Illustrated facial anatomy and neck for Shri Krishna
 * Exquisite lotus eyes (Kamal Nayan), Vaishnava tilak, aquiline nose, smiling lips,
 * and clean layered neck-to-collar integration.
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  GOLD_METALLIC,
  KRISHNA_SKIN,
} from '../../illustration/materials';
import { drawTaperedStroke } from '../../illustration/paths';

export interface FaceOptions {
  pan?: number;        // -1.0 to 1.0
  tilt?: number;       // radians
  smile?: number;      // 0.0 to 1.0
  blink?: number;      // 0.0 to 1.0
  gazeX?: number;      // -1.0 to 1.0
  gazeY?: number;      // -1.0 to 1.0
  browRaise?: number;  // -0.5 to 1.0
}

/**
 * Draws the neck, connecting smoothly from behind the jaw into the clavicles
 * (Rendered BEFORE the torso so the collar and pearl necklaces wrap naturally around it)
 */
export function drawKrishnaNeck(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, headY);

  const neckW = 26;
  const neckTopY = 15;   // Deep behind the jawline
  const neckBottomY = 98;// Enters inside the clavicle collar
  const neckShift = pan * 6;

  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, KRISHNA_SKIN);
  ctx.beginPath();
  ctx.moveTo(-neckW + neckShift * 0.4, neckTopY);
  ctx.bezierCurveTo(-neckW - 3, 45, -neckW - 8, 75, -neckW - 14 + neckShift * 0.3, neckBottomY);
  ctx.lineTo(neckW + 14 + neckShift * 0.3, neckBottomY);
  ctx.bezierCurveTo(neckW + 8, 75, neckW + 3, 45, neckW + neckShift * 0.4, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Subtle sternocleidomastoid muscle line
  ctx.beginPath();
  ctx.moveTo(-4 + neckShift * 0.5, neckTopY + 15);
  ctx.bezierCurveTo(-6 + neckShift * 0.4, 55, -10 + neckShift * 0.3, 75, -14 + neckShift * 0.3, neckBottomY);
  ctx.strokeStyle = 'rgba(28, 48, 72, 0.32)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Ambient occlusion shadow cast by jawline onto the neck
  ctx.beginPath();
  ctx.ellipse(pan * 4, 38, 36, 14, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(18, 32, 50, 0.42)';
  ctx.fill();

  ctx.restore();
}

/**
 * Renders Shri Krishna's head, jaw, lotus eyes, eyebrows, nose, lips, and tilak
 * (Rendered AFTER torso and necklaces, so the sculpted jaw gracefully overlaps the neck)
 */
export function drawKrishnaHead(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  options: FaceOptions = {}
): void {
  const pan = options.pan ?? 0;
  const tilt = options.tilt ?? 0;
  const smile = options.smile ?? 0.3;
  const blink = options.blink ?? 0;
  const gazeX = options.gazeX ?? 0;
  const gazeY = options.gazeY ?? 0;
  const browRaise = options.browRaise ?? 0;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  // -------------------------------------------------------------
  // 1. Head Contour (Graceful oval/heart shape)
  // -------------------------------------------------------------
  const headW = 56;
  const cheekW = 52;
  const chinY = 46;
  const browY = -28;

  const facePath = (c: CanvasRenderingContext2D) => {
    c.moveTo(-headW * 0.8 + pan * 8, browY - 26);
    c.bezierCurveTo(-headW * 0.5, browY - 38, headW * 0.5, browY - 38, headW * 0.8 + pan * 8, browY - 26);
    c.bezierCurveTo(headW + 4 + pan * 10, browY - 5, cheekW + 6 + pan * 10, 10, cheekW + pan * 10, 26);
    c.bezierCurveTo(cheekW - 8 + pan * 8, 42, 20 + pan * 4, chinY, pan * 4, chinY);
    c.bezierCurveTo(-20 + pan * 4, chinY, -cheekW + 8 + pan * 8, 42, -cheekW + pan * 10, 26);
    c.bezierCurveTo(-cheekW - 6 + pan * 10, 10, -headW - 4 + pan * 10, browY - 5, -headW * 0.8 + pan * 8, browY - 26);
    c.closePath();
  };

  const faceGrad = createRadialSkinGradient(ctx, pan * 10, -4, 80, -0.25, -0.25, KRISHNA_SKIN);
  ctx.beginPath();
  facePath(ctx);
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = KRISHNA_SKIN.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Soft rosy blush on cheeks
  const drawBlush = (bx: number, by: number) => {
    const blushGrad = ctx.createRadialGradient(bx, by, 2, bx, by, 22);
    blushGrad.addColorStop(0.0, 'rgba(225, 115, 145, 0.28)');
    blushGrad.addColorStop(0.6, 'rgba(215, 100, 135, 0.12)');
    blushGrad.addColorStop(1.0, 'rgba(215, 100, 135, 0)');
    ctx.beginPath();
    ctx.arc(bx, by, 22, 0, Math.PI * 2);
    ctx.fillStyle = blushGrad;
    ctx.fill();
  };

  drawBlush(-30 + pan * 10, 14);
  drawBlush(30 + pan * 10, 14);

  // -------------------------------------------------------------
  // 2. Sculpted Ears & Makara Kundalas (Golden Earrings)
  // -------------------------------------------------------------
  const drawEar = (earX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(earX, 0);

    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.bezierCurveTo(dir * 14, -14, dir * 15, 12, dir * 5, 20);
    ctx.bezierCurveTo(dir * 2, 22, 0, 20, 0, 16);
    ctx.closePath();
    ctx.fillStyle = KRISHNA_SKIN.base;
    ctx.fill();
    ctx.strokeStyle = KRISHNA_SKIN.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(dir * 4, -2, 5, 0, Math.PI * 2);
    ctx.fillStyle = KRISHNA_SKIN.shadow;
    ctx.fill();

    // Golden Makara Kundala
    ctx.translate(dir * 4, 18);
    ctx.beginPath();
    ctx.arc(0, 6, 7, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 2.0;
    ctx.stroke();

    // Ruby droplet
    ctx.beginPath();
    ctx.ellipse(0, 15, 4, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
  };

  if (pan > -0.65) drawEar(-headW + pan * 8 + 6, false);
  if (pan < 0.65) drawEar(headW + pan * 8 - 6, true);

  // -------------------------------------------------------------
  // 3. Vaishnava Urdhva Pundra Tilak
  // -------------------------------------------------------------
  const tilakX = pan * 12;
  const tilakY = browY - 4;

  ctx.save();
  ctx.translate(tilakX, tilakY);

  ctx.beginPath();
  ctx.moveTo(-8, -22);
  ctx.bezierCurveTo(-7, -8, -5, 2, 0, 6);
  ctx.bezierCurveTo(5, 2, 7, -8, 8, -22);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#FFFDD0';
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(0, 4);
  ctx.lineWidth = 2.0;
  ctx.strokeStyle = '#E53935';
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.restore();

  // -------------------------------------------------------------
  // 4. Eyebrows
  // -------------------------------------------------------------
  const browShiftY = -browRaise * 5;

  drawTaperedStroke(
    ctx,
    { x: -35 + pan * 10, y: browY + browShiftY + 1 },
    { x: -24 + pan * 10, y: browY - 6 + browShiftY },
    { x: -14 + pan * 11, y: browY - 5 + browShiftY },
    { x: -6 + pan * 12, y: browY + browShiftY },
    1.2,
    2.8,
    '#111624'
  );

  drawTaperedStroke(
    ctx,
    { x: 6 + pan * 12, y: browY + browShiftY },
    { x: 14 + pan * 11, y: browY - 5 + browShiftY },
    { x: 24 + pan * 10, y: browY - 6 + browShiftY },
    { x: 35 + pan * 10, y: browY + browShiftY + 1 },
    2.8,
    1.2,
    '#111624'
  );

  // -------------------------------------------------------------
  // 5. Lotus Eyes (Kamal Nayan)
  // -------------------------------------------------------------
  const eyeY = -10;
  const drawLotusEye = (centerX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(centerX, eyeY);

    const eyeW = 18;
    const eyeH = 10.5 * (1 - blink);

    if (eyeH <= 0.8) {
      ctx.beginPath();
      ctx.moveTo(-eyeW, 0);
      ctx.bezierCurveTo(-eyeW * 0.5, 4, eyeW * 0.5, 4, eyeW, 0);
      ctx.strokeStyle = '#0F1422';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
      return;
    }

    // Sclera
    ctx.beginPath();
    ctx.moveTo(-eyeW, 0);
    ctx.bezierCurveTo(-eyeW * 0.5, -eyeH * 1.35, eyeW * 0.5, -eyeH * 1.35, eyeW, 0);
    ctx.bezierCurveTo(eyeW * 0.5, eyeH * 0.8, -eyeW * 0.5, eyeH * 0.8, -eyeW, 0);
    ctx.closePath();
    ctx.fillStyle = '#F4F7FB';
    ctx.fill();

    // Sclera eyelid shadow
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.rect(-eyeW - 2, -eyeH * 1.5, (eyeW + 2) * 2, eyeH * 0.95);
    ctx.fillStyle = 'rgba(35, 50, 70, 0.26)';
    ctx.fill();

    // Iris
    const irisX = gazeX * 5;
    const irisY = gazeY * 3;
    const irisR = 7.2;

    const irisGrad = ctx.createRadialGradient(irisX - 1, irisY - 1, 1, irisX, irisY, irisR);
    irisGrad.addColorStop(0.0, '#795548');
    irisGrad.addColorStop(0.45, '#4E342E');
    irisGrad.addColorStop(0.85, '#2D1B15');
    irisGrad.addColorStop(1.0, '#150A06');

    ctx.beginPath();
    ctx.arc(irisX, irisY, irisR, 0, Math.PI * 2);
    ctx.fillStyle = irisGrad;
    ctx.fill();

    // Pupil
    ctx.beginPath();
    ctx.arc(irisX, irisY, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = '#08080C';
    ctx.fill();

    // Highlights
    ctx.beginPath();
    ctx.arc(irisX - 2.2, irisY - 2.2, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(irisX + 1.8, irisY + 1.8, 0.9, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.fill();

    ctx.restore();

    // Lash line with winged flick
    ctx.beginPath();
    ctx.moveTo(-eyeW - 1, 0);
    ctx.bezierCurveTo(-eyeW * 0.5, -eyeH * 1.35, eyeW * 0.5, -eyeH * 1.35, eyeW, -0.5);
    const flickDir = isRight ? 1 : -1;
    ctx.bezierCurveTo(eyeW + flickDir * 2, -1.5, eyeW + flickDir * 4, -3, eyeW + flickDir * 5, -3.5);
    ctx.strokeStyle = '#0F1422';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Eyelid crease
    ctx.beginPath();
    ctx.moveTo(-eyeW * 0.7, -eyeH * 1.55);
    ctx.bezierCurveTo(-eyeW * 0.2, -eyeH * 1.85, eyeW * 0.3, -eyeH * 1.85, eyeW * 0.7, -eyeH * 1.55);
    ctx.strokeStyle = 'rgba(25, 40, 60, 0.45)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.restore();
  };

  drawLotusEye(-22 + pan * 10, false);
  drawLotusEye(22 + pan * 10, true);

  // -------------------------------------------------------------
  // 6. Refined Aquiline Nose
  // -------------------------------------------------------------
  const noseX = pan * 12;
  const noseTipY = 16;

  ctx.save();
  ctx.translate(noseX, 0);

  ctx.beginPath();
  ctx.moveTo(pan * 2, -14);
  ctx.bezierCurveTo(pan * 2.5, -2, pan * 2, 8, 0, noseTipY);
  ctx.strokeStyle = KRISHNA_SKIN.highlight;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pan * 2 - 4, -8);
  ctx.bezierCurveTo(pan * 2.5 - 5, 2, -6, 10, -4, noseTipY + 2);
  ctx.strokeStyle = 'rgba(30, 52, 75, 0.32)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-6, noseTipY + 1);
  ctx.bezierCurveTo(-2, noseTipY - 2, 2, noseTipY - 2, 6, noseTipY + 1);
  ctx.bezierCurveTo(3, noseTipY + 4, -3, noseTipY + 4, -6, noseTipY + 1);
  ctx.fillStyle = KRISHNA_SKIN.shadow;
  ctx.fill();

  ctx.restore();

  // -------------------------------------------------------------
  // 7. Smiling Lips
  // -------------------------------------------------------------
  const mouthX = pan * 10;
  const mouthY = 32;

  ctx.save();
  ctx.translate(mouthX, mouthY);

  const lipW = 16;
  const smileLift = smile * 4.2;

  ctx.beginPath();
  ctx.moveTo(-lipW, -smileLift);
  ctx.bezierCurveTo(-lipW * 0.5, -3 - smileLift * 0.5, -3, -4.2, 0, -2.5);
  ctx.bezierCurveTo(3, -4.2, lipW * 0.5, -3 - smileLift * 0.5, lipW, -smileLift);
  ctx.bezierCurveTo(lipW * 0.5, 0, -lipW * 0.5, 0, -lipW, -smileLift);
  ctx.closePath();

  const upperGrad = ctx.createLinearGradient(0, -4, 0, 0);
  upperGrad.addColorStop(0.0, '#C24A5C');
  upperGrad.addColorStop(1.0, '#982A3A');
  ctx.fillStyle = upperGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-lipW * 0.85, -smileLift * 0.6);
  ctx.bezierCurveTo(-lipW * 0.45, 1, lipW * 0.45, 1, lipW * 0.85, -smileLift * 0.6);
  ctx.bezierCurveTo(lipW * 0.5, 7 + smile * 1.5, -lipW * 0.5, 7 + smile * 1.5, -lipW * 0.85, -smileLift * 0.6);
  ctx.closePath();

  const lowerGrad = ctx.createLinearGradient(0, 0, 0, 8);
  lowerGrad.addColorStop(0.0, '#E87586');
  lowerGrad.addColorStop(0.5, '#D5485B');
  lowerGrad.addColorStop(1.0, '#A32839');
  ctx.fillStyle = lowerGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(0, 3.2, 4.0, 1.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-lipW, -smileLift);
  ctx.bezierCurveTo(-lipW * 0.4, 0, lipW * 0.4, 0, lipW, -smileLift);
  ctx.strokeStyle = '#5B121C';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore();

  ctx.restore();
}
