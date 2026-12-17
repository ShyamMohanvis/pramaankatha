/**
 * yudhishthira_premium.ts - Authoritative Master Rig for Dharmaraja Yudhishthira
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
import {
  drawArticulatedArm,
  drawArticulatedLeg,
  PremiumHandMudra,
} from './anatomy';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from './face';

export const YUDHISHTHIRA_CANONICAL = {
  skinHighlight: '#FDEBD0',
  skinMidtone: '#F5CBA7',
  skinBase: '#E59866',
  skinShadow: '#BA4A00',
  skinDeepShadow: '#78281F',
  inkOutline: '#4A1C08',
  dhotiHighlight: '#FCF3CF',
  dhotiBase: '#F39C12',
  dhotiShadow: '#B9770E',
  dhotiCrease: '#7D6608',
  shawlBase: '#922B21',
  shawlHighlight: '#C0392B',
  shawlShadow: '#641E16',
};

export interface YudhishthiraPremiumParams {
  x: number;
  y: number;
  scale?: number;

  // Head and Expression
  headPan?: number;
  headTilt?: number;
  smile?: number;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  browRaise?: number;

  // Stance & Acting
  torsoLean?: number;
  breath?: number;
  weightShift?: number;
  speechGesture?: number; // 0.0: listening, 1.0: extending hand to choose Nakula

  // Articulated Arms
  leftArm?: {
    shoulderAngle: number;
    elbowAngle: number;
    wristAngle?: number;
    mudra?: PremiumHandMudra;
  };
  rightArm?: {
    shoulderAngle: number;
    elbowAngle: number;
    wristAngle?: number;
    mudra?: PremiumHandMudra;
  };

  shawlSway?: number;
  sashSway?: number;
  showFloorShadow?: boolean;
}

export const DEFAULT_YUDHISHTHIRA_POSE: YudhishthiraPremiumParams = {
  x: 540,
  y: 1460,
  scale: 1.0,
  headPan: 0.0,
  headTilt: 0.0,
  smile: 0.18,
  blink: 0.0,
  gazeX: 0.0,
  gazeY: 0.0,
  browRaise: 0.0,
  torsoLean: 0.0,
  breath: 0.5,
  weightShift: 0.0,
  speechGesture: 0.0,
  leftArm: {
    shoulderAngle: 0.35,
    elbowAngle: 0.75,
    wristAngle: -0.1,
    mudra: 'thoughtful_chin_touch', // Hand over heart honoring Mother Kunti
  },
  rightArm: {
    shoulderAngle: -0.25,
    elbowAngle: 0.45,
    wristAngle: 0.1,
    mudra: 'open_reach', // Extended palm choosing Nakula
  },
  shawlSway: 0.0,
  sashSway: 0.0,
  showFloorShadow: true,
};

function drawYudhishthiraHead(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  params: YudhishthiraPremiumParams
): void {
  const pan = params.headPan ?? 0;
  const tilt = params.headTilt ?? 0;
  const blink = params.blink ?? 0;
  const gazeX = params.gazeX ?? 0;
  const gazeY = params.gazeY ?? 0;
  const browRaise = params.browRaise ?? 0;
  const smile = params.smile ?? 0.18;

  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(tilt);

  const headW = 48;
  const cheekW = 44;
  const browY = -24;
  const eyeY = -8;
  const noseTipY = 16;
  const mouthY = 32;
  const chinY = 44;
  const crownBaseY = -36;

  // 1. Back Hair Volume (Dense dark hair volume behind cranium and royal crown)
  const hairGrad = ctx.createRadialGradient(pan * 8, -50, 15, pan * 8, -50, 68);
  hairGrad.addColorStop(0.0, '#271408');
  hairGrad.addColorStop(0.5, '#150A04');
  hairGrad.addColorStop(1.0, '#090401');

  ctx.beginPath();
  ctx.ellipse(pan * 8, -48, headW * 0.95, 48, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairGrad;
  ctx.fill();

  // 2. Sculpted Noble Head & Jaw Contour (Classical Indian Heroic King)
  const craniumGrad = ctx.createRadialGradient(pan * 8, browY - 6, 12, pan * 4, 10, 85);
  craniumGrad.addColorStop(0.0, YUDHISHTHIRA_CANONICAL.skinHighlight);
  craniumGrad.addColorStop(0.40, YUDHISHTHIRA_CANONICAL.skinMidtone);
  craniumGrad.addColorStop(0.82, YUDHISHTHIRA_CANONICAL.skinBase);
  craniumGrad.addColorStop(1.0, YUDHISHTHIRA_CANONICAL.skinShadow);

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
  ctx.strokeStyle = YUDHISHTHIRA_CANONICAL.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle cheek warmth
  const blushGrad = ctx.createRadialGradient(pan * 10, 10, 2, pan * 10, 10, 22);
  blushGrad.addColorStop(0, 'rgba(215, 100, 50, 0.18)');
  blushGrad.addColorStop(1, 'rgba(215, 100, 50, 0)');
  ctx.fillStyle = blushGrad;
  ctx.beginPath();
  ctx.arc(pan * 10, 10, 22, 0, Math.PI * 2);
  ctx.fill();

  // Temple curls framing face under crown
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * (headW * 0.75) + pan * 8, browY - 4);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 4, 12, dir * 2, 22, -dir * 3, 30);
    ctx.strokeStyle = '#180C04';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
  }

  // 3. Ears & Royal Makara Kundalas (Nestled naturally against jawline)
  const drawEar = (isRight: boolean) => {
    ctx.save();
    const dir = isRight ? 1 : -1;
    const earX = dir * (headW * 0.76) + pan * 8;
    ctx.translate(earX, 0);

    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.bezierCurveTo(dir * 10, -8, dir * 10, 8, dir * 3, 14);
    ctx.bezierCurveTo(dir * 2, 16, 0, 14, 0, 10);
    ctx.closePath();
    ctx.fillStyle = YUDHISHTHIRA_CANONICAL.skinBase;
    ctx.fill();
    ctx.strokeStyle = YUDHISHTHIRA_CANONICAL.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Golden Sun-disc Kundala
    ctx.translate(dir * 2, 12);
    ctx.beginPath();
    ctx.arc(0, 3, 5.0, 0, Math.PI * 2);
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Ruby Center
    ctx.beginPath();
    ctx.arc(0, 3, 2.0, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.restore();
  };
  drawEar(false);
  drawEar(true);

  const skin = {
    highlight: YUDHISHTHIRA_CANONICAL.skinHighlight,
    midtone: YUDHISHTHIRA_CANONICAL.skinMidtone,
    base: YUDHISHTHIRA_CANONICAL.skinBase,
    shadow: YUDHISHTHIRA_CANONICAL.skinShadow,
    deepShadow: YUDHISHTHIRA_CANONICAL.skinDeepShadow,
    inkOutline: YUDHISHTHIRA_CANONICAL.inkOutline,
  };

  // 4. Aquiline Royal Nose (Bridge specular highlight & sculpted nostrils)
  drawSculptedNose(ctx, pan * 8, browY + 6, noseTipY, {
    pan,
    skin,
    width: 14,
  });

  // 5. Calm, Stoic Lips
  drawSculptedMouth(ctx, pan * 8, mouthY, {
    smile: params.smile ?? 0.22,
    width: 16,
    pan,
    lipPalette: {
      upperTop: '#BA4A00',
      upperBottom: '#78281F',
      lowerTop: '#E59866',
      lowerBottom: '#935116',
    },
  });

  // 6. Lotus Eyes (Kamal Nayan) with Deep Kohl (Krishna-level benchmark)
  drawDetailedEye(ctx, -17 + pan * 8, eyeY, {
    isRight: false,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 13,
    eyeHeight: 6.8,
    eyeColor: 'lotus_brown',
  });
  drawDetailedEye(ctx, 17 + pan * 8, eyeY, {
    isRight: true,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 13,
    eyeHeight: 6.8,
    eyeColor: 'lotus_brown',
  });

  // 7. Arched Eyebrows
  const browShiftY = -(browRaise ?? 0) * 4;
  drawTaperedStroke(
    ctx,
    { x: -6 + pan * 10, y: browY + browShiftY },
    { x: -16 + pan * 9, y: browY - 4 + browShiftY },
    { x: -26 + pan * 8, y: browY - 5 + browShiftY },
    { x: -34 + pan * 8, y: browY + browShiftY + 1 },
    3.0,
    1.2,
    '#120803'
  );
  drawTaperedStroke(
    ctx,
    { x: 6 + pan * 10, y: browY + browShiftY },
    { x: 16 + pan * 9, y: browY - 4 + browShiftY },
    { x: 26 + pan * 8, y: browY - 5 + browShiftY },
    { x: 34 + pan * 8, y: browY + browShiftY + 1 },
    3.0,
    1.2,
    '#120803'
  );

  // 8. Sacred Vaishnava Tilak
  ctx.save();
  ctx.translate(pan * 8, browY - 2);

  // Chandan U-Shape
  ctx.beginPath();
  ctx.moveTo(-5, -12);
  ctx.bezierCurveTo(-4, -5, -2, 0, 0, 3);
  ctx.bezierCurveTo(2, 0, 4, -5, 5, -12);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Vermilion flame teardrop
  ctx.beginPath();
  ctx.ellipse(0, -5, 2.4, 7, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#E53935';
  ctx.fill();

  // Golden bindu
  ctx.beginPath();
  ctx.arc(0, 2.5, 1.4, 0, Math.PI * 2);
  ctx.fillStyle = '#FFD700';
  ctx.fill();
  ctx.restore();

  // 9. Royal Veera Mukuta (Crown)
  ctx.save();
  ctx.translate(pan * 6, crownBaseY);

  const bandW = 48;
  const bandH = 20;
  const bandShift = pan * 6;

  // Diadem Gold Band (Gracefully wrapping DOWNWARD around forehead)
  const baseGrad = createGoldGradient(ctx, -bandW, -bandH, bandW, 0);
  ctx.beginPath();
  ctx.moveTo(-bandW + bandShift * 0.4, 0);
  ctx.bezierCurveTo(-bandW * 0.45, 6, bandW * 0.45, 6, bandW + bandShift * 0.4, 0);
  ctx.lineTo(bandW + bandShift * 0.5, -bandH);
  ctx.bezierCurveTo(bandW * 0.45, -bandH + 6, -bandW * 0.45, -bandH + 6, -bandW + bandShift * 0.4, -bandH);
  ctx.closePath();
  ctx.fillStyle = baseGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Pearl fringe along diadem rim (nestled right on the browline)
  const pearlCount = 9;
  for (let i = 0; i < pearlCount; i++) {
    const u = (i / (pearlCount - 1)) * 2 - 1;
    const px = u * (bandW - 8) + bandShift * 0.4;
    const py = Math.cos(u * Math.PI * 0.5) * 5 + 1.5;

    ctx.beginPath();
    ctx.arc(px, py, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDE7';
    ctx.fill();
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // Royal Crown Side Filigree (Sleek filigree hugging the diadem contour)
  const drawKarnaPatra = (isRight: boolean) => {
    ctx.save();
    const dir = isRight ? 1 : -1;
    ctx.translate(dir * (bandW - 2) + bandShift * 0.4, -bandH * 0.5);

    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(dir * 6, -8, dir * 8, -14, dir * 5, -20);
    ctx.bezierCurveTo(dir * 2, -14, 0, -6, 0, 2);
    ctx.closePath();
    ctx.fillStyle = GOLD_METALLIC.paleGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  };
  drawKarnaPatra(false);
  drawKarnaPatra(true);

  // Middle Tier
  const midH = 50;
  const midGrad = createGoldGradient(ctx, -bandW * 0.8, -bandH - midH, bandW * 0.8, -bandH);
  ctx.beginPath();
  ctx.moveTo(-bandW * 0.85 + bandShift * 0.5, -bandH);
  ctx.bezierCurveTo(-bandW * 0.7, -bandH - midH * 0.5, -bandW * 0.35 + bandShift, -bandH - midH, 0 + bandShift, -bandH - midH);
  ctx.bezierCurveTo(bandW * 0.35 + bandShift, -bandH - midH, bandW * 0.7, -bandH - midH * 0.5, bandW * 0.85 + bandShift * 0.5, -bandH);
  ctx.closePath();
  ctx.fillStyle = midGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Top Spire
  const spireH = 110;
  const spireGrad = createGoldGradient(ctx, -24, -spireH, 24, -bandH - midH);
  ctx.beginPath();
  ctx.moveTo(-28 + bandShift * 0.7, -bandH - midH + 8);
  ctx.bezierCurveTo(-20 + bandShift, -bandH - midH - 22, -14 + bandShift, -spireH + 12, 0 + bandShift * 1.1, -spireH);
  ctx.bezierCurveTo(14 + bandShift, -spireH + 12, 20 + bandShift, -bandH - midH - 22, 28 + bandShift * 0.7, -bandH - midH + 8);
  ctx.closePath();
  ctx.fillStyle = spireGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Ruby Gemstone
  drawGemCabochon(ctx, 0 + bandShift * 0.85, -bandH - midH * 0.45, 6, 9, 'ruby');

  // Kalasha finial
  ctx.beginPath();
  ctx.arc(0 + bandShift * 1.1, -spireH - 4, 5.0, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore(); // Crown
  ctx.restore(); // Head
}

export function renderYudhishthiraPremium(
  ctx: CanvasRenderingContext2D,
  params: Partial<YudhishthiraPremiumParams> = {}
): void {
  const p = { ...DEFAULT_YUDHISHTHIRA_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const ankleY = 0;
  const hipY = -420 + breathOff * 0.5;
  const torsoBaseY = -660 + breathOff;
  const shoulderY = torsoBaseY + 12 - breath * 4;
  const headCenterY = -705;

  const skin: SkinShading = {
    highlight: YUDHISHTHIRA_CANONICAL.skinHighlight,
    midtone: YUDHISHTHIRA_CANONICAL.skinMidtone,
    base: YUDHISHTHIRA_CANONICAL.skinBase,
    shadow: YUDHISHTHIRA_CANONICAL.skinShadow,
    deepShadow: YUDHISHTHIRA_CANONICAL.skinDeepShadow,
    inkOutline: YUDHISHTHIRA_CANONICAL.inkOutline,
  };

  // 1. Ground Contact Shadow
  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 14, 185, 34, 0.78);
  }

  // 2. Articulated Legs & Feet
  drawArticulatedLeg(ctx, -42, hipY + 230, {
    hipAngle: 0.05,
    kneeAngle: 0.04,
    ankleAngle: -0.02,
    isRight: false,
    muscleMass: 1.18,
    skin,
    showAnklet: true,
    onlyCalfAndFoot: true,
  });

  drawArticulatedLeg(ctx, 42, hipY + 230, {
    hipAngle: -0.05,
    kneeAngle: 0.04,
    ankleAngle: 0.02,
    isRight: true,
    muscleMass: 1.18,
    skin,
    showAnklet: true,
    onlyCalfAndFoot: true,
  });

  // 3. Royal Silk Dhoti
  const cuffY = 280;
  const dhotiH = 320;
  const shift = (p.weightShift ?? 0) * 12;

  ctx.save();
  ctx.translate(0, hipY);

  const dhotiGrad = ctx.createLinearGradient(0, 0, 0, dhotiH);
  dhotiGrad.addColorStop(0.0, YUDHISHTHIRA_CANONICAL.dhotiHighlight);
  dhotiGrad.addColorStop(0.35, YUDHISHTHIRA_CANONICAL.dhotiBase);
  dhotiGrad.addColorStop(0.8, YUDHISHTHIRA_CANONICAL.dhotiShadow);
  dhotiGrad.addColorStop(1.0, YUDHISHTHIRA_CANONICAL.dhotiCrease);

  // Left Leg Dhoti drape
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-35, 12, -75, 45, -78, 120);
  ctx.bezierCurveTo(-80, 185, -68, 240, -48, cuffY);
  ctx.lineTo(-12, cuffY);
  ctx.bezierCurveTo(-14, 210, -18, 120, 0, 45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = YUDHISHTHIRA_CANONICAL.dhotiCrease;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Right Leg Dhoti drape
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(35, 12, 75, 45, 78, 120);
  ctx.bezierCurveTo(80, 185, 68, 240, 48, cuffY);
  ctx.lineTo(12, cuffY);
  ctx.bezierCurveTo(14, 210, 18, 120, 0, 45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = YUDHISHTHIRA_CANONICAL.dhotiCrease;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Gold Cuffs at dhoti hem
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fillRect(-50, cuffY - 4, 39, 7);
  ctx.fillRect(11, cuffY - 4, 39, 7);

  // Cascading Center Patka (Pleated Sash)
  const patkaW = 44;
  const patkaH = 340;
  const pSway = (p.sashSway ?? 0) * 16;

  ctx.beginPath();
  ctx.moveTo(-patkaW * 0.45, 4);
  ctx.bezierCurveTo(-patkaW * 0.55 + pSway * 0.4, patkaH * 0.35, -patkaW * 0.5 + pSway * 0.8, patkaH * 0.75, -patkaW * 0.4 + pSway, patkaH);
  ctx.lineTo(patkaW * 0.4 + pSway, patkaH);
  ctx.bezierCurveTo(patkaW * 0.5 + pSway * 0.8, patkaH * 0.75, patkaW * 0.55 + pSway * 0.4, patkaH * 0.35, patkaW * 0.45, 4);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Gold Zari trim on Patka hem
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fillRect(-patkaW * 0.4 + pSway, patkaH - 8, patkaW * 0.8, 8);

  ctx.restore(); // Dhoti

  // 3b. Muscular Noble Neck (Rendered BEFORE Torso and Head to seamlessly bridge them)
  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(p.headTilt ?? 0);

  const neckW = 26;
  const neckTopY = 16;
  const neckBottomY = 76;
  const neckShift = (p.headPan ?? 0) * 6;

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

  // Sternocleidomastoid muscle contour
  ctx.beginPath();
  ctx.moveTo(-3 + neckShift * 0.5, neckTopY + 12);
  ctx.bezierCurveTo(-5 + neckShift * 0.4, 38, -8 + neckShift * 0.3, 56, -10 + neckShift * 0.3, neckBottomY);
  ctx.strokeStyle = `${skin.shadow}55`;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Chin ambient shadow onto neck
  ctx.beginPath();
  ctx.ellipse(neckShift * 0.4, 34, 28, 10, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(60, 25, 5, 0.32)';
  ctx.fill();

  ctx.restore(); // Neck

  // 4. Heroic Torso & Musculature
  ctx.save();
  ctx.translate(0, torsoBaseY);
  ctx.rotate(p.torsoLean ?? 0);

  const effShoulderW = 78;
  const effChestW = 68;
  const effWaistW = 50;
  const effHipW = 64;
  const torsoH = 240;

  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-24, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
  ctx.bezierCurveTo(-effShoulderW - 5, 52, -effChestW - 4, 85, -effChestW, 112);
  ctx.bezierCurveTo(-effChestW + 4, 155, -effWaistW - 3, 195, -effWaistW, 215);
  ctx.bezierCurveTo(-effWaistW - 2, 230, -effHipW, 238, -effHipW, torsoH);
  ctx.lineTo(effHipW, torsoH);
  ctx.bezierCurveTo(effHipW, 238, effWaistW + 2, 230, effWaistW, 215);
  ctx.bezierCurveTo(effWaistW + 3, 195, effChestW - 4, 155, effChestW, 112);
  ctx.bezierCurveTo(effChestW + 4, 85, effShoulderW + 5, 52, effShoulderW, 28);
  ctx.bezierCurveTo(effShoulderW * 0.55, 18, 24, 12, 0, 10);
  ctx.closePath();

  const torsoGrad = createSkinGradient(ctx, -effChestW, 0, effChestW, torsoH, skin);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Clavicles
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.6, 20);
  ctx.bezierCurveTo(-effShoulderW * 0.3, 26, -16, 28, -3, 32);
  ctx.moveTo(3, 32);
  ctx.bezierCurveTo(16, 28, effShoulderW * 0.3, 26, effShoulderW * 0.6, 20);
  ctx.strokeStyle = `${YUDHISHTHIRA_CANONICAL.skinHighlight}CC`;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Pectoral Plates
  const pecY = 80;
  const pecW = effChestW * 0.42;
  const pecH = 36;

  ctx.beginPath();
  ctx.moveTo(-3, pecY - 12);
  ctx.quadraticCurveTo(-pecW * 0.5, pecY - 16, -pecW - 4, pecY);
  ctx.bezierCurveTo(-pecW - 6, pecY + pecH, -pecW * 0.4, pecY + pecH + 4, -4, pecY + pecH);
  ctx.closePath();
  ctx.fillStyle = `${YUDHISHTHIRA_CANONICAL.skinHighlight}22`;
  ctx.fill();
  ctx.strokeStyle = `${YUDHISHTHIRA_CANONICAL.skinShadow}66`;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(3, pecY - 12);
  ctx.quadraticCurveTo(pecW * 0.5, pecY - 16, pecW + 4, pecY);
  ctx.bezierCurveTo(pecW + 6, pecY + pecH, pecW * 0.4, pecY + pecH + 4, 4, pecY + pecH);
  ctx.closePath();
  ctx.fillStyle = `${YUDHISHTHIRA_CANONICAL.skinHighlight}22`;
  ctx.fill();
  ctx.strokeStyle = `${YUDHISHTHIRA_CANONICAL.skinShadow}66`;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Sacred Janeu Thread
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.5, 18);
  ctx.bezierCurveTo(-effShoulderW * 0.15, pecY + 30, effWaistW * 0.35, pecY + 105, effHipW * 0.85, torsoH);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Royal Crimson Angavastra Shawl (Draped across left shoulder)
  const shawlSway = (p.shawlSway ?? 0) * 12;
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.75, 14);
  ctx.bezierCurveTo(-effShoulderW * 0.85, 45, -effShoulderW * 0.8, 120, -effShoulderW * 0.7 + shawlSway, 230);
  ctx.lineTo(-effShoulderW * 0.45 + shawlSway, 230);
  ctx.bezierCurveTo(-effShoulderW * 0.55, 120, -effShoulderW * 0.4, 45, -20, 20);
  ctx.closePath();

  const shawlGrad = ctx.createLinearGradient(-effShoulderW * 0.8, 0, -effShoulderW * 0.4, 230);
  shawlGrad.addColorStop(0.0, YUDHISHTHIRA_CANONICAL.shawlHighlight);
  shawlGrad.addColorStop(0.5, YUDHISHTHIRA_CANONICAL.shawlBase);
  shawlGrad.addColorStop(1.0, YUDHISHTHIRA_CANONICAL.shawlShadow);
  ctx.fillStyle = shawlGrad;
  ctx.fill();
  ctx.strokeStyle = YUDHISHTHIRA_CANONICAL.shawlShadow;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Golden Kantha Collar Necklace
  ctx.beginPath();
  ctx.arc(0, 24, effShoulderW * 0.36, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 4.2;
  ctx.stroke();

  drawGemCabochon(ctx, 0, 24 + effShoulderW * 0.36, 5, 7.5, 'ruby');

  ctx.restore(); // Torso

  // 5. Golden Waist Kamarbandh
  ctx.save();
  ctx.translate(0, hipY);
  ctx.beginPath();
  ctx.rect(-effWaistW * 1.05, -6, effWaistW * 2.1, 14);
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Lion / Sun medallion buckle
  ctx.beginPath();
  ctx.arc(0, 1, 9.5, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.0;
  ctx.stroke();
  drawGemCabochon(ctx, 0, 1, 4, 4, 'ruby');
  ctx.restore();

  // 6. Articulated Arms
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  if (p.leftArm) {
    drawArticulatedArm(ctx, -armShoulderW + (p.headPan ?? 0) * 8, armShoulderY, {
      ...p.leftArm,
      isRight: false,
      muscleMass: 1.18,
      skin,
      ornamentType: 'gold_armlet',
      isClawed: false,
      showAlta: false,
    });
  }

  if (p.rightArm) {
    drawArticulatedArm(ctx, armShoulderW + (p.headPan ?? 0) * 8, armShoulderY, {
      ...p.rightArm,
      isRight: true,
      muscleMass: 1.18,
      skin,
      ornamentType: 'gold_armlet',
      isClawed: false,
      showAlta: false,
    });
  }

  // 7. Canonical Head & Crown
  drawYudhishthiraHead(ctx, headCenterY, p);

  ctx.restore();
}
