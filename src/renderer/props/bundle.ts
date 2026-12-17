/**
 * bundle.ts - Controllable vector cloth bundle with multi-stage deformation:
 * 1. Clutched nervous bundle with deforming folds and finger grip
 * 2. Flat open cloth with mound of flattened rice (poha/chivda)
 * 3. Folding corners & knot tightening animation
 * 4. Held bundle against chest (hesitation)
 * 5. Knot untying & open cloth reveal
 * 6. Pinch of rice flakes between Krishna's fingers
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp } from '../math.js';

export function drawDetailedBundle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  deformation: number = 0, // -1 to 1 finger squeeze
  knotTightness: number = 1.0, // 0 (loose/open) to 1 (tight)
  riceVisible: boolean = false
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Soft shadow under bundle
  const gradShadow = ctx.createRadialGradient(0, 45, 10, 0, 45, 95);
  gradShadow.addColorStop(0, 'rgba(8, 6, 12, 0.65)');
  gradShadow.addColorStop(1, 'rgba(8, 6, 12, 0)');
  ctx.fillStyle = gradShadow;
  ctx.beginPath();
  ctx.ellipse(0, 45, 90, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main cloth pouch body (organic Bézier deformation)
  const squeezeW = 1.0 - deformation * 0.12;
  const squeezeH = 1.0 + deformation * 0.08;

  ctx.save();
  ctx.scale(squeezeW, squeezeH);

  // Cloth base gradient with soft painterly lighting
  const clothGrad = ctx.createRadialGradient(-20, -15, 15, 0, 10, 90);
  clothGrad.addColorStop(0, PALETTE.BUNDLE_CLOTH_BASE);
  clothGrad.addColorStop(0.65, PALETTE.BUNDLE_CLOTH_SHADOW);
  clothGrad.addColorStop(1, PALETTE.BUNDLE_CLOTH_TORN);

  ctx.fillStyle = clothGrad;
  ctx.strokeStyle = '#5E5448';
  ctx.lineWidth = 2.0;

  ctx.beginPath();
  ctx.moveTo(-65, 10);
  ctx.bezierCurveTo(-75, -25, -45, -55, 0, -58);
  ctx.bezierCurveTo(45, -55, 75, -25, 65, 10);
  ctx.bezierCurveTo(60, 42, 35, 62, 0, 64);
  ctx.bezierCurveTo(-35, 62, -60, 42, -65, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Coarse cloth fold creases
  ctx.strokeStyle = 'rgba(74, 62, 52, 0.45)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-40, -15);
  ctx.quadraticCurveTo(-10, 5, 20, -25);
  ctx.moveTo(-50, 15);
  ctx.quadraticCurveTo(-15, 30, 25, 20);
  ctx.moveTo(-20, -45);
  ctx.quadraticCurveTo(0, -15, 15, -45);
  ctx.stroke();

  // Subtle torn patch texture / coarse weave accents
  ctx.strokeStyle = 'rgba(120, 105, 90, 0.35)';
  ctx.lineWidth = 1.2;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 12 - 6, 25 + (i % 2) * 4);
    ctx.lineTo(i * 12 + 6, 27 + (i % 2) * 4);
    ctx.stroke();
  }

  // Knot and fabric tail at top
  const knotY = -58 + (1.0 - knotTightness) * 20;
  const knotGrad = ctx.createLinearGradient(-25, knotY - 20, 25, knotY + 15);
  knotGrad.addColorStop(0, PALETTE.BUNDLE_CLOTH_BASE);
  knotGrad.addColorStop(1, PALETTE.BUNDLE_CLOTH_SHADOW);

  ctx.fillStyle = knotGrad;
  ctx.strokeStyle = '#544A3D';
  ctx.lineWidth = 1.8;

  // Knot bulge
  ctx.beginPath();
  ctx.ellipse(0, knotY, 22 * knotTightness + 6, 14 * knotTightness + 4, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Knot ear/tie folds flaring out
  const earSpread = 18 + (1.0 - knotTightness) * 25;
  ctx.beginPath();
  ctx.moveTo(-10, knotY);
  ctx.quadraticCurveTo(-earSpread - 8, knotY - 30, -earSpread, knotY - 45);
  ctx.quadraticCurveTo(-5, knotY - 25, 0, knotY - 8);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(8, knotY);
  ctx.quadraticCurveTo(earSpread + 10, knotY - 28, earSpread + 4, knotY - 42);
  ctx.quadraticCurveTo(6, knotY - 22, 0, knotY - 8);
  ctx.fill();
  ctx.stroke();

  // Rice flakes visible if knot is opening
  if (riceVisible || knotTightness < 0.6) {
    const alpha = clamp((0.6 - knotTightness) / 0.5, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = PALETTE.RICE_GRAIN;
    ctx.strokeStyle = PALETTE.RICE_SHADOW;
    ctx.lineWidth = 0.8;
    // Grains cluster
    const grainCoords = [
      [0, knotY + 2], [-8, knotY - 3], [7, knotY - 2], [-14, knotY + 4],
      [12, knotY + 5], [-4, knotY + 8], [6, knotY + 9], [0, knotY + 12]
    ];
    for (const [gx, gy] of grainCoords) {
      ctx.beginPath();
      ctx.ellipse(gx, gy, 4.5, 2.5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore(); // end squeeze
  ctx.restore();
}

/**
 * Extreme close-up of open cloth with heap of beaten rice flakes (Scene 3 & Scene 6)
 */
export function drawOpenClothWithRice(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  foldProgress: number // 0 = fully flat open, 1 = folded into knot
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const openW = lerp(260, 90, foldProgress);
  const openH = lerp(180, 85, foldProgress);

  // Unfolded cloth base
  const clothGrad = ctx.createRadialGradient(0, 0, 30, 0, 20, 180);
  clothGrad.addColorStop(0, PALETTE.BUNDLE_CLOTH_BASE);
  clothGrad.addColorStop(0.7, PALETTE.BUNDLE_CLOTH_SHADOW);
  clothGrad.addColorStop(1, PALETTE.BUNDLE_CLOTH_TORN);

  ctx.fillStyle = clothGrad;
  ctx.strokeStyle = '#5E5244';
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  // Four wavy organic cloth corners
  const cornerLift = foldProgress * 65;
  ctx.moveTo(-openW, -openH * 0.4 + cornerLift);
  ctx.quadraticCurveTo(0, -openH * 0.8 + cornerLift * 0.5, openW, -openH * 0.4 + cornerLift);
  ctx.quadraticCurveTo(openW * 0.9, 0, openW * 0.8, openH * 0.6 - cornerLift);
  ctx.quadraticCurveTo(0, openH * 0.9 - cornerLift * 0.4, -openW * 0.8, openH * 0.6 - cornerLift);
  ctx.quadraticCurveTo(-openW * 0.9, 0, -openW, -openH * 0.4 + cornerLift);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Four handfuls mound of dried beaten rice (चिवड़ा / Poha)
  if (foldProgress < 0.85) {
    const riceAlpha = 1.0 - foldProgress * 0.8;
    ctx.save();
    ctx.globalAlpha = riceAlpha;

    // Mound shadow
    ctx.fillStyle = 'rgba(70, 58, 48, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 110, 48, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rice mound volume
    const moundGrad = ctx.createRadialGradient(-10, -5, 10, 0, 5, 95);
    moundGrad.addColorStop(0, PALETTE.RICE_GRAIN);
    moundGrad.addColorStop(0.65, PALETTE.RICE_SHADOW);
    moundGrad.addColorStop(1, '#C8BEAE');
    ctx.fillStyle = moundGrad;

    ctx.beginPath();
    ctx.ellipse(0, 0, 105, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Individual flattened rice flakes (Chivda / Beaten rice texture)
    ctx.fillStyle = PALETTE.RICE_GRAIN;
    ctx.strokeStyle = '#C9C0AF';
    ctx.lineWidth = 1.0;

    for (let r = 0; r < 48; r++) {
      const angle = (r * 137.5 * Math.PI) / 180;
      const dist = Math.sqrt(r / 48) * 85;
      const rx = Math.cos(angle) * dist;
      const ry = Math.sin(angle) * dist * 0.5;
      const flakeLen = 7 + (r % 5) * 1.5;
      const flakeW = 3.5 + (r % 3);
      const rot = (r * 0.8);

      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, flakeLen, flakeW, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  ctx.restore();
}
