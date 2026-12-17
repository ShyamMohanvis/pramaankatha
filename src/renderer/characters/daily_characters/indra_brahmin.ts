/**
 * indra_brahmin.ts - Authoritative Master Procedural Vector Rig for Devraj Indra in Brahmin Disguise
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 * 
 * Built strictly to match the approved benchmark standards of Shri Krishna and Hanuman:
 * - Full canonical heroic scale (zero miniature scaling artifacts, zero mannequin ball joints)
 * - Seamless organic musculature with contoured deltoids, biceps, and fluid elbow joints (anatomy.ts)
 * - Fully articulated 5-finger hands with anatomical knuckles & fingernails (drawPremiumHand)
 * - Exquisite facial features: aged ascetic sage vs radiant celestial King of Gods (face.ts)
 * - Continuous morphing between Brahmin Disguise and Divine Indra Reveal with lightning aura
 */

import {
  createGoldGradient,
  createRadialSkinGradient,
  createSkinGradient,
  drawGemCabochon,
  GOLD_METALLIC,
  SILK_PITAMBARA,
  SkinShading,
} from '../../illustration/materials';
import {
  INDRA_DIVINE_SKIN,
  UDDALAKA_SKIN,
} from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';
import {
  drawArticulatedArm,
  drawArticulatedLeg,
  PremiumHandMudra,
} from '../premium/anatomy';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from '../premium/face';

export interface IndraBrahminPoseParams {
  x: number;
  y: number;
  scale?: number;
  divineRevealProgress?: number; // 0 = full Brahmin disguise, 1 = full divine Indra
  action?: 'approach_request' | 'hold_donation' | 'reveal_and_bestow';
  blink?: number;
  holdingShakti?: boolean;
  breath?: number;
  showFloorShadow?: boolean;
}

export const DEFAULT_INDRA_POSE: IndraBrahminPoseParams = {
  x: 540,
  y: 1460,
  scale: 1.0,
  divineRevealProgress: 0.0,
  action: 'approach_request',
  blink: 0.0,
  holdingShakti: false,
  breath: 0.5,
  showFloorShadow: true,
};

function drawIndraHead(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  params: IndraBrahminPoseParams,
  skin: SkinShading
): void {
  const reveal = params.divineRevealProgress ?? 0;
  const isDivine = reveal > 0.5;
  const blink = params.blink ?? 0;

  ctx.save();
  ctx.translate(0, headCenterY);

  const headW = 48;
  const cheekW = 44;
  const browY = -24;
  const eyeY = -8;
  const noseTipY = 16;
  const mouthY = 32;
  const chinY = 46;
  const crownBaseY = -36;

  // 1. Hair Volume (Silver-streaked ascetic hair vs divine dark locks)
  const hairGrad = ctx.createRadialGradient(0, -45, 15, 0, -45, 75);
  if (isDivine) {
    hairGrad.addColorStop(0.0, '#1E1208');
    hairGrad.addColorStop(0.6, '#0F0904');
    hairGrad.addColorStop(1.0, '#050301');
  } else {
    hairGrad.addColorStop(0.0, '#D5D8DC');
    hairGrad.addColorStop(0.5, '#7F8C8D');
    hairGrad.addColorStop(1.0, '#2C3E50');
  }

  ctx.beginPath();
  ctx.ellipse(0, -44, headW * 1.02, 50, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairGrad;
  ctx.fill();

  // 2. Head & Jaw Contour
  const craniumGrad = ctx.createRadialGradient(0, browY - 6, 12, 0, 10, 85);
  craniumGrad.addColorStop(0.0, skin.highlight);
  craniumGrad.addColorStop(0.35, skin.midtone);
  craniumGrad.addColorStop(0.80, skin.base);
  craniumGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.moveTo(-headW * 0.78, crownBaseY);
  ctx.bezierCurveTo(-headW * 0.45, crownBaseY - 8, headW * 0.45, crownBaseY - 8, headW * 0.78, crownBaseY);
  ctx.bezierCurveTo(headW * 0.92, browY, cheekW * 0.88, 14, cheekW * 0.82, 24);
  ctx.bezierCurveTo(cheekW * 0.65, 38, 16, chinY, 0, chinY);
  ctx.bezierCurveTo(-16, chinY, -cheekW * 0.65, 38, -cheekW * 0.82, 24);
  ctx.bezierCurveTo(-cheekW * 0.88, 14, -headW * 0.92, browY, -headW * 0.78, crownBaseY);
  ctx.closePath();
  ctx.fillStyle = craniumGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 3. Ears
  for (const isRight of [false, true]) {
    const dir = isRight ? 1 : -1;
    ctx.save();
    ctx.translate(dir * (headW * 0.76), 0);
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.bezierCurveTo(dir * 10, -8, dir * 10, 8, dir * 3, 14);
    ctx.bezierCurveTo(dir * 1, 15, 0, 13, 0, 10);
    ctx.closePath();
    ctx.fillStyle = skin.base;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Royal ear Kundalas in divine state
    if (isDivine) {
      drawGemCabochon(ctx, dir * 2, 16, 4, 6.5, 'emerald');
    }
    ctx.restore();
  }

  // 4. Eyebrows
  for (const isRight of [false, true]) {
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(dir * 6, browY + 2);
    ctx.bezierCurveTo(dir * 18, browY - 4, dir * 32, browY - 2, dir * 40, browY + 4);
    ctx.strokeStyle = isDivine ? '#1E1208' : '#7F8C8D';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  // 5. Eyes
  const eyeSpacing = 21;
  drawDetailedEye(ctx, -eyeSpacing, eyeY, {
    isRight: false,
    blink,
    gazeX: 0.3,
    gazeY: 0.0,
    eyeWidth: 14,
    eyeHeight: 7.2,
    eyeColor: isDivine ? 'amber_gold' : 'wise_charcoal',
    skin,
  });

  drawDetailedEye(ctx, eyeSpacing, eyeY, {
    isRight: true,
    blink,
    gazeX: 0.3,
    gazeY: 0.0,
    eyeWidth: 14,
    eyeHeight: 7.2,
    eyeColor: isDivine ? 'amber_gold' : 'wise_charcoal',
    skin,
  });

  // 6. Sculpted Nose
  drawSculptedNose(ctx, 0, noseTipY - 25, noseTipY, {
    skin,
    width: 14,
  });

  // 7. Sculpted Lips or Flowing Ascetic Beard
  if (!isDivine) {
    // Flowing Multi-Lock Silver Ascetic Beard (Brahmin disguise)
    const beardGrad = ctx.createLinearGradient(0, mouthY, 0, chinY + 68);
    beardGrad.addColorStop(0.0, '#F2F4F4');
    beardGrad.addColorStop(0.35, '#D5D8DC');
    beardGrad.addColorStop(0.75, '#95A5A6');
    beardGrad.addColorStop(1.0, '#5D6D7E');

    // Base beard volume
    ctx.beginPath();
    ctx.moveTo(-cheekW * 0.78, 16);
    ctx.bezierCurveTo(-cheekW * 0.88, 36, -32, chinY + 45, -12, chinY + 70);
    ctx.bezierCurveTo(0, chinY + 74, 12, chinY + 70, 32, chinY + 45);
    ctx.bezierCurveTo(cheekW * 0.88, 36, cheekW * 0.78, 16, cheekW * 0.65, 14);
    ctx.bezierCurveTo(cheekW * 0.4, 26, -cheekW * 0.4, 26, -cheekW * 0.78, 16);
    ctx.closePath();
    ctx.fillStyle = beardGrad;
    ctx.fill();
    ctx.strokeStyle = '#7F8C8D';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Layered flowing Bézier locks
    const drawBeardLock = (lx: number, ly: number, cx1: number, cy1: number, cx2: number, cy2: number, ex: number, ey: number) => {
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.bezierCurveTo(cx1, cy1, cx2, cy2, ex, ey);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };

    drawBeardLock(-22, mouthY + 12, -26, chinY + 10, -18, chinY + 40, -8, chinY + 65);
    drawBeardLock(22, mouthY + 12, 26, chinY + 10, 18, chinY + 40, 8, chinY + 65);
    drawBeardLock(-12, mouthY + 16, -14, chinY + 18, -6, chinY + 45, 0, chinY + 72);
    drawBeardLock(12, mouthY + 16, 14, chinY + 18, 6, chinY + 45, 0, chinY + 72);

    // Sculpted Brahmin Mustache
    const stacheGrad = ctx.createLinearGradient(-22, mouthY - 4, 22, mouthY + 8);
    stacheGrad.addColorStop(0.0, '#BDC3C7');
    stacheGrad.addColorStop(0.5, '#F8F9F9');
    stacheGrad.addColorStop(1.0, '#BDC3C7');

    ctx.beginPath();
    ctx.moveTo(-22, mouthY - 2);
    ctx.bezierCurveTo(-10, mouthY - 6, -2, mouthY - 3, 0, mouthY - 1);
    ctx.bezierCurveTo(2, mouthY - 3, 10, mouthY - 6, 22, mouthY - 2);
    ctx.bezierCurveTo(14, mouthY + 8, 4, mouthY + 6, 0, mouthY + 2);
    ctx.bezierCurveTo(-4, mouthY + 6, -14, mouthY + 8, -22, mouthY - 2);
    ctx.closePath();
    ctx.fillStyle = stacheGrad;
    ctx.fill();
    ctx.strokeStyle = '#95A5A6';
    ctx.lineWidth = 0.8;
    ctx.stroke();

  } else {
    // Sculpted Royal Lips of Devraj Indra
    drawSculptedMouth(ctx, 0, mouthY, {
      smile: 0.22,
      width: 22,
      });
  }

  // 8. Headwear: Sage Topknot vs Royal Kirita Crown
  if (!isDivine) {
    // Ascetic Jata Topknot
    ctx.beginPath();
    ctx.ellipse(0, crownBaseY - 10, 18, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = hairGrad;
    ctx.fill();
    ctx.strokeStyle = '#7F8C8D';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Rudraksha bead in hair
    drawGemCabochon(ctx, 0, crownBaseY - 6, 4, 4, 'ruby');

  } else {
    // SPLENDID CELESTIAL KIRITA-MUKUTA CROWN OF DEVRAJ INDRA
    const bandH = 16;
    const bandW = headW * 0.85;

    // Crown Base Diadem
    const bandGrad = createGoldGradient(ctx, -bandW, crownBaseY - bandH, bandW, crownBaseY);
    ctx.beginPath();
    ctx.roundRect(-bandW, crownBaseY - bandH, bandW * 2, bandH, [4, 4, 2, 2]);
    ctx.fillStyle = bandGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Crown Middle Tier
    const midH = 48;
    const midGrad = createGoldGradient(ctx, -bandW * 0.75, crownBaseY - bandH - midH, bandW * 0.75, crownBaseY - bandH);
    ctx.beginPath();
    ctx.moveTo(-bandW * 0.8, crownBaseY - bandH);
    ctx.bezierCurveTo(-bandW * 0.6, crownBaseY - bandH - midH * 0.6, -bandW * 0.3, crownBaseY - bandH - midH, 0, crownBaseY - bandH - midH);
    ctx.bezierCurveTo(bandW * 0.3, crownBaseY - bandH - midH, bandW * 0.6, crownBaseY - bandH - midH * 0.6, bandW * 0.8, crownBaseY - bandH);
    ctx.closePath();
    ctx.fillStyle = midGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Crown Spire
    const spireH = 85;
    ctx.beginPath();
    ctx.moveTo(-22, crownBaseY - bandH - midH + 6);
    ctx.bezierCurveTo(-14, crownBaseY - bandH - midH - 25, -8, crownBaseY - spireH, 0, crownBaseY - spireH);
    ctx.bezierCurveTo(8, crownBaseY - spireH, 14, crownBaseY - bandH - midH - 25, 22, crownBaseY - bandH - midH + 6);
    ctx.closePath();
    ctx.fillStyle = GOLD_METALLIC.brightSpecular;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Crown Emerald Gemstone
    drawGemCabochon(ctx, 0, crownBaseY - bandH - midH * 0.5, 6, 8, 'emerald');
  }

  ctx.restore();
}

export function drawIndraBrahmin(ctx: CanvasRenderingContext2D, params: Partial<IndraBrahminPoseParams> = {}): void {
  const p = { ...DEFAULT_INDRA_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.0;
  const reveal = p.divineRevealProgress ?? 0;
  const isDivine = reveal > 0.5;
  const action = p.action ?? 'approach_request';

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const ankleY = 0;
  const hipY = -420 + breathOff * 0.5;
  const torsoBaseY = -660 + breathOff;
  const shoulderY = torsoBaseY + 12 - breath * 4;
  const headCenterY = -705;

  const skin = isDivine ? INDRA_DIVINE_SKIN : UDDALAKA_SKIN;
  const effHipW = 64;

  // 1. Divine Celestial Lightning Aura (Active during reveal)
  if (reveal > 0.1) {
    const auraAlpha = reveal * 0.65;
    const auraGrad = ctx.createRadialGradient(0, torsoBaseY + 50, 40, 0, torsoBaseY + 50, 360);
    auraGrad.addColorStop(0.0, `rgba(255, 255, 255, ${auraAlpha * 0.9})`);
    auraGrad.addColorStop(0.35, `rgba(93, 173, 226, ${auraAlpha * 0.75})`);
    auraGrad.addColorStop(0.70, `rgba(244, 208, 63, ${auraAlpha * 0.45})`);
    auraGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, torsoBaseY + 50, 360, 0, Math.PI * 2);
    ctx.fill();

    // Dynamic Lightning Bolts
    ctx.strokeStyle = `rgba(255, 255, 255, ${auraAlpha * 0.95})`;
    ctx.lineWidth = 2.2;
    for (let l = 0; l < 8; l++) {
      const lang = (l * Math.PI) / 4;
      const lx0 = Math.cos(lang) * 80;
      const ly0 = torsoBaseY + 50 + Math.sin(lang) * 80;
      const lx1 = Math.cos(lang) * 220 + (Math.sin(l * 3.5) * 35);
      const ly1 = torsoBaseY + 50 + Math.sin(lang) * 220 + (Math.cos(l * 3.5) * 35);
      ctx.beginPath();
      ctx.moveTo(lx0, ly0);
      ctx.lineTo((lx0 + lx1) / 2 + (l % 2 === 0 ? 25 : -25), (ly0 + ly1) / 2);
      ctx.lineTo(lx1, ly1);
      ctx.stroke();
    }
  }

  // 2. Ground Contact Shadow
  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 14, 185, 34, 0.78);
  }

  // 3. Articulated Legs
  drawArticulatedLeg(ctx, -42, hipY + 230, {
    hipAngle: 0.04,
    kneeAngle: 0.03,
    ankleAngle: -0.02,
    isRight: false,
    muscleMass: 1.1,
    skin,
    showAnklet: isDivine,
    onlyCalfAndFoot: true,
  });

  drawArticulatedLeg(ctx, 42, hipY + 230, {
    hipAngle: -0.04,
    kneeAngle: 0.03,
    ankleAngle: 0.02,
    isRight: true,
    muscleMass: 1.1,
    skin,
    showAnklet: isDivine,
    onlyCalfAndFoot: true,
  });

  // 4. Robes / Dhoti: Saffron Ascetic Cotton vs Divine Celestial Blue Silk
  const cuffY = 280;
  const dhotiH = 320;

  ctx.save();
  ctx.translate(0, hipY);

  const dhotiGrad = ctx.createLinearGradient(0, 0, 0, dhotiH);
  if (isDivine) {
    // Celestial Blue Silk
    dhotiGrad.addColorStop(0.0, '#AED6F1');
    dhotiGrad.addColorStop(0.35, '#3498DB');
    dhotiGrad.addColorStop(0.80, '#21618C');
    dhotiGrad.addColorStop(1.0, '#154360');
  } else {
    // Saffron Ascetic Robes
    dhotiGrad.addColorStop(0.0, '#FAD7A0');
    dhotiGrad.addColorStop(0.35, '#F39C12');
    dhotiGrad.addColorStop(0.80, '#D35400');
    dhotiGrad.addColorStop(1.0, '#A04000');
  }

  // Solid Upper Pelvic Wrap (Bridges torso and legs seamlessly with zero gap)
  ctx.beginPath();
  ctx.moveTo(-effHipW * 1.05, -14);
  ctx.lineTo(effHipW * 1.05, -14);
  ctx.bezierCurveTo(effHipW * 1.15, 35, 78, 85, 48, 130);
  ctx.lineTo(-48, 130);
  ctx.bezierCurveTo(-78, 85, -effHipW * 1.15, 35, -effHipW * 1.05, -14);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = isDivine ? '#154360' : '#A04000';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Left Leg drape
  ctx.beginPath();
  ctx.moveTo(-10, -10);
  ctx.bezierCurveTo(-35, 0, -78, 35, -80, 120);
  ctx.bezierCurveTo(-82, 185, -68, 240, -48, cuffY);
  ctx.lineTo(-12, cuffY);
  ctx.bezierCurveTo(-14, 210, -18, 120, 0, 45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = isDivine ? '#154360' : '#A04000';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Right Leg drape
  ctx.beginPath();
  ctx.moveTo(10, -10);
  ctx.bezierCurveTo(35, 0, 78, 35, 80, 120);
  ctx.bezierCurveTo(82, 185, 68, 240, 48, cuffY);
  ctx.lineTo(12, cuffY);
  ctx.bezierCurveTo(14, 210, 18, 120, 0, 45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = isDivine ? '#154360' : '#A04000';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore(); // Dhoti

  // 5. Neck
  ctx.save();
  ctx.translate(0, headCenterY);
  const neckW = 26;
  const neckTopY = 16;
  const neckBottomY = 76;
  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, skin);

  ctx.beginPath();
  ctx.moveTo(-neckW, neckTopY);
  ctx.bezierCurveTo(-neckW - 3, 34, -neckW - 5, 55, -neckW - 8, neckBottomY);
  ctx.lineTo(neckW + 8, neckBottomY);
  ctx.bezierCurveTo(neckW + 5, 55, neckW + 3, 34, neckW, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();
  ctx.restore();

  // 6. Torso: Ascetic Saffron Shawl vs Royal Celestial Armor
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const effShoulderW = 78;
  const effChestW = 68;
  const effWaistW = 50;
  const torsoH = 240;

  const drawTorsoShape = (c: CanvasRenderingContext2D) => {
    c.moveTo(0, 10);
    c.bezierCurveTo(-24, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
    c.bezierCurveTo(-effShoulderW - 5, 52, -effChestW - 4, 85, -effChestW, 112);
    c.bezierCurveTo(-effChestW + 4, 155, -effWaistW - 3, 195, -effWaistW, 215);
    c.bezierCurveTo(-effWaistW - 2, 230, -effHipW, 238, -effHipW, torsoH);
    c.lineTo(effHipW, torsoH);
    c.bezierCurveTo(effHipW, 238, effWaistW + 2, 230, effWaistW, 215);
    c.bezierCurveTo(effWaistW + 3, 195, effChestW - 4, 155, effChestW, 112);
    c.bezierCurveTo(effChestW + 4, 85, effShoulderW + 5, 52, effShoulderW, 28);
    c.bezierCurveTo(effShoulderW * 0.55, 18, 24, 12, 0, 10);
    c.closePath();
  };

  const torsoGrad = createSkinGradient(ctx, -effChestW, 0, effChestW, torsoH, skin);
  ctx.beginPath();
  drawTorsoShape(ctx);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Shawl drapery
  const shawlGrad = ctx.createLinearGradient(-effShoulderW * 0.8, 0, -effShoulderW * 0.4, 230);
  if (isDivine) {
    shawlGrad.addColorStop(0.0, '#5DADE2');
    shawlGrad.addColorStop(0.5, '#2980B9');
    shawlGrad.addColorStop(1.0, '#1B4F72');
  } else {
    shawlGrad.addColorStop(0.0, '#F5B041');
    shawlGrad.addColorStop(0.5, '#E67E22');
    shawlGrad.addColorStop(1.0, '#BA4A00');
  }

  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.75, 14);
  ctx.bezierCurveTo(-effShoulderW * 0.85, 45, -effShoulderW * 0.8, 120, -effShoulderW * 0.68, 230);
  ctx.lineTo(-effShoulderW * 0.42, 230);
  ctx.bezierCurveTo(-effShoulderW * 0.55, 120, -effShoulderW * 0.4, 45, -20, 20);
  ctx.closePath();
  ctx.fillStyle = shawlGrad;
  ctx.fill();
  ctx.strokeStyle = isDivine ? GOLD_METALLIC.richGold : '#BA4A00';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore(); // Torso

  // 7. Articulated Arms
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  let lShoulder = 0.20;
  let lElbow = 0.35;
  let lMudra: PremiumHandMudra = 'relaxed';

  let rShoulder = -0.20;
  let rElbow = 0.35;
  let rMudra: PremiumHandMudra = 'relaxed';

  if (action === 'approach_request') {
    // Both arms extended forward in respectful Vedic begging/requesting gesture
    lShoulder = 0.45;
    lElbow = 0.85;
    lMudra = 'open_reach';
    rShoulder = -0.45;
    rElbow = 0.85;
    rMudra = 'open_reach';
  } else if (action === 'hold_donation') {
    // Hands cradling received golden armor in reverent awe
    lShoulder = 0.35;
    lElbow = 1.15;
    lMudra = 'open_reach';
    rShoulder = -0.35;
    rElbow = 1.15;
    rMudra = 'open_reach';
  } else if (action === 'reveal_and_bestow') {
    // Left hand in Abhaya blessing, right hand holding divine Shakti spear
    lShoulder = 0.45;
    lElbow = 0.95;
    lMudra = 'abhaya';
    rShoulder = -0.85;
    rElbow = 0.45;
    rMudra = 'staff_grip';
  }

  // Left Arm
  drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
    shoulderAngle: lShoulder,
    elbowAngle: lElbow,
    mudra: lMudra,
    isRight: false,
    muscleMass: 1.1,
    skin,
    ornamentType: isDivine ? 'gold_armlet' : 'none',
    sleeve: !isDivine ? { color: '#E67E22', highlight: '#F5B041', shadow: '#BA4A00', length: 0.95 } : undefined,
    isClawed: false,
    showAlta: false,
  });

  // Right Arm
  drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
    shoulderAngle: rShoulder,
    elbowAngle: rElbow,
    mudra: rMudra,
    isRight: true,
    muscleMass: 1.1,
    skin,
    ornamentType: isDivine ? 'gold_armlet' : 'none',
    isClawed: false,
    showAlta: false,
  });

  // 8. Canonical Head
  drawIndraHead(ctx, headCenterY, p, skin);

  // 9. Divine Shakti Spear (Held during reveal & bestow)
  if (p.holdingShakti || action === 'reveal_and_bestow') {
    ctx.save();
    const spearX = armShoulderW + 75;
    const spearTopY = headCenterY - 140;
    const spearBottomY = ankleY - 20;

    const shaftGrad = ctx.createLinearGradient(spearX - 4, spearTopY, spearX + 4, spearBottomY);
    shaftGrad.addColorStop(0.0, GOLD_METALLIC.brightSpecular);
    shaftGrad.addColorStop(0.5, GOLD_METALLIC.richGold);
    shaftGrad.addColorStop(1.0, GOLD_METALLIC.deepBronze);

    ctx.strokeStyle = shaftGrad;
    ctx.lineWidth = 6.0;
    ctx.beginPath();
    ctx.moveTo(spearX, spearTopY);
    ctx.lineTo(spearX, spearBottomY);
    ctx.stroke();

    // Sacred spearhead blade with divine glow
    const bladeGrad = ctx.createLinearGradient(spearX - 16, spearTopY - 60, spearX + 16, spearTopY);
    bladeGrad.addColorStop(0.0, '#FFFFFF');
    bladeGrad.addColorStop(0.35, '#F9E79F');
    bladeGrad.addColorStop(1.0, '#D4AC0D');

    ctx.fillStyle = bladeGrad;
    ctx.beginPath();
    ctx.moveTo(spearX, spearTopY - 65);
    ctx.lineTo(spearX + 16, spearTopY - 18);
    ctx.lineTo(spearX + 5, spearTopY);
    ctx.lineTo(spearX - 5, spearTopY);
    ctx.lineTo(spearX - 16, spearTopY - 18);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();
}
