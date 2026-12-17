/**
 * crown.ts - Shri Krishna's Royal Golden Mukut and Peacock Feather (Mor Pankh)
 * Modeled with classical Indian royal diadem contours, filigree insets,
 * and a magnificent iridescent peacock feather.
 */

import {
  createGoldGradient,
  drawGemCabochon,
  GOLD_METALLIC,
} from '../../illustration/materials';
import { Point2D } from '../../illustration/paths';

export interface CrownOptions {
  featherSway?: number;
  pan?: number;
}

/**
 * Draws the authentic, magnificent Mor Pankh (Peacock Feather)
 */
export function drawPeacockFeather(
  ctx: CanvasRenderingContext2D,
  baseX: number,
  baseY: number,
  length: number = 220,
  sway: number = 0
): void {
  ctx.save();
  ctx.translate(baseX, baseY);
  ctx.rotate(-0.35 + sway);

  // Curved quill spine
  const p0: Point2D = { x: 0, y: 0 };
  const cp1: Point2D = { x: -35, y: -length * 0.45 };
  const cp2: Point2D = { x: -20, y: -length * 0.8 };
  const p1: Point2D = { x: 18, y: -length };

  // Radiating emerald and teal feather barbules
  const steps = 44;
  for (let i = 6; i < steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const qx = mt * mt * mt * p0.x + 3 * mt * mt * t * cp1.x + 3 * mt * t * t * cp2.x + t * t * t * p1.x;
    const qy = mt * mt * mt * p0.y + 3 * mt * mt * t * cp1.y + 3 * mt * t * t * cp2.y + t * t * t * p1.y;

    // Barbule envelope (bulges around the peacock eye at t ~ 0.75)
    let barbLen = Math.sin(t * Math.PI) * 62;
    if (t > 0.6 && t < 0.9) barbLen *= 1.25;

    // Left barbule
    const barbGradL = ctx.createLinearGradient(qx, qy, qx - barbLen, qy - 12);
    barbGradL.addColorStop(0.0, '#1B5E20');
    barbGradL.addColorStop(0.45, '#2E7D32');
    barbGradL.addColorStop(0.8, '#00897B');
    barbGradL.addColorStop(1.0, '#4DB6AC');

    ctx.beginPath();
    ctx.moveTo(qx, qy);
    ctx.quadraticCurveTo(qx - barbLen * 0.5, qy - 6, qx - barbLen, qy - 10 + Math.sin(i) * 2);
    ctx.strokeStyle = barbGradL;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Right barbule
    const barbGradR = ctx.createLinearGradient(qx, qy, qx + barbLen * 0.85, qy - 10);
    barbGradR.addColorStop(0.0, '#1B5E20');
    barbGradR.addColorStop(0.45, '#2E7D32');
    barbGradR.addColorStop(0.8, '#00897B');
    barbGradR.addColorStop(1.0, '#4DB6AC');

    ctx.beginPath();
    ctx.moveTo(qx, qy);
    ctx.quadraticCurveTo(qx + barbLen * 0.45, qy - 5, qx + barbLen * 0.85, qy - 8 - Math.cos(i) * 2);
    ctx.strokeStyle = barbGradR;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  // Peacock Eye (Chandrika) at t ~ 0.78
  const eyeT = 0.78;
  const mtE = 1 - eyeT;
  const ex = mtE * mtE * mtE * p0.x + 3 * mtE * mtE * eyeT * cp1.x + 3 * mtE * eyeT * eyeT * cp2.x + eyeT * eyeT * eyeT * p1.x;
  const ey = mtE * mtE * mtE * p0.y + 3 * mtE * mtE * eyeT * cp1.y + 3 * mtE * eyeT * eyeT * cp2.y + eyeT * eyeT * eyeT * p1.y;

  ctx.save();
  ctx.translate(ex, ey);
  ctx.rotate(0.22);

  // 1. Bronze/Golden radiant outer rim
  const goldEyeGrad = ctx.createRadialGradient(0, -2, 6, 0, 0, 42);
  goldEyeGrad.addColorStop(0.0, '#E5B63E');
  goldEyeGrad.addColorStop(0.65, '#C59B27');
  goldEyeGrad.addColorStop(0.9, '#8B6508');
  goldEyeGrad.addColorStop(1.0, '#1B5E20');

  ctx.beginPath();
  ctx.ellipse(0, 0, 32, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = goldEyeGrad;
  ctx.fill();

  // 2. Iridescent cyan/turquoise ring
  const cyanGrad = ctx.createRadialGradient(0, -1, 4, 0, 0, 28);
  cyanGrad.addColorStop(0.0, '#00E5FF');
  cyanGrad.addColorStop(0.68, '#00B0FF');
  cyanGrad.addColorStop(1.0, '#0277BD');

  ctx.beginPath();
  ctx.ellipse(0, 0, 23, 30, 0, 0, Math.PI * 2);
  ctx.fillStyle = cyanGrad;
  ctx.fill();

  // 3. Deep royal indigo ring
  const indigoGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 18);
  indigoGrad.addColorStop(0.0, '#3D5AFE');
  indigoGrad.addColorStop(0.7, '#1A237E');
  indigoGrad.addColorStop(1.0, '#0D1540');

  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 21, 0, 0, Math.PI * 2);
  ctx.fillStyle = indigoGrad;
  ctx.fill();

  // 4. Midnight violet heart
  const heartGrad = ctx.createRadialGradient(-1, -1, 1, 0, 0, 10);
  heartGrad.addColorStop(0.0, '#8E24AA');
  heartGrad.addColorStop(0.5, '#4A148C');
  heartGrad.addColorStop(1.0, '#1A0033');

  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 13, 0, 0, Math.PI * 2);
  ctx.fillStyle = heartGrad;
  ctx.fill();

  // Dual specular gleams
  ctx.beginPath();
  ctx.arc(-3, -4, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(2, 2, 1.2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();

  ctx.restore();

  // White pearlescent quill shaft
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.bezierCurveTo(cp1.x, cp1.y, cp2.x, cp2.y, p1.x, p1.y);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#F0FDF4';
  ctx.stroke();

  ctx.restore();
}

/**
 * Renders the Royal Golden Mukut (Crown) fitting snugly on Krishna's head
 */
export function drawGoldenMukut(
  ctx: CanvasRenderingContext2D,
  cx: number,
  browY: number,
  options: CrownOptions = {}
): void {
  const pan = options.pan ?? 0;
  const sway = options.featherSway ?? 0;

  ctx.save();
  ctx.translate(cx, browY);

  // 1. Draw Peacock Feather emerging gracefully from behind crown pinnacle
  drawPeacockFeather(ctx, -14 + pan * 10, -110, 210, sway);

  // 2. Base diadem band wrapped across the forehead
  const bandW = 54;
  const bandH = 22;
  const bandShift = pan * 8;

  // Diadem drop shadow onto forehead
  ctx.beginPath();
  ctx.moveTo(-bandW + bandShift * 0.4, 2);
  ctx.bezierCurveTo(-bandW * 0.5, 8, bandW * 0.5, 8, bandW + bandShift * 0.4, 2);
  ctx.bezierCurveTo(bandW * 0.5, 14, -bandW * 0.5, 14, -bandW + bandShift * 0.4, 2);
  ctx.fillStyle = 'rgba(20, 15, 30, 0.45)';
  ctx.fill();

  // Diadem gold band
  const baseGrad = createGoldGradient(ctx, -bandW, -bandH, bandW, 0);
  ctx.beginPath();
  ctx.moveTo(-bandW + bandShift * 0.4, 0);
  ctx.bezierCurveTo(-bandW * 0.5, 6, bandW * 0.5, 6, bandW + bandShift * 0.4, 0);
  ctx.lineTo(bandW + bandShift * 0.5, -bandH);
  ctx.bezierCurveTo(bandW * 0.5, -bandH + 6, -bandW * 0.5, -bandH + 6, -bandW + bandShift * 0.4, -bandH);
  ctx.closePath();
  ctx.fillStyle = baseGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Pearls along diadem lower rim
  const pearlCount = 9;
  for (let i = 0; i < pearlCount; i++) {
    const u = (i / (pearlCount - 1)) * 2 - 1;
    const px = u * (bandW - 8) + bandShift * 0.4;
    const py = Math.cos(u * Math.PI * 0.5) * 5 + 1;

    ctx.beginPath();
    ctx.arc(px, py, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDE7';
    ctx.fill();
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // 3. Middle Tier: Arching filigree body
  const midH = 55;
  const midGrad = createGoldGradient(ctx, -bandW * 0.8, -bandH - midH, bandW * 0.8, -bandH);
  ctx.beginPath();
  ctx.moveTo(-bandW * 0.85 + bandShift * 0.5, -bandH);
  ctx.bezierCurveTo(-bandW * 0.7, -bandH - midH * 0.5, -bandW * 0.35 + bandShift, -bandH - midH, 0 + bandShift, -bandH - midH);
  ctx.bezierCurveTo(bandW * 0.35 + bandShift, -bandH - midH, bandW * 0.7, -bandH - midH * 0.5, bandW * 0.85 + bandShift * 0.5, -bandH);
  ctx.closePath();
  ctx.fillStyle = midGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 4. Top Tier: Spire crest
  const spireH = 115;
  const spireGrad = createGoldGradient(ctx, -24, -spireH, 24, -bandH - midH);
  ctx.beginPath();
  ctx.moveTo(-32 + bandShift * 0.7, -bandH - midH + 8);
  ctx.bezierCurveTo(-24 + bandShift, -bandH - midH - 24, -15 + bandShift, -spireH + 12, 0 + bandShift * 1.1, -spireH);
  ctx.bezierCurveTo(15 + bandShift, -spireH + 12, 24 + bandShift, -bandH - midH - 24, 32 + bandShift * 0.7, -bandH - midH + 8);
  ctx.closePath();
  ctx.fillStyle = spireGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Gold kalasha finial ball
  ctx.beginPath();
  ctx.arc(0 + bandShift * 1.1, -spireH - 4, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 5. Gemstones
  // Central ruby
  drawGemCabochon(ctx, 0 + bandShift * 0.85, -bandH - midH * 0.45, 7, 10, 'ruby');

  // Flanking emeralds
  drawGemCabochon(ctx, -22 + bandShift * 0.6, -bandH - midH * 0.35, 5, 7, 'emerald');
  drawGemCabochon(ctx, 22 + bandShift * 0.6, -bandH - midH * 0.35, 5, 7, 'emerald');

  // Upper spire sapphire
  drawGemCabochon(ctx, 0 + bandShift * 1.0, -bandH - midH - 18, 4.5, 6, 'sapphire');

  // Dangling pearl teardrop on forehead
  ctx.beginPath();
  ctx.ellipse(0 + bandShift * 0.4, 11, 3.2, 5.2, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 0.6;
  ctx.stroke();

  ctx.restore();
}
