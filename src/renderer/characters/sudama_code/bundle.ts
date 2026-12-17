/**
 * bundle.ts - Sudama's humble cloth bundle (Potli) containing flattened rice (Chiwda)
 * Rendered with soft fabric folds, knotted ears, and opening/eating states.
 */

import { COTTON_OFFWHITE, createCottonGradient } from '../../illustration/materials';

export interface BundleOptions {
  open?: boolean;        // If true, cloth is untied and rice is visible
  openProgress?: number; // 0.0 (tightly tied) to 1.0 (fully open)
  heldScale?: number;
}

/**
 * Renders the humble cloth bundle (Potli)
 */
export function drawClothBundle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  options: BundleOptions = {}
): void {
  const openProgress = options.openProgress ?? (options.open ? 1.0 : 0.0);
  const scale = options.heldScale ?? 1.0;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const bundleR = 28;

  // 1. Bundle Body (Round gathered pouch)
  const bodyGrad = createCottonGradient(ctx, -bundleR, -bundleR, bundleR, bundleR, COTTON_OFFWHITE);

  ctx.beginPath();
  ctx.moveTo(0, -bundleR * 0.85);
  // Bulging gathered pouch
  ctx.bezierCurveTo(bundleR * 1.15, -bundleR * 0.6, bundleR * 1.25, bundleR * 0.8, 0, bundleR * 1.05);
  ctx.bezierCurveTo(-bundleR * 1.25, bundleR * 0.8, -bundleR * 1.15, -bundleR * 0.6, 0, -bundleR * 0.85);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = '#5E4E3C';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle fabric folds and wrinkles radiating from neck
  for (let i = -2; i <= 2; i++) {
    const fx = i * 7;
    ctx.beginPath();
    ctx.moveTo(fx * 0.5, -bundleR * 0.7);
    ctx.quadraticCurveTo(fx * 1.2, bundleR * 0.2, fx * 0.8, bundleR * 0.8);
    ctx.strokeStyle = COTTON_OFFWHITE.shadow;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // 2. Tied Knot and Fabric Ears at the Top
  const knotY = -bundleR * 0.82;

  if (openProgress < 0.8) {
    const knotScale = 1.0 - openProgress * 0.7;

    // Knot center wrap
    ctx.save();
    ctx.translate(0, knotY);
    ctx.scale(knotScale, knotScale);

    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = COTTON_OFFWHITE.crease;
    ctx.fill();
    ctx.strokeStyle = '#483A2C';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Left tied cloth ear
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.bezierCurveTo(-14, -14, -16, -22, -8, -26);
    ctx.bezierCurveTo(-3, -24, -2, -14, -1, -4);
    ctx.closePath();
    ctx.fillStyle = COTTON_OFFWHITE.bright;
    ctx.fill();
    ctx.strokeStyle = '#5E4E3C';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Right tied cloth ear
    ctx.beginPath();
    ctx.moveTo(4, -2);
    ctx.bezierCurveTo(14, -14, 16, -22, 8, -26);
    ctx.bezierCurveTo(3, -24, 2, -14, 1, -4);
    ctx.closePath();
    ctx.fillStyle = COTTON_OFFWHITE.bright;
    ctx.fill();
    ctx.strokeStyle = '#5E4E3C';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
  }

  // 3. Open State: Flattened Rice (Chiwda) visible inside
  if (openProgress > 0.2) {
    const spread = openProgress;
    ctx.save();
    ctx.translate(0, -bundleR * 0.1);

    // Opening gap
    ctx.beginPath();
    ctx.ellipse(0, 0, bundleR * 0.75 * spread, bundleR * 0.5 * spread, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#E8DEC8';
    ctx.fill();
    ctx.strokeStyle = COTTON_OFFWHITE.crease;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Individual flakes of Chiwda (Flattened rice)
    const flakeCount = Math.floor(18 * spread);
    for (let f = 0; f < flakeCount; f++) {
      const angle = (f / flakeCount) * Math.PI * 2;
      const dist = (f % 5) * 3.5 * spread;
      const rx = Math.cos(angle) * dist;
      const ry = Math.sin(angle) * dist * 0.6;

      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(angle + 0.3);
      ctx.beginPath();
      ctx.ellipse(0, 0, 3.2, 1.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFDF7';
      ctx.fill();
      ctx.strokeStyle = '#D6C8B2';
      ctx.lineWidth = 0.5;
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  ctx.restore();
}
