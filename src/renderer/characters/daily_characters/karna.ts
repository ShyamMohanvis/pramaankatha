/**
 * karna.ts - Authoritative Master Procedural Vector Rig for Daanveer Karna
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 * 
 * Built strictly to match the approved benchmark standards of Shri Krishna and Hanuman:
 * - Full canonical heroic scale (zero miniature scaling artifacts, zero mannequin ball joints)
 * - Seamless organic musculature with contoured deltoids, biceps, and fluid elbow joints (anatomy.ts)
 * - Fully articulated 5-finger warrior hands with anatomical knuckles & fingernails (drawPremiumHand)
 * - Exquisite lotus eyes (Kamala Nayana) with dual-eyelid contours, amber-gold iris & catchlights (face.ts)
 * - Two canonical states:
 *   - before_donation: Body-born golden Kavach on torso with radiant embossed Surya sun-disk & glowing Kundalas
 *   - after_donation: Bare athletic Kshatriya chest with crimson silk Angavastra, sacred Janeu & noble solemn dignity
 */

import {
  createGoldGradient,
  createRadialSkinGradient,
  createSkinGradient,
  drawGemCabochon,
  GOLD_METALLIC,
  SILK_CRIMSON,
  SILK_PITAMBARA,
  SkinShading,
} from '../../illustration/materials';
import { KARNA_SKIN } from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';
import {
  drawArticulatedArm,
  drawArticulatedLeg,
  PremiumHandMudra,
} from '../premium/anatomy';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from '../premium/face';

export interface KarnaPoseParams {
  x: number;
  y: number;
  scale?: number;
  state?: 'before_donation' | 'after_donation';
  action?: 'idle' | 'touch_armor' | 'listen_request' | 'contemplate' | 'offer_donation' | 'receive_shakti' | 'solemn_reflection';
  blink?: number;
  browTension?: number; // 0 = calm, 1 = intense dilemma
  lookAtX?: number;
  lookAtY?: number;
  holdingShakti?: boolean;
  breath?: number;
  showFloorShadow?: boolean;
}

export const DEFAULT_KARNA_POSE: KarnaPoseParams = {
  x: 540,
  y: 1460,
  scale: 1.0,
  state: 'before_donation',
  action: 'idle',
  blink: 0.0,
  browTension: 0.0,
  lookAtX: 0.0,
  lookAtY: 0.0,
  holdingShakti: false,
  breath: 0.5,
  showFloorShadow: true,
};

function drawKarnaHead(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  params: KarnaPoseParams
): void {
  const pan = (params.lookAtX ?? 0) * 0.25;
  const tilt = (params.browTension ?? 0) * 0.04;
  const blink = params.blink ?? 0;
  const gazeX = params.lookAtX ?? 0;
  const gazeY = params.lookAtY ?? 0;
  const tension = params.browTension ?? 0;
  const state = params.state ?? 'before_donation';

  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(tilt);

  const headW = 50;
  const cheekW = 46;
  const browY = -24;
  const eyeY = -8;
  const noseTipY = 16;
  const mouthY = 32;
  const chinY = 46;
  const crownBaseY = -38;

  // 1. Dark Flowing Warrior Locks (Behind cranium and shoulders)
  const hairGrad = ctx.createRadialGradient(pan * 8, -45, 15, pan * 8, -45, 75);
  hairGrad.addColorStop(0.0, '#211308');
  hairGrad.addColorStop(0.6, '#120A04');
  hairGrad.addColorStop(1.0, '#060301');

  ctx.beginPath();
  ctx.ellipse(pan * 8, -44, headW * 1.05, 52, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairGrad;
  ctx.fill();

  // Locks flowing down onto shoulders
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 38 + pan * 6, -10);
    ctx.bezierCurveTo(dir * 54 + pan * 6, 25, dir * 50 + pan * 4, 75, dir * 42 + pan * 4, 105);
    ctx.bezierCurveTo(dir * 36 + pan * 4, 75, dir * 42 + pan * 6, 25, dir * 32 + pan * 6, -5);
    ctx.closePath();
    ctx.fillStyle = '#100803';
    ctx.fill();
  }

  // 2. Sculpted Noble Kshatriya Head & Jaw Contour
  const craniumGrad = ctx.createRadialGradient(pan * 8, browY - 6, 12, pan * 4, 10, 85);
  craniumGrad.addColorStop(0.0, KARNA_SKIN.highlight);
  craniumGrad.addColorStop(0.35, KARNA_SKIN.midtone);
  craniumGrad.addColorStop(0.80, KARNA_SKIN.base);
  craniumGrad.addColorStop(1.0, KARNA_SKIN.shadow);

  ctx.beginPath();
  ctx.moveTo(-headW * 0.78 + pan * 8, crownBaseY);
  ctx.bezierCurveTo(-headW * 0.45, crownBaseY - 8, headW * 0.45, crownBaseY - 8, headW * 0.78 + pan * 8, crownBaseY);
  ctx.bezierCurveTo(headW * 0.92 + pan * 10, browY, cheekW * 0.88 + pan * 10, 14, cheekW * 0.82 + pan * 10, 24);
  ctx.bezierCurveTo(cheekW * 0.65 + pan * 8, 38, 16 + pan * 4, chinY, pan * 4, chinY);
  ctx.bezierCurveTo(-16 + pan * 4, chinY, -cheekW * 0.65 + pan * 8, 38, -cheekW * 0.82 + pan * 10, 24);
  ctx.bezierCurveTo(-cheekW * 0.88 + pan * 10, 14, -headW * 0.92 + pan * 10, browY, -headW * 0.78 + pan * 8, crownBaseY);
  ctx.closePath();
  ctx.fillStyle = craniumGrad;
  ctx.fill();
  ctx.strokeStyle = KARNA_SKIN.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle warm blush on cheeks
  const blushGrad = ctx.createRadialGradient(pan * 10, 10, 2, pan * 10, 10, 22);
  blushGrad.addColorStop(0.0, 'rgba(215, 80, 30, 0.20)');
  blushGrad.addColorStop(1.0, 'rgba(215, 80, 30, 0.0)');
  ctx.fillStyle = blushGrad;
  ctx.beginPath();
  ctx.arc(pan * 10, 10, 22, 0, Math.PI * 2);
  ctx.fill();

  // 3. Ears & Radiant Makara Kundalas (Present only before donation)
  const drawEarAndKundal = (isRight: boolean) => {
    ctx.save();
    const dir = isRight ? 1 : -1;
    const earX = dir * (headW * 0.76) + pan * 8;
    ctx.translate(earX, 0);

    // Ear lobe contour
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.bezierCurveTo(dir * 11, -10, dir * 11, 8, dir * 4, 15);
    ctx.bezierCurveTo(dir * 1, 16, 0, 14, 0, 10);
    ctx.closePath();
    ctx.fillStyle = KARNA_SKIN.base;
    ctx.fill();
    ctx.strokeStyle = KARNA_SKIN.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Inner ear helix shadow
    ctx.beginPath();
    ctx.moveTo(dir * 2, -10);
    ctx.bezierCurveTo(dir * 7, -6, dir * 7, 4, dir * 3, 8);
    ctx.strokeStyle = `${KARNA_SKIN.deepShadow}77`;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // CELESTIAL KUNDALA (Divine earrings granted at birth by Surya)
    if (state === 'before_donation') {
      const ky = 16;
      // Golden hoop
      const hoopGrad = createGoldGradient(ctx, dir * 2 - 12, ky - 10, dir * 2 + 12, ky + 14);
      ctx.beginPath();
      ctx.arc(dir * 3, ky, 11, 0, Math.PI * 2);
      ctx.strokeStyle = hoopGrad;
      ctx.lineWidth = 3.6;
      ctx.stroke();

      // Inner ruby cabochon drop
      drawGemCabochon(ctx, dir * 3, ky + 14, 5.5, 9, 'ruby');

      // Specular diamond sparkle
      ctx.beginPath();
      ctx.arc(dir * 3, ky - 3, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      // Golden radiance halo around Kundala
      const kGlow = ctx.createRadialGradient(dir * 3, ky + 8, 2, dir * 3, ky + 8, 28);
      kGlow.addColorStop(0.0, 'rgba(255, 235, 120, 0.45)');
      kGlow.addColorStop(1.0, 'rgba(255, 215, 0, 0)');
      ctx.fillStyle = kGlow;
      ctx.beginPath();
      ctx.arc(dir * 3, ky + 8, 28, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  drawEarAndKundal(false);
  drawEarAndKundal(true);

  // 4. Surya-putra Tilak (Sacred vermilion line with golden sun bindu)
  ctx.beginPath();
  ctx.moveTo(pan * 8, browY - 14);
  ctx.lineTo(pan * 8, eyeY - 2);
  ctx.strokeStyle = '#C0392B';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(pan * 8, eyeY - 1, 2.8, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 0.6;
  ctx.stroke();

  // 5. Arched Warrior Eyebrows
  const browShiftY = tension * 3.0;
  for (const isRight of [false, true]) {
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(dir * 6 + pan * 8, browY + 2 - (isRight ? browShiftY : 0));
    ctx.bezierCurveTo(
      dir * 18 + pan * 8, browY - 5 - browShiftY * 0.7,
      dir * 32 + pan * 8, browY - 3 - browShiftY * 0.4,
      dir * 40 + pan * 8, browY + 4
    );
    ctx.strokeStyle = '#1A0E06';
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }

  // Soft warrior bronze-rose blush on cheeks
  for (const dir of [-1, 1]) {
    const bx = dir * 28 + pan * 8;
    const by = 16;
    const blushGrad = ctx.createRadialGradient(bx, by, 2, bx, by, 20);
    blushGrad.addColorStop(0.0, 'rgba(215, 120, 95, 0.28)');
    blushGrad.addColorStop(0.6, 'rgba(195, 90, 75, 0.12)');
    blushGrad.addColorStop(1.0, 'rgba(195, 90, 75, 0)');
    ctx.beginPath();
    ctx.arc(bx, by, 20, 0, Math.PI * 2);
    ctx.fillStyle = blushGrad;
    ctx.fill();
  }

  // 6. Exquisite Lotus Eyes (Kamala Nayana) using Shared Premium Face Architecture
  const eyeSpacing = 22;
  drawDetailedEye(ctx, -eyeSpacing + pan * 8, eyeY, {
    isRight: false,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 18,
    eyeHeight: 9.6,
    eyeColor: 'amber_gold',
    skin: KARNA_SKIN,
  });

  drawDetailedEye(ctx, eyeSpacing + pan * 8, eyeY, {
    isRight: true,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 18,
    eyeHeight: 9.6,
    eyeColor: 'amber_gold',
    skin: KARNA_SKIN,
  });

  // Divine Surya starlight catchlights over eyes (Matching ref_frame_0005)
  ctx.save();
  for (const [sx, sy] of [[-18, eyeY - 6], [18, eyeY - 6], [-22, eyeY + 2], [24, eyeY + 1]]) {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(sx + pan * 8, sy, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(sx + pan * 8 - 4, sy); ctx.lineTo(sx + pan * 8 + 4, sy);
    ctx.moveTo(sx + pan * 8, sy - 4); ctx.lineTo(sx + pan * 8, sy + 4);
    ctx.stroke();
  }
  ctx.restore();

  // 7. Sculpted Aquiline Kshatriya Nose
  drawSculptedNose(ctx, pan * 8, noseTipY - 26, noseTipY, {
    pan,
    skin: KARNA_SKIN,
    width: 14,
  });

  // 8. Sculpted Lips with Heroic Determination
  drawSculptedMouth(ctx, pan * 8, mouthY, {
    pan,
    smile: tension > 0.4 ? -0.1 : 0.15,
    width: 22,
    speechOpen: 0.0,
    lipPalette: {
      upperTop: '#A06852',
      upperBottom: '#7A4330',
      lowerTop: '#B57C66',
      lowerBottom: '#854D3A',
    },
  });

  // 9. Royal Kshatriya Veera Mukuta (Heroic Golden Crown of Angaraj Karna)
  ctx.save();
  ctx.translate(pan * 6, crownBaseY);

  const bandW = headW * 0.92;
  const bandH = 22;
  const bandShift = pan * 6;

  // Diadem contact shadow on cranium
  ctx.beginPath();
  ctx.moveTo(-bandW + bandShift * 0.4, 3);
  ctx.bezierCurveTo(-bandW * 0.45, -4, bandW * 0.45, -4, bandW + bandShift * 0.4, 3);
  ctx.bezierCurveTo(bandW * 0.45, 6, -bandW * 0.45, 6, -bandW + bandShift * 0.4, 3);
  ctx.fillStyle = 'rgba(20, 15, 30, 0.35)';
  ctx.fill();

  // Diadem Gold Band - Arched upward in center to frame the Tilak
  const baseGrad = createGoldGradient(ctx, -bandW, -bandH, bandW, 0);
  ctx.beginPath();
  ctx.moveTo(-bandW + bandShift * 0.4, 2);
  ctx.bezierCurveTo(-bandW * 0.45, -6, bandW * 0.45, -6, bandW + bandShift * 0.4, 2);
  ctx.lineTo(bandW + bandShift * 0.5, -bandH + 2);
  ctx.bezierCurveTo(bandW * 0.45, -bandH - 6, -bandW * 0.45, -bandH - 6, -bandW + bandShift * 0.4, -bandH + 2);
  ctx.closePath();
  ctx.fillStyle = baseGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Pearl fringe along diadem rim
  const pearlCount = 9;
  for (let i = 0; i < pearlCount; i++) {
    const u = (i / (pearlCount - 1)) * 2 - 1;
    const px = u * (bandW - 8) + bandShift * 0.4;
    const py = -Math.cos(u * Math.PI * 0.5) * 5 + 3.0;

    ctx.beginPath();
    ctx.arc(px, py, 2.6, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDE7';
    ctx.fill();
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // Royal Temple Wings (Karna-patra) curving outward past temples
  const drawKarnaPatra = (isRight: boolean) => {
    ctx.save();
    const dir = isRight ? 1 : -1;
    ctx.translate(dir * (bandW - 2) + bandShift * 0.4, -bandH * 0.5);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 18, -18, dir * 30, -12, dir * 28, 10);
    ctx.bezierCurveTo(dir * 20, 20, dir * 10, 15, 0, 8);
    ctx.closePath();
    ctx.fillStyle = GOLD_METALLIC.paleGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Wing petal filigree
    ctx.beginPath();
    ctx.moveTo(dir * 6, -2);
    ctx.quadraticCurveTo(dir * 18, -6, dir * 20, 6);
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Ruby inset in wing
    ctx.beginPath();
    ctx.arc(dir * 16, 2, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.restore();
  };
  drawKarnaPatra(false);
  drawKarnaPatra(true);

  // Middle Tier: Arching filigree body
  const midH = 52;
  const midGrad = createGoldGradient(ctx, -bandW * 0.85, -bandH - midH, bandW * 0.85, -bandH);
  ctx.beginPath();
  ctx.moveTo(-bandW * 0.85 + bandShift * 0.5, -bandH);
  ctx.bezierCurveTo(-bandW * 0.7, -bandH - midH * 0.5, -bandW * 0.35 + bandShift, -bandH - midH, 0 + bandShift, -bandH - midH);
  ctx.bezierCurveTo(bandW * 0.35 + bandShift, -bandH - midH, bandW * 0.7, -bandH - midH * 0.5, bandW * 0.85 + bandShift * 0.5, -bandH);
  ctx.closePath();
  ctx.fillStyle = midGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Top Tier: Peaked Shikhara Spire
  const spireH = 110;
  const spireGrad = createGoldGradient(ctx, -26, -spireH, 26, -bandH - midH);
  ctx.beginPath();
  ctx.moveTo(-30 + bandShift * 0.7, -bandH - midH + 8);
  ctx.bezierCurveTo(-22 + bandShift, -bandH - midH - 24, -14 + bandShift, -spireH + 12, 0 + bandShift * 1.1, -spireH);
  ctx.bezierCurveTo(14 + bandShift, -spireH + 12, 22 + bandShift, -bandH - midH - 24, 30 + bandShift * 0.7, -bandH - midH + 8);
  ctx.closePath();
  ctx.fillStyle = spireGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Gold kalasha finial ball at pinnacle
  ctx.beginPath();
  ctx.arc(0 + bandShift * 1.1, -spireH - 4, 6.0, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Golden Flame finial tip
  ctx.beginPath();
  ctx.moveTo(0 + bandShift * 1.1, -spireH - 11);
  ctx.bezierCurveTo(-3, -spireH - 6, -3, -spireH - 2, 0 + bandShift * 1.1, -spireH - 1);
  ctx.bezierCurveTo(3, -spireH - 2, 3, -spireH - 6, 0 + bandShift * 1.1, -spireH - 11);
  ctx.fillStyle = '#FFD700';
  ctx.fill();

  // Gemstones on Crown
  // Central Surya-Mani ruby cabochon
  drawGemCabochon(ctx, 0 + bandShift * 0.85, -bandH - midH * 0.45, 8.5, 12, 'ruby');

  // Flanking emerald cabochons
  drawGemCabochon(ctx, -22 + bandShift * 0.6, -bandH - midH * 0.35, 5.5, 8.0, 'emerald');
  drawGemCabochon(ctx, 22 + bandShift * 0.6, -bandH - midH * 0.35, 5.5, 8.0, 'emerald');

  // Upper spire ruby
  drawGemCabochon(ctx, 0 + bandShift * 1.0, -bandH - midH - 20, 5.0, 7.5, 'ruby');

  ctx.restore(); // Mukut
  ctx.restore(); // Head
}

export function drawKarna(ctx: CanvasRenderingContext2D, params: Partial<KarnaPoseParams> = {}): void {
  const p = { ...DEFAULT_KARNA_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.5;
  const state = p.state ?? 'before_donation';
  const action = p.action ?? 'idle';

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const ankleY = 0;
  const hipY = -420 + breathOff * 0.5;
  const torsoBaseY = -660 + breathOff;
  const shoulderY = torsoBaseY + 12 - breath * 4;
  const headCenterY = -705;

  const skin = KARNA_SKIN;
  const effHipW = 66;

  // 1. Ground Contact Shadow
  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 14, 195, 36, 0.78);
  }

  // 2. Articulated Legs & Feet
  drawArticulatedLeg(ctx, -42, hipY + 230, {
    hipAngle: 0.04,
    kneeAngle: 0.03,
    ankleAngle: -0.02,
    isRight: false,
    muscleMass: 1.15,
    skin,
    showAnklet: true,
    onlyCalfAndFoot: true,
  });

  drawArticulatedLeg(ctx, 42, hipY + 230, {
    hipAngle: -0.04,
    kneeAngle: 0.03,
    ankleAngle: 0.02,
    isRight: true,
    muscleMass: 1.15,
    skin,
    showAnklet: true,
    onlyCalfAndFoot: true,
  });

  // 3. Royal Silk Dhoti (Crimson with Golden Zari Borders)
  const cuffY = 280;
  const dhotiH = 320;

  ctx.save();
  ctx.translate(0, hipY);

  const dhotiGrad = ctx.createLinearGradient(0, 0, 0, dhotiH);
  dhotiGrad.addColorStop(0.0, SILK_CRIMSON.highlight);
  dhotiGrad.addColorStop(0.35, SILK_CRIMSON.base);
  dhotiGrad.addColorStop(0.80, SILK_CRIMSON.deepRed);
  dhotiGrad.addColorStop(1.0, SILK_CRIMSON.shadow);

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
  ctx.strokeStyle = SILK_CRIMSON.shadow;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Left Leg Dhoti drape
  ctx.beginPath();
  ctx.moveTo(-10, -10);
  ctx.bezierCurveTo(-35, 0, -78, 35, -80, 120);
  ctx.bezierCurveTo(-82, 185, -68, 240, -48, cuffY);
  ctx.lineTo(-12, cuffY);
  ctx.bezierCurveTo(-14, 210, -18, 120, 0, 45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = SILK_CRIMSON.shadow;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Right Leg Dhoti drape
  ctx.beginPath();
  ctx.moveTo(10, -10);
  ctx.bezierCurveTo(35, 0, 78, 35, 80, 120);
  ctx.bezierCurveTo(82, 185, 68, 240, 48, cuffY);
  ctx.lineTo(12, cuffY);
  ctx.bezierCurveTo(14, 210, 18, 120, 0, 45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = SILK_CRIMSON.shadow;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Central Royal Patka (Sash) with intricate golden embroidery
  const patkaW = 42;
  const patkaH = 265;
  const patkaGrad = createGoldGradient(ctx, -patkaW * 0.5, 0, patkaW * 0.5, patkaH);

  ctx.beginPath();
  ctx.moveTo(-patkaW * 0.45, 10);
  ctx.bezierCurveTo(-patkaW * 0.55, 90, -patkaW * 0.6, 180, -patkaW * 0.4, patkaH);
  ctx.lineTo(patkaW * 0.4, patkaH);
  ctx.bezierCurveTo(patkaW * 0.6, 180, patkaW * 0.55, 90, patkaW * 0.45, 10);
  ctx.closePath();
  ctx.fillStyle = patkaGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore(); // Dhoti

  // 4. Muscular Kshatriya Neck (Rendered before Torso/Head to bridge seamlessly)
  ctx.save();
  ctx.translate(0, headCenterY);

  const neckW = 27;
  const neckTopY = 16;
  const neckBottomY = 78;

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

  // Chin ambient shadow on neck
  ctx.beginPath();
  ctx.ellipse(0, 34, 28, 10, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(45, 20, 5, 0.35)';
  ctx.fill();
  ctx.restore(); // Neck

  // 5. Heroic Kshatriya Torso & Golden Kavach Armor
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const effShoulderW = 82;
  const effChestW = 72;
  const effWaistW = 52;
  const torsoH = 240;

  const drawTorsoContour = (c: CanvasRenderingContext2D) => {
    c.moveTo(0, 10);
    c.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
    c.bezierCurveTo(-effShoulderW - 5, 52, -effChestW - 4, 85, -effChestW, 112);
    c.bezierCurveTo(-effChestW + 4, 155, -effWaistW - 3, 195, -effWaistW, 215);
    c.bezierCurveTo(-effWaistW - 2, 230, -effHipW, 238, -effHipW, torsoH);
    c.lineTo(effHipW, torsoH);
    c.bezierCurveTo(effHipW, 238, effWaistW + 2, 230, effWaistW, 215);
    c.bezierCurveTo(effWaistW + 3, 195, effChestW - 4, 155, effChestW, 112);
    c.bezierCurveTo(effChestW + 4, 85, effShoulderW + 5, 52, effShoulderW, 28);
    c.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
    c.closePath();
  };

  if (state === 'before_donation') {
    // DIVINE GOLDEN KAVACH (Body-born impenetrable solar armor)
    const kavachGrad = ctx.createLinearGradient(-effShoulderW, 0, effShoulderW, torsoH);
    kavachGrad.addColorStop(0.0, GOLD_METALLIC.brightSpecular);
    kavachGrad.addColorStop(0.25, GOLD_METALLIC.paleGold);
    kavachGrad.addColorStop(0.60, GOLD_METALLIC.richGold);
    kavachGrad.addColorStop(0.85, GOLD_METALLIC.shadowGold);
    kavachGrad.addColorStop(1.0, GOLD_METALLIC.deepBronze);

    ctx.beginPath();
    drawTorsoContour(ctx);
    ctx.fillStyle = kavachGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Golden Gorget Collar hugging base of neck
    ctx.beginPath();
    ctx.arc(0, 24, effShoulderW * 0.38, 0.15, Math.PI - 0.15);
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 4.5;
    ctx.stroke();
    drawGemCabochon(ctx, 0, 24 + effShoulderW * 0.38, 5, 5, 'ruby');

    // Sculpted Pectoral Armor Plates conforming naturally to chest
    const pecY = 82;
    const pecW = effChestW * 0.44;
    const pecH = 38;

    for (const dir of [-1, 1]) {
      const px = dir * (pecW * 0.5 + 4);
      const pecGrad = createGoldGradient(ctx, px - pecW * 0.5, pecY - 14, px + pecW * 0.5, pecY + pecH);

      ctx.beginPath();
      ctx.moveTo(dir * 4, pecY - 14);
      ctx.quadraticCurveTo(px, pecY - 18, dir * (pecW + 8), pecY - 2);
      ctx.bezierCurveTo(dir * (pecW + 12), pecY + pecH, px, pecY + pecH + 4, dir * 4, pecY + pecH);
      ctx.closePath();
      ctx.fillStyle = pecGrad;
      ctx.fill();
      ctx.strokeStyle = GOLD_METALLIC.deepBronze;
      ctx.lineWidth = 1.0;
      ctx.stroke();
    }

    // EMBOSSED CENTRAL SURYA SUN-DISK INSIGNIA
    const sunY = pecY + 36;
    const sunGrad = ctx.createRadialGradient(0, sunY, 3, 0, sunY, 26);
    sunGrad.addColorStop(0.0, '#FFFFFF');
    sunGrad.addColorStop(0.25, GOLD_METALLIC.brightSpecular);
    sunGrad.addColorStop(0.65, GOLD_METALLIC.richGold);
    sunGrad.addColorStop(1.0, GOLD_METALLIC.deepBronze);

    ctx.beginPath();
    ctx.arc(0, sunY, 18, 0, Math.PI * 2);
    ctx.fillStyle = sunGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Embossed Surya Rays
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 1.8;
    for (let r = 0; r < 12; r++) {
      const ang = (r * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * 19, sunY + Math.sin(ang) * 19);
      ctx.lineTo(Math.cos(ang) * 28, sunY + Math.sin(ang) * 28);
      ctx.stroke();
    }

    // Glowing ruby cabochon at center of sun-disk
    drawGemCabochon(ctx, 0, sunY, 5, 5, 'ruby');

    // Sculpted Abdominal Cuirass Relief (Six-pack ridges embossed in gold)
    const abY = sunY + 32;
    for (let row = 0; row < 3; row++) {
      const ry = abY + row * 22;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(dir * 16, ry, 13, 8.5, dir * 0.05, 0, Math.PI * 2);
        ctx.fillStyle = `${GOLD_METALLIC.brightSpecular}30`;
        ctx.fill();
        ctx.strokeStyle = `${GOLD_METALLIC.deepBronze}77`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }
    }

  } else {
    // BARE ATHLETIC KSHATRIYA CHEST (AFTER DONATION)
    const skinGrad = createSkinGradient(ctx, -effChestW, 0, effChestW, torsoH, skin);
    ctx.beginPath();
    drawTorsoContour(ctx);
    ctx.fillStyle = skinGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Sculpted Clavicles
    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.6, 20);
    ctx.bezierCurveTo(-effShoulderW * 0.3, 26, -16, 28, -3, 32);
    ctx.moveTo(3, 32);
    ctx.bezierCurveTo(16, 28, effShoulderW * 0.3, 26, effShoulderW * 0.6, 20);
    ctx.strokeStyle = `${skin.highlight}CC`;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Pectoral Curves
    const pecY = 82;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dir * 5, pecY - 6);
      ctx.bezierCurveTo(dir * 30, pecY + 10, dir * 60, pecY + 4, dir * 64, pecY - 12);
      ctx.strokeStyle = `${skin.shadow}66`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Sacred White Yajnopavita
    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.5, 18);
    ctx.bezierCurveTo(-effShoulderW * 0.15, pecY + 30, effWaistW * 0.35, pecY + 105, effHipW * 0.85, torsoH);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Crimson Silk Angavastra (Draped across left shoulder)
    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.75, 14);
    ctx.bezierCurveTo(-effShoulderW * 0.85, 45, -effShoulderW * 0.8, 120, -effShoulderW * 0.68, 230);
    ctx.lineTo(-effShoulderW * 0.42, 230);
    ctx.bezierCurveTo(-effShoulderW * 0.55, 120, -effShoulderW * 0.4, 45, -20, 20);
    ctx.closePath();

    const shawlGrad = ctx.createLinearGradient(-effShoulderW * 0.8, 0, -effShoulderW * 0.4, 230);
    shawlGrad.addColorStop(0.0, SILK_CRIMSON.highlight);
    shawlGrad.addColorStop(0.5, SILK_CRIMSON.base);
    shawlGrad.addColorStop(1.0, SILK_CRIMSON.shadow);
    ctx.fillStyle = shawlGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  ctx.restore(); // Torso

  // 6. Golden Kamarbandh Belt (Royal warrior girdle covering waist seam)
  ctx.save();
  ctx.translate(0, hipY);
  const beltW = effHipW * 1.08;
  const beltH = 18;
  const beltGrad = createGoldGradient(ctx, -beltW, -10, beltW, 8);

  ctx.beginPath();
  ctx.rect(-beltW, -10, beltW * 2, beltH);
  ctx.fillStyle = beltGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Belt gold border trims
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-beltW, -7);
  ctx.lineTo(beltW, -7);
  ctx.moveTo(-beltW, 5);
  ctx.lineTo(beltW, 5);
  ctx.stroke();

  // Royal Sun-Medallion Buckle
  ctx.beginPath();
  ctx.arc(0, -1, 11, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  drawGemCabochon(ctx, 0, -1, 5, 5, 'ruby');
  ctx.restore();

  // 7. Articulated Arms (anatomy.ts - Zero visible ball joints)
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  // Staged arm angles based on action
  let lShoulder = 0.20;
  let lElbow = 0.35;
  let lMudra: PremiumHandMudra = 'relaxed';

  let rShoulder = -0.20;
  let rElbow = 0.35;
  let rMudra: PremiumHandMudra = 'relaxed';

  if (action === 'touch_armor') {
    // Right hand resting gently and thoughtfully on breastplate
    rShoulder = -0.45;
    rElbow = 1.25;
    rMudra = 'thoughtful_chin_touch';
  } else if (action === 'offer_donation') {
    // Both hands cupped forward in dignified, sacred offering
    lShoulder = 0.55;
    lElbow = 0.95;
    lMudra = 'open_reach';
    rShoulder = -0.55;
    rElbow = 0.95;
    rMudra = 'open_reach';
  } else if (action === 'receive_shakti') {
    // Raised right arm holding celestial Shakti spear
    rShoulder = -0.85;
    rElbow = 0.45;
    rMudra = 'staff_grip';
  } else if (action === 'contemplate') {
    // Left hand thoughtfully at heart, right hand at hip
    lShoulder = 0.40;
    lElbow = 1.15;
    lMudra = 'thoughtful_chin_touch';
  }

  // Left Arm
  drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
    shoulderAngle: lShoulder,
    elbowAngle: lElbow,
    mudra: lMudra,
    isRight: false,
    muscleMass: 1.15,
    skin,
    ornamentType: state === 'before_donation' ? 'gold_armlet' : 'none',
    isClawed: false,
    showAlta: false,
  });

  // Right Arm
  drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
    shoulderAngle: rShoulder,
    elbowAngle: rElbow,
    mudra: rMudra,
    isRight: true,
    muscleMass: 1.15,
    skin,
    ornamentType: state === 'before_donation' ? 'gold_armlet' : 'none',
    isClawed: false,
    showAlta: false,
  });

  // Golden Kshatriya Shoulder Pauldrons (Deltoid armor bridging torso and arms seamlessly)
  if (state === 'before_donation') {
    for (const dir of [-1, 1]) {
      const px = dir * armShoulderW;
      const py = armShoulderY;
      ctx.save();
      ctx.translate(px, py);

      const pW = 34;
      const pH = 40;
      const pGrad = createGoldGradient(ctx, -pW, -10, pW, pH);

      // Main curved pauldron plate conforming over deltoid cap
      ctx.beginPath();
      ctx.moveTo(-dir * 20, -12);
      ctx.bezierCurveTo(0, -18, dir * pW * 0.75, -8, dir * pW, 12);
      ctx.bezierCurveTo(dir * (pW + 4), 26, dir * pW * 0.45, pH, 0, pH);
      ctx.bezierCurveTo(-dir * 14, pH - 6, -dir * 20, 14, -dir * 20, -12);
      ctx.closePath();
      ctx.fillStyle = pGrad;
      ctx.fill();
      ctx.strokeStyle = GOLD_METALLIC.deepBronze;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Golden raised medallion on pauldron
      ctx.beginPath();
      ctx.arc(dir * 8, 12, 9, 0, Math.PI * 2);
      ctx.fillStyle = GOLD_METALLIC.brightSpecular;
      ctx.fill();
      ctx.strokeStyle = GOLD_METALLIC.richGold;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      drawGemCabochon(ctx, dir * 8, 12, 3.8, 3.8, 'ruby');

      // Solar radiance rays radiating from pauldron
      ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 5; r++) {
        const ang = (r * Math.PI) / 4 - Math.PI * 0.5;
        ctx.beginPath();
        ctx.moveTo(dir * 8 + Math.cos(ang) * 10, 12 + Math.sin(ang) * 10);
        ctx.lineTo(dir * 8 + Math.cos(ang) * 17, 12 + Math.sin(ang) * 17);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  // 8. Canonical Head & Crown
  drawKarnaHead(ctx, headCenterY, p);

  // 9. Celestial Shakti Astra Spear (when held)
  if (p.holdingShakti) {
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

    // Spear blade divine electric aura
    const sAura = ctx.createRadialGradient(spearX, spearTopY - 30, 5, spearX, spearTopY - 30, 55);
    sAura.addColorStop(0.0, 'rgba(255, 255, 255, 0.7)');
    sAura.addColorStop(0.4, 'rgba(244, 208, 63, 0.4)');
    sAura.addColorStop(1.0, 'rgba(244, 208, 63, 0)');
    ctx.fillStyle = sAura;
    ctx.beginPath();
    ctx.arc(spearX, spearTopY - 30, 55, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  ctx.restore();
}
