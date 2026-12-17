/**
 * yudhishthira.ts - Code-rendered vector rig for Dharmaraja Yudhishthira
 * 100% Canvas2D procedural geometry, gradients, and Bézier curves.
 */

import { YUDHISHTHIRA_SKIN } from '../../illustration/daily_materials';
import { GOLD_METALLIC } from '../../illustration/materials';
import { drawGroundContactShadow } from '../../illustration/lighting';

export interface YudhishthiraPoseParams {
  x: number;
  y: number;
  scale?: number;
  headPan?: number;
  headTilt?: number;
  speechGesture?: number; // 0: listening, 1: choosing Nakula with right hand extended
  breath?: number;
}

export function drawYudhishthira(ctx: CanvasRenderingContext2D, params: YudhishthiraPoseParams): void {
  const {
    x,
    y,
    scale = 1.0,
    headPan = 0.0,
    headTilt = 0.0,
    speechGesture = 0.0,
    breath = 0.5,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  drawGroundContactShadow(ctx, 0, 0, 130, 28);

  const breathOff = Math.sin(breath * Math.PI * 2) * 3;
  const hipY = -120 + breathOff;

  // 1. Royal Silk Dhoti (Dharmic Ochre/Cream)
  const dhotiGrad = ctx.createLinearGradient(0, hipY, 0, 0);
  dhotiGrad.addColorStop(0.0, '#E59866');
  dhotiGrad.addColorStop(0.6, '#D35400');
  dhotiGrad.addColorStop(1.0, '#7E2802');

  ctx.fillStyle = dhotiGrad;
  ctx.beginPath();
  ctx.moveTo(-45, hipY);
  ctx.quadraticCurveTo(-55, hipY + 60, -38, 0);
  ctx.lineTo(38, 0);
  ctx.quadraticCurveTo(55, hipY + 60, 45, hipY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#511E02';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Golden waist girdle
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fillRect(-46, hipY - 6, 92, 12);
  ctx.strokeRect(-46, hipY - 6, 92, 12);

  // 2. Noble Royal Torso
  const chestY = hipY - 110;
  const torsoGrad = ctx.createLinearGradient(-35, chestY, 35, hipY);
  torsoGrad.addColorStop(0.0, YUDHISHTHIRA_SKIN.highlight);
  torsoGrad.addColorStop(0.5, YUDHISHTHIRA_SKIN.base);
  torsoGrad.addColorStop(1.0, YUDHISHTHIRA_SKIN.shadow);

  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.moveTo(-58, chestY);
  ctx.quadraticCurveTo(0, chestY - 8, 58, chestY);
  ctx.quadraticCurveTo(48, hipY - 20, 32, hipY);
  ctx.lineTo(-32, hipY);
  ctx.quadraticCurveTo(-48, hipY - 20, -58, chestY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = YUDHISHTHIRA_SKIN.deepShadow;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Royal Angavastra (Draped over left shoulder)
  ctx.fillStyle = '#C0392B'; // Deep royal crimson
  ctx.beginPath();
  ctx.moveTo(-58, chestY + 6);
  ctx.quadraticCurveTo(-10, chestY + 50, 40, hipY);
  ctx.lineTo(20, hipY);
  ctx.quadraticCurveTo(-20, chestY + 65, -50, chestY + 25);
  ctx.closePath();
  ctx.fill();

  // Sacred Thread
  ctx.beginPath();
  ctx.moveTo(-46, chestY + 8);
  ctx.quadraticCurveTo(0, chestY + 55, 30, hipY);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // 3. Right Arm: Extends hand toward fallen brother / Yaksha
  ctx.save();
  ctx.translate(50, chestY + 12);
  ctx.rotate(-0.2 - speechGesture * 0.5);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(12, 38, 14, 38, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Forearm
  ctx.translate(16, 60);
  ctx.rotate(-0.3 - speechGesture * 0.4);
  ctx.beginPath();
  ctx.ellipse(8, 22, 12, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Dharmic extended palm
  ctx.beginPath();
  ctx.ellipse(10, 48, 12, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 4. Left Hand over heart (Honoring Mother Kunti)
  ctx.save();
  ctx.translate(-50, chestY + 12);
  ctx.rotate(0.35);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(-10, 36, 14, 36, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Hand resting gently over chest
  ctx.translate(-6, 56);
  ctx.rotate(0.5);
  ctx.beginPath();
  ctx.ellipse(18, 10, 14, 18, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 5. Noble Head & Royal Mukut (Crown)
  const headY = chestY - 45;
  ctx.save();
  ctx.translate(headPan * 10, headY);
  ctx.rotate(headTilt);

  // Face
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = YUDHISHTHIRA_SKIN.deepShadow;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Calm Stoic Eyes
  const drawEye = (ex: number) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(ex, -4, 11, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = YUDHISHTHIRA_SKIN.deepShadow;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Iris
    ctx.fillStyle = '#3E2723';
    ctx.beginPath();
    ctx.arc(ex, -4, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Resolute brow
    ctx.beginPath();
    ctx.moveTo(ex - 10, -12);
    ctx.lineTo(ex + 10, -12);
    ctx.strokeStyle = YUDHISHTHIRA_SKIN.deepShadow;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  };
  drawEye(-16);
  drawEye(16);

  // Royal Golden Mukut (Crown)
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.beginPath();
  ctx.moveTo(-36, -24);
  ctx.lineTo(-24, -62);
  ctx.lineTo(0, -78);
  ctx.lineTo(24, -62);
  ctx.lineTo(36, -24);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Central Ruby Gem in Crown
  ctx.fillStyle = '#C0392B';
  ctx.beginPath();
  ctx.arc(0, -50, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // Head
  ctx.restore(); // Yudhishthira
}
