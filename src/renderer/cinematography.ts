/**
 * cinematography.ts - Camera choreography, smooth easing,
 * cinematic vignetting, motivated lighting, and floating divine dust motes.
 */

import { PALETTE } from './palette.js';
import { Mote } from './types.js';

export function createDivineMotes(count: number = 60): Mote[] {
  const motes: Mote[] = [];
  for (let i = 0; i < count; i++) {
    motes.push({
      x: (i * 73) % 1080,
      y: (i * 127) % 1920,
      speedX: Math.sin(i * 1.5) * 6,
      speedY: 12 + (i % 7) * 4,
      radius: 1.5 + (i % 4) * 1.2,
      alpha: 0.22 + (i % 5) * 0.12
    });
  }
  return motes;
}

export function drawDivineMotes(
  ctx: CanvasRenderingContext2D,
  motes: Mote[],
  w: number,
  h: number,
  t: number
) {
  ctx.save();
  ctx.fillStyle = '#FFE082';

  for (let i = 0; i < motes.length; i++) {
    const m = motes[i];
    const currentY = (m.y + t * m.speedY) % h;
    const currentX = (m.x + Math.sin(t * 1.2 + i) * 18) % w;
    const flicker = 0.7 + 0.3 * Math.sin(t * 3.5 + i);

    ctx.globalAlpha = m.alpha * flicker;
    ctx.beginPath();
    ctx.arc(currentX, currentY, m.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawCinematicVignette(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  intensity: number = 0.55
) {
  ctx.save();
  const grad = ctx.createRadialGradient(
    w * 0.5, h * 0.5, w * 0.35,
    w * 0.5, h * 0.5, w * 0.85
  );
  grad.addColorStop(0, 'rgba(9, 7, 15, 0)');
  grad.addColorStop(0.7, `rgba(9, 7, 15, ${intensity * 0.4})`);
  grad.addColorStop(1, `rgba(9, 7, 15, ${intensity})`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
