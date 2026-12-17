/**
 * surya_vision.ts - Procedural Vector Rig for Surya Deva (Solar Warning Vision)
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 *
 * Visual characteristics:
 * - Radiant solar deity: golden body, magnificent sunburst aura, divine Kirita crown
 * - Fatherly warning hand gesture cautioning Karna before the trial
 * - Lotus eyes (Kamala Nayana) with solar pupils and radiant specular highlights
 * - Articulated deltoid joints and 5-finger palm gesture
 */

import {
  createGoldGradient,
  createRadialSkinGradient,
  createSkinGradient,
  GOLD_METALLIC,
} from '../../illustration/materials';
import { INDRA_DIVINE_SKIN } from '../../illustration/daily_materials';
import { drawTaperedStroke } from '../../illustration/paths';

export interface SuryaVisionParams {
  x: number;
  y: number;
  scale?: number;
  radiance?: number; // 0 to 1
  warningGesture?: number; // 0 to 1
  breath?: number;
}

export function drawSuryaVision(ctx: CanvasRenderingContext2D, params: SuryaVisionParams): void {
  const {
    x,
    y,
    scale = 1.0,
    radiance = 0.85,
    warningGesture = 1.0,
    breath = 0.5,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const breathOffset = Math.sin(breath * Math.PI * 2) * 3.0;

  // 1. Monumental Solar Flare Halo & Corona
  const haloR = 150;
  const sunGrad = ctx.createRadialGradient(0, -60, 20, 0, -60, haloR);
  sunGrad.addColorStop(0.0, '#FFFFFF');
  sunGrad.addColorStop(0.25, `rgba(255, 241, 118, ${radiance * 0.9})`);
  sunGrad.addColorStop(0.6, `rgba(243, 156, 18, ${radiance * 0.5})`);
  sunGrad.addColorStop(1.0, 'rgba(211, 84, 0, 0)');

  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(0, -60, haloR, 0, Math.PI * 2);
  ctx.fill();

  // Procedural Rotating Solar Rays
  ctx.strokeStyle = `rgba(255, 245, 157, ${radiance * 0.8})`;
  ctx.lineWidth = 3.5;
  for (let r = 0; r < 16; r++) {
    const angle = (r * Math.PI) / 8 + breath * 0.08;
    const len = r % 2 === 0 ? 140 : 115;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * 60, -60 + Math.sin(angle) * 60);
    ctx.lineTo(Math.cos(angle) * len, -60 + Math.sin(angle) * len);
    ctx.stroke();
  }

  // 2. Torso (Radiant Golden Deva Musculature)
  const chestY = -50 + breathOffset;
  const shoulderW = 75;
  const chestW = 66;

  ctx.save();
  const bodyGrad = ctx.createLinearGradient(-shoulderW, chestY, shoulderW, 60);
  bodyGrad.addColorStop(0.0, GOLD_METALLIC.brightSpecular);
  bodyGrad.addColorStop(0.3, GOLD_METALLIC.paleGold);
  bodyGrad.addColorStop(0.7, GOLD_METALLIC.richGold);
  bodyGrad.addColorStop(1.0, GOLD_METALLIC.deepBronze);

  ctx.beginPath();
  ctx.moveTo(0, chestY + 10);
  ctx.bezierCurveTo(-22, chestY + 10, -shoulderW * 0.65, chestY + 2, -shoulderW, chestY + 6);
  ctx.bezierCurveTo(-shoulderW - 4, chestY + 22, -chestW, chestY + 45, -chestW + 2, chestY + 70);
  ctx.bezierCurveTo(-chestW + 4, 10, -30, 45, -20, 65);
  ctx.lineTo(20, 65);
  ctx.bezierCurveTo(30, 45, chestW - 4, 10, chestW - 2, chestY + 70);
  ctx.bezierCurveTo(chestW, chestY + 45, shoulderW + 4, chestY + 22, shoulderW, chestY + 6);
  ctx.bezierCurveTo(shoulderW * 0.65, chestY + 2, 22, chestY + 10, 0, chestY + 10);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Royal Solar Garland / Breastplate
  ctx.beginPath();
  ctx.arc(0, chestY + 30, 24, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 3.2;
  ctx.stroke();
  ctx.restore();

  // 3. Raised Warning Right Hand (Abhaya / Warning Mudra)
  ctx.save();
  const rightShoulderX = shoulderW - 6;
  const rightShoulderY = chestY + 14;
  const upperLen = 78;
  const foreLen = 70;

  ctx.translate(rightShoulderX, rightShoulderY);

  // Deltoid ball joint
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Upper arm angled up and outward
  ctx.rotate(-1.35);
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.beginPath();
  ctx.roundRect(-10, 0, 20, upperLen, [4, 4, 8, 8]);
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Forearm angled upright
  ctx.translate(0, upperLen);
  ctx.rotate(1.15);
  ctx.beginPath();
  ctx.roundRect(-9, 0, 18, foreLen, [3, 3, 6, 6]);
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Articulated Upright Palm
  ctx.translate(0, foreLen);
  ctx.beginPath();
  ctx.ellipse(0, 8, 9, 11, 0, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // 4 Upright Warning Fingers
  for (let f = 0; f < 4; f++) {
    const fx = (f - 1.5) * 4.2;
    ctx.beginPath();
    ctx.roundRect(fx - 1.8, 12, 3.6, 16, 1.8);
    ctx.fillStyle = GOLD_METALLIC.brightSpecular;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }
  ctx.restore();

  // 4. Neck
  const neckY = chestY - 14;
  ctx.save();
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.beginPath();
  ctx.roundRect(-14, neckY, 28, 22, 3);
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();
  ctx.restore();

  // 5. Divine Head, Kirita Crown & Lotus Eyes
  const headY = neckY - 36;
  ctx.save();
  ctx.translate(0, headY);

  // Solar Kirita Crown
  const crownBaseY = -22;
  const crownGrad = createGoldGradient(ctx, -28, crownBaseY - 50, 28, crownBaseY);
  ctx.fillStyle = crownGrad;
  ctx.beginPath();
  ctx.moveTo(-28, crownBaseY);
  ctx.lineTo(28, crownBaseY);
  ctx.lineTo(22, crownBaseY - 20);
  ctx.lineTo(14, crownBaseY - 38);
  ctx.lineTo(0, crownBaseY - 55); // Central finial
  ctx.lineTo(-14, crownBaseY - 38);
  ctx.lineTo(-22, crownBaseY - 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Head Contour
  const faceGrad = createRadialSkinGradient(ctx, -4, -3, 44, -0.22, -0.22, INDRA_DIVINE_SKIN);
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 36, 0, 0, Math.PI * 2);
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Eyebrows
  drawTaperedStroke(ctx, { x: -22, y: -14 }, { x: -14, y: -18 }, { x: -8, y: -17 }, { x: -3, y: -14 }, 0.8, 2.0, '#3E2723');
  drawTaperedStroke(ctx, { x: 3, y: -14 }, { x: 8, y: -17 }, { x: 14, y: -18 }, { x: 22, y: -14 }, 2.0, 0.8, '#3E2723');

  // Lotus Eyes
  for (const side of [-1, 1]) {
    const ex = side * 13;
    const ey = -6;
    ctx.save();
    ctx.translate(ex, ey);

    // Sclera
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.bezierCurveTo(-5, -6, 5, -6, 10, 0);
    ctx.bezierCurveTo(5, 4, -5, 4, -10, 0);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Radiant Gold Iris
    ctx.beginPath();
    ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = '#D4AC0D';
    ctx.fill();

    // Specular highlight
    ctx.beginPath();
    ctx.arc(-1.2, -1.2, 1.1, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Upper lash
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.bezierCurveTo(-5, -6.5, 5, -6.5, 10, 0);
    ctx.strokeStyle = '#2D1B15';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  // Nose & Compassionate Lips
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.lineTo(-1.5, 10);
  ctx.lineTo(1.5, 10);
  ctx.strokeStyle = 'rgba(116, 66, 33, 0.6)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-7, 20);
  ctx.bezierCurveTo(-3, 23, 3, 23, 7, 20);
  ctx.strokeStyle = '#B0533C';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}
