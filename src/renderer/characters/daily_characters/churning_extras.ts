/**
 * churning_extras.ts - Procedural Vector Rigs for Devas & Asuras (Samudra Manthan)
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 *
 * Implements:
 * - Devas: Radiant golden celestials pulling on serpent tail with Kirita crowns & silk dhotis
 * - Asuras: Noble dark bronze warriors pulling on serpent head with horned helms & leather wraps
 * - Coordinated pulling vectors and recoil fear reactions when Halahala poison emerges
 * - Articulated marionette ball-and-socket joints at shoulders and elbows
 */

import {
  createGoldGradient,
  createSkinGradient,
  GOLD_METALLIC,
  SILK_PITAMBARA,
} from '../../illustration/materials';
import {
  INDRA_DIVINE_SKIN,
  YUDHISHTHIRA_SKIN,
} from '../../illustration/daily_materials';

export interface ChurningExtrasParams {
  x: number;
  y: number;
  scale?: number;
  side: 'devas' | 'asuras';
  pullTension?: number; // 0 to 1 pulling lean
  recoilFear?: number; // 0 = pulling normally, 1 = recoiling in fear from poison fumes
  timeSeed?: number;
}

export function drawChurningExtras(ctx: CanvasRenderingContext2D, params: ChurningExtrasParams): void {
  const {
    x,
    y,
    scale = 1.0,
    side,
    pullTension = 0.5,
    recoilFear = 0.0,
    timeSeed = 0.5,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const isDeva = side === 'devas';
  const charSkin = isDeva ? INDRA_DIVINE_SKIN : YUDHISHTHIRA_SKIN;

  // 3 Staggered Figures in line pulling or recoiling
  for (let i = 0; i < 3; i++) {
    const offsetX = (isDeva ? 1 : -1) * i * 52;
    const offsetY = i * 16;

    ctx.save();
    ctx.translate(offsetX, offsetY);

    // Lean angle: pulling pulls away from center, recoil leans back shielding face
    let leanAngle = isDeva ? (0.22 + pullTension * 0.18) : (-0.22 - pullTension * 0.18);
    if (recoilFear > 0.1) {
      leanAngle = isDeva ? 0.38 * recoilFear : -0.38 * recoilFear; // Recoiling backward
    }
    ctx.rotate(leanAngle);

    // 1. Dhoti & Legs
    const hipY = -45;
    const dhotiGrad = ctx.createLinearGradient(-22, hipY, 22, 10);
    if (isDeva) {
      dhotiGrad.addColorStop(0.0, SILK_PITAMBARA.goldenAmber);
      dhotiGrad.addColorStop(0.5, SILK_PITAMBARA.brightYellow);
      dhotiGrad.addColorStop(1.0, SILK_PITAMBARA.deepOchre);
    } else {
      dhotiGrad.addColorStop(0.0, '#922B21');
      dhotiGrad.addColorStop(0.5, '#641E16');
      dhotiGrad.addColorStop(1.0, '#3E0A05');
    }

    ctx.beginPath();
    ctx.roundRect(-20, hipY, 18, 52, [4, 4, 8, 8]);
    ctx.roundRect(2, hipY, 18, 52, [4, 4, 8, 8]);
    ctx.fillStyle = dhotiGrad;
    ctx.fill();
    ctx.strokeStyle = isDeva ? GOLD_METALLIC.richGold : '#1C0402';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Golden waist belt
    ctx.fillStyle = isDeva ? GOLD_METALLIC.richGold : '#B7950B';
    ctx.fillRect(-22, hipY - 4, 44, 8);

    // 2. Muscular Torso with Volumetric Shading
    const torsoGrad = createSkinGradient(ctx, -24, -92, 24, hipY, charSkin);
    ctx.beginPath();
    ctx.moveTo(-24, -92);
    ctx.bezierCurveTo(-26, -75, -20, -55, -16, hipY);
    ctx.lineTo(16, hipY);
    ctx.bezierCurveTo(20, -55, 26, -75, 24, -92);
    ctx.closePath();
    ctx.fillStyle = torsoGrad;
    ctx.fill();
    ctx.strokeStyle = charSkin.inkOutline;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // 3. Articulated Arms & Hands Grasping Rope
    const shoulderL = -24;
    const shoulderR = 24;
    const sY = -86;

    // Shoulder Deltoid Ball Joints
    ctx.fillStyle = charSkin.base;
    ctx.beginPath();
    ctx.arc(shoulderL, sY, 9, 0, Math.PI * 2);
    ctx.arc(shoulderR, sY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = charSkin.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Arms
    ctx.strokeStyle = charSkin.base;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';

    if (recoilFear > 0.3) {
      // Arms raised to shield face
      ctx.beginPath();
      ctx.moveTo(shoulderL, sY);
      ctx.lineTo(-4, -100);
      ctx.moveTo(shoulderR, sY);
      ctx.lineTo(4, -100);
      ctx.stroke();
    } else {
      // Arms gripping rope
      const gripX = isDeva ? -30 : 30;
      ctx.beginPath();
      ctx.moveTo(shoulderL, sY);
      ctx.lineTo(gripX, -68);
      ctx.moveTo(shoulderR, sY);
      ctx.lineTo(gripX + (isDeva ? 8 : -8), -68);
      ctx.stroke();

      // Hands with wrist cuffs
      ctx.fillStyle = GOLD_METALLIC.richGold;
      ctx.beginPath();
      ctx.arc(gripX, -68, 5, 0, Math.PI * 2);
      ctx.arc(gripX + (isDeva ? 8 : -8), -68, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Head & Crown / Helm
    const headY = -112;
    const faceGrad = createSkinGradient(ctx, -14, headY - 16, 14, headY + 16, charSkin);
    ctx.beginPath();
    ctx.ellipse(0, headY, 15, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = faceGrad;
    ctx.fill();
    ctx.strokeStyle = charSkin.inkOutline;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    if (isDeva) {
      // Celestial Gold Kirita Crown
      ctx.fillStyle = GOLD_METALLIC.richGold;
      ctx.beginPath();
      ctx.moveTo(-14, headY - 8);
      ctx.lineTo(14, headY - 8);
      ctx.lineTo(9, headY - 26);
      ctx.lineTo(0, headY - 34);
      ctx.lineTo(-9, headY - 26);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = GOLD_METALLIC.deepBronze;
      ctx.lineWidth = 1.0;
      ctx.stroke();
    } else {
      // Asura Warrior Horned Helm
      ctx.fillStyle = '#4A235A';
      ctx.beginPath();
      ctx.arc(0, headY - 8, 15, Math.PI, 0);
      ctx.fill();
      // Curved horns
      ctx.strokeStyle = '#D4AC0D';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-14, headY - 8);
      ctx.quadraticCurveTo(-22, headY - 24, -18, headY - 32);
      ctx.moveTo(14, headY - 8);
      ctx.quadraticCurveTo(22, headY - 24, 18, headY - 32);
      ctx.stroke();
    }

    ctx.restore();
  }

  ctx.restore();
}
