/**
 * clothing.ts - Sudama's humble cotton garments
 * Off-white cotton dhoti, draped angavastram, and sacred thread.
 */

import {
  COTTON_OFFWHITE,
  createCottonGradient,
  createSkinGradient,
  SUDAMA_SKIN,
} from '../../illustration/materials';

export interface SudamaTorsoOptions {
  breath?: number;
  lean?: number;
  pan?: number;
  closeUp?: boolean;
}

export function drawSudamaTorso(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  options: SudamaTorsoOptions = {}
): void {
  const breath = options.breath ?? 0.5;
  const lean = options.lean ?? 0;
  const pan = options.pan ?? 0;
  const closeUp = options.closeUp ?? false;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(lean);

  const shoulderW = 92 + breath * 3;
  const shoulderY = -breath * 3;
  const chestW = 78 + breath * 4;
  const waistW = 54;
  const hipW = closeUp ? 98 : 68;
  const torsoH = closeUp ? 440 : 240;

  // 1. Lean ascetic torso silhouette
  const torsoPath = (c: CanvasRenderingContext2D) => {
    c.moveTo(0, shoulderY + 12);
    c.bezierCurveTo(-28, shoulderY + 12, -shoulderW * 0.65, shoulderY + 4, -shoulderW + pan * 8, shoulderY + 10);
    c.bezierCurveTo(-shoulderW - 12 + pan * 8, shoulderY + 20, -shoulderW - 10 + pan * 6, shoulderY + 50, -chestW - 3, 75);
    c.bezierCurveTo(-chestW + 2, 115, -waistW - 5, 165, -waistW, 200);
    c.bezierCurveTo(-waistW - 3, 220, -hipW * 0.9, 260, -hipW, torsoH);
    c.lineTo(hipW, torsoH);
    c.bezierCurveTo(hipW * 0.9, 260, waistW + 3, 220, waistW, 200);
    c.bezierCurveTo(waistW + 5, 165, chestW - 2, 115, chestW + 3, 75);
    c.bezierCurveTo(shoulderW + 10 + pan * 6, shoulderY + 50, shoulderW + 12 + pan * 8, shoulderY + 20, shoulderW + pan * 8, shoulderY + 10);
    c.bezierCurveTo(shoulderW * 0.65, shoulderY + 4, 28, shoulderY + 12, 0, shoulderY + 12);
    c.closePath();
  };

  const torsoGrad = createSkinGradient(ctx, -chestW, shoulderY, chestW, torsoH, SUDAMA_SKIN);
  ctx.beginPath();
  torsoPath(ctx);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = SUDAMA_SKIN.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 2. Sculpted Clavicles & Ribcage
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.7 + pan * 6, shoulderY + 18);
  ctx.bezierCurveTo(-32, shoulderY + 25, -12, shoulderY + 28, 0, shoulderY + 30);
  ctx.bezierCurveTo(12, shoulderY + 28, 32, shoulderY + 25, shoulderW * 0.7 + pan * 6, shoulderY + 18);
  ctx.strokeStyle = SUDAMA_SKIN.highlight;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.7 + pan * 6, shoulderY + 20);
  ctx.bezierCurveTo(-32, shoulderY + 27, -12, shoulderY + 30, 0, shoulderY + 32);
  ctx.bezierCurveTo(12, shoulderY + 30, 32, shoulderY + 27, shoulderW * 0.7 + pan * 6, shoulderY + 20);
  ctx.strokeStyle = 'rgba(78, 47, 22, 0.35)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle rib lines (lean ascetic Brahmin physique)
  for (let r = 0; r < 3; r++) {
    const ry = 110 + r * 24;
    ctx.beginPath();
    ctx.moveTo(-chestW * 0.55, ry);
    ctx.quadraticCurveTo(-chestW * 0.2, ry + 8, -6, ry);
    ctx.moveTo(chestW * 0.55, ry);
    ctx.quadraticCurveTo(chestW * 0.2, ry + 8, 6, ry);
    ctx.strokeStyle = 'rgba(78, 47, 22, 0.22)';
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // 3. Sacred Thread (Yajnopavita)
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.45 + pan * 6, shoulderY + 12);
  ctx.bezierCurveTo(-14, 80, 14, 150, waistW * 0.7, torsoH - 10);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 4. Cotton Angavastram (Humble off-white shawl draped across shoulder)
  const angGrad = createCottonGradient(ctx, -shoulderW * 0.5, 0, 40, 260, COTTON_OFFWHITE);
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.75 + pan * 6, shoulderY + 8);
  ctx.bezierCurveTo(-90, 70, -65, 170, -45, torsoH);
  ctx.lineTo(-20, torsoH);
  ctx.bezierCurveTo(-40, 160, -60, 60, -shoulderW * 0.3 + pan * 6, shoulderY + 12);
  ctx.closePath();
  ctx.fillStyle = angGrad;
  ctx.fill();
  ctx.strokeStyle = '#5E4E3C';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Subtle terracotta border on angavastram
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.75 + pan * 6, shoulderY + 8);
  ctx.bezierCurveTo(-90, 70, -65, 170, -45, torsoH);
  ctx.strokeStyle = COTTON_OFFWHITE.border;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws Sudama's humble cotton dhoti covering hips and legs
 */
export function drawSudamaDhoti(
  ctx: CanvasRenderingContext2D,
  cx: number,
  hipY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, hipY);

  const hipW = 70;
  const dhotiH = 460;

  const dhotiGrad = createCottonGradient(ctx, -hipW, 0, hipW, dhotiH, COTTON_OFFWHITE);

  // Left & right leg drapery
  const drawLeg = (isRight: boolean) => {
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(0, 25);
    ctx.bezierCurveTo(dir * (hipW + 6), 50, dir * (hipW + 2), 180, dir * (hipW - 12), 320);
    ctx.bezierCurveTo(dir * (hipW - 16), 400, dir * 44, dhotiH - 10, dir * 30, dhotiH);
    ctx.bezierCurveTo(dir * 16, dhotiH - 12, dir * 5, 250, 0, 25);
    ctx.closePath();
    ctx.fillStyle = dhotiGrad;
    ctx.fill();
    ctx.strokeStyle = '#5E4E3C';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Fabric creases
    for (let f = 1; f <= 4; f++) {
      const fy = 60 + f * 65;
      ctx.beginPath();
      ctx.moveTo(dir * 6, fy - 18);
      ctx.quadraticCurveTo(dir * (hipW * 0.45), fy + 12, dir * (hipW - 10), fy - 6);
      ctx.strokeStyle = COTTON_OFFWHITE.shadow;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  };

  drawLeg(false);
  drawLeg(true);

  // Simple cotton waistband
  ctx.beginPath();
  ctx.rect(-hipW, -4, hipW * 2, 16);
  ctx.fillStyle = COTTON_OFFWHITE.bright;
  ctx.fill();
  ctx.strokeStyle = '#5E4E3C';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore();
}
