/**
 * palace.ts - Dwarka royal palace environment
 * Marble and sandstone pillars with lotus capitals, arched gateways,
 * polished floor reflections, golden lion throne (Simhasana), warm god rays.
 */

import { PALETTE } from '../palette.js';

export function drawPalaceHall(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cameraPanX: number = 0,
  cameraPanY: number = 0,
  zoom: number = 1.0,
  showThrone: boolean = true
) {
  ctx.save();

  // 1. Deep royal backdrop gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, PALETTE.BG_DARK);
  bgGrad.addColorStop(0.4, PALETTE.BG_INDIGO);
  bgGrad.addColorStop(0.7, '#1C1528');
  bgGrad.addColorStop(1, '#0C0A14');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Distant palace arches
  ctx.strokeStyle = 'rgba(174, 130, 85, 0.22)';
  ctx.lineWidth = 3.5;
  for (let i = -1; i <= 2; i++) {
    const archX = w * 0.5 + i * 360 + cameraPanX * 0.25;
    ctx.beginPath();
    ctx.moveTo(archX - 140, h * 0.65);
    ctx.lineTo(archX - 140, h * 0.35);
    ctx.quadraticCurveTo(archX, h * 0.18, archX + 140, h * 0.35);
    ctx.lineTo(archX + 140, h * 0.65);
    ctx.stroke();
  }

  // 3. Polished Marble Floor with Soft Ambient Reflections
  const floorY = h * 0.64 + cameraPanY * 0.5;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
  floorGrad.addColorStop(0, '#151322');
  floorGrad.addColorStop(0.4, '#1C1629');
  floorGrad.addColorStop(1, '#0A0812');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, w, h - floorY);

  // Marble perspective tile grid
  ctx.strokeStyle = 'rgba(219, 179, 131, 0.14)';
  ctx.lineWidth = 1.8;
  for (let x = -400; x <= w + 400; x += 160) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + (x - w * 0.5) * 0.3 + cameraPanX * 0.4, floorY);
    ctx.lineTo(x + cameraPanX, h);
    ctx.stroke();
  }
  for (let y = floorY + 60; y < h; y += 120) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // 4. Golden Lion Throne (सिंह-आसन / Simhasana) in center-right
  if (showThrone) {
    const throneX = w * 0.62 + cameraPanX * 0.8;
    const throneY = floorY + 20;

    ctx.save();
    ctx.translate(throneX, throneY);

    // Throne base / steps
    const throneBaseGrad = ctx.createLinearGradient(-150, 0, 150, 60);
    throneBaseGrad.addColorStop(0, '#FFE082');
    throneBaseGrad.addColorStop(0.5, PALETTE.KRISHNA_GOLD_CROWN);
    throneBaseGrad.addColorStop(1, '#A07000');
    ctx.fillStyle = throneBaseGrad;
    ctx.strokeStyle = '#5E4300';
    ctx.lineWidth = 2.5;

    // 3 tiered golden steps
    ctx.fillRect(-170, 40, 340, 30);
    ctx.strokeRect(-170, 40, 340, 30);
    ctx.fillRect(-140, 10, 280, 30);
    ctx.strokeRect(-140, 10, 280, 30);
    ctx.fillRect(-110, -20, 220, 30);
    ctx.strokeRect(-110, -20, 220, 30);

    // Velvet silk royal cushion
    ctx.fillStyle = '#C2185B'; // Deep ruby velvet
    ctx.beginPath();
    ctx.roundRect(-90, -45, 180, 28, 8);
    ctx.fill();
    ctx.stroke();

    // High Throne Backrest with Sun & Lion Motifs
    ctx.fillStyle = throneBaseGrad;
    ctx.beginPath();
    ctx.moveTo(-80, -45);
    ctx.lineTo(-80, -240);
    ctx.quadraticCurveTo(0, -320, 80, -240);
    ctx.lineTo(80, -45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Radiant Sun crest on backrest
    ctx.fillStyle = '#FFF8E1';
    ctx.beginPath();
    ctx.arc(0, -230, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // 5. Massive Fluted Sandstone & Marble Foreground Pillars
  const pillarGrad = ctx.createLinearGradient(0, 0, 120, 0);
  pillarGrad.addColorStop(0, '#2D2338');
  pillarGrad.addColorStop(0.5, '#624D6F');
  pillarGrad.addColorStop(1, '#1A1424');

  // Left Pillar
  const lpX = 60 + cameraPanX * 0.9;
  ctx.fillStyle = pillarGrad;
  ctx.strokeStyle = '#3E2E4E';
  ctx.lineWidth = 2.5;
  ctx.fillRect(lpX - 60, 0, 120, h);
  ctx.strokeRect(lpX - 60, 0, 120, h);

  // Pillar Capital (Lotus carvings)
  ctx.fillStyle = PALETTE.SANDSTONE_GOLD;
  ctx.beginPath();
  ctx.moveTo(lpX - 90, floorY * 0.35);
  ctx.lineTo(lpX + 90, floorY * 0.35);
  ctx.lineTo(lpX + 60, floorY * 0.42);
  ctx.lineTo(lpX - 60, floorY * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right Pillar
  const rpX = w - 60 + cameraPanX * 0.9;
  ctx.fillStyle = pillarGrad;
  ctx.fillRect(rpX - 60, 0, 120, h);
  ctx.strokeRect(rpX - 60, 0, 120, h);

  // 6. Warm Divine Light Shaft (God ray) from top-left
  const rayGrad = ctx.createLinearGradient(120, 0, w * 0.65, floorY);
  rayGrad.addColorStop(0, 'rgba(255, 236, 179, 0.28)');
  rayGrad.addColorStop(0.6, 'rgba(255, 213, 79, 0.12)');
  rayGrad.addColorStop(1, 'rgba(255, 213, 79, 0)');

  ctx.save();
  ctx.fillStyle = rayGrad;
  ctx.beginPath();
  ctx.moveTo(80, 0);
  ctx.lineTo(340, 0);
  ctx.lineTo(w * 0.85, floorY + 120);
  ctx.lineTo(w * 0.45, floorY + 120);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}
