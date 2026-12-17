/**
 * upanishad_characters_premium.ts - Authoritative Rigs for Sage Uddalaka & Shvetaketu
 * 100% Executable TypeScript Canvas 2D Vector Illustration. Zero raster dependencies.
 * Built on the approved Shared Premium Illustration Architecture.
 */

import {
  createGoldGradient,
  createRadialSkinGradient,
  createSkinGradient,
  drawGemCabochon,
  GOLD_METALLIC,
  SkinShading,
} from '../../illustration/materials';
import { drawGroundContactShadow } from '../../illustration/lighting';
import { drawTaperedStroke } from '../../illustration/paths';
import { clamp, lerp } from '../../math';
import {
  drawArticulatedArm,
  drawArticulatedLeg,
  PremiumHandMudra,
} from './anatomy';
import {
  drawDetailedEye,
  drawSculptedNose,
  drawSculptedMouth,
  drawLayeredBeard,
} from './face';

export const VEDIC_SKIN_PALETTE = {
  elderHighlight: '#FDEBD0',
  elderMidtone: '#F5CBA7',
  elderBase: '#DC7633',
  elderShadow: '#A04000',
  elderDeepShadow: '#6E2C00',
  elderOutline: '#3E1800',

  youthHighlight: '#FEF9E7',
  youthMidtone: '#FAD7A0',
  youthBase: '#E59866',
  youthShadow: '#BA4A00',
  youthDeepShadow: '#78281F',
  youthOutline: '#4A1C08',
};

// ============================================================================
// 1. SAGE UDDALAKA (Venerable Vedic Rishi)
// ============================================================================
export interface UddalakaPremiumParams {
  x: number;
  y: number;
  scale?: number;
  headPan?: number;
  headTilt?: number;
  teachingGesture?: number; // 0.0 to 1.0 (pointing to the salt water / explaining Tat Tvam Asi)
  breath?: number;
  showFloorShadow?: boolean;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  smile?: number;
}

export function renderUddalakaPremium(
  ctx: CanvasRenderingContext2D,
  params: UddalakaPremiumParams
): void {
  const {
    x,
    y,
    scale = 1.0,
    headPan = 0.2,
    headTilt = 0.04,
    teachingGesture = 0.5,
    breath = 0.5,
    showFloorShadow = true,
    blink = 0.0,
    gazeX = 0.35,
    gazeY = 0.25,
    smile = 0.3,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const breathOff = Math.sin(breath * Math.PI * 2) * 3;
  const ankleY = 0;
  const hipY = -410 + breathOff * 0.5;
  const torsoBaseY = -650 + breathOff;
  const shoulderY = torsoBaseY + 12 - breath * 4;
  const headCenterY = -705;

  const skin: SkinShading = {
    highlight: VEDIC_SKIN_PALETTE.elderHighlight,
    midtone: VEDIC_SKIN_PALETTE.elderMidtone,
    base: VEDIC_SKIN_PALETTE.elderBase,
    shadow: VEDIC_SKIN_PALETTE.elderShadow,
    deepShadow: VEDIC_SKIN_PALETTE.elderDeepShadow,
    inkOutline: VEDIC_SKIN_PALETTE.elderOutline,
  };

  if (showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 14, 180, 34, 0.75);
  }

  // Feet firmly grounded at ankleY on floor contact shadow (Zero mid-air floating!)
  const drawUddalakaFoot = (fx: number, fy: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(fx, fy);
    const dir = isRight ? 1 : -1;
    const footW = 50;
    const footH = 20;

    const footGrad = createSkinGradient(ctx, -14, 0, footW, footH, skin);
    ctx.beginPath();
    ctx.moveTo(-12 * dir, -4);
    ctx.bezierCurveTo(-18 * dir, 6, -15 * dir, footH, -4 * dir, footH);
    ctx.lineTo(footW * dir - 10 * dir, footH);
    ctx.bezierCurveTo(footW * dir, footH, footW * dir + 4 * dir, footH - 4, footW * dir, footH - 8);
    ctx.bezierCurveTo(footW * dir - 4 * dir, footH - 14, footW * dir - 18 * dir, -2, 4 * dir, -4);
    ctx.closePath();
    ctx.fillStyle = footGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Toes
    for (let i = 0; i < 4; i++) {
      const tx = (footW - 6 - i * 8.0) * dir;
      ctx.beginPath();
      ctx.moveTo(tx, footH - 2);
      ctx.lineTo(tx, footH - 8);
      ctx.strokeStyle = `${skin.deepShadow}66`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    ctx.restore();
  };

  drawUddalakaFoot(-38, ankleY, false);
  drawUddalakaFoot(38, ankleY, true);

  // Ascetic Ochre/Bark Dhoti extending seamlessly from hipY (-410) to ankleY (0)
  const dhotiH = 410;
  const cuffY = dhotiH - 12;
  ctx.save();
  ctx.translate(0, hipY);

  const dhotiGrad = ctx.createLinearGradient(0, 0, 0, dhotiH);
  dhotiGrad.addColorStop(0.0, '#EDBB99');
  dhotiGrad.addColorStop(0.4, '#D35400');
  dhotiGrad.addColorStop(1.0, '#7E2802');

  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-34, 12, -72, 65, -75, 160);
  ctx.bezierCurveTo(-78, 260, -66, 340, -46, cuffY);
  ctx.lineTo(-12, cuffY);
  ctx.bezierCurveTo(-14, 300, -18, 160, 0, 45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = '#511E02';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(34, 12, 72, 65, 75, 160);
  ctx.bezierCurveTo(78, 260, 66, 340, 46, cuffY);
  ctx.lineTo(12, cuffY);
  ctx.bezierCurveTo(14, 300, 18, 160, 0, 45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = '#511E02';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Bark Cord Belt
  ctx.beginPath();
  ctx.rect(-50, -4, 100, 12);
  ctx.fillStyle = '#6E2C00';
  ctx.fill();
  ctx.strokeStyle = '#3E1800';
  ctx.lineWidth = 1.0;
  ctx.stroke();
  ctx.restore();

  // Ascetic Torso with Janeu & Rudraksha Mala
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const effShoulderW = 92;
  const effChestW = 78;
  const effWaistW = 56;
  const effHipW = 70;
  const torsoH = 240;

  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-28, 8, -effShoulderW * 0.65, 0, -effShoulderW, 14);
  ctx.bezierCurveTo(-effShoulderW - 8, 38, -effChestW - 6, 75, -effChestW, 105);
  ctx.bezierCurveTo(-effChestW + 4, 155, -effWaistW - 4, 195, -effWaistW, 215);
  ctx.bezierCurveTo(-effWaistW - 2, 230, -effHipW, 238, -effHipW, torsoH);
  ctx.lineTo(effHipW, torsoH);
  ctx.bezierCurveTo(effHipW, 238, effWaistW + 2, 230, effWaistW, 215);
  ctx.bezierCurveTo(effWaistW + 4, 195, effChestW - 4, 155, effChestW, 105);
  ctx.bezierCurveTo(effChestW + 6, 75, effShoulderW + 8, 38, effShoulderW, 14);
  ctx.bezierCurveTo(effShoulderW * 0.65, 0, 28, 8, 0, 10);
  ctx.closePath();

  const torsoGrad = createSkinGradient(ctx, -effChestW, 0, effChestW, torsoH, skin);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Clavicles & Weathered Ribs
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.6, 20);
  ctx.bezierCurveTo(-effShoulderW * 0.3, 26, -16, 28, -3, 32);
  ctx.moveTo(3, 32);
  ctx.bezierCurveTo(16, 28, effShoulderW * 0.3, 26, effShoulderW * 0.6, 20);
  ctx.strokeStyle = `${skin.highlight}BB`;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Sacred Janeu Thread
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.5, 18);
  ctx.bezierCurveTo(-effShoulderW * 0.15, 110, effWaistW * 0.35, 185, effHipW * 0.85, torsoH);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Rudraksha Mala (Beaded Garland)
  const beadCount = 18;
  for (let b = 0; b < beadCount; b++) {
    const u = (b / (beadCount - 1)) * 2 - 1;
    const bx = u * 42;
    const by = 26 + Math.cos(u * Math.PI * 0.5) * 65;
    ctx.beginPath();
    ctx.arc(bx, by, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = '#511E02';
    ctx.fill();
    ctx.strokeStyle = '#7E2802';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  ctx.restore(); // Torso

  // Articulated Arms
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  // Left Arm (Relaxed / holding sacred water spritzer)
  drawArticulatedArm(ctx, -armShoulderW + headPan * 8, armShoulderY, {
    shoulderAngle: 0.18,
    elbowAngle: 0.38,
    wristAngle: -0.05,
    mudra: 'relaxed',
    isRight: false,
    muscleMass: 1.1,
    skin,
    ornamentType: 'rudraksha_wristlet',
    isClawed: false,
    showAlta: false,
  });

  // Right Arm (Teaching / Chin Mudra pointing out the salt essence)
  const teachAngle = 0.25 + teachingGesture * 0.35;
  drawArticulatedArm(ctx, armShoulderW + headPan * 8, armShoulderY, {
    shoulderAngle: -teachAngle,
    elbowAngle: 0.55 + teachingGesture * 0.25,
    wristAngle: 0.1,
    mudra: 'chin_mudra',
    isRight: true,
    muscleMass: 1.1,
    skin,
    ornamentType: 'rudraksha_wristlet',
    isClawed: false,
    showAlta: false,
  });

  // -------------------------------------------------------------
  // Smooth Contoured Neck (Rendered BEFORE Head for seamless overlap)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(headTilt);

  const neckW = 26;
  const neckTopY = 16;
  const neckBottomY = 76;
  const neckShift = headPan * 6;

  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, skin);

  ctx.beginPath();
  ctx.moveTo(-neckW + neckShift * 0.4, neckTopY);
  ctx.bezierCurveTo(-neckW - 3, 34, -neckW - 5, 55, -neckW - 8 + neckShift * 0.3, neckBottomY);
  ctx.lineTo(neckW + 8 + neckShift * 0.3, neckBottomY);
  ctx.bezierCurveTo(neckW + 5, 55, neckW + 3, 34, neckW + neckShift * 0.4, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle sternocleidomastoid muscle line
  ctx.beginPath();
  ctx.moveTo(-3 + neckShift * 0.5, neckTopY + 12);
  ctx.bezierCurveTo(-5 + neckShift * 0.4, 38, -8 + neckShift * 0.3, 56, -10 + neckShift * 0.3, neckBottomY);
  ctx.strokeStyle = `${skin.shadow}66`;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Jaw drop shadow onto neck
  ctx.beginPath();
  ctx.ellipse(headPan * 4, 34, 28, 10, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(70, 30, 10, 0.38)';
  ctx.fill();

  // -------------------------------------------------------------
  // Head & Flowing Silver Rishi Beard (Polished Benchmark Anatomy)
  // -------------------------------------------------------------
  const headW = 44;
  const cheekW = 39;
  const browY = -20;
  const eyeY = -6;
  const noseTipY = 14;
  const mouthY = 28;
  const chinY = 44;

  // 1. Back Hair & Matted Jata Volume (Behind cranium and shoulders)
  const hairBackGrad = ctx.createRadialGradient(headPan * 6, -34, 10, headPan * 6, -34, 48);
  hairBackGrad.addColorStop(0.0, '#5D6D7E');
  hairBackGrad.addColorStop(0.55, '#34495E');
  hairBackGrad.addColorStop(1.0, '#1C2833');

  ctx.beginPath();
  ctx.ellipse(headPan * 6, -28, headW * 0.88, 32, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairBackGrad;
  ctx.fill();

  // 2. Ascetic Vedic Rishi Jata (Natural Textured Matted Coils bound with Rudraksha)
  const jataBaseY = -36;
  const jataX = headPan * 6;

  // Dense matted silver-charcoal hair bun body (Organic matte ascetic texture, zero chrome glare)
  const jataGrad = ctx.createRadialGradient(jataX - 3, jataBaseY - 12, 4, jataX, jataBaseY - 12, 28);
  jataGrad.addColorStop(0.0, '#7F8C8D');
  jataGrad.addColorStop(0.40, '#566573');
  jataGrad.addColorStop(0.80, '#2C3E50');
  jataGrad.addColorStop(1.0, '#1C2833');

  ctx.beginPath();
  ctx.ellipse(jataX, jataBaseY - 12, 24, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = jataGrad;
  ctx.fill();
  ctx.strokeStyle = '#1C2833';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Organic coiled matted hair lock ridges
  const lockAngles = [-0.5, -0.25, 0.0, 0.25, 0.5];
  for (const a of lockAngles) {
    ctx.save();
    ctx.translate(jataX, jataBaseY - 12);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 16, 0, 0, Math.PI);
    ctx.strokeStyle = 'rgba(213, 216, 220, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 2, 13, 16, 0, 0, Math.PI);
    ctx.strokeStyle = 'rgba(44, 62, 80, 0.65)';
    ctx.lineWidth = 1.0;
    ctx.stroke();
    ctx.restore();
  }

  // Sacred Rudraksha Bead Garland binding the Jata base
  const jataBeads = 8;
  for (let b = 0; b < jataBeads; b++) {
    const u = (b / (jataBeads - 1)) * 2 - 1;
    const bx = jataX + u * 20;
    const by = jataBaseY + 4 - Math.abs(u) * 4;

    // Rudraksha bead
    const rGrad = ctx.createRadialGradient(bx - 1, by - 1, 1, bx, by, 3.8);
    rGrad.addColorStop(0.0, '#784212');
    rGrad.addColorStop(0.7, '#4D2406');
    rGrad.addColorStop(1.0, '#281303');
    ctx.beginPath();
    ctx.arc(bx, by, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = rGrad;
    ctx.fill();
    ctx.strokeStyle = '#281303';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // Sacred faceted ridges on rudraksha
    ctx.beginPath();
    ctx.moveTo(bx - 2.5, by);
    ctx.quadraticCurveTo(bx, by - 1.8, bx + 2.5, by);
    ctx.strokeStyle = '#935116';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // Flowing back hair locks cascading over both shoulders
  for (let s = -2; s <= 2; s++) {
    const sx = headPan * 6 + s * 10;
    ctx.beginPath();
    ctx.moveTo(sx, -24);
    ctx.quadraticCurveTo(sx + (s > 0 ? 10 : -10), 18, sx + (s > 0 ? 15 : -15), 75);
    ctx.strokeStyle = 'rgba(189, 195, 199, 0.70)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  // 3. Head & Mandible Contour (Dashatala Proportions)
  const craniumGrad = ctx.createRadialGradient(headPan * 6 - 3, browY - 4, 12, headPan * 5, 10, 75);
  craniumGrad.addColorStop(0.0, skin.highlight);
  craniumGrad.addColorStop(0.40, skin.midtone);
  craniumGrad.addColorStop(0.82, skin.base);
  craniumGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.moveTo(-headW * 0.74 + headPan * 6, -28);
  ctx.bezierCurveTo(-headW * 0.4, -34, headW * 0.4, -34, headW * 0.74 + headPan * 6, -28);
  ctx.bezierCurveTo(headW * 0.86 + headPan * 8, browY, cheekW * 0.84 + headPan * 8, 12, cheekW * 0.76 + headPan * 8, 22);
  ctx.bezierCurveTo(cheekW * 0.58 + headPan * 6, 36, 16 + headPan * 3, chinY, headPan * 3, chinY);
  ctx.bezierCurveTo(-16 + headPan * 3, chinY, -cheekW * 0.58 + headPan * 6, 36, -cheekW * 0.76 + headPan * 8, 22);
  ctx.bezierCurveTo(-cheekW * 0.84 + headPan * 8, 12, -headW * 0.86 + headPan * 8, browY, -headW * 0.74 + headPan * 6, -28);
  ctx.closePath();
  ctx.fillStyle = craniumGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Temple silver hair locks framing temples
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * (headW * 0.72) + headPan * 6, browY - 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 3, 10, dir * 2, 20, -dir * 2, 28);
    ctx.strokeStyle = '#BDC3C7';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  // 4. Rishi Ears with Rudraksha Studs
  const drawRishiEar = (earX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(earX, 0);
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.bezierCurveTo(dir * 8, -7, dir * 9, 8, dir * 2, 13);
    ctx.bezierCurveTo(dir * 1, 15, 0, 13, 0, 9);
    ctx.closePath();
    ctx.fillStyle = skin.base;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Rudraksha stud in earlobe
    ctx.beginPath();
    ctx.arc(dir * 2, 11, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#511E02';
    ctx.fill();
    ctx.strokeStyle = '#D35400';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  };

  if (headPan > -0.65) drawRishiEar(-headW * 0.74 + headPan * 6, false);
  if (headPan < 0.65) drawRishiEar(headW * 0.74 + headPan * 6, true);

  // 5. Sacred Tripundra (Three Crisp White Ash Lines on Forehead with Vermilion Bindu)
  for (let l = -1; l <= 1; l++) {
    const ly = browY - 8 + l * 3.5;
    ctx.beginPath();
    ctx.moveTo(-18 + headPan * 6, ly);
    ctx.lineTo(18 + headPan * 6, ly);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(headPan * 6, browY - 8, 2.4, 0, Math.PI * 2);
  ctx.fillStyle = '#E53935';
  ctx.fill();

  // 6. Silver Eyebrows
  drawTaperedStroke(
    ctx,
    { x: -30 + headPan * 8, y: browY + 1 },
    { x: -20 + headPan * 8, y: browY - 4 },
    { x: -11 + headPan * 9, y: browY - 3 },
    { x: -4 + headPan * 10, y: browY + 1 },
    1.0,
    2.5,
    '#E5E7E9'
  );
  drawTaperedStroke(
    ctx,
    { x: 4 + headPan * 10, y: browY + 1 },
    { x: 11 + headPan * 9, y: browY - 3 },
    { x: 20 + headPan * 8, y: browY - 4 },
    { x: 30 + headPan * 8, y: browY + 1 },
    2.5,
    1.0,
    '#E5E7E9'
  );

  // 7. Wise Kind Eyes (Kamal Nayan Proportions)
  drawDetailedEye(ctx, -14 + headPan * 6, eyeY, {
    isRight: false,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 11,
    eyeHeight: 5.6,
    eyeColor: 'wise_charcoal',
    skin,
  });

  drawDetailedEye(ctx, 14 + headPan * 6, eyeY, {
    isRight: true,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 11,
    eyeHeight: 5.6,
    eyeColor: 'wise_charcoal',
    skin,
  });

  // Laughter crinkles / wisdom lines around outer corners
  ctx.strokeStyle = 'rgba(110, 44, 0, 0.30)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-24 + headPan * 6, eyeY - 2);
  ctx.lineTo(-28 + headPan * 6, eyeY - 3);
  ctx.moveTo(-24 + headPan * 6, eyeY + 2);
  ctx.lineTo(-29 + headPan * 6, eyeY + 3);
  ctx.moveTo(24 + headPan * 6, eyeY - 2);
  ctx.lineTo(28 + headPan * 6, eyeY - 3);
  ctx.moveTo(24 + headPan * 6, eyeY + 2);
  ctx.lineTo(29 + headPan * 6, eyeY + 3);
  ctx.stroke();

  // 8. Weathered Aquiline Nose
  drawSculptedNose(ctx, headPan * 6, browY + 4, 14, {
    pan: headPan,
    skin,
    width: 13,
  });

  // 9. Flowing Silver Rishi Beard & Mustache
  drawLayeredBeard(ctx, headPan * 6, mouthY - 4, {
    length: 110,
    width: 64,
    sway: 0.05,
    pan: headPan,
    style: 'flowing_rishi',
  });

  // Noble, Compassionate Smile on Lips
  drawSculptedMouth(ctx, headPan * 6, mouthY, {
    smile: smile,
    width: 14,
    pan: headPan,
    lipPalette: {
      upperTop: '#BA4A00',
      upperBottom: '#78281F',
      lowerTop: '#E59866',
      lowerBottom: '#935116',
    },
  });

  ctx.restore(); // Head
  ctx.restore(); // Uddalaka
}

// ============================================================================
// 2. SHVETAKETU (Young Vedic Student)
// ============================================================================
export interface ShvetaketuPremiumParams {
  x: number;
  y: number;
  scale?: number;
  headPan?: number;
  headTilt?: number;
  sipAction?: number; // 0.0: holding bowl, 1.0: lifting to lips to sip
  wonder?: number; // 0.0 to 1.0: eyes wide in philosophical revelation
  breath?: number;
  showFloorShadow?: boolean;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
}

export function renderShvetaketuPremium(
  ctx: CanvasRenderingContext2D,
  params: ShvetaketuPremiumParams
): void {
  const {
    x,
    y,
    scale = 0.95,
    headPan = -0.2,
    headTilt = -0.02,
    sipAction = 0.0,
    wonder = 0.5,
    breath = 0.5,
    showFloorShadow = true,
    blink = 0.0,
    gazeX = -0.3,
    gazeY = -0.15,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const breathOff = Math.sin(breath * Math.PI * 2) * 3;
  const ankleY = 0;
  const hipY = -390 + breathOff * 0.5;
  const torsoBaseY = -620 + breathOff;
  const shoulderY = torsoBaseY + 12 - breath * 4;
  const headCenterY = -670;

  const skin: SkinShading = {
    highlight: VEDIC_SKIN_PALETTE.youthHighlight,
    midtone: VEDIC_SKIN_PALETTE.youthMidtone,
    base: VEDIC_SKIN_PALETTE.youthBase,
    shadow: VEDIC_SKIN_PALETTE.youthShadow,
    deepShadow: VEDIC_SKIN_PALETTE.youthDeepShadow,
    inkOutline: VEDIC_SKIN_PALETTE.youthOutline,
  };

  if (showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 14, 160, 30, 0.72);
  }

  // Feet firmly grounded at ankleY on contact shadow (Zero mid-air floating!)
  const drawShvetaketuFoot = (fx: number, fy: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(fx, fy);
    const dir = isRight ? 1 : -1;
    const footW = 48;
    const footH = 18;

    const footGrad = createSkinGradient(ctx, -12, 0, footW, footH, skin);
    ctx.beginPath();
    ctx.moveTo(-10 * dir, -4);
    ctx.bezierCurveTo(-16 * dir, 5, -14 * dir, footH, -3 * dir, footH);
    ctx.lineTo(footW * dir - 8 * dir, footH);
    ctx.bezierCurveTo(footW * dir, footH, footW * dir + 3 * dir, footH - 3, footW * dir, footH - 7);
    ctx.bezierCurveTo(footW * dir - 3 * dir, footH - 12, footW * dir - 16 * dir, -2, 3 * dir, -4);
    ctx.closePath();
    ctx.fillStyle = footGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const tx = (footW - 5 - i * 7.5) * dir;
      ctx.beginPath();
      ctx.moveTo(tx, footH - 2);
      ctx.lineTo(tx, footH - 7);
      ctx.strokeStyle = `${skin.deepShadow}66`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    ctx.restore();
  };

  drawShvetaketuFoot(-34, ankleY, false);
  drawShvetaketuFoot(34, ankleY, true);

  // Student White/Cream Cotton Dhoti extending from hipY (-390) down to ankleY (0)
  const dhotiH = 390;
  const cuffY = dhotiH - 12;
  ctx.save();
  ctx.translate(0, hipY);

  const dhotiGrad = ctx.createLinearGradient(0, 0, 0, dhotiH);
  dhotiGrad.addColorStop(0.0, '#FFFFFF');
  dhotiGrad.addColorStop(0.5, '#F9EBEA');
  dhotiGrad.addColorStop(1.0, '#D5D8DC');

  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-30, 12, -65, 65, -68, 150);
  ctx.bezierCurveTo(-70, 245, -58, 320, -40, cuffY);
  ctx.lineTo(-10, cuffY);
  ctx.bezierCurveTo(-12, 280, -16, 150, 0, 40);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = '#7B7D7D';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(30, 12, 65, 65, 68, 150);
  ctx.bezierCurveTo(70, 245, 58, 320, 40, cuffY);
  ctx.lineTo(10, cuffY);
  ctx.bezierCurveTo(12, 280, 16, 150, 0, 40);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = '#7B7D7D';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Simple Red Munja Girdle
  ctx.fillStyle = '#C0392B';
  ctx.fillRect(-42, -4, 84, 8);
  ctx.restore();

  // Torso
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const effShoulderW = 86;
  const effChestW = 72;
  const effWaistW = 52;
  const effHipW = 66;
  const torsoH = 230;

  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-26, 8, -effShoulderW * 0.65, 0, -effShoulderW, 14);
  ctx.bezierCurveTo(-effShoulderW - 6, 38, -effChestW - 4, 75, -effChestW, 105);
  ctx.bezierCurveTo(-effChestW + 4, 155, -effWaistW - 4, 190, -effWaistW, 205);
  ctx.bezierCurveTo(-effWaistW - 2, 220, -effHipW, 228, -effHipW, torsoH);
  ctx.lineTo(effHipW, torsoH);
  ctx.bezierCurveTo(effHipW, 228, effWaistW + 2, 220, effWaistW, 205);
  ctx.bezierCurveTo(effWaistW + 4, 190, effChestW - 4, 155, effChestW, 105);
  ctx.bezierCurveTo(effChestW + 4, 75, effShoulderW + 6, 38, effShoulderW, 14);
  ctx.bezierCurveTo(effShoulderW * 0.65, 0, 26, 8, 0, 10);
  ctx.closePath();

  const torsoGrad = createSkinGradient(ctx, -effChestW, 0, effChestW, torsoH, skin);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Sacred White Janeu Thread
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.5, 18);
  ctx.bezierCurveTo(-effShoulderW * 0.15, 105, effWaistW * 0.35, 175, effHipW * 0.85, torsoH);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.restore(); // Torso

  // Articulated Arms (Holding Clay Water Bowl or Lifting to Sip)
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  // When sipAction > 0, arms lift bowl towards lips (headCenterY + 38)
  // When sipAction == 0, arms hold bowl naturally at chest height
  const sipLift = clamp(sipAction, 0, 1);
  const bowlY = lerp(shoulderY + 115, headCenterY + 45, sipLift);
  const bowlX = headPan * 8;

  const armAngle = lerp(0.22, 0.48, sipLift);
  const elbowAngle = lerp(0.48, 0.90, sipLift);

  drawArticulatedArm(ctx, -armShoulderW + headPan * 8, armShoulderY, {
    shoulderAngle: armAngle,
    elbowAngle: -elbowAngle,
    wristAngle: -0.15,
    mudra: 'open_reach',
    isRight: false,
    muscleMass: 1.0,
    skin,
    ornamentType: 'none',
    isClawed: false,
    showAlta: false,
  });

  drawArticulatedArm(ctx, armShoulderW + headPan * 8, armShoulderY, {
    shoulderAngle: -armAngle,
    elbowAngle: elbowAngle,
    wristAngle: 0.15,
    mudra: 'open_reach',
    isRight: true,
    muscleMass: 1.0,
    skin,
    ornamentType: 'none',
    isClawed: false,
    showAlta: false,
  });

  // Earthen Clay Water Bowl held directly in hands
  ctx.save();
  ctx.translate(bowlX, bowlY);

  const bowlGrad = ctx.createLinearGradient(-25, 0, 25, 20);
  bowlGrad.addColorStop(0.0, '#E59866');
  bowlGrad.addColorStop(0.6, '#BA4A00');
  bowlGrad.addColorStop(1.0, '#6E2C00');

  ctx.beginPath();
  ctx.ellipse(0, 0, 24, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#AED6F1'; // Crystal water surface
  ctx.fill();

  // Decaying concentric ripples on water surface
  const rippleT = (sipAction > 0.05 ? sipAction * 8 : Math.sin(breath * Math.PI) * 4);
  const rippleR = 5 + (rippleT % 7);
  const rippleAlpha = Math.max(0, 0.45 - (rippleR / 15));
  ctx.beginPath();
  ctx.ellipse(0, 0, rippleR * 1.6, rippleR * 0.55, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255, 255, 255, ${rippleAlpha})`;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.bezierCurveTo(-26, 16, -16, 24, 0, 26);
  ctx.bezierCurveTo(16, 24, 26, 16, 24, 0);
  ctx.closePath();
  ctx.fillStyle = bowlGrad;
  ctx.fill();
  ctx.strokeStyle = '#511E02';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore(); // Bowl

  // -------------------------------------------------------------
  // Smooth Contoured Youth Neck (Rendered BEFORE Head for seamless overlap)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(headTilt);

  const neckW = 24;
  const neckTopY = 16;
  const neckBottomY = 74;
  const neckShift = headPan * 6;

  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, skin);

  ctx.beginPath();
  ctx.moveTo(-neckW + neckShift * 0.4, neckTopY);
  ctx.bezierCurveTo(-neckW - 3, 34, -neckW - 5, 55, -neckW - 8 + neckShift * 0.3, neckBottomY);
  ctx.lineTo(neckW + 8 + neckShift * 0.3, neckBottomY);
  ctx.bezierCurveTo(neckW + 5, 55, neckW + 3, 34, neckW + neckShift * 0.4, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Sternocleidomastoid line
  ctx.beginPath();
  ctx.moveTo(-3 + neckShift * 0.5, neckTopY + 12);
  ctx.bezierCurveTo(-5 + neckShift * 0.4, 38, -8 + neckShift * 0.3, 56, -10 + neckShift * 0.3, neckBottomY);
  ctx.strokeStyle = `${skin.shadow}66`;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Jaw drop shadow onto neck
  ctx.beginPath();
  ctx.ellipse(headPan * 4, 32, 26, 10, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(70, 30, 10, 0.35)';
  ctx.fill();

  // -------------------------------------------------------------
  // Head & Shikha (Polished Vedic Youth Anatomy)
  // -------------------------------------------------------------
  const headW = 40;
  const cheekW = 35;
  const browY = -20;
  const eyeY = -6;
  const noseTipY = 14;
  const mouthY = 27;
  const chinY = 38;

  // 1. Back Hair Volume (Dense young dark hair behind cranium)
  const hairBackGrad = ctx.createRadialGradient(headPan * 6, -24, 8, headPan * 6, -24, 44);
  hairBackGrad.addColorStop(0.0, '#2A1406');
  hairBackGrad.addColorStop(0.55, '#160B04');
  hairBackGrad.addColorStop(1.0, '#0A0401');

  ctx.beginPath();
  ctx.ellipse(headPan * 6, -22, headW * 0.9, 30, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairBackGrad;
  ctx.fill();

  // 2. Vedic Shikha Topknot (Upper Back Crown, bound with subtle gold band)
  const shikhaX = headPan * 6;
  const shikhaY = -48;

  // Natural dark hair gathered smoothly at the upper crown
  ctx.beginPath();
  ctx.ellipse(shikhaX, shikhaY, 11, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#160B04';
  ctx.fill();

  // Subtle gold band securing the shikha base
  ctx.fillStyle = '#F1C40F';
  ctx.fillRect(shikhaX - 4, -40, 8, 2.5);

  // Sleek single lock flowing naturally down behind the neck
  ctx.beginPath();
  ctx.moveTo(shikhaX + 2, shikhaY + 6);
  ctx.bezierCurveTo(shikhaX + 10, shikhaY + 20, shikhaX + 12, shikhaY + 36, shikhaX + 6, shikhaY + 52);
  ctx.strokeStyle = '#160B04';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // 3. Graceful Youth Head Contour with Defined Mandible (Dashatala Heroic Proportion)
  const craniumGrad = ctx.createRadialGradient(headPan * 6 - 3, browY - 4, 10, headPan * 4, 8, 65);
  craniumGrad.addColorStop(0.0, skin.highlight);
  craniumGrad.addColorStop(0.40, skin.midtone);
  craniumGrad.addColorStop(0.82, skin.base);
  craniumGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.moveTo(-headW * 0.74 + headPan * 6, -24);
  ctx.bezierCurveTo(-headW * 0.4, -30, headW * 0.4, -30, headW * 0.74 + headPan * 6, -24);
  ctx.bezierCurveTo(headW * 0.86 + headPan * 8, browY, cheekW * 0.82 + headPan * 8, 8, cheekW * 0.74 + headPan * 8, 18);
  ctx.bezierCurveTo(cheekW * 0.56 + headPan * 6, 30, 12 + headPan * 3, chinY, headPan * 3, chinY);
  ctx.bezierCurveTo(-12 + headPan * 3, chinY, -cheekW * 0.56 + headPan * 6, 30, -cheekW * 0.74 + headPan * 8, 18);
  ctx.bezierCurveTo(-cheekW * 0.82 + headPan * 8, 8, -headW * 0.86 + headPan * 8, browY, -headW * 0.74 + headPan * 6, -24);
  ctx.closePath();
  ctx.fillStyle = craniumGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Clean youth hairline framing forehead
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-headW * 0.74 + headPan * 6, browY - 10);
  ctx.bezierCurveTo(-headW * 0.35 + headPan * 6, browY - 18, headW * 0.35 + headPan * 6, browY - 18, headW * 0.74 + headPan * 6, browY - 10);
  ctx.bezierCurveTo(headW * 0.78 + headPan * 6, browY - 24, -headW * 0.78 + headPan * 6, browY - 24, -headW * 0.74 + headPan * 6, browY - 10);
  ctx.closePath();
  ctx.fillStyle = '#160B04';
  ctx.fill();
  ctx.restore();

  // Sacred Chandan Urdhva-Pundra on clean youth forehead
  ctx.beginPath();
  ctx.moveTo(-2.5 + headPan * 6, browY - 7);
  ctx.lineTo(0 + headPan * 6, browY - 1);
  ctx.lineTo(2.5 + headPan * 6, browY - 7);
  ctx.strokeStyle = '#FAD7A0';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(headPan * 6, browY - 4, 1.4, 0, Math.PI * 2);
  ctx.fillStyle = '#E53935';
  ctx.fill();

  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * (headW * 0.72) + headPan * 6, browY - 4);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 3, 8, dir * 2, 16, -dir * 2, 22);
    ctx.strokeStyle = '#1A0E05';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  // Subtle rosy cheek warmth
  const drawYouthBlush = (bx: number, by: number) => {
    const bg = ctx.createRadialGradient(bx, by, 2, bx, by, 14);
    bg.addColorStop(0.0, 'rgba(235, 120, 100, 0.20)');
    bg.addColorStop(0.7, 'rgba(235, 120, 100, 0.06)');
    bg.addColorStop(1.0, 'rgba(235, 120, 100, 0)');
    ctx.beginPath();
    ctx.arc(bx, by, 14, 0, Math.PI * 2);
    ctx.fillStyle = bg;
    ctx.fill();
  };
  drawYouthBlush(-18 + headPan * 8, 12);
  drawYouthBlush(18 + headPan * 8, 12);

  // 4. Youth Ears with Golden Kundala (Studs nestled naturally against jawline)
  const drawYouthEar = (earX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(earX, 0);
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.bezierCurveTo(dir * 8, -6, dir * 8, 6, dir * 2, 12);
    ctx.bezierCurveTo(dir * 1, 14, 0, 12, 0, 8);
    ctx.closePath();
    ctx.fillStyle = skin.base;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Golden Ear Kundala
    ctx.beginPath();
    ctx.arc(dir * 2, 10, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = '#F4D03F';
    ctx.fill();
    ctx.strokeStyle = '#B7950B';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  };

  if (headPan > -0.65) drawYouthEar(-headW * 0.72 + headPan * 6, false);
  if (headPan < 0.65) drawYouthEar(headW * 0.72 + headPan * 6, true);

  // 6. Arched Tapered Eyebrows
  drawTaperedStroke(
    ctx,
    { x: -24 + headPan * 8, y: browY + 1 },
    { x: -16 + headPan * 8, y: browY - 4 },
    { x: -8 + headPan * 9, y: browY - 3 },
    { x: -2 + headPan * 10, y: browY },
    1.0,
    2.2,
    '#211206'
  );
  drawTaperedStroke(
    ctx,
    { x: 2 + headPan * 10, y: browY },
    { x: 8 + headPan * 9, y: browY - 3 },
    { x: 16 + headPan * 8, y: browY - 4 },
    { x: 24 + headPan * 8, y: browY + 1 },
    2.2,
    1.0,
    '#211206'
  );

  // 7. Dignified, Serene Youth Lotus Eyes (Refined Kamal Nayan)
  const ew = 10.5;
  const eh = 5.2;
  drawDetailedEye(ctx, -13 + headPan * 6, eyeY, {
    isRight: false,
    blink,
    gazeX,
    gazeY,
    eyeWidth: ew,
    eyeHeight: eh,
    eyeColor: 'lotus_brown',
    skin,
  });

  drawDetailedEye(ctx, 13 + headPan * 6, eyeY, {
    isRight: true,
    blink,
    gazeX,
    gazeY,
    eyeWidth: ew,
    eyeHeight: eh,
    eyeColor: 'lotus_brown',
    skin,
  });

  // 8. Sculpted Clean Indian Aquiline Nose
  drawSculptedNose(ctx, headPan * 6, browY + 4, 12, {
    pan: headPan,
    skin,
    width: 12,
  });

  // 9. Expressive Lips with Youthful Warmth & Subtle Smile
  drawSculptedMouth(ctx, headPan * 8, mouthY, {
    smile: 0.26 + wonder * 0.22,
    speechOpen: sipAction * 0.45,
    width: 18,
    pan: headPan,
    lipPalette: {
      upperTop: '#BA4A00',
      upperBottom: '#78281F',
      lowerTop: '#E59866',
      lowerBottom: '#935116',
    },
  });

  ctx.restore(); // Head
  ctx.restore(); // Shvetaketu
}
