/**
 * hair.ts - Shri Krishna's midnight-blue locks and curls
 * Rendered with layered Bézier strands, highlights, and secondary physics sway.
 */

export interface HairOptions {
  pan?: number;   // -1 to 1 head pan
  sway?: number;  // hair sway angle in radians
}

export const HAIR_COLORS = {
  deepShadow: '#090D18',
  base: '#131B2E',
  midtone: '#1D2A47',
  highlight: '#2F436E',
  specular: '#4B67A0',
  outline: '#06080F',
};

/**
 * Draws the back volume of hair (behind head, neck, and shoulders)
 */
export function drawBackHair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  options: HairOptions = {}
): void {
  const pan = options.pan || 0;
  const sway = options.sway || 0;

  ctx.save();
  ctx.translate(cx, headY);

  // 1. Chignon / topknot volume behind crown
  const knotGrad = ctx.createRadialGradient(pan * 10, -80, 20, 0, -80, 75);
  knotGrad.addColorStop(0.0, HAIR_COLORS.highlight);
  knotGrad.addColorStop(0.4, HAIR_COLORS.base);
  knotGrad.addColorStop(1.0, HAIR_COLORS.deepShadow);

  ctx.beginPath();
  ctx.ellipse(pan * 10, -80, 68, 62, 0, 0, Math.PI * 2);
  ctx.fillStyle = knotGrad;
  ctx.fill();
  ctx.strokeStyle = HAIR_COLORS.outline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 2. Left cascading shoulder locks
  ctx.save();
  ctx.translate(-50 + pan * 8, 40);
  ctx.rotate(sway * 0.7);

  const lockGradL = ctx.createLinearGradient(-20, 0, 20, 150);
  lockGradL.addColorStop(0.0, HAIR_COLORS.midtone);
  lockGradL.addColorStop(0.6, HAIR_COLORS.base);
  lockGradL.addColorStop(1.0, HAIR_COLORS.deepShadow);

  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.bezierCurveTo(-35, 45, -40, 110, -18, 155);
  ctx.bezierCurveTo(-10, 168, -4, 160, -6, 148);
  ctx.bezierCurveTo(-20, 110, -14, 50, 8, 0);
  ctx.closePath();
  ctx.fillStyle = lockGradL;
  ctx.fill();
  ctx.strokeStyle = HAIR_COLORS.outline;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Highlight streak on left lock
  ctx.beginPath();
  ctx.moveTo(-16, 25);
  ctx.bezierCurveTo(-28, 65, -30, 105, -16, 135);
  ctx.strokeStyle = HAIR_COLORS.specular;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();

  // 3. Right cascading shoulder locks
  ctx.save();
  ctx.translate(50 + pan * 8, 40);
  ctx.rotate(sway * 0.7);

  const lockGradR = ctx.createLinearGradient(20, 0, -20, 150);
  lockGradR.addColorStop(0.0, HAIR_COLORS.midtone);
  lockGradR.addColorStop(0.6, HAIR_COLORS.base);
  lockGradR.addColorStop(1.0, HAIR_COLORS.deepShadow);

  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.bezierCurveTo(35, 45, 40, 110, 18, 155);
  ctx.bezierCurveTo(10, 168, 4, 160, 6, 148);
  ctx.bezierCurveTo(20, 110, 14, 50, -8, 0);
  ctx.closePath();
  ctx.fillStyle = lockGradR;
  ctx.fill();
  ctx.strokeStyle = HAIR_COLORS.outline;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Highlight streak on right lock
  ctx.beginPath();
  ctx.moveTo(16, 25);
  ctx.bezierCurveTo(28, 65, 30, 105, 16, 135);
  ctx.strokeStyle = HAIR_COLORS.specular;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();

  ctx.restore();
}

/**
 * Draws front hair ringlets that frame the face and temples
 */
export function drawFrontHair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  options: HairOptions = {}
): void {
  const pan = options.pan || 0;

  ctx.save();
  ctx.translate(cx, headY);

  // Left temple ringlet curl
  ctx.save();
  ctx.translate(-54 + pan * 10, -10);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-14, 16, -18, 38, -6, 52);
  ctx.bezierCurveTo(2, 60, 8, 54, 4, 44);
  ctx.bezierCurveTo(-4, 34, -2, 18, 8, -4);
  ctx.closePath();
  ctx.fillStyle = HAIR_COLORS.base;
  ctx.fill();
  ctx.strokeStyle = HAIR_COLORS.outline;
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  // Right temple ringlet curl
  ctx.save();
  ctx.translate(54 + pan * 10, -10);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(14, 16, 18, 38, 6, 52);
  ctx.bezierCurveTo(-2, 60, -8, 54, -4, 44);
  ctx.bezierCurveTo(4, 34, 2, 18, -8, -4);
  ctx.closePath();
  ctx.fillStyle = HAIR_COLORS.base;
  ctx.fill();
  ctx.strokeStyle = HAIR_COLORS.outline;
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}
