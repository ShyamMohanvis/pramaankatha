/**
 * jambavan.ts - Code-rendered vector rig for Jambavan (Wise Elder Bear-King)
 * 100% Canvas2D procedural geometry, gradients, and Bézier curves.
 */

import { JAMBAVAN_FUR } from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';

export interface JambavanPoseParams {
  x: number;
  y: number;
  scale?: number;
  headTilt?: number;
  speechGesture?: number; // 0 = resting, 1 = raised palm addressing Hanuman
  breath?: number;
}

export function drawJambavan(ctx: CanvasRenderingContext2D, params: JambavanPoseParams): void {
  const {
    x,
    y,
    scale = 1.0,
    headTilt = 0.0,
    speechGesture = 0.5,
    breath = 0.5,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Ground shadow
  drawGroundContactShadow(ctx, 0, 0, 150, 32);

  const breathOff = Math.sin(breath * Math.PI * 2) * 3;
  const hipY = -120 + breathOff;

  // 1. Heavy Elder Robe / Shawl
  const robeGrad = ctx.createLinearGradient(0, hipY, 0, 0);
  robeGrad.addColorStop(0.0, '#1C2833');
  robeGrad.addColorStop(0.7, '#2C3E50');
  robeGrad.addColorStop(1.0, '#17202A');

  ctx.fillStyle = robeGrad;
  ctx.beginPath();
  ctx.moveTo(-55, hipY);
  ctx.quadraticCurveTo(-65, hipY + 60, -50, 0);
  ctx.lineTo(50, 0);
  ctx.quadraticCurveTo(65, hipY + 60, 55, hipY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0B1015';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // 2. Broad Elder Torso (Dignified posture)
  const chestY = hipY - 100;
  const torsoGrad = ctx.createRadialGradient(0, chestY + 30, 20, 0, chestY + 30, 90);
  torsoGrad.addColorStop(0.0, JAMBAVAN_FUR.highlight);
  torsoGrad.addColorStop(0.5, JAMBAVAN_FUR.base);
  torsoGrad.addColorStop(1.0, JAMBAVAN_FUR.deepShadow);

  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(0, chestY + 35, 62, 70, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = JAMBAVAN_FUR.inkOutline;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Dark Sage Shawl draped over shoulder
  ctx.fillStyle = '#4A235A'; // Deep regal ascetic purple/ochre drape
  ctx.beginPath();
  ctx.moveTo(-60, chestY + 10);
  ctx.quadraticCurveTo(0, chestY + 40, 50, hipY);
  ctx.lineTo(25, hipY);
  ctx.quadraticCurveTo(-15, chestY + 60, -50, chestY + 30);
  ctx.closePath();
  ctx.fill();

  // 3. Right Arm: Gesture of Wisdom / Encouragement
  ctx.save();
  ctx.translate(52, chestY + 20);
  ctx.rotate(-0.3 - speechGesture * 0.4);
  // Upper arm
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(15, 30, 16, 36, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Forearm & Raised Palm
  ctx.translate(22, 58);
  ctx.rotate(-0.4 - speechGesture * 0.3);
  ctx.beginPath();
  ctx.ellipse(10, 24, 14, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Open elder palm facing forward
  ctx.beginPath();
  ctx.ellipse(12, 52, 14, 18, 0.1, 0, Math.PI * 2);
  ctx.fillStyle = '#34495E';
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 4. Head & Face (Wise Bear-King)
  const headY = chestY - 45;
  ctx.save();
  ctx.translate(0, headY);
  ctx.rotate(headTilt);

  // Bear Head Base
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 42, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bear Ears
  const drawEar = (ex: number) => {
    ctx.beginPath();
    ctx.arc(ex, -38, 14, 0, Math.PI * 2);
    ctx.fillStyle = JAMBAVAN_FUR.base;
    ctx.fill();
    ctx.strokeStyle = JAMBAVAN_FUR.deepShadow;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Inner ear
    ctx.beginPath();
    ctx.arc(ex, -38, 8, 0, Math.PI * 2);
    ctx.fillStyle = JAMBAVAN_FUR.highlight;
    ctx.fill();
  };
  drawEar(-32);
  drawEar(32);

  // Silvery Muzzle & Elder Beard
  const muzzleGrad = ctx.createLinearGradient(0, 5, 0, 40);
  muzzleGrad.addColorStop(0.0, '#7F8C8D');
  muzzleGrad.addColorStop(0.6, '#BDC3C7');
  muzzleGrad.addColorStop(1.0, '#ECF0F1');

  ctx.fillStyle = muzzleGrad;
  ctx.beginPath();
  ctx.ellipse(0, 18, 26, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2C3E50';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Bear Nose
  ctx.fillStyle = '#0E141B';
  ctx.beginPath();
  ctx.ellipse(0, 10, 10, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wise Observant Eyes
  const drawEye = (ex: number) => {
    ctx.fillStyle = '#F4D03F'; // Golden wise gaze
    ctx.beginPath();
    ctx.ellipse(ex, -4, 8, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0B1015';
    ctx.beginPath();
    ctx.arc(ex + 1, -4, 3.5, 0, Math.PI * 2);
    ctx.fill();
    // Silvery wise brow
    ctx.beginPath();
    ctx.moveTo(ex - 10, -12);
    ctx.lineTo(ex + 10, -10);
    ctx.strokeStyle = '#ECF0F1';
    ctx.lineWidth = 3;
    ctx.stroke();
  };
  drawEye(-16);
  drawEye(16);

  ctx.restore(); // Head
  ctx.restore(); // Jambavan
}
