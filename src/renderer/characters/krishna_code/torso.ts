/**
 * torso.ts - Shri Krishna's slender divine torso, clavicles, pectorals, and ornaments
 * Smooth rounded deltoids, seamless neck integration, Kaustubha ruby jewel,
 * and multi-strand pearl garlands.
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  drawGemCabochon,
  drawPearlStrand,
  GOLD_METALLIC,
  KRISHNA_SKIN,
} from '../../illustration/materials';

export interface TorsoOptions {
  breath?: number;
  lean?: number;
  pan?: number;
  weightShift?: number;
  closeUp?: boolean;
}

/**
 * Renders Shri Krishna's torso and chest ornaments
 */
export function drawKrishnaTorso(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  options: TorsoOptions = {}
): void {
  const breath = options.breath ?? 0.5;
  const lean = options.lean ?? 0;
  const pan = options.pan ?? 0;
  const shift = options.weightShift ?? 0;
  const closeUp = options.closeUp ?? false;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(lean);

  const shoulderW = 96 + breath * 4;
  const shoulderY = -breath * 4;
  const chestW = 82 + breath * 5;
  const waistW = 58;
  const hipW = 72;
  const torsoH = closeUp ? 440 : 250; // Extends seamlessly in portrait close-up

  // -------------------------------------------------------------
  // 1. Torso Musculature with Rounded Shoulders & Smooth Silhouette
  // -------------------------------------------------------------
  const torsoPath = (c: CanvasRenderingContext2D) => {
    c.moveTo(0, shoulderY + 12);
    c.bezierCurveTo(-30, shoulderY + 12, -shoulderW * 0.65, shoulderY + 4, -shoulderW + pan * 10, shoulderY + 10);
    c.bezierCurveTo(-shoulderW - 14 + pan * 10, shoulderY + 20, -shoulderW - 12 + pan * 8, shoulderY + 50, -chestW - 4, 75);
    c.bezierCurveTo(-chestW + 2, 115, -waistW - 6 - shift * 8, 165, -waistW - shift * 10, 205);
    c.bezierCurveTo(-waistW - 4 - shift * 10, 225, -hipW - 2 - shift * 10, 240, -hipW - shift * 10, torsoH);
    c.lineTo(hipW - shift * 10, torsoH);
    c.bezierCurveTo(hipW + 2 - shift * 10, 240, waistW + 4 - shift * 10, 225, waistW - shift * 10, 205);
    c.bezierCurveTo(waistW + 6 - shift * 8, 165, chestW - 2, 115, chestW + 4, 75);
    c.bezierCurveTo(shoulderW + 12 + pan * 8, shoulderY + 50, shoulderW + 14 + pan * 10, shoulderY + 20, shoulderW + pan * 10, shoulderY + 10);
    c.bezierCurveTo(shoulderW * 0.65, shoulderY + 4, 30, shoulderY + 12, 0, shoulderY + 12);
    c.closePath();
  };

  const torsoGrad = createSkinGradient(ctx, -chestW, shoulderY, chestW, torsoH, KRISHNA_SKIN);
  ctx.beginPath();
  torsoPath(ctx);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = KRISHNA_SKIN.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // -------------------------------------------------------------
  // 2. Sculpted Clavicles & Pectoral Curves
  // -------------------------------------------------------------
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.7 + pan * 8, shoulderY + 18);
  ctx.bezierCurveTo(-35, shoulderY + 25, -12, shoulderY + 28, 0, shoulderY + 30);
  ctx.bezierCurveTo(12, shoulderY + 28, 35, shoulderY + 25, shoulderW * 0.7 + pan * 8, shoulderY + 18);
  ctx.strokeStyle = KRISHNA_SKIN.highlight;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.7 + pan * 8, shoulderY + 20);
  ctx.bezierCurveTo(-35, shoulderY + 27, -12, shoulderY + 30, 0, shoulderY + 32);
  ctx.bezierCurveTo(12, shoulderY + 30, 35, shoulderY + 27, shoulderW * 0.7 + pan * 8, shoulderY + 20);
  ctx.strokeStyle = 'rgba(28, 48, 72, 0.35)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  const pecY = 85 + breath * 2;
  ctx.beginPath();
  ctx.moveTo(-chestW * 0.65 + pan * 6, pecY - 12);
  ctx.bezierCurveTo(-chestW * 0.45, pecY + 10, -10 + pan * 5, pecY + 10, -3 + pan * 5, pecY);
  ctx.strokeStyle = 'rgba(28, 48, 72, 0.38)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(3 + pan * 5, pecY);
  ctx.bezierCurveTo(10 + pan * 5, pecY + 10, chestW * 0.45, pecY + 10, chestW * 0.65 + pan * 6, pecY - 12);
  ctx.strokeStyle = 'rgba(28, 48, 72, 0.38)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pan * 6, shoulderY + 30);
  ctx.lineTo(pan * 5, pecY + 35);
  ctx.strokeStyle = 'rgba(28, 48, 72, 0.28)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  if (!closeUp) {
    const navelY = 195;
    ctx.beginPath();
    ctx.ellipse(pan * 4 - shift * 6, navelY, 3.2, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = KRISHNA_SKIN.deepShadow;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pan * 4 - shift * 6, navelY + 2, 3.8, 0, Math.PI);
    ctx.strokeStyle = KRISHNA_SKIN.highlight;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // -------------------------------------------------------------
  // 3. Sacred Thread (Yajnopavita)
  // -------------------------------------------------------------
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.42 + pan * 8, shoulderY + 12);
  ctx.bezierCurveTo(-15, 80, 15, 150, waistW * 0.7 - shift * 6, torsoH - 10);
  ctx.strokeStyle = '#FFE082';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.42 + pan * 8 + 2, shoulderY + 14);
  ctx.bezierCurveTo(-13, 82, 17, 152, waistW * 0.7 - shift * 6 + 2, torsoH - 8);
  ctx.strokeStyle = '#C8931C';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // -------------------------------------------------------------
  // 4. Multi-Strand Pearl Garland (Mukta Hara)
  // -------------------------------------------------------------
  const strand1Points = [];
  const strand1Count = 17;
  for (let i = 0; i < strand1Count; i++) {
    const u = (i / (strand1Count - 1)) * 2 - 1;
    const px = u * 44 + pan * 5;
    const py = shoulderY + 32 + Math.pow(u, 2) * 22;
    strand1Points.push({ x: px, y: py, r: 3.2 });
  }
  drawPearlStrand(ctx, strand1Points);

  const strand2Points = [];
  const strand2Count = 21;
  for (let i = 0; i < strand2Count; i++) {
    const u = (i / (strand2Count - 1)) * 2 - 1;
    const px = u * 56 + pan * 5;
    const py = shoulderY + 36 + Math.pow(u, 2) * 48;
    strand2Points.push({ x: px, y: py, r: 3.5 });
  }
  drawPearlStrand(ctx, strand2Points);

  // -------------------------------------------------------------
  // 5. Kaustubha Jewel
  // -------------------------------------------------------------
  const gemY = shoulderY + 92;
  const gemX = pan * 5;

  ctx.beginPath();
  ctx.ellipse(gemX, gemY, 13, 17, 0, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  drawGemCabochon(ctx, gemX, gemY, 9, 13, 'ruby');

  ctx.beginPath();
  ctx.arc(gemX, gemY + 16, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 0.6;
  ctx.stroke();

  ctx.restore();
}
