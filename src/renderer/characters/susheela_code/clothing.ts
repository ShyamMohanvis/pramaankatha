/**
 * clothing.ts - Susheela's traditional cotton sari (Choli, Pleated Skirt, Draped Pallu)
 * Rich terracotta-red cotton with golden zari borders.
 */

import {
  COTTON_SARI_RED,
  createCottonGradient,
  createGoldGradient,
  createSkinGradient,
  GOLD_METALLIC,
  SUSHEELA_SKIN,
} from '../../illustration/materials';

export interface SusheelaTorsoOptions {
  breath?: number;
  lean?: number;
  pan?: number;
  closeUp?: boolean;
}

export function drawSusheelaBackHair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, headY);

  // 1. Back chignon / bun (low traditional Indian bun)
  const bunX = pan * 10 - 2;
  const bunY = 16;
  const bunGrad = ctx.createRadialGradient(bunX - 4, bunY - 4, 4, bunX, bunY, 38);
  bunGrad.addColorStop(0.0, '#382418');
  bunGrad.addColorStop(0.5, '#1E120A');
  bunGrad.addColorStop(1.0, '#0B0604');

  ctx.beginPath();
  ctx.ellipse(bunX, bunY, 38, 30, 0, 0, Math.PI * 2);
  ctx.fillStyle = bunGrad;
  ctx.fill();
  ctx.strokeStyle = '#0B0604';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle golden floral hairpin / hair net accent on bun
  ctx.beginPath();
  ctx.arc(bunX, bunY, 18, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(216, 160, 39, 0.4)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 2. Crown volume dome behind head
  const domeGrad = ctx.createRadialGradient(pan * 8, -48, 10, 0, -48, 55);
  domeGrad.addColorStop(0.0, '#2D1B11');
  domeGrad.addColorStop(0.7, '#160E08');
  domeGrad.addColorStop(1.0, '#080503');

  ctx.beginPath();
  ctx.ellipse(pan * 8, -45, 54, 44, 0, 0, Math.PI * 2);
  ctx.fillStyle = domeGrad;
  ctx.fill();

  ctx.restore();
}

export function drawSusheelaFrontHair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, headY);

  const headW = 50;
  const browY = -26;

  // Hair gradient with subtle specular sheen
  const hairGrad = ctx.createLinearGradient(0, browY - 35, 0, browY + 10);
  hairGrad.addColorStop(0.0, '#2A180E');
  hairGrad.addColorStop(0.3, '#1B0F09');
  hairGrad.addColorStop(1.0, '#090503');

  // 1. Left front hair wing (from center parting curving over forehead to temple)
  ctx.beginPath();
  ctx.moveTo(pan * 8, browY - 30);
  ctx.bezierCurveTo(-14 + pan * 6, browY - 26, -32 + pan * 4, browY - 14, -headW - 2 + pan * 8, -8);
  ctx.bezierCurveTo(-headW - 6 + pan * 8, -18, -headW * 0.8 + pan * 8, browY - 28, -headW * 0.6 + pan * 8, browY - 36);
  ctx.bezierCurveTo(-30 + pan * 6, browY - 44, -10 + pan * 7, browY - 44, pan * 8, browY - 30);
  ctx.closePath();
  ctx.fillStyle = hairGrad;
  ctx.fill();
  ctx.strokeStyle = '#090503';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 2. Right front hair wing (from center parting curving over forehead to temple)
  ctx.beginPath();
  ctx.moveTo(pan * 8, browY - 30);
  ctx.bezierCurveTo(14 + pan * 6, browY - 26, 32 + pan * 4, browY - 14, headW + 2 + pan * 8, -8);
  ctx.bezierCurveTo(headW + 6 + pan * 8, -18, headW * 0.8 + pan * 8, browY - 28, headW * 0.6 + pan * 8, browY - 36);
  ctx.bezierCurveTo(30 + pan * 6, browY - 44, 10 + pan * 7, browY - 44, pan * 8, browY - 30);
  ctx.closePath();
  ctx.fillStyle = hairGrad;
  ctx.fill();
  ctx.strokeStyle = '#090503';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 3. Delicate temple wisps framing the cheeks
  ctx.beginPath();
  ctx.moveTo(-headW + 2 + pan * 8, -8);
  ctx.bezierCurveTo(-headW - 3 + pan * 8, 8, -headW + 4 + pan * 8, 22, -headW + 6 + pan * 8, 28);
  ctx.strokeStyle = '#180E08';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(headW - 2 + pan * 8, -8);
  ctx.bezierCurveTo(headW + 3 + pan * 8, 8, headW - 4 + pan * 8, 22, headW - 6 + pan * 8, 28);
  ctx.strokeStyle = '#180E08';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // 4. Auspicious vermilion Sindoor in center parting
  ctx.beginPath();
  ctx.moveTo(pan * 8, browY - 38);
  ctx.lineTo(pan * 8, browY - 20);
  ctx.strokeStyle = '#D32F2F';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Small golden maang tikka droplet at bottom of parting
  ctx.beginPath();
  ctx.arc(pan * 8, browY - 18, 2.0, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();

  ctx.restore();
}

export function drawSusheelaTorso(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  options: SusheelaTorsoOptions = {}
): void {
  const breath = options.breath ?? 0.5;
  const lean = options.lean ?? 0;
  const pan = options.pan ?? 0;
  const closeUp = options.closeUp ?? false;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(lean);

  const shoulderW = 86 + breath * 3;
  const shoulderY = -breath * 3;
  const chestW = 74 + breath * 4;
  const waistW = 52;
  const hipW = 68;
  const torsoH = closeUp ? 420 : 235;

  // 1. Choli (Blouse) covering torso
  const choliGrad = createCottonGradient(ctx, -chestW, shoulderY, chestW, torsoH, COTTON_SARI_RED);

  ctx.beginPath();
  ctx.moveTo(0, shoulderY + 12);
  ctx.bezierCurveTo(-26, shoulderY + 12, -shoulderW * 0.65, shoulderY + 4, -shoulderW + pan * 8, shoulderY + 10);
  ctx.bezierCurveTo(-shoulderW - 10 + pan * 8, shoulderY + 20, -shoulderW - 8 + pan * 6, shoulderY + 48, -chestW - 2, 72);
  ctx.bezierCurveTo(-chestW + 2, 110, -waistW - 4, 160, -waistW, 195);
  ctx.bezierCurveTo(-waistW - 2, 215, -hipW, 230, -hipW, torsoH);
  ctx.lineTo(hipW, torsoH);
  ctx.bezierCurveTo(hipW, 230, waistW + 2, 215, waistW, 195);
  ctx.bezierCurveTo(waistW + 4, 160, chestW - 2, 110, chestW + 2, 72);
  ctx.bezierCurveTo(shoulderW + 8 + pan * 6, shoulderY + 48, shoulderW + 10 + pan * 8, shoulderY + 20, shoulderW + pan * 8, shoulderY + 10);
  ctx.bezierCurveTo(shoulderW * 0.65, shoulderY + 4, 26, shoulderY + 12, 0, shoulderY + 12);
  ctx.closePath();
  ctx.fillStyle = choliGrad;
  ctx.fill();
  ctx.strokeStyle = '#4A0000';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 2. Draped Sari Pallu passing across chest to shoulder
  const palluGrad = createCottonGradient(ctx, -shoulderW * 0.7, 0, 45, torsoH, COTTON_SARI_RED);
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.75 + pan * 6, shoulderY + 8);
  ctx.bezierCurveTo(-90, 65, -60, 160, -35, torsoH);
  ctx.lineTo(-5, torsoH);
  ctx.bezierCurveTo(-30, 150, -50, 55, -shoulderW * 0.3 + pan * 6, shoulderY + 12);
  ctx.closePath();
  ctx.fillStyle = palluGrad;
  ctx.fill();
  ctx.strokeStyle = '#4A0000';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Golden Zari border along pallu edge
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.75 + pan * 6, shoulderY + 8);
  ctx.bezierCurveTo(-90, 65, -60, 160, -35, torsoH);
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Simple small gold necklace (Mangalsutra/kanthi)
  ctx.beginPath();
  ctx.arc(pan * 4, shoulderY + 36, 24, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();
}

export function drawSusheelaSari(
  ctx: CanvasRenderingContext2D,
  cx: number,
  hipY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, hipY);

  const hipW = 70;
  const sariH = 455;

  const sariGrad = createCottonGradient(ctx, -hipW, 0, hipW, sariH, COTTON_SARI_RED);

  // Pleated sari drape down to ankles
  ctx.beginPath();
  ctx.moveTo(-hipW, 0);
  ctx.lineTo(hipW, 0);
  ctx.bezierCurveTo(hipW + 10, 100, hipW + 4, 280, hipW - 10, sariH);
  ctx.bezierCurveTo(hipW * 0.5, sariH - 8, -hipW * 0.5, sariH - 8, -hipW + 10, sariH);
  ctx.bezierCurveTo(-hipW - 4, 280, -hipW - 10, 100, -hipW, 0);
  ctx.closePath();
  ctx.fillStyle = sariGrad;
  ctx.fill();
  ctx.strokeStyle = '#4A0000';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Vertical pleat creases
  for (let i = -2; i <= 2; i++) {
    const px = pan * 8 + i * 11;
    ctx.beginPath();
    ctx.moveTo(px * 0.6, 20);
    ctx.bezierCurveTo(px * 0.8, 150, px * 0.9, 320, px, sariH - 8);
    ctx.strokeStyle = COTTON_SARI_RED.shadow;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Golden Zari bottom border
  const borderGrad = createGoldGradient(ctx, -hipW, sariH - 14, hipW, sariH);
  ctx.beginPath();
  ctx.rect(-hipW + 10, sariH - 12, (hipW - 10) * 2, 10);
  ctx.fillStyle = borderGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  ctx.restore();
}
