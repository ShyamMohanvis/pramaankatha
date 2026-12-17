/**
 * uddalaka.ts - Code-rendered vector rig for Rishi Uddalaka Aruni
 * 100% Canvas2D procedural geometry, gradients, and Bézier curves.
 */

import { UDDALAKA_SKIN } from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';

export interface UddalakaPoseParams {
  x: number;
  y: number;
  scale?: number;
  teachingGesture?: number; // 0 = resting, 1 = pointing to water bowl
  breath?: number;
}

export function drawUddalaka(ctx: CanvasRenderingContext2D, params: UddalakaPoseParams): void {
  const {
    x,
    y,
    scale = 1.0,
    teachingGesture = 0.5,
    breath = 0.5,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  drawGroundContactShadow(ctx, 0, 0, 140, 28);

  const breathOff = Math.sin(breath * Math.PI * 2) * 3;
  const hipY = -110 + breathOff;

  // 1. Ascetic Cotton Robes (Cross-legged or seated guru posture)
  const robeGrad = ctx.createLinearGradient(0, hipY, 0, 0);
  robeGrad.addColorStop(0.0, '#E59866'); // Ochre ascetic cloth
  robeGrad.addColorStop(0.7, '#D35400');
  robeGrad.addColorStop(1.0, '#78281F');

  ctx.fillStyle = robeGrad;
  ctx.beginPath();
  ctx.ellipse(0, -25, 75, 35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#441800';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // 2. Seated Torso & Rudraksha Mala
  const chestY = hipY - 95;
  const torsoGrad = ctx.createLinearGradient(-35, chestY, 35, hipY);
  torsoGrad.addColorStop(0.0, UDDALAKA_SKIN.highlight);
  torsoGrad.addColorStop(0.5, UDDALAKA_SKIN.base);
  torsoGrad.addColorStop(1.0, UDDALAKA_SKIN.shadow);

  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.moveTo(-50, chestY);
  ctx.quadraticCurveTo(0, chestY - 6, 50, chestY);
  ctx.quadraticCurveTo(42, hipY - 20, 28, hipY);
  ctx.lineTo(-28, hipY);
  ctx.quadraticCurveTo(-42, hipY - 20, -50, chestY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = UDDALAKA_SKIN.deepShadow;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Rudraksha Mala around neck
  ctx.beginPath();
  ctx.ellipse(0, chestY + 28, 26, 32, 0, 0, Math.PI);
  ctx.strokeStyle = '#6E2C00';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // 3. Right Arm: Teaching Mudra (Pointing toward the clay water bowl)
  ctx.save();
  ctx.translate(44, chestY + 14);
  ctx.rotate(-0.2 - teachingGesture * 0.4);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(10, 32, 12, 32, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Forearm & Indicating Finger
  ctx.translate(14, 52);
  ctx.rotate(-0.3 - teachingGesture * 0.35);
  ctx.beginPath();
  ctx.ellipse(8, 20, 10, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Finger pointing downward toward bowl
  ctx.beginPath();
  ctx.moveTo(8, 38);
  ctx.lineTo(16, 54);
  ctx.strokeStyle = UDDALAKA_SKIN.deepShadow;
  ctx.lineWidth = 4.0;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // 4. Venerable Sage Head & Flowing Beard
  const headY = chestY - 42;
  ctx.save();
  ctx.translate(0, headY);

  // Face
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(0, -4, 30, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = UDDALAKA_SKIN.deepShadow;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Flowing Silver-White Beard
  const beardGrad = ctx.createLinearGradient(0, 10, 0, 75);
  beardGrad.addColorStop(0.0, '#BDC3C7');
  beardGrad.addColorStop(0.5, '#ECF0F1');
  beardGrad.addColorStop(1.0, '#FFFFFF');

  ctx.fillStyle = beardGrad;
  ctx.beginPath();
  ctx.moveTo(-24, 8);
  ctx.quadraticCurveTo(-28, 45, 0, 72);
  ctx.quadraticCurveTo(28, 45, 24, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#95A5A6';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Ascetic Jata (Topknot Hair)
  ctx.fillStyle = '#2C3E50';
  ctx.beginPath();
  ctx.ellipse(0, -42, 18, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Serene Eyes
  const drawEye = (ex: number) => {
    ctx.strokeStyle = UDDALAKA_SKIN.deepShadow;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(ex, -6, 8, 0.2, Math.PI - 0.2);
    ctx.stroke();
  };
  drawEye(-14);
  drawEye(14);

  // Sacred Bhasma / Chandan Tripundra on Forehead
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-14, -20);
  ctx.lineTo(14, -20);
  ctx.moveTo(-16, -24);
  ctx.lineTo(16, -24);
  ctx.stroke();

  ctx.restore(); // Head
  ctx.restore(); // Uddalaka
}
