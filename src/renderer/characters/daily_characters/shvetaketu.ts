/**
 * shvetaketu.ts - Code-rendered vector rig for Shvetaketu (Young Vedic Seeker)
 * 100% Canvas2D procedural geometry, gradients, and Bézier curves.
 */

import { SHVETAKETU_SKIN } from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';

export interface ShvetaketuPoseParams {
  x: number;
  y: number;
  scale?: number;
  sipAction?: number; // 0 = observing bowl, 1 = sipping water to taste salt
  wonder?: number; // 0 = neutral, 1 = revelation/wonder
  breath?: number;
}

export function drawShvetaketu(ctx: CanvasRenderingContext2D, params: ShvetaketuPoseParams): void {
  const {
    x,
    y,
    scale = 1.0,
    sipAction = 0.0,
    wonder = 0.0,
    breath = 0.5,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  drawGroundContactShadow(ctx, 0, 0, 120, 26);

  const breathOff = Math.sin(breath * Math.PI * 2) * 3;
  const hipY = -110 + breathOff;

  // 1. Student Cotton Dhoti (Pale saffron/cream)
  const dhotiGrad = ctx.createLinearGradient(0, hipY, 0, 0);
  dhotiGrad.addColorStop(0.0, '#F8C471');
  dhotiGrad.addColorStop(0.6, '#EB984E');
  dhotiGrad.addColorStop(1.0, '#A04000');

  ctx.fillStyle = dhotiGrad;
  ctx.beginPath();
  ctx.moveTo(-40, hipY);
  ctx.quadraticCurveTo(-48, hipY + 55, -32, 0);
  ctx.lineTo(32, 0);
  ctx.quadraticCurveTo(48, hipY + 55, 40, hipY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5E2605';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // 2. Youthful Torso
  const chestY = hipY - 100;
  const torsoGrad = ctx.createLinearGradient(-30, chestY, 30, hipY);
  torsoGrad.addColorStop(0.0, SHVETAKETU_SKIN.highlight);
  torsoGrad.addColorStop(0.5, SHVETAKETU_SKIN.base);
  torsoGrad.addColorStop(1.0, SHVETAKETU_SKIN.shadow);

  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.moveTo(-50, chestY);
  ctx.quadraticCurveTo(0, chestY - 6, 50, chestY);
  ctx.quadraticCurveTo(40, hipY - 20, 28, hipY);
  ctx.lineTo(-28, hipY);
  ctx.quadraticCurveTo(-40, hipY - 20, -50, chestY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = SHVETAKETU_SKIN.deepShadow;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Sacred Thread
  ctx.beginPath();
  ctx.moveTo(-38, chestY + 8);
  ctx.quadraticCurveTo(0, chestY + 50, 26, hipY);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // 3. Arms (Holding small cup or tasting water)
  // Left arm
  ctx.save();
  ctx.translate(-42, chestY + 12);
  ctx.rotate(0.35 + sipAction * 0.4);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(-10, 32, 12, 32, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Right arm: lifts clay water cup towards mouth if sipping
  ctx.save();
  ctx.translate(42, chestY + 12);
  ctx.rotate(-0.35 - sipAction * 0.9);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(10, 32, 12, 32, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Forearm & Cup
  ctx.translate(14, 50);
  ctx.rotate(-0.4 - sipAction * 0.8);
  ctx.beginPath();
  ctx.ellipse(8, 20, 10, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Clay Cup in hand
  ctx.fillStyle = '#A04000';
  ctx.beginPath();
  ctx.ellipse(12, 38, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5E2605';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  // 4. Young Student Head & Expressive Face
  const headY = chestY - 42;
  ctx.save();
  ctx.translate(0, headY);

  // Face
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = SHVETAKETU_SKIN.deepShadow;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Young Shikha (Student Topknot Hair)
  ctx.fillStyle = '#1C2833';
  ctx.beginPath();
  ctx.ellipse(0, -38, 16, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive Eyes (Wonder / Curiosity)
  const eyeR = 6 + wonder * 2.5;
  const drawEye = (ex: number) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex, -4, eyeR + 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = SHVETAKETU_SKIN.deepShadow;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Iris (Widened in realization)
    ctx.fillStyle = '#3E2723';
    ctx.beginPath();
    ctx.arc(ex, -4, eyeR - 1, 0, Math.PI * 2);
    ctx.fill();
    // Catchlight
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 2, -6, 2, 0, Math.PI * 2);
    ctx.fill();

    // Raised Brow of Wonder
    ctx.beginPath();
    ctx.moveTo(ex - 8, -12 - wonder * 4);
    ctx.lineTo(ex + 8, -12 - wonder * 4);
    ctx.strokeStyle = SHVETAKETU_SKIN.deepShadow;
    ctx.lineWidth = 2.0;
    ctx.stroke();
  };
  drawEye(-14);
  drawEye(14);

  // Mouth: Small 'O' of wonder or pleasant taste
  ctx.beginPath();
  if (wonder > 0.3) {
    ctx.ellipse(0, 16, 4, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#78281F';
    ctx.fill();
  } else {
    ctx.arc(0, 14, 7, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = SHVETAKETU_SKIN.deepShadow;
    ctx.lineWidth = 2.0;
    ctx.stroke();
  }

  ctx.restore(); // Head
  ctx.restore(); // Shvetaketu
}
