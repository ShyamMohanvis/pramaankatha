/**
 * sculptor.ts - Code-rendered 13th-century stone artisan of Konark
 * 100% Canvas2D procedural geometry, gradients, chisel & mallet animations.
 */

import { SHVETAKETU_SKIN } from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';

export interface SculptorPoseParams {
  x: number;
  y: number;
  scale?: number;
  strikeProgress?: number; // 0 = arm raised, 1 = mallet striking chisel
  breath?: number;
}

export function drawSculptor(ctx: CanvasRenderingContext2D, params: SculptorPoseParams): void {
  const {
    x,
    y,
    scale = 1.0,
    strikeProgress = 0.5,
    breath = 0.5,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  drawGroundContactShadow(ctx, 0, 0, 110, 24);

  const breathOff = Math.sin(breath * Math.PI * 2) * 2;
  const hipY = -100 + breathOff;

  // 1. Artisan Working Dhoti (Tied short / Kachha)
  const dhotiGrad = ctx.createLinearGradient(0, hipY, 0, 0);
  dhotiGrad.addColorStop(0.0, '#BDC3C7');
  dhotiGrad.addColorStop(0.6, '#95A5A6');
  dhotiGrad.addColorStop(1.0, '#566573');

  ctx.fillStyle = dhotiGrad;
  ctx.beginPath();
  ctx.moveTo(-36, hipY);
  ctx.quadraticCurveTo(-42, hipY + 45, -28, 0);
  ctx.lineTo(28, 0);
  ctx.quadraticCurveTo(42, hipY + 45, 36, hipY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2C3E50';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // 2. Muscular Working Torso (Leaning slightly forward into work)
  const chestY = hipY - 90;
  const torsoGrad = ctx.createLinearGradient(-30, chestY, 30, hipY);
  torsoGrad.addColorStop(0.0, SHVETAKETU_SKIN.highlight);
  torsoGrad.addColorStop(0.5, SHVETAKETU_SKIN.base);
  torsoGrad.addColorStop(1.0, SHVETAKETU_SKIN.shadow);

  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.moveTo(-48, chestY);
  ctx.quadraticCurveTo(0, chestY - 4, 48, chestY);
  ctx.quadraticCurveTo(38, hipY - 18, 26, hipY);
  ctx.lineTo(-26, hipY);
  ctx.quadraticCurveTo(-38, hipY - 18, -48, chestY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = SHVETAKETU_SKIN.deepShadow;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // 3. Left Hand: Holding Iron Chisel firmly against stone
  ctx.save();
  ctx.translate(38, chestY + 14);
  ctx.rotate(-0.6);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(8, 28, 11, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Iron Chisel in Hand
  ctx.translate(10, 48);
  ctx.fillStyle = '#2C3E50'; // Iron
  ctx.fillRect(-4, 0, 8, 38);
  ctx.strokeStyle = '#BDC3C7';
  ctx.strokeRect(-4, 0, 8, 38);
  ctx.restore();

  // 4. Right Arm: Swinging Wooden Mallet to strike chisel
  const malletSwing = (1.0 - strikeProgress) * 0.8;
  ctx.save();
  ctx.translate(-42, chestY + 10);
  ctx.rotate(-0.8 + malletSwing); // Raised when 0, strikes when 1
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(-8, 30, 12, 30, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Forearm & Mallet
  ctx.translate(-12, 48);
  ctx.rotate(0.5 + malletSwing * 0.4);
  ctx.beginPath();
  ctx.ellipse(-6, 20, 10, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wooden Mallet Head & Handle
  ctx.fillStyle = '#6E2C00';
  ctx.fillRect(-4, 28, 8, 32); // Handle
  ctx.fillStyle = '#441800';
  ctx.fillRect(-14, 56, 28, 20); // Head
  ctx.strokeStyle = '#271202';
  ctx.strokeRect(-14, 56, 28, 20);
  ctx.restore();

  // Stone dust particles on strike
  if (strikeProgress > 0.8) {
    ctx.fillStyle = 'rgba(249, 231, 159, 0.85)';
    for (let p = 0; p < 8; p++) {
      const px = 50 + Math.sin(p * 2.3) * 24;
      const py = chestY + 40 + Math.cos(p * 1.7) * 20;
      ctx.fillRect(px, py, 2.5, 2.5);
    }
  }

  // 5. Focused Artisan Head
  const headY = chestY - 38;
  ctx.save();
  ctx.translate(0, headY);
  ctx.rotate(0.12); // Tilted intently toward stone

  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = SHVETAKETU_SKIN.deepShadow;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Headband / Cloth Wrap
  ctx.fillStyle = '#C0392B';
  ctx.fillRect(-28, -20, 56, 12);

  // Intense Focused Eye
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(10, -2, 8, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#17202A';
  ctx.beginPath();
  ctx.arc(12, -2, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // Head
  ctx.restore(); // Sculptor
}
