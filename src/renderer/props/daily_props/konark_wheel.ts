/**
 * konark_wheel.ts - Monumental stone carved chariot wheel of Konark
 * 100% Canvas2D procedural geometry, gradients, radial spokes, and relief shading.
 */

import { KONARK_STONE } from '../../illustration/daily_materials';

export function drawKonarkWheel(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number = 320,
  shadowAngle: number = 0.5
): void {
  ctx.save();
  ctx.translate(cx, cy);

  // 1. Cast Shadow on Temple Wall
  ctx.fillStyle = 'rgba(36, 29, 1, 0.45)';
  ctx.beginPath();
  ctx.arc(15, 20, radius + 8, 0, Math.PI * 2);
  ctx.fill();

  // 2. Outer Stone Rim
  const rimGrad = ctx.createRadialGradient(0, 0, radius - 60, 0, 0, radius);
  rimGrad.addColorStop(0.0, KONARK_STONE.deepCarvedShadow);
  rimGrad.addColorStop(0.4, KONARK_STONE.sandstoneBase);
  rimGrad.addColorStop(0.8, KONARK_STONE.warmOchre);
  rimGrad.addColorStop(1.0, KONARK_STONE.ancientCrevice);

  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.arc(0, 0, radius - 55, 0, Math.PI * 2, true);
  ctx.fill();
  ctx.strokeStyle = KONARK_STONE.ancientCrevice;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Carved medallions on the outer rim
  for (let m = 0; m < 24; m++) {
    const angle = (m / 24) * Math.PI * 2;
    const mx = Math.cos(angle) * (radius - 28);
    const my = Math.sin(angle) * (radius - 28);
    ctx.beginPath();
    ctx.arc(mx, my, 12, 0, Math.PI * 2);
    ctx.fillStyle = KONARK_STONE.sunlitHighlight;
    ctx.fill();
    ctx.strokeStyle = KONARK_STONE.ancientCrevice;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // 3. Central Carved Axle Hub
  const hubRadius = radius * 0.28;
  const hubGrad = ctx.createRadialGradient(-10, -10, 5, 0, 0, hubRadius);
  hubGrad.addColorStop(0.0, KONARK_STONE.sunlitHighlight);
  hubGrad.addColorStop(0.5, KONARK_STONE.warmOchre);
  hubGrad.addColorStop(1.0, KONARK_STONE.ancientCrevice);

  ctx.fillStyle = hubGrad;
  ctx.beginPath();
  ctx.arc(0, 0, hubRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = KONARK_STONE.ancientCrevice;
  ctx.lineWidth = 3.0;
  ctx.stroke();

  // Central Lotus Core
  ctx.fillStyle = KONARK_STONE.sunlitHighlight;
  ctx.beginPath();
  ctx.arc(0, 0, hubRadius * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 4. Sixteen Monumental Spokes (8 Broad Carved Spokes + 8 Thin Structural Spokes)
  for (let s = 0; s < 16; s++) {
    const angle = (s / 16) * Math.PI * 2;
    const isMajor = s % 2 === 0;
    const spokeW = isMajor ? 28 : 14;

    ctx.save();
    ctx.rotate(angle);

    const spokeGrad = ctx.createLinearGradient(-spokeW * 0.5, 0, spokeW * 0.5, 0);
    spokeGrad.addColorStop(0.0, KONARK_STONE.ancientCrevice);
    spokeGrad.addColorStop(0.4, KONARK_STONE.warmOchre);
    spokeGrad.addColorStop(0.8, KONARK_STONE.sunlitHighlight);
    spokeGrad.addColorStop(1.0, KONARK_STONE.deepCarvedShadow);

    ctx.fillStyle = spokeGrad;
    ctx.beginPath();
    ctx.moveTo(-spokeW * 0.5, hubRadius);
    ctx.lineTo(-spokeW * 0.35, radius - 55);
    ctx.lineTo(spokeW * 0.35, radius - 55);
    ctx.lineTo(spokeW * 0.5, hubRadius);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = KONARK_STONE.ancientCrevice;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Major spoke ornamental medallion in the middle
    if (isMajor) {
      const midY = (hubRadius + radius - 55) * 0.52;
      ctx.beginPath();
      ctx.arc(0, midY, 18, 0, Math.PI * 2);
      ctx.fillStyle = KONARK_STONE.warmOchre;
      ctx.fill();
      ctx.strokeStyle = KONARK_STONE.ancientCrevice;
      ctx.lineWidth = 2.0;
      ctx.stroke();
    }

    ctx.restore();
  }

  ctx.restore();
}
