/**
 * jambavan_premium.ts - Authoritative Visual Master for Jambavan (Wise Elder Bear-King)
 * Canonical Indian Iconography:
 * - Riksharaj / Pitamaha (Venerable Elder of the Vanara Army)
 * - Massive, dignified posture with natural organic anatomy (NO robotic boxes)
 * - Majestic flowing silver-white beard & moustache cascading down chest
 * - Wise, deep-set charcoal eyes with weathered crow's feet and noble elder brow
 * - Natural lateral bear ears with silver fur fringe
 * - Ascetic robes (Deep indigo & saffron-madder drape) with rudraksha mala
 * - Carved wooden walking staff with brass finials firmly gripped
 * 100% executable TypeScript Canvas 2D vector code. Zero raster dependencies.
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  GOLD_METALLIC,
} from '../../illustration/materials';
import { JAMBAVAN_FUR } from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';
import {
  drawArticulatedArm,
  drawArticulatedLeg,
  PremiumHandMudra,
} from './anatomy';
import {
  drawDetailedEye,
  drawSculptedNose,
  drawSculptedMouth,
} from './face';

export interface JambavanPremiumParams {
  x: number;
  y: number;
  scale?: number;

  // Head & Expression
  headPan?: number;
  headTilt?: number;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  speechOpen?: number;
  browRaise?: number;

  // Torso & Walking Stride
  torsoLean?: number;
  breath?: number;
  weightShift?: number;
  walkPhase?: number;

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

  // Props & Secondary Motion
  staffAngle?: number;
  beardSway?: number;
  robeSway?: number;
  showFloorShadow?: boolean;
}

export const DEFAULT_JAMBAVAN_PARAMS: JambavanPremiumParams = {
  x: 720,
  y: 1460, // Feet grounded on rock platform
  scale: 0.95,
  headPan: -0.3,
  headTilt: 0.04,
  blink: 0.0,
  gazeX: -0.2,
  gazeY: 0.0,
  speechOpen: 0.0,
  browRaise: 0.1,
  torsoLean: 0.03,
  breath: 0.5,
  weightShift: 0.0,
  walkPhase: 0.0,
  leftArm: {
    shoulderAngle: 0.65,
    elbowAngle: 0.85,
    wristAngle: -0.15,
    mudra: 'chin_mudra',
  },
  rightArm: {
    shoulderAngle: -0.2,
    elbowAngle: 0.25,
    wristAngle: 0.0,
    mudra: 'staff_grip',
  },
  staffAngle: 0.05,
  beardSway: 0.0,
  robeSway: 0.0,
  showFloorShadow: true,
};

/**
 * Draws the flowing layered silver-white beard of Riksharaja Jambavan
 */
function drawJambavanBeard(
  ctx: CanvasRenderingContext2D,
  mouthX: number,
  mouthY: number,
  sway: number = 0,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(mouthX, mouthY);

  const length = 145;
  const width = 85;

  // 1. Moustache sweeping outward
  ctx.beginPath();
  ctx.moveTo(pan * 4, -4);
  ctx.bezierCurveTo(-width * 0.35, -2, -width * 0.65, 12, -width * 0.55, 26);
  ctx.bezierCurveTo(-width * 0.35, 18, -10, 6, pan * 4, 4);
  ctx.bezierCurveTo(10, 6, width * 0.35, 18, width * 0.55, 26);
  ctx.bezierCurveTo(width * 0.65, 12, width * 0.35, -2, pan * 4, -4);
  ctx.fillStyle = '#E5E8E8';
  ctx.fill();
  ctx.strokeStyle = '#BDC3C7';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 2. Cascading Flowing Beard Body with organic wavy locks
  const beardGrad = ctx.createLinearGradient(0, 0, 0, length);
  beardGrad.addColorStop(0.0, '#5D6D7E');
  beardGrad.addColorStop(0.35, '#85929E');
  beardGrad.addColorStop(0.70, '#BDC3C7');
  beardGrad.addColorStop(1.0, '#EAEDED');

  ctx.beginPath();
  ctx.moveTo(-width * 0.45, 6);
  ctx.bezierCurveTo(-width * 0.58, 35, -width * 0.52 + sway * 12, length * 0.5, -width * 0.35 + pan * 6 + sway * 18, length * 0.85);
  ctx.bezierCurveTo(-width * 0.18 + pan * 8 + sway * 22, length + 8, pan * 4 + sway * 25, length + 14, width * 0.12 + pan * 8 + sway * 22, length * 0.95);
  ctx.bezierCurveTo(width * 0.32 + pan * 6 + sway * 18, length * 0.82, width * 0.48 + sway * 12, length * 0.5, width * 0.45, 6);
  ctx.closePath();
  ctx.fillStyle = beardGrad;
  ctx.fill();
  ctx.strokeStyle = '#7F8C8D';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Multi-layered soft silver-white flowing beard locks
  for (let i = -5; i <= 5; i++) {
    const xOffset = i * 7 + pan * 5;
    const strandLen = length * (0.8 + Math.cos(i * 0.4) * 0.2);
    ctx.beginPath();
    ctx.moveTo(xOffset * 0.6, 8);
    ctx.bezierCurveTo(
      xOffset * 0.9 + sway * 8,
      strandLen * 0.4,
      xOffset * 1.1 + Math.sin(i) * 6 + sway * 16,
      strandLen * 0.75,
      xOffset * 0.5 + sway * 22,
      strandLen
    );
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.75)' : 'rgba(213, 219, 219, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  ctx.restore();
}

export function renderJambavanPremium(
  ctx: CanvasRenderingContext2D,
  params: Partial<JambavanPremiumParams> = {}
): void {
  const p = { ...DEFAULT_JAMBAVAN_PARAMS, ...params };
  const scale = p.scale ?? 0.95;
  const breath = p.breath ?? 0.5;
  const walk = p.walkPhase ?? 0.0;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  // Proportions: Feet at y = 0
  const ankleY = 0;
  const hipY = -420 + breathOff * 0.5;
  const waistY = -490 + breathOff;
  const chestY = -620 + breathOff;
  const shoulderY = -700 + breathOff;
  const headCenterY = -780;

  // 1. Ground Contact Shadow
  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 12, 195, 38, 0.82);
  }

  // 2. Walking Stride Leg Kinematics
  const leftLegAngle = Math.sin(walk * Math.PI * 2) * 0.22;
  const rightLegAngle = -leftLegAngle;
  const leftKneeAngle = leftLegAngle > 0 ? leftLegAngle * 0.55 : 0.08;
  const rightKneeAngle = rightLegAngle > 0 ? rightLegAngle * 0.55 : 0.08;

  drawArticulatedLeg(ctx, -52, hipY + 267, {
    hipAngle: leftLegAngle,
    kneeAngle: leftKneeAngle,
    ankleAngle: -leftLegAngle * 0.45,
    isRight: false,
    muscleMass: 1.5,
    skin: JAMBAVAN_FUR,
    showAnklet: false,
    onlyCalfAndFoot: true,
  });

  drawArticulatedLeg(ctx, 52, hipY + 267, {
    hipAngle: rightLegAngle,
    kneeAngle: rightKneeAngle,
    ankleAngle: -rightLegAngle * 0.45,
    isRight: true,
    muscleMass: 1.5,
    skin: JAMBAVAN_FUR,
    showAnklet: false,
    onlyCalfAndFoot: true,
  });

  // 3. Heavy Regal Ascetic Robes (Indigo & Charcoal-Slate with organic fold curves)
  ctx.save();
  const robeW = 128;
  const robeH = 416;
  const shift = (p.weightShift ?? 0) * 10;

  ctx.beginPath();
  ctx.moveTo(-robeW * 0.46, hipY);
  ctx.bezierCurveTo(-robeW * 0.62 + shift, hipY + 140, -robeW * 0.72 + shift, hipY + 280, -robeW * 0.6 + shift, hipY + robeH);
  ctx.lineTo(robeW * 0.6 + shift, hipY + robeH);
  ctx.bezierCurveTo(robeW * 0.72 + shift, hipY + 280, robeW * 0.62 + shift, hipY + 140, robeW * 0.46, hipY);
  ctx.closePath();

  const robeGrad = ctx.createLinearGradient(0, hipY, 0, hipY + robeH);
  robeGrad.addColorStop(0.0, '#1C2833');
  robeGrad.addColorStop(0.5, '#2C3E50');
  robeGrad.addColorStop(1.0, '#17202A');
  ctx.fillStyle = robeGrad;
  ctx.fill();
  ctx.strokeStyle = '#0B1015';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Robe fold shadows
  for (let f = -2; f <= 2; f++) {
    const fx = (f / 2.5) * (robeW * 0.42) + shift;
    ctx.beginPath();
    ctx.moveTo(fx * 0.6, hipY + 20);
    ctx.bezierCurveTo(fx * 0.9, hipY + 160, fx * 1.15, hipY + 300, fx * 1.2, hipY + robeH - 6);
    ctx.strokeStyle = 'rgba(11, 16, 21, 0.75)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.restore();

  // 4. Massive Elder Bear Torso & Saffron-Purple Ascetic Shawl
  ctx.save();
  ctx.rotate(p.torsoLean ?? 0.03);

  const effShoulderW = 124;
  const effChestW = 108;
  const effWaistW = 76;

  ctx.beginPath();
  ctx.moveTo(0, shoulderY + 16);
  ctx.bezierCurveTo(-40, shoulderY + 12, -effShoulderW * 0.65, shoulderY + 4, -effShoulderW, shoulderY + 24);
  ctx.bezierCurveTo(-effShoulderW - 12, shoulderY + 48, -effChestW - 10, chestY - 40, -effChestW, chestY);
  ctx.bezierCurveTo(-effChestW + 4, waistY - 40, -effWaistW - 6, waistY - 15, -effWaistW, hipY);
  ctx.lineTo(effWaistW, hipY);
  ctx.bezierCurveTo(effWaistW + 6, waistY - 15, effChestW - 4, waistY - 40, effChestW, chestY);
  ctx.bezierCurveTo(effChestW + 10, chestY - 40, effShoulderW + 12, shoulderY + 48, effShoulderW, shoulderY + 24);
  ctx.bezierCurveTo(effShoulderW * 0.65, shoulderY + 4, 40, shoulderY + 12, 0, shoulderY + 16);
  ctx.closePath();

  const torsoGrad = createRadialSkinGradient(ctx, 0, chestY + 20, 120, -0.2, -0.2, JAMBAVAN_FUR);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = JAMBAVAN_FUR.inkOutline;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Regal Ascetic Saffron & Purple Shawl draped across chest
  ctx.beginPath();
  ctx.moveTo(-115, shoulderY + 22);
  ctx.bezierCurveTo(-45, chestY + 30, 45, chestY + 120, 78, hipY + 15);
  ctx.lineTo(42, hipY + 15);
  ctx.bezierCurveTo(12, chestY + 130, -65, chestY + 50, -105, shoulderY + 50);
  ctx.closePath();

  const shawlGrad = ctx.createLinearGradient(-105, shoulderY, 78, hipY);
  shawlGrad.addColorStop(0.0, '#BA4A00');
  shawlGrad.addColorStop(0.5, '#78281F');
  shawlGrad.addColorStop(1.0, '#4A235A');
  ctx.fillStyle = shawlGrad;
  ctx.fill();
  ctx.strokeStyle = '#2C0B1E';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Rudraksha Prayer Bead Mala
  for (let b = 0; b < 14; b++) {
    const t = b / 13;
    const bx = -72 + t * 144;
    const by = shoulderY + 36 + Math.sin(t * Math.PI) * 80;
    ctx.beginPath();
    ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = '#6E2C00';
    ctx.fill();
    ctx.strokeStyle = '#3E1800';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
  ctx.restore();

  // 5. Walking Staff (Carved hardwood with brass finials)
  const staffX = 145 + (p.weightShift ?? 0) * 10;
  ctx.save();
  ctx.translate(staffX, hipY);
  ctx.rotate(p.staffAngle ?? 0.05);

  const staffGrad = ctx.createLinearGradient(-7, 0, 7, 0);
  staffGrad.addColorStop(0.0, '#4E342E');
  staffGrad.addColorStop(0.4, '#8D6E63');
  staffGrad.addColorStop(0.8, '#5D4037');
  staffGrad.addColorStop(1.0, '#3E2723');

  ctx.beginPath();
  ctx.rect(-6, -380, 12, 800);
  ctx.fillStyle = staffGrad;
  ctx.fill();
  ctx.strokeStyle = '#271914';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Brass finials
  for (let ring = 0; ring < 4; ring++) {
    const ry = -375 + ring * 18;
    ctx.beginPath();
    ctx.rect(-8, ry, 16, 7);
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
  ctx.restore();

  // 6. Articulated Arms
  const armShoulderW = effShoulderW * 0.94;
  const armShoulderY = shoulderY + 22;

  if (p.leftArm) {
    drawArticulatedArm(ctx, -armShoulderW + (p.headPan ?? 0) * 8, armShoulderY, {
      ...p.leftArm,
      isRight: false,
      muscleMass: 1.48,
      skin: JAMBAVAN_FUR,
      ornamentType: 'rudraksha_wristlet',
      isClawed: true,
      showAlta: false,
    });
  }

  if (p.rightArm) {
    drawArticulatedArm(ctx, armShoulderW + (p.headPan ?? 0) * 8, armShoulderY, {
      ...p.rightArm,
      isRight: true,
      muscleMass: 1.48,
      skin: JAMBAVAN_FUR,
      ornamentType: 'rudraksha_wristlet',
      isClawed: true,
      showAlta: false,
    });
  }

  // 7. Dignified Elder Bear Head & Flowing Silver Beard
  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(p.headTilt ?? 0);

  const headPan = p.headPan ?? -0.3;
  const headW = 66;
  const chinY = 54;
  const browY = -28;

  // Broad weathered bear cranium
  ctx.beginPath();
  ctx.moveTo(-headW * 0.8 + headPan * 8, browY - 32);
  ctx.bezierCurveTo(-headW * 0.5, browY - 44, headW * 0.5, browY - 44, headW * 0.8 + headPan * 8, browY - 32);
  ctx.bezierCurveTo(headW + 6 + headPan * 10, browY - 8, headW + headPan * 10, 16, headW * 0.9 + headPan * 10, 34);
  ctx.bezierCurveTo(headW * 0.7 + headPan * 8, 48, 26 + headPan * 4, chinY, headPan * 4, chinY);
  ctx.bezierCurveTo(-26 + headPan * 4, chinY, -headW * 0.7 + headPan * 8, 48, -headW * 0.9 + headPan * 10, 34);
  ctx.bezierCurveTo(-headW + headPan * 10, 16, -headW - 6 + headPan * 10, -8, -headW * 0.8 + headPan * 8, browY - 32);
  ctx.closePath();

  const faceGrad = createRadialSkinGradient(ctx, headPan * 10, -4, 95, -0.25, -0.25, JAMBAVAN_FUR);
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = JAMBAVAN_FUR.inkOutline;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Natural Lateral Bear Ears
  const drawBearEar = (ex: number, isRight: boolean) => {
    const dir = isRight ? 1 : -1;
    ctx.save();
    ctx.translate(ex, browY - 14);
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 14, dir * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = JAMBAVAN_FUR.base;
    ctx.fill();
    ctx.strokeStyle = JAMBAVAN_FUR.inkOutline;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Silvery inner ear fur
    ctx.beginPath();
    ctx.ellipse(dir * 2, 0, 9, 7, dir * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#95A5A6';
    ctx.fill();
    ctx.restore();
  };
  drawBearEar(-headW * 0.85 + headPan * 8, false);
  drawBearEar(headW * 0.85 + headPan * 8, true);

  // Elder Muzzle & Nose
  const muzzleX = headPan * 12;
  const muzzleY = 18;
  ctx.save();
  ctx.translate(muzzleX, muzzleY);

  // Soft weathered leather nose
  drawSculptedNose(ctx, 0, -14, 0, {
    pan: headPan,
    skin: JAMBAVAN_FUR,
    width: 22,
  });

  // Speaking mouth
  drawSculptedMouth(ctx, 0, 6, {
    smile: 0.1,
    speechOpen: p.speechOpen ?? 0.0,
    width: 18,
    pan: headPan,
    lipPalette: {
      upperTop: '#2C3E50',
      upperBottom: '#17202A',
      lowerTop: '#5D6D7E',
      lowerBottom: '#2C3E50',
    },
  });
  ctx.restore();

  // Cascading Flowing Silver Beard
  drawJambavanBeard(ctx, muzzleX, muzzleY + 8, p.beardSway ?? 0, headPan);

  // Deep-Set Wise Eyes with Crow's Feet
  const eyeY = -12;
  drawDetailedEye(ctx, -24 + headPan * 10, eyeY, {
    isRight: false,
    blink: p.blink,
    gazeX: p.gazeX,
    gazeY: p.gazeY,
    eyeWidth: 16,
    eyeHeight: 9.5,
    eyeColor: 'wise_charcoal',
    skin: JAMBAVAN_FUR,
  });

  drawDetailedEye(ctx, 24 + headPan * 10, eyeY, {
    isRight: true,
    blink: p.blink,
    gazeX: p.gazeX,
    gazeY: p.gazeY,
    eyeWidth: 16,
    eyeHeight: 9.5,
    eyeColor: 'wise_charcoal',
    skin: JAMBAVAN_FUR,
  });

  // Weathered Crow's Feet
  const drawWrinkles = (wx: number, isRight: boolean) => {
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(wx + dir * 18, eyeY - 2);
    ctx.lineTo(wx + dir * 26, eyeY - 5);
    ctx.moveTo(wx + dir * 18, eyeY + 1);
    ctx.lineTo(wx + dir * 27, eyeY + 1);
    ctx.moveTo(wx + dir * 18, eyeY + 4);
    ctx.lineTo(wx + dir * 25, eyeY + 7);
    ctx.strokeStyle = 'rgba(23, 32, 42, 0.65)';
    ctx.lineWidth = 1.0;
    ctx.stroke();
  };
  drawWrinkles(-24 + headPan * 10, false);
  drawWrinkles(24 + headPan * 10, true);

  // Silver Eyebrows
  const browShiftY = -(p.browRaise ?? 0.1) * 6;
  ctx.beginPath();
  ctx.moveTo(-40 + headPan * 10, browY + browShiftY + 2);
  ctx.bezierCurveTo(-26 + headPan * 10, browY - 9 + browShiftY, -14 + headPan * 11, browY - 7 + browShiftY, -4 + headPan * 12, browY + browShiftY);
  ctx.strokeStyle = '#EAEDED';
  ctx.lineWidth = 4.0;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(4 + headPan * 12, browY + browShiftY);
  ctx.bezierCurveTo(14 + headPan * 11, browY - 7 + browShiftY, 26 + headPan * 10, browY - 9 + browShiftY, 40 + headPan * 10, browY + browShiftY + 2);
  ctx.strokeStyle = '#EAEDED';
  ctx.lineWidth = 4.0;
  ctx.stroke();

  ctx.restore(); // Head
  ctx.restore(); // Character
}
