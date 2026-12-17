/**
 * hanuman.ts - Complete code-rendered vector rig for Hanuman
 * Follows approved code-only 2.5D illustration standard.
 * 100% Canvas2D procedural geometry, gradients, and Bézier curves.
 */

import { HANUMAN_SKIN } from '../../illustration/daily_materials';
import { GOLD_METALLIC, SILK_PITAMBARA } from '../../illustration/materials';
import { drawGroundContactShadow } from '../../illustration/lighting';

export interface HanumanPoseParams {
  x: number;
  y: number;
  scale?: number;
  headPan?: number;
  headTilt?: number;
  eyesOpen?: number;
  determination?: number;
  breath?: number;
  powerStance?: number; // 0: sitting/contemplative, 1: rising heroic stance
  tailCurl?: number;
  auraIntensity?: number;
  showFloorShadow?: boolean;
}

export function drawHanuman(ctx: CanvasRenderingContext2D, params: HanumanPoseParams): void {
  const {
    x,
    y,
    scale = 1.0,
    headPan = 0.0,
    headTilt = 0.0,
    eyesOpen = 1.0,
    determination = 0.0,
    breath = 0.5,
    powerStance = 0.0,
    tailCurl = 0.5,
    auraIntensity = 0.0,
    showFloorShadow = true,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // 1. Divine Aura (when awakened)
  if (auraIntensity > 0.05) {
    const auraGrad = ctx.createRadialGradient(0, -220, 40, 0, -220, 380);
    auraGrad.addColorStop(0.0, `rgba(255, 230, 120, ${auraIntensity * 0.5})`);
    auraGrad.addColorStop(0.4, `rgba(243, 156, 18, ${auraIntensity * 0.3})`);
    auraGrad.addColorStop(1.0, 'rgba(214, 137, 16, 0.0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, -220, 380, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Ground Contact Shadow
  if (showFloorShadow) {
    drawGroundContactShadow(ctx, 0, 0, 140 + powerStance * 30, 30);
  }

  // 3. Articulated Vanara Tail (behind body)
  ctx.save();
  ctx.beginPath();
  const tailBaseX = -25;
  const tailBaseY = -120;
  const tMidX = -120 - tailCurl * 40;
  const tMidY = -220 - tailCurl * 60;
  const tTopX = -60 + tailCurl * 50;
  const tTopY = -340 - (1.0 - tailCurl) * 40;
  const tTipX = -10 + tailCurl * 40;
  const tTipY = -310;

  ctx.moveTo(tailBaseX, tailBaseY);
  ctx.bezierCurveTo(tMidX, tMidY, tTopX, tTopY, tTipX, tTipY);
  ctx.strokeStyle = HANUMAN_SKIN.base;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Tail tuft
  ctx.beginPath();
  ctx.arc(tTipX, tTipY, 12, 0, Math.PI * 2);
  ctx.fillStyle = HANUMAN_SKIN.highlight;
  ctx.fill();
  ctx.restore();

  // 4. Legs and Saffron Dhoti
  const breathOff = Math.sin(breath * Math.PI * 2) * 4;
  const hipY = -110 + (1.0 - powerStance) * 25 + breathOff;

  // Dhoti
  const dhotiGrad = ctx.createLinearGradient(0, hipY, 0, 0);
  dhotiGrad.addColorStop(0.0, SILK_PITAMBARA.goldenAmber);
  dhotiGrad.addColorStop(0.5, SILK_PITAMBARA.brightYellow);
  dhotiGrad.addColorStop(1.0, SILK_PITAMBARA.deepOchre);

  ctx.fillStyle = dhotiGrad;
  ctx.beginPath();
  ctx.moveTo(-50 - powerStance * 20, hipY);
  ctx.quadraticCurveTo(-60, hipY + 60, -45 - powerStance * 25, 0);
  ctx.lineTo(-10, 0);
  ctx.quadraticCurveTo(0, hipY + 50, 10, 0);
  ctx.lineTo(45 + powerStance * 25, 0);
  ctx.quadraticCurveTo(60, hipY + 60, 50 + powerStance * 20, hipY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = SILK_PITAMBARA.creaseShadow;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Golden Waistband (Kamarbandh)
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fillRect(-52 - powerStance * 18, hipY - 6, 104 + powerStance * 36, 12);
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-52 - powerStance * 18, hipY - 6, 104 + powerStance * 36, 12);

  // 5. Athletic Torso & Chest
  const chestY = hipY - 110;
  const torsoGrad = ctx.createLinearGradient(-40, chestY, 40, hipY);
  torsoGrad.addColorStop(0.0, HANUMAN_SKIN.highlight);
  torsoGrad.addColorStop(0.4, HANUMAN_SKIN.base);
  torsoGrad.addColorStop(1.0, HANUMAN_SKIN.shadow);

  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  const shoulderW = 68 + powerStance * 14;
  ctx.moveTo(-shoulderW, chestY);
  ctx.quadraticCurveTo(-30, chestY - 10, 0, chestY - 6);
  ctx.quadraticCurveTo(30, chestY - 10, shoulderW, chestY);
  ctx.quadraticCurveTo(shoulderW - 10, hipY - 20, 36, hipY);
  ctx.lineTo(-36, hipY);
  ctx.quadraticCurveTo(-shoulderW + 10, hipY - 20, -shoulderW, chestY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = HANUMAN_SKIN.deepShadow;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Pectoral and muscular definition
  ctx.beginPath();
  ctx.arc(-22, chestY + 38, 22, 0.1, Math.PI * 0.9);
  ctx.arc(22, chestY + 38, 22, 0.1, Math.PI * 0.9);
  ctx.strokeStyle = HANUMAN_SKIN.shadow;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Sacred Thread (Yajnopavita)
  ctx.beginPath();
  ctx.moveTo(-shoulderW + 16, chestY + 4);
  ctx.quadraticCurveTo(0, chestY + 60, 34, hipY);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // 6. Muscular Arms (folded or rising with power)
  const armRaise = powerStance; // 0 = resting, 1 = powerful fists
  // Left arm
  ctx.save();
  ctx.translate(-shoulderW + 6, chestY + 12);
  ctx.rotate(-0.15 - armRaise * 0.45);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(-14, 45, 18, 42, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Hand/Fist
  ctx.beginPath();
  ctx.arc(-18, 92, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Right arm
  ctx.save();
  ctx.translate(shoulderW - 6, chestY + 12);
  ctx.rotate(0.15 + armRaise * 0.45);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.ellipse(14, 45, 18, 42, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Hand/Fist
  ctx.beginPath();
  ctx.arc(18, 92, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 7. Head, Face & Iconography
  const headY = chestY - 48;
  ctx.save();
  ctx.translate(headPan * 12, headY);
  ctx.rotate(headTilt * 0.15);

  // Vanara Head Base
  const headGrad = ctx.createRadialGradient(0, -10, 10, 0, 0, 48);
  headGrad.addColorStop(0.0, HANUMAN_SKIN.highlight);
  headGrad.addColorStop(0.6, HANUMAN_SKIN.base);
  headGrad.addColorStop(1.0, HANUMAN_SKIN.deepShadow);

  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(0, -6, 38, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = HANUMAN_SKIN.deepShadow;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Vanara Muzzle & Jaw (respectful, noble iconography)
  const muzzleGrad = ctx.createLinearGradient(0, 4, 0, 32);
  muzzleGrad.addColorStop(0.0, '#FFE8A3');
  muzzleGrad.addColorStop(1.0, '#D68910');
  ctx.fillStyle = muzzleGrad;
  ctx.beginPath();
  ctx.ellipse(0, 16, 26, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = HANUMAN_SKIN.shadow;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Gentle, resolute mouth line
  ctx.beginPath();
  ctx.moveTo(-12, 18);
  ctx.quadraticCurveTo(0, 18 + determination * 2, 12, 18);
  ctx.strokeStyle = HANUMAN_SKIN.deepShadow;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Vanara Nose
  ctx.beginPath();
  ctx.moveTo(-5, 6);
  ctx.lineTo(0, 4);
  ctx.lineTo(5, 6);
  ctx.strokeStyle = HANUMAN_SKIN.deepShadow;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Noble, Devout Eyes
  const eyeWidth = 14;
  const eyeHeight = 9 * eyesOpen;
  const drawEye = (ex: number) => {
    ctx.save();
    ctx.translate(ex, -6);
    // Sclera
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.ellipse(0, 0, eyeWidth, eyeHeight, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = HANUMAN_SKIN.deepShadow;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Iris & Pupil (amber-brown with golden spark)
    if (eyesOpen > 0.2) {
      ctx.fillStyle = '#5A2D0C';
      ctx.beginPath();
      ctx.arc(determination * 2, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      // Catchlight
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(determination * 2 - 2, -2, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    // Brow
    ctx.beginPath();
    ctx.moveTo(-eyeWidth - 2, -eyeHeight - 4);
    ctx.quadraticCurveTo(0, -eyeHeight - 8 - determination * 4, eyeWidth + 2, -eyeHeight - 4);
    ctx.strokeStyle = HANUMAN_SKIN.deepShadow;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
  };

  drawEye(-18);
  drawEye(18);

  // Golden Kundalas (Earrings)
  const drawEarring = (earX: number) => {
    ctx.beginPath();
    ctx.arc(earX, 10, 9, 0, Math.PI * 2);
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };
  drawEarring(-38);
  drawEarring(38);

  // Golden Tilak on Forehead
  ctx.fillStyle = '#E74C3C';
  ctx.beginPath();
  ctx.ellipse(0, -20, 3.5, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // Head
  ctx.restore(); // Character
}
