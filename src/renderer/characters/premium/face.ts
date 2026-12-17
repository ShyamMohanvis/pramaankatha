/**
 * face.ts - Shared Premium Facial Architecture
 * High-detail anatomical faces: dual-eyelid lotus/devout eyes, iris gradients,
 * catchlights, sculpted noses, expressive lips, ears with kundalas, and elder/vanara variants.
 * 100% executable TypeScript Canvas code. Zero raster dependencies.
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  GOLD_METALLIC,
  KRISHNA_SKIN,
  SkinShading,
} from '../../illustration/materials';
import { drawTaperedStroke } from '../../illustration/paths';

export interface PremiumFaceOptions {
  pan?: number;        // -1.0 to 1.0 (head turn)
  tilt?: number;       // radians (head angle)
  smile?: number;      // -0.5 to 1.0 (expression: negative = grim/determined, positive = warm smile)
  blink?: number;      // 0.0 (open) to 1.0 (closed)
  gazeX?: number;      // -1.0 to 1.0 (eye focus direction X)
  gazeY?: number;      // -1.0 to 1.0 (eye focus direction Y)
  browRaise?: number;  // -0.5 (furrowed/resolute) to 1.0 (raised/inquisitive)
  speechOpen?: number; // 0.0 to 1.0 (mouth open for dialogue)
  skin?: SkinShading;
  eyeColor?: 'lotus_brown' | 'amber_gold' | 'wise_charcoal';
}

/**
 * Draws a high-detail eye with sclera, eyelid shadow, 4-stop iris gradient,
 * primary/secondary specular catchlights, winged eyeliner, and eyelid crease.
 */
export function drawDetailedEye(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  options: {
    isRight: boolean;
    blink?: number;
    gazeX?: number;
    gazeY?: number;
    eyeWidth?: number;
    eyeHeight?: number;
    eyeColor?: 'lotus_brown' | 'amber_gold' | 'wise_charcoal';
    skin?: SkinShading;
  }
): void {
  const {
    isRight,
    blink = 0,
    gazeX = 0,
    gazeY = 0,
    eyeWidth = 13,
    eyeHeight = 6.8,
    eyeColor = 'lotus_brown',
    skin = KRISHNA_SKIN,
  } = options;

  ctx.save();
  ctx.translate(centerX, centerY);

  // Mirror across the nose: local +X points toward the outer temple, local -X toward the nose
  if (!isRight) {
    ctx.scale(-1, 1);
  }

  const localGazeX = isRight ? gazeX : -gazeX;
  const localGazeY = gazeY;
  const effH = Math.max(0.6, eyeHeight * (1 - blink));

  // Closed eye line
  if (effH <= 0.9) {
    ctx.beginPath();
    ctx.moveTo(-eyeWidth, 0);
    ctx.bezierCurveTo(-eyeWidth * 0.4, 1.8, eyeWidth * 0.4, 1.8, eyeWidth + 2, -0.6);
    ctx.strokeStyle = '#0F1422';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
    return;
  }

  // 1. Sclera (Natural warm ivory off-white, classical Indian Kamal Nayan)
  ctx.beginPath();
  ctx.moveTo(-eyeWidth, 0); // Inner corner (nose)
  ctx.bezierCurveTo(-eyeWidth * 0.42, -effH * 1.05, eyeWidth * 0.42, -effH * 1.05, eyeWidth, -0.2); // Outer corner (temple)
  ctx.bezierCurveTo(eyeWidth * 0.42, effH * 0.65, -eyeWidth * 0.42, effH * 0.65, -eyeWidth, 0);
  ctx.closePath();
  ctx.fillStyle = '#FBFBF5';
  ctx.fill();

  // 2. Sclera Eyelid Ambient Shadow
  ctx.save();
  ctx.clip();
  ctx.beginPath();
  ctx.rect(-eyeWidth - 2, -effH * 1.5, (eyeWidth + 4) * 2, effH * 0.75);
  ctx.fillStyle = 'rgba(25, 35, 50, 0.20)';
  ctx.fill();

  // 3. Iris & Pupil (Well-proportioned ~60% height coverage, Shri Krishna benchmark)
  const irisX = Math.max(-eyeWidth * 0.28, Math.min(eyeWidth * 0.28, localGazeX * (eyeWidth * 0.28)));
  const irisY = Math.max(-effH * 0.20, Math.min(effH * 0.20, localGazeY * (effH * 0.20)));
  const irisR = eyeWidth * 0.45; // ~5.8px to 6.5px natural proportion

  const irisGrad = ctx.createRadialGradient(irisX - 0.6, irisY - 0.6, 0.8, irisX, irisY, irisR);
  if (eyeColor === 'amber_gold') {
    // Hanuman: Devout golden-amber divine spark
    irisGrad.addColorStop(0.0, '#F39C12');
    irisGrad.addColorStop(0.45, '#D68910');
    irisGrad.addColorStop(0.85, '#7E5109');
    irisGrad.addColorStop(1.0, '#3E2723');
  } else if (eyeColor === 'wise_charcoal') {
    // Sage/Elder: Deep wise contemplative charcoal
    irisGrad.addColorStop(0.0, '#78909C');
    irisGrad.addColorStop(0.45, '#455A64');
    irisGrad.addColorStop(0.85, '#263238');
    irisGrad.addColorStop(1.0, '#102027');
  } else {
    // Classical Kamal Nayan: Warm deep obsidian lotus brown
    irisGrad.addColorStop(0.0, '#6D4C41');
    irisGrad.addColorStop(0.45, '#4E342E');
    irisGrad.addColorStop(0.85, '#2D1B15');
    irisGrad.addColorStop(1.0, '#150A06');
  }

  ctx.beginPath();
  ctx.arc(irisX, irisY, irisR, 0, Math.PI * 2);
  ctx.fillStyle = irisGrad;
  ctx.fill();

  // Pupil
  const pupilR = irisR * 0.45;
  ctx.beginPath();
  ctx.arc(irisX, irisY, pupilR, 0, Math.PI * 2);
  ctx.fillStyle = '#08080C';
  ctx.fill();

  // Primary Crisp Specular Catchlight (Consistent directional light in world space)
  const catchDir = isRight ? -1 : 1;
  ctx.beginPath();
  ctx.arc(irisX + catchDir * irisR * 0.32, irisY - irisR * 0.32, irisR * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  // Secondary Soft Specular Catchlight
  ctx.beginPath();
  ctx.arc(irisX - catchDir * irisR * 0.26, irisY + irisR * 0.26, irisR * 0.14, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.fill();

  ctx.restore(); // Unclip sclera

  // 4. Lash Line with Graceful Winged Eyeliner (Towards Temple)
  ctx.beginPath();
  ctx.moveTo(-eyeWidth - 0.5, 0);
  ctx.bezierCurveTo(-eyeWidth * 0.42, -effH * 1.05, eyeWidth * 0.42, -effH * 1.05, eyeWidth, -0.2);
  ctx.bezierCurveTo(eyeWidth + 1.8, -0.8, eyeWidth + 3.0, -1.6, eyeWidth + 4.2, -2.2);
  ctx.strokeStyle = '#0F1422';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // 5. Soft Lower Eyelid Outline
  ctx.beginPath();
  ctx.moveTo(-eyeWidth * 0.65, 0.4);
  ctx.bezierCurveTo(-eyeWidth * 0.25, effH * 0.55, eyeWidth * 0.25, effH * 0.55, eyeWidth * 0.65, 0.2);
  ctx.strokeStyle = `${skin.shadow}44`;
  ctx.lineWidth = 0.6;
  ctx.stroke();

  // 6. Double Eyelid Crease
  ctx.beginPath();
  ctx.moveTo(-eyeWidth * 0.65, -effH * 1.25);
  ctx.bezierCurveTo(-eyeWidth * 0.2, -effH * 1.48, eyeWidth * 0.25, -effH * 1.48, eyeWidth * 0.65, -effH * 1.20);
  ctx.strokeStyle = `${skin.deepShadow}33`;
  ctx.lineWidth = 0.7;
  ctx.stroke();

  // 7. Tear Duct at Inner Corner (Towards Nose)
  ctx.beginPath();
  ctx.arc(-eyeWidth - 0.4, 0, 0.9, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(225, 115, 145, 0.45)';
  ctx.fill();

  ctx.restore();
}

/**
 * Draws a sculpted 3D Indian aquiline nose with bridge highlight, lateral shading, and delicate alar contours.
 * Completely free of harsh dark nostril dots.
 */
export function drawSculptedNose(
  ctx: CanvasRenderingContext2D,
  noseX: number,
  noseTopY: number,
  noseTipY: number,
  options: {
    pan?: number;
    skin?: SkinShading;
    width?: number;
  } = {}
): void {
  const { pan = 0, skin = KRISHNA_SKIN, width = 14 } = options;

  ctx.save();
  ctx.translate(noseX, 0);

  // 1. Bridge Highlight Ridge (Tapered specular highlight down the nasal bone)
  ctx.beginPath();
  ctx.moveTo(pan * 2, noseTopY);
  ctx.bezierCurveTo(pan * 2.2, (noseTopY + noseTipY) * 0.5, pan * 1.8, noseTipY - 4, pan * 1.2, noseTipY - 2);
  ctx.strokeStyle = skin.highlight;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 2. Lateral Sidewall Shadow (Ambient occlusion on side away from key light)
  ctx.beginPath();
  ctx.moveTo(pan * 2 - 3, noseTopY + 4);
  ctx.bezierCurveTo(pan * 2.2 - 4, (noseTopY + noseTipY) * 0.5, -5, noseTipY - 4, -3, noseTipY + 1);
  ctx.strokeStyle = `${skin.shadow}40`;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // 3. Nose Tip & Alar Wing Contours (Graceful curves, ZERO dark shotgun dots!)
  // Soft ambient under-tip shadow
  ctx.beginPath();
  ctx.ellipse(pan * 1.5, noseTipY + 2, width * 0.38, 2.8, 0, 0, Math.PI);
  ctx.fillStyle = `${skin.shadow}55`;
  ctx.fill();

  // Soft nose tip highlight bulb
  ctx.beginPath();
  ctx.arc(pan * 1.5, noseTipY - 1, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = `${skin.highlight}66`;
  ctx.fill();

  // Delicate alar wing curves (nostril flares)
  const drawAlarWing = (isRight: boolean) => {
    const dir = isRight ? 1 : -1;
    const ax = dir * (width * 0.35) + pan * 1.5;
    ctx.beginPath();
    ctx.moveTo(ax, noseTipY - 1);
    ctx.quadraticCurveTo(ax + dir * 2.5, noseTipY + 2, ax - dir * 1.5, noseTipY + 3.2);
    ctx.strokeStyle = `${skin.deepShadow}66`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  };
  drawAlarWing(false);
  drawAlarWing(true);

  ctx.restore();
}

/**
 * Draws expressive 3D lips with cupid's bow, volumetric lower lip, and speech morphing
 */
export function drawSculptedMouth(
  ctx: CanvasRenderingContext2D,
  mouthX: number,
  mouthY: number,
  options: {
    smile?: number;
    speechOpen?: number;
    determination?: number;
    width?: number;
    pan?: number;
    lipPalette?: {
      upperTop: string;
      upperBottom: string;
      lowerTop: string;
      lowerBottom: string;
    };
  } = {}
): void {
  const {
    smile = 0.3,
    speechOpen = 0,
    determination = 0,
    width = 16,
    pan = 0,
    lipPalette = {
      upperTop: '#C24A5C',
      upperBottom: '#982A3A',
      lowerTop: '#E87586',
      lowerBottom: '#A32839',
    },
  } = options;

  ctx.save();
  ctx.translate(mouthX, mouthY);

  const lipW = width;
  const smileLift = smile * 4.2 - determination * 2.0;
  const openH = speechOpen * 6.0;

  // 1. Upper Lip (Cupid's Bow)
  ctx.beginPath();
  ctx.moveTo(-lipW, -smileLift);
  ctx.bezierCurveTo(-lipW * 0.5, -3 - smileLift * 0.5, -3, -4.2, 0, -2.5);
  ctx.bezierCurveTo(3, -4.2, lipW * 0.5, -3 - smileLift * 0.5, lipW, -smileLift);
  ctx.bezierCurveTo(lipW * 0.5, -openH * 0.3, -lipW * 0.5, -openH * 0.3, -lipW, -smileLift);
  ctx.closePath();

  const upperGrad = ctx.createLinearGradient(0, -4, 0, 0);
  upperGrad.addColorStop(0.0, lipPalette.upperTop);
  upperGrad.addColorStop(1.0, lipPalette.upperBottom);
  ctx.fillStyle = upperGrad;
  ctx.fill();

  // 2. Oral Cavity / Teeth (if speaking)
  if (openH > 1.0) {
    ctx.beginPath();
    ctx.moveTo(-lipW * 0.7, -smileLift * 0.5);
    ctx.quadraticCurveTo(0, openH, lipW * 0.7, -smileLift * 0.5);
    ctx.closePath();
    ctx.fillStyle = '#2A080C';
    ctx.fill();

    // Upper Teeth hint
    ctx.beginPath();
    ctx.rect(-lipW * 0.45, -smileLift * 0.5, lipW * 0.9, openH * 0.45);
    ctx.fillStyle = '#F5F5FA';
    ctx.fill();
  }

  // 3. Lower Lip with Volumetric Curvature
  ctx.beginPath();
  ctx.moveTo(-lipW * 0.85, -smileLift * 0.6 + openH * 0.3);
  ctx.bezierCurveTo(-lipW * 0.45, 1 + openH, lipW * 0.45, 1 + openH, lipW * 0.85, -smileLift * 0.6 + openH * 0.3);
  ctx.bezierCurveTo(lipW * 0.5, 7 + smile * 1.5 + openH, -lipW * 0.5, 7 + smile * 1.5 + openH, -lipW * 0.85, -smileLift * 0.6 + openH * 0.3);
  ctx.closePath();

  const lowerGrad = ctx.createLinearGradient(0, openH * 0.3, 0, 8 + openH);
  lowerGrad.addColorStop(0.0, lipPalette.lowerTop);
  lowerGrad.addColorStop(0.5, lipPalette.upperTop);
  lowerGrad.addColorStop(1.0, lipPalette.lowerBottom);
  ctx.fillStyle = lowerGrad;
  ctx.fill();

  // Lower lip soft warmth highlight
  ctx.beginPath();
  ctx.ellipse(0, 3.2 + openH * 0.5, 3.5, 1.2, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.fill();

  // Corner mouth shadows
  ctx.beginPath();
  ctx.moveTo(-lipW, -smileLift);
  ctx.bezierCurveTo(-lipW * 0.4, 0, lipW * 0.4, 0, lipW, -smileLift);
  ctx.strokeStyle = '#5B121C';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws sculpted ears with Makara/Gold Kundalas
 */
export function drawSculptedEar(
  ctx: CanvasRenderingContext2D,
  earX: number,
  earY: number,
  options: {
    isRight?: boolean;
    skin?: SkinShading;
    kundalaType?: 'none' | 'krishna_makara' | 'hanuman_gold_round' | 'sage_ear';
  } = {}
): void {
  const { isRight, skin = KRISHNA_SKIN, kundalaType = 'hanuman_gold_round' } = options;

  ctx.save();
  ctx.translate(earX, earY);

  const dir = isRight ? 1 : -1;

  // Outer Helix & Lobule
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(dir * 14, -14, dir * 15, 12, dir * 5, 20);
  ctx.bezierCurveTo(dir * 2, 22, 0, 20, 0, 16);
  ctx.closePath();
  ctx.fillStyle = skin.base;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Antihelix & Concha Shadow
  ctx.beginPath();
  ctx.arc(dir * 4, -2, 5, 0, Math.PI * 2);
  ctx.fillStyle = skin.shadow;
  ctx.fill();

  // Kundala Ornaments
  if (kundalaType === 'hanuman_gold_round') {
    // Hanuman's sacred sun-radiant gold earrings
    ctx.translate(dir * 4, 18);
    ctx.beginPath();
    ctx.arc(0, 6, 8, 0, Math.PI * 2);
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Inner ruby stud
    ctx.beginPath();
    ctx.arc(0, 6, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();

  } else if (kundalaType === 'krishna_makara') {
    ctx.translate(dir * 4, 18);
    ctx.beginPath();
    ctx.arc(0, 6, 7, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 2.0;
    ctx.stroke();
    // Ruby droplet
    ctx.beginPath();
    ctx.ellipse(0, 15, 4, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draws elder beard and moustache with layered directional strands (Jambavan / Uddalaka)
 */
export function drawLayeredBeard(
  ctx: CanvasRenderingContext2D,
  mouthX: number,
  mouthY: number,
  options: {
    length?: number;
    width?: number;
    color?: 'silver_white' | 'weathered_grey';
    pan?: number;
    sway?: number;
    style?: string;
  } = {}
): void {
  const { length = 90, width = 65, color = 'silver_white', pan = 0 } = options;

  ctx.save();
  ctx.translate(mouthX, mouthY);

  const baseColor = color === 'silver_white' ? '#D5DBDB' : '#7F8C8D';
  const highlightColor = '#FFFFFF';
  const shadowColor = color === 'silver_white' ? '#95A5A6' : '#34495E';

  // 1. Moustache sweeping outward over upper lip
  ctx.beginPath();
  ctx.moveTo(pan * 4, -4);
  ctx.bezierCurveTo(-width * 0.35, -2, -width * 0.65, 12, -width * 0.55, 24);
  ctx.bezierCurveTo(-width * 0.35, 18, -10, 6, pan * 4, 4);
  ctx.bezierCurveTo(10, 6, width * 0.35, 18, width * 0.55, 24);
  ctx.bezierCurveTo(width * 0.65, 12, width * 0.35, -2, pan * 4, -4);
  ctx.fillStyle = baseColor;
  ctx.fill();
  ctx.strokeStyle = shadowColor;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 2. Cascading Flowing Beard Body
  ctx.beginPath();
  ctx.moveTo(-width * 0.45, 6);
  ctx.bezierCurveTo(-width * 0.7, 35, -width * 0.6, length * 0.6, -width * 0.25 + pan * 8, length);
  ctx.bezierCurveTo(pan * 8, length + 15, width * 0.25 + pan * 8, length, width * 0.25 + pan * 8, length);
  ctx.bezierCurveTo(width * 0.6, length * 0.6, width * 0.7, 35, width * 0.45, 6);
  ctx.closePath();

  const beardGrad = ctx.createLinearGradient(0, 0, 0, length);
  beardGrad.addColorStop(0.0, shadowColor);
  beardGrad.addColorStop(0.5, baseColor);
  beardGrad.addColorStop(1.0, highlightColor);
  ctx.fillStyle = beardGrad;
  ctx.fill();
  ctx.strokeStyle = shadowColor;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Directional flowing hair locks
  for (let i = -3; i <= 3; i++) {
    const xOffset = i * 8 + pan * 5;
    ctx.beginPath();
    ctx.moveTo(xOffset * 0.7, 10);
    ctx.bezierCurveTo(xOffset * 1.1, length * 0.45, xOffset * 0.9, length * 0.75, xOffset * 0.5, length - 4);
    ctx.strokeStyle = i % 2 === 0 ? highlightColor : shadowColor;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  ctx.restore();
}
