/**
 * hanuman_premium.ts - Authoritative Master Visual Rig for Shri Hanuman (Vayuputra Bajrangbali)
 * 100% Executable TypeScript Canvas 2D Vector Illustration. Zero raster dependencies.
 *
 * True Canonical Iconography:
 * - Hanu (The Jaw): Sculpted, noble Vanara lower face with prominent heroic jaw, nasolabial curves,
 *   full compassionate lips with cupid's bow, and seamless blending into warm golden-amber facial fur.
 * - Kamal Nayan: Elongated lotus eyes with winged kohl eyeliner, radiant golden-amber irises,
 *   deep obsidian pupils, dual specular catchlights, and thick, resolute warrior eyebrows.
 * - Bajrangbali Tilak: Auspicious saffron chandan base with a brilliant vermilion (sindoor) flame teardrop.
 * - Veera Mukuta: Broad, magnificent golden warrior crown with embossed diadem band, pearl fringe,
 *   temple wing plates (Karna-patra), tiered filigree spire, prominent cabochon ruby with specular sparkle,
 *   and Kalasha finial. Seated snugly across the forehead just above the eyebrows.
 * - Kunchita Kesā: Lustrous dark curling hair gathered behind crown, with soft framing locks cascading
 *   beside the neck to the shoulders (clean jaw and neck, NO beard).
 * - Surya Kundalas: Large, radiant golden sun-disc earrings with ruby centers given by Surya Dev.
 * - Vajra-Anga Torso: Broad heroic chest, naturally sloping trapezius, sculpted pectorals,
 *   sacred white Mūñja Janeū thread with gold twist, and golden Kantha necklace with ruby pendant.
 * - Seamless Muscular Arms: Articulated limbs with circular deltoid caps that rotate seamlessly inside
 *   shoulder sockets, sculpted biceps/triceps, golden Keyuras (armlets), rounded elbow joints,
 *   forearms with golden Kankanas (cuffs), and 5-finger hands with knuckles and fingernails.
 * - Bhagwā Dhoti (Saffron Warrior Kachha): Voluminous silk wrapped tightly around thighs with diagonal
 *   pleats, golden Kamarbandh belt with sun-lion buckle, and cascading pleated center sash (Patka).
 *   Muscular calves and ankles with golden Nupuras (anklets) emerge cleanly below the hem.
 * - Kaumodaki Gada (Golden Mace): Iconic fluted golden mace with lotus reliefs and ruby insets,
 *   resting upright on the floor beside his right side.
 * - Auspicious Vanara Tail: Mighty muscular tail arching high above the shoulder with soft golden tufted fur.
 * - Tejas: Radiant golden-solar divine aura.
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
  drawCalfFromKnee,
  PremiumHandMudra,
} from './anatomy';

export interface HanumanPremiumParams {
  x: number;
  y: number;
  scale?: number;

  // Head and Expression
  headPan?: number;
  headTilt?: number;
  blink?: number;
  gazeX?: number;
  gazeY?: number;
  browRaise?: number;
  determination?: number;
  smile?: number;

  // Torso and Stance
  torsoLean?: number;
  breath?: number;
  weightShift?: number;
  powerStance?: number; // 0.0 = seated contemplative, 1.0 = heroic power stance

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

  // Vanara Physics & Props
  tailCurl?: number;
  tailSway?: number;
  sashSway?: number;
  showGada?: boolean;
  auraIntensity?: number;
  showFloorShadow?: boolean;
}

// Canonical Palette for Shri Hanuman (Suvarna-varna / Sindoor-varna)
export const HANUMAN_CANONICAL = {
  // Radiant Golden Saffron Skin
  skinHighlight: '#FFE6B3',
  skinMidtone: '#F5A623',
  skinBase: '#D97706',
  skinShadow: '#92400E',
  skinDeepShadow: '#552405',
  inkOutline: '#2D1202',

  // Muzzle (Warm golden-peach that blends organically with facial fur)
  muzzleHighlight: '#FFF3DD',
  muzzleBase: '#F6C48B',
  muzzleShadow: '#CF7D32',
  muzzleDeep: '#9A4E18',
  muzzleCrease: '#6E310B',

  // Devotional Lips
  lipHighlight: '#EC7063',
  lipBase: '#C0392B',
  lipDeep: '#78281F',

  // Saffron / Vermilion Warrior Silk Dhoti
  dhotiHighlight: '#FFA726',
  dhotiBright: '#FF7043',
  dhotiBase: '#E65100',
  dhotiShadow: '#BF360C',
  dhotiCrease: '#6E1903',
  zariGold: '#FFD700',

  // Hair & Mane (Kunchita Kesā)
  hairDark: '#100703',
  hairBase: '#200E06',
  hairHighlight: '#3E1F10',
  hairSpecular: '#5C341F',
};

export const DEFAULT_HANUMAN_PARAMS: HanumanPremiumParams = {
  x: 540,
  y: 1460, // Feet grounded on rock platform
  scale: 1.0,
  headPan: 0.0,
  headTilt: 0.0,
  blink: 0.0,
  gazeX: 0.0,
  gazeY: 0.0,
  browRaise: 0.0,
  determination: 0.0,
  smile: 0.18,
  torsoLean: 0.0,
  breath: 0.5,
  weightShift: 0.0,
  powerStance: 1.0,
  leftArm: {
    shoulderAngle: 0.18,
    elbowAngle: 0.38,
    wristAngle: -0.05,
    mudra: 'resolute_fist',
  },
  rightArm: {
    shoulderAngle: -0.18,
    elbowAngle: 0.38,
    wristAngle: 0.05,
    mudra: 'gada_grip',
  },
  tailCurl: 0.75,
  tailSway: 0.0,
  sashSway: 0.0,
  showGada: true,
  auraIntensity: 0.55,
  showFloorShadow: true,
};

/**
 * Draws the iconic Golden Gada (Kaumodaki Mace) of Shri Hanuman
 * Heavy fluted spherical head with embossed lotus petals, ruby gems, and golden finial
 */
function drawGoldenGada(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  angle: number = 0.02
): void {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.rotate(angle);

  const headR = 40;
  const shaftLen = 450;
  const shaftW = 16;
  const headCenterY = -shaftLen + headR + 10;

  // Base pommel resting firmly on ground
  ctx.beginPath();
  ctx.ellipse(0, -6, shaftW * 1.1, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Bottom finial bulb
  ctx.beginPath();
  ctx.arc(0, -18, shaftW * 0.9, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Golden Shaft with Gradient Shading
  const shaftGrad = ctx.createLinearGradient(-shaftW * 0.5, 0, shaftW * 0.5, 0);
  shaftGrad.addColorStop(0.0, GOLD_METALLIC.paleGold);
  shaftGrad.addColorStop(0.35, GOLD_METALLIC.brightSpecular);
  shaftGrad.addColorStop(0.7, GOLD_METALLIC.richGold);
  shaftGrad.addColorStop(1.0, GOLD_METALLIC.deepBronze);

  ctx.beginPath();
  ctx.rect(-shaftW * 0.5, -shaftLen + headR * 1.8, shaftW, shaftLen - headR * 1.8 - 18);
  ctx.fillStyle = shaftGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Ribbed Grip Rings along the shaft
  const ringCount = 10;
  for (let r = 1; r <= ringCount; r++) {
    const ry = -40 - r * 34;
    ctx.beginPath();
    ctx.rect(-shaftW * 0.65, ry, shaftW * 1.3, 6);
    ctx.fillStyle = GOLD_METALLIC.paleGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Fluted Heavy Spherical Mace Head (The Kaumodaki Head)
  ctx.save();
  ctx.translate(0, headCenterY);

  // Outer golden sphere
  const headGrad = ctx.createRadialGradient(-headR * 0.35, -headR * 0.35, 4, 0, 0, headR);
  headGrad.addColorStop(0.0, '#FFF9C4');
  headGrad.addColorStop(0.3, GOLD_METALLIC.paleGold);
  headGrad.addColorStop(0.75, GOLD_METALLIC.richGold);
  headGrad.addColorStop(1.0, GOLD_METALLIC.deepBronze);

  ctx.beginPath();
  ctx.arc(0, 0, headR, 0, Math.PI * 2);
  ctx.fillStyle = headGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Vertical fluted ridges / lotus petals on mace head
  for (let f = -3; f <= 3; f++) {
    const fx = (f / 3.5) * (headR * 0.85);
    const fw = Math.cos((f / 3.5) * (Math.PI * 0.45)) * 12;
    ctx.beginPath();
    ctx.ellipse(fx, 0, fw, headR * 0.95, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(78, 42, 6, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Central equatorial jewel band
  ctx.beginPath();
  ctx.ellipse(0, 0, headR * 1.04, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Inset rubies along the equator
  for (let g = -3; g <= 3; g++) {
    const gx = g * 11;
    ctx.beginPath();
    ctx.arc(gx, 0, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
  }

  // Top Kalasha Finial on Mace
  ctx.beginPath();
  ctx.moveTo(-12, -headR);
  ctx.lineTo(12, -headR);
  ctx.lineTo(8, -headR - 16);
  ctx.lineTo(0, -headR - 26);
  ctx.lineTo(-8, -headR - 16);
  ctx.closePath();
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Top tip sphere
  ctx.beginPath();
  ctx.arc(0, -headR - 28, 5, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();

  ctx.restore(); // Mace head
  ctx.restore(); // Mace root
}

/**
 * Draws the Saffron Warrior Dhoti (Bhagwā Veera-Kaccha)
 * Proportions calibrated to hipW = 78, dhotiH = 460 (feet at 0)
 */
function drawHanumanWarriorDhoti(
  ctx: CanvasRenderingContext2D,
  cx: number,
  hipY: number,
  options: {
    powerStance?: number;
    sashSway?: number;
    skin: SkinShading;
  }
): void {
  const powerStance = options.powerStance ?? 1.0;
  const sashSway = options.sashSway ?? 0.0;
  const skin = options.skin;

  ctx.save();
  ctx.translate(cx, hipY);

  const hipW = 78;
  const legSpread = 38 + powerStance * 14;
  const kneeY = 307;

  // The cloth hides the thighs. These origins already lie inside the cuff.
  drawCalfFromKnee(ctx, -legSpread, kneeY, {
    calfAngle: 0.05 - powerStance * 0.07,
    ankleAngle: -0.05,
    isRight: false,
    muscleMass: 1.35,
    skin,
  });

  drawCalfFromKnee(ctx, legSpread, kneeY, {
    calfAngle: 0.15 + powerStance * 0.01,
    ankleAngle: 0.05,
    isRight: true,
    muscleMass: 1.35,
    skin,
  });

  // 2. Dual Leg Silk Drapery (Voluminous Warrior Kachha tightly wraps both thighs)
  const drawLegVolume = (isRight: boolean) => {
    ctx.save();
    const dir = isRight ? 1 : -1;
    const hipOuterX = dir * (hipW + 6 + powerStance * 10);
    const kneeOuterX = dir * (hipW - 2 + powerStance * 8);
    const cuffInnerX = dir * 26;
    const cuffOuterX = dir * (58 + powerStance * 8);
    const cuffY = 320; // Hitched at knees for dynamic warrior stance!

    const legGrad = ctx.createLinearGradient(0, 0, dir * 85, cuffY);
    legGrad.addColorStop(0.0, HANUMAN_CANONICAL.dhotiHighlight);
    legGrad.addColorStop(0.35, HANUMAN_CANONICAL.dhotiBase);
    legGrad.addColorStop(0.8, HANUMAN_CANONICAL.dhotiShadow);
    legGrad.addColorStop(1.0, HANUMAN_CANONICAL.dhotiCrease);

    ctx.beginPath();
    // Starts right at pelvic belt line (y = 0)
    ctx.moveTo(0, 0);
    // Outer hip and muscular thigh curve
    ctx.bezierCurveTo(hipOuterX * 0.7, 10, hipOuterX, 100, kneeOuterX, 210);
    // Lower thigh down to cuff hem
    ctx.bezierCurveTo(kneeOuterX * 0.95, 270, cuffOuterX + dir * 6, cuffY - 14, cuffOuterX, cuffY);
    // Cuff hem across knee/upper calf
    ctx.bezierCurveTo(dir * 44, cuffY + 8, dir * 34, cuffY + 6, cuffInnerX, cuffY);
    // Inseam up to crotch
    ctx.bezierCurveTo(dir * 20, 240, dir * 10, 110, 0, 0);
    ctx.closePath();
    ctx.fillStyle = legGrad;
    ctx.fill();
    ctx.strokeStyle = HANUMAN_CANONICAL.dhotiCrease;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Cascading diagonal silk fold creases
    for (let f = 1; f <= 4; f++) {
      const fy = 45 + f * 55;
      ctx.beginPath();
      ctx.moveTo(dir * 6, fy - 20);
      ctx.quadraticCurveTo(dir * 44, fy + 14, dir * (68 + powerStance * 8), fy - 6);
      ctx.strokeStyle = HANUMAN_CANONICAL.dhotiCrease;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(dir * 6, fy - 19);
      ctx.quadraticCurveTo(dir * 44, fy + 15, dir * (68 + powerStance * 8), fy - 5);
      ctx.strokeStyle = `${HANUMAN_CANONICAL.dhotiHighlight}88`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // Golden Zari Border at Cuff Hem
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cuffOuterX, cuffY);
    ctx.bezierCurveTo(dir * 44, cuffY + 8, dir * 34, cuffY + 6, cuffInnerX, cuffY);
    ctx.lineTo(cuffInnerX, cuffY - 12);
    ctx.bezierCurveTo(dir * 34, cuffY - 6, dir * 44, cuffY - 4, cuffOuterX, cuffY - 12);
    ctx.closePath();
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  };

  drawLegVolume(false);
  drawLegVolume(true);

  // 3. Cascading Center Pleat Fan (Patka)
  ctx.save();
  ctx.rotate(sashSway * 0.18);
  const patkaW = 42;
  const patkaH = 330; // Elegantly ends at mid-calf revealing muscular lower legs

  const patkaGrad = ctx.createLinearGradient(0, 0, 0, patkaH);
  patkaGrad.addColorStop(0.0, HANUMAN_CANONICAL.dhotiHighlight);
  patkaGrad.addColorStop(0.4, HANUMAN_CANONICAL.dhotiBase);
  patkaGrad.addColorStop(0.85, HANUMAN_CANONICAL.dhotiShadow);
  patkaGrad.addColorStop(1.0, HANUMAN_CANONICAL.dhotiCrease);

  ctx.beginPath();
  ctx.moveTo(-patkaW * 0.5, 0);
  ctx.lineTo(patkaW * 0.5, 0);
  ctx.bezierCurveTo(patkaW * 0.65, patkaH * 0.5, patkaW * 0.62, patkaH * 0.92, patkaW * 0.52, patkaH);
  ctx.lineTo(-patkaW * 0.52, patkaH);
  ctx.bezierCurveTo(-patkaW * 0.62, patkaH * 0.92, -patkaW * 0.65, patkaH * 0.5, -patkaW * 0.5, 0);
  ctx.closePath();
  ctx.fillStyle = patkaGrad;
  ctx.fill();
  ctx.strokeStyle = HANUMAN_CANONICAL.dhotiCrease;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Vertical silk pleats
  for (let pl = -2; pl <= 2; pl++) {
    const px = pl * 6.8;
    ctx.beginPath();
    ctx.moveTo(px * 0.6, 6);
    ctx.lineTo(px * 1.05, patkaH - 16);
    ctx.strokeStyle = HANUMAN_CANONICAL.dhotiCrease;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  // Golden Zari Hem on Patka
  ctx.beginPath();
  ctx.rect(-patkaW * 0.52, patkaH - 16, patkaW * 1.04, 16);
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.0;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Draws the Golden Warrior Kamarbandh (Waist Belt) with Sun-Lion Buckle
 * Rendered at hipY AFTER torso and dhoti so it firmly seals the waist!
 */
function drawGoldenKamarbandh(
  ctx: CanvasRenderingContext2D,
  cx: number,
  hipY: number,
  shift: number = 0
): void {
  ctx.save();
  ctx.translate(cx, hipY);

  const beltW = 156;
  const beltH = 22;

  // Golden belt band wrapping across waist
  const beltGrad = createGoldGradient(ctx, -beltW * 0.5, -beltH * 0.5, beltW * 0.5, beltH * 0.5);
  ctx.beginPath();
  ctx.rect(-beltW * 0.5, -beltH * 0.5, beltW, beltH);
  ctx.fillStyle = beltGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Pearl border along upper and lower rim of belt
  const pearlCount = 17;
  for (let bp = 0; bp < pearlCount; bp++) {
    const bpx = -beltW * 0.45 + (bp / (pearlCount - 1)) * (beltW * 0.9);
    ctx.beginPath();
    ctx.arc(bpx, -beltH * 0.5 + 3, 2.0, 0, Math.PI * 2);
    ctx.arc(bpx, beltH * 0.5 - 3, 2.0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDE7';
    ctx.fill();
  }

  // Sun-Lion Medallion Buckle in Center
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Radiant Sunrays on Medallion
  for (let s = 0; s < 12; s++) {
    const a = (s / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
    ctx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14);
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // Ruby center stone in buckle
  ctx.beginPath();
  ctx.arc(0, 0, 7.0, 0, Math.PI * 2);
  ctx.fillStyle = '#D32F2F';
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws the Back Hair Volume & Framing Shoulder Locks
 * Rendered BEFORE the neck and torso so the locks drape naturally across the shoulders
 */
function drawHanumanBackHair(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  pan: number = 0,
  tilt: number = 0
): void {
  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(tilt);

  const maneGrad = ctx.createLinearGradient(0, -110, 0, 80);
  maneGrad.addColorStop(0.0, HANUMAN_CANONICAL.hairDark);
  maneGrad.addColorStop(0.5, HANUMAN_CANONICAL.hairBase);
  maneGrad.addColorStop(1.0, HANUMAN_CANONICAL.hairDark);

  // 1. Chignon / Hair Volume behind Crown (Compact topknot that never bulges past crown)
  ctx.beginPath();
  ctx.ellipse(pan * 8, -90, 48, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = maneGrad;
  ctx.fill();
  ctx.strokeStyle = HANUMAN_CANONICAL.hairDark;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 2. Left Cascading Shoulder Lock (Framing the neck on left side)
  ctx.save();
  ctx.translate(-50 + pan * 8, 25);
  const lockGradL = ctx.createLinearGradient(-16, 0, 16, 120);
  lockGradL.addColorStop(0.0, HANUMAN_CANONICAL.hairHighlight);
  lockGradL.addColorStop(0.5, HANUMAN_CANONICAL.hairBase);
  lockGradL.addColorStop(1.0, HANUMAN_CANONICAL.hairDark);

  ctx.beginPath();
  ctx.moveTo(-6, 0);
  ctx.bezierCurveTo(-24, 35, -28, 80, -14, 115);
  ctx.bezierCurveTo(-8, 122, -2, 118, -4, 110);
  ctx.bezierCurveTo(-14, 80, -10, 38, 8, 0);
  ctx.closePath();
  ctx.fillStyle = lockGradL;
  ctx.fill();
  ctx.strokeStyle = HANUMAN_CANONICAL.hairDark;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Specular sheen on left lock
  ctx.beginPath();
  ctx.moveTo(-10, 20);
  ctx.bezierCurveTo(-18, 50, -20, 80, -10, 105);
  ctx.strokeStyle = HANUMAN_CANONICAL.hairSpecular;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  // 3. Right Cascading Shoulder Lock (Framing the neck on right side)
  ctx.save();
  ctx.translate(50 + pan * 8, 25);
  const lockGradR = ctx.createLinearGradient(16, 0, -16, 120);
  lockGradR.addColorStop(0.0, HANUMAN_CANONICAL.hairHighlight);
  lockGradR.addColorStop(0.5, HANUMAN_CANONICAL.hairBase);
  lockGradR.addColorStop(1.0, HANUMAN_CANONICAL.hairDark);

  ctx.beginPath();
  ctx.moveTo(6, 0);
  ctx.bezierCurveTo(24, 35, 28, 80, 14, 115);
  ctx.bezierCurveTo(8, 122, 2, 118, 4, 110);
  ctx.bezierCurveTo(14, 80, 10, 38, -8, 0);
  ctx.closePath();
  ctx.fillStyle = lockGradR;
  ctx.fill();
  ctx.strokeStyle = HANUMAN_CANONICAL.hairDark;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Specular sheen on right lock
  ctx.beginPath();
  ctx.moveTo(10, 20);
  ctx.bezierCurveTo(18, 50, 20, 80, 10, 105);
  ctx.strokeStyle = HANUMAN_CANONICAL.hairSpecular;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Draws the Muscular Neck connecting naturally into Clavicles
 * (Rendered BEFORE torso & head so the sculpted jaw gracefully overlaps it)
 */
function drawHanumanNeck(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(0, headCenterY);

  const neckW = 28;
  const neckTopY = 20;    // Deep behind the sculpted jaw
  const neckBottomY = 96; // Enters smoothly into clavicle collar
  const neckShift = pan * 6;

  const neckGrad = ctx.createLinearGradient(-neckW, neckTopY, neckW, neckBottomY);
  neckGrad.addColorStop(0.0, HANUMAN_CANONICAL.skinHighlight);
  neckGrad.addColorStop(0.4, HANUMAN_CANONICAL.skinMidtone);
  neckGrad.addColorStop(0.85, HANUMAN_CANONICAL.skinBase);
  neckGrad.addColorStop(1.0, HANUMAN_CANONICAL.skinShadow);

  ctx.beginPath();
  ctx.moveTo(-neckW + neckShift * 0.4, neckTopY);
  ctx.bezierCurveTo(-neckW - 3, 45, -neckW - 8, 75, -neckW - 14 + neckShift * 0.3, neckBottomY);
  ctx.lineTo(neckW + 14 + neckShift * 0.3, neckBottomY);
  ctx.bezierCurveTo(neckW + 8, 75, neckW + 3, 45, neckW + neckShift * 0.4, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Sternocleidomastoid muscle line
  ctx.beginPath();
  ctx.moveTo(-5 + neckShift * 0.5, neckTopY + 15);
  ctx.bezierCurveTo(-7 + neckShift * 0.4, 55, -10 + neckShift * 0.3, 75, -14 + neckShift * 0.3, neckBottomY);
  ctx.strokeStyle = 'rgba(78, 33, 4, 0.32)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Ambient occlusion shadow cast by jawline onto the neck
  ctx.beginPath();
  ctx.ellipse(pan * 4, 38, 36, 14, 0, 0, Math.PI);
  ctx.fillStyle = 'rgba(45, 18, 2, 0.42)';
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the Canonical Head, Face, Crown, and Ornaments of Shri Hanuman:
 * - Sculpted Vanara Cranium with prominent Hanu (jaw)
 * - Authentic sculpted peach-amber Vanara muzzle & cheek mounds
 * - Noble Vanara nose with sculpted bridge and flared nostrils
 * - Resolute, devotional lips with gentle smile
 * - Large, expressive Kamal Nayan lotus eyes with kohl eyeliner & golden-amber irises
 * - Prominent Sacred Bajrangbali Vermilion Tilak with Chandan base on the forehead
 * - Magnificent royal Veera Mukuta with temple wings (Karna-patra), pearl fringe, ruby, and Kalasha finial
 * - Surya Kundalas (Brilliant golden sun earrings with radiating rays and ruby studs)
 */
function drawCanonicalHanumanFace(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  params: HanumanPremiumParams
): void {
  const pan = params.headPan ?? 0;
  const tilt = params.headTilt ?? 0;
  const blink = params.blink ?? 0;
  const gazeX = params.gazeX ?? 0;
  const gazeY = params.gazeY ?? 0;
  const browRaise = params.browRaise ?? 0;
  const det = params.determination ?? 0;
  const smile = params.smile ?? 0.22;

  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(tilt);

  // Proportions aligned with Krishna & traditional Indian sacred art
  const headW = 56;
  const cheekW = 54;
  const browY = -28;
  const eyeY = -12;
  const noseTipY = 16;
  const mouthY = 38;
  const chinY = 64; // Mighty, heroic Vanara Hanu
  const crownBaseY = -42; // Seated naturally on upper forehead, arching over Tilak

  // -------------------------------------------------------------
  // 1. SCULPTED VANARA HEAD CONTOUR & MIGHTY JAW (Hanu)
  // -------------------------------------------------------------
  const craniumGrad = ctx.createRadialGradient(pan * 8, browY - 6, 12, pan * 4, 10, 85);
  craniumGrad.addColorStop(0.0, HANUMAN_CANONICAL.skinHighlight);
  craniumGrad.addColorStop(0.38, HANUMAN_CANONICAL.skinMidtone);
  craniumGrad.addColorStop(0.80, HANUMAN_CANONICAL.skinBase);
  craniumGrad.addColorStop(1.0, HANUMAN_CANONICAL.skinShadow);

  ctx.beginPath();
  // Forehead arch beneath crown diadem
  ctx.moveTo(-headW * 0.82 + pan * 8, crownBaseY);
  ctx.bezierCurveTo(-headW * 0.5, crownBaseY - 10, headW * 0.5, crownBaseY - 10, headW * 0.82 + pan * 8, crownBaseY);
  // Temple down into zygomatic cheek mound
  ctx.bezierCurveTo(headW * 1.02 + pan * 10, browY, cheekW + 4 + pan * 10, 10, cheekW + pan * 10, 24);
  // Mighty, broad Vanara Jaw (Hanu) curving outward at angle of jaw then firmly to broad chin
  ctx.bezierCurveTo(cheekW + 2 + pan * 8, 36, 40 + pan * 4, 50, 24 + pan * 4, chinY);
  ctx.bezierCurveTo(12 + pan * 4, chinY + 2, -12 + pan * 4, chinY + 2, -24 + pan * 4, chinY);
  ctx.bezierCurveTo(-40 + pan * 4, 50, -cheekW - 2 + pan * 8, 36, -cheekW + pan * 10, 24);
  ctx.bezierCurveTo(-cheekW - 4 + pan * 10, 10, -headW * 1.02 + pan * 10, browY, -headW * 0.82 + pan * 8, crownBaseY);
  ctx.closePath();
  ctx.fillStyle = craniumGrad;
  ctx.fill();
  ctx.strokeStyle = HANUMAN_CANONICAL.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle golden fur highlights framing cheeks
  ctx.beginPath();
  ctx.moveTo(-cheekW + pan * 10, 18);
  ctx.bezierCurveTo(-cheekW + 4 + pan * 9, 34, -cheekW + 12 + pan * 8, 48, -20 + pan * 4, chinY - 4);
  ctx.strokeStyle = `${HANUMAN_CANONICAL.skinHighlight}55`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cheekW + pan * 10, 18);
  ctx.bezierCurveTo(cheekW - 4 + pan * 9, 34, cheekW - 12 + pan * 8, 48, 20 + pan * 4, chinY - 4);
  ctx.strokeStyle = `${HANUMAN_CANONICAL.skinHighlight}55`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // -------------------------------------------------------------
  // 2. SCULPTED VANARA MUZZLE & CHEEKS (Hanu)
  // Subtle warm peach-amber Vanara lower face (smooth integration, NO cartoon circles)
  // -------------------------------------------------------------
  const muzzleX = pan * 8;

  // Soft peach-amber glow centered on lower face
  const muzzleGrad = ctx.createRadialGradient(muzzleX, mouthY - 4, 4, muzzleX, mouthY + 2, 42);
  muzzleGrad.addColorStop(0.0, 'rgba(255, 244, 224, 0.55)'); // luminous peach-ivory
  muzzleGrad.addColorStop(0.40, 'rgba(250, 215, 160, 0.35)'); // warm vanara peach
  muzzleGrad.addColorStop(0.75, 'rgba(240, 178, 122, 0.18)'); // golden amber
  muzzleGrad.addColorStop(1.0, 'rgba(217, 119, 6, 0)'); // seamlessly blends into fur!

  ctx.beginPath();
  ctx.ellipse(muzzleX, mouthY - 2, 34, 26, 0, 0, Math.PI * 2);
  ctx.fillStyle = muzzleGrad;
  ctx.fill();

  // Hanu Chin Prominence - soft subtle curve
  ctx.beginPath();
  ctx.arc(muzzleX, chinY - 14, 8.0, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = 'rgba(146, 64, 14, 0.25)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // -------------------------------------------------------------
  // 3. NOBLE SCULPTED VANARA NOSE
  // -------------------------------------------------------------
  const noseW = 24;

  // Nasal bridge from brow down to tip
  ctx.beginPath();
  ctx.moveTo(muzzleX, browY + 4);
  ctx.bezierCurveTo(muzzleX - 1, eyeY, muzzleX - 1, noseTipY - 6, muzzleX, noseTipY - 2);
  ctx.strokeStyle = `${HANUMAN_CANONICAL.skinHighlight}EE`;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Alar base and curved nostril wings
  ctx.beginPath();
  ctx.moveTo(muzzleX - noseW * 0.5, noseTipY);
  ctx.bezierCurveTo(muzzleX - noseW * 0.2, noseTipY - 4, muzzleX + noseW * 0.2, noseTipY - 4, muzzleX + noseW * 0.5, noseTipY);
  ctx.bezierCurveTo(muzzleX + noseW * 0.32, noseTipY + 5, muzzleX - noseW * 0.32, noseTipY + 5, muzzleX - noseW * 0.5, noseTipY);
  ctx.closePath();
  ctx.fillStyle = HANUMAN_CANONICAL.muzzleShadow;
  ctx.fill();

  // Flared nostrils
  ctx.beginPath();
  ctx.ellipse(muzzleX - noseW * 0.26, noseTipY + 1.0, 3.0, 1.8, -0.2, 0, Math.PI * 2);
  ctx.ellipse(muzzleX + noseW * 0.26, noseTipY + 1.0, 3.0, 1.8, 0.2, 0, Math.PI * 2);
  ctx.fillStyle = HANUMAN_CANONICAL.muzzleDeep;
  ctx.fill();

  // Nose tip specular reflection
  ctx.beginPath();
  ctx.ellipse(muzzleX, noseTipY - 1.2, 3.5, 2.0, 0, 0, Math.PI * 2);
  ctx.fillStyle = `${HANUMAN_CANONICAL.muzzleHighlight}EE`;
  ctx.fill();

  // Philtrum furrow connecting nose base to Cupid's bow
  ctx.beginPath();
  ctx.moveTo(muzzleX - 1.8, noseTipY + 4.5);
  ctx.lineTo(muzzleX - 1.8, mouthY - 4.5);
  ctx.moveTo(muzzleX + 1.8, noseTipY + 4.5);
  ctx.lineTo(muzzleX + 1.8, mouthY - 4.5);
  ctx.strokeStyle = 'rgba(146, 64, 14, 0.38)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // -------------------------------------------------------------
  // 4. RESOLUTE, DEVOTIONAL VANARA LIPS
  // -------------------------------------------------------------
  const lipW = 34;
  const effSmile = (smile - det * 0.10) * 4.0;

  // Upper Lip with Cupid's Bow
  ctx.beginPath();
  ctx.moveTo(muzzleX - lipW * 0.5, mouthY - effSmile);
  ctx.bezierCurveTo(muzzleX - lipW * 0.25, mouthY - 4.2 - effSmile * 0.5, muzzleX - 4, mouthY - 5.5, muzzleX, mouthY - 3.8);
  ctx.bezierCurveTo(muzzleX + 4, mouthY - 5.5, muzzleX + lipW * 0.25, mouthY - 4.2 - effSmile * 0.5, muzzleX + lipW * 0.5, mouthY - effSmile);
  ctx.bezierCurveTo(muzzleX + lipW * 0.25, mouthY + 0.5, muzzleX, mouthY + 1.2, muzzleX - lipW * 0.5, mouthY - effSmile);
  ctx.closePath();

  const upperGrad = ctx.createLinearGradient(0, mouthY - 6, 0, mouthY + 1);
  upperGrad.addColorStop(0.0, HANUMAN_CANONICAL.lipHighlight);
  upperGrad.addColorStop(1.0, HANUMAN_CANONICAL.lipBase);
  ctx.fillStyle = upperGrad;
  ctx.fill();
  ctx.strokeStyle = HANUMAN_CANONICAL.lipDeep;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Volumetric Lower Lip
  ctx.beginPath();
  ctx.moveTo(muzzleX - lipW * 0.44, mouthY - effSmile * 0.6);
  ctx.bezierCurveTo(muzzleX - lipW * 0.22, mouthY + 2.0, muzzleX + lipW * 0.22, mouthY + 2.0, muzzleX + lipW * 0.44, mouthY - effSmile * 0.6);
  ctx.bezierCurveTo(muzzleX + lipW * 0.28, mouthY + 10.5, muzzleX - lipW * 0.28, mouthY + 10.5, muzzleX - lipW * 0.44, mouthY - effSmile * 0.6);
  ctx.closePath();

  const lowerGrad = ctx.createLinearGradient(0, mouthY, 0, mouthY + 10.5);
  lowerGrad.addColorStop(0.0, HANUMAN_CANONICAL.lipHighlight);
  lowerGrad.addColorStop(0.5, HANUMAN_CANONICAL.lipBase);
  lowerGrad.addColorStop(1.0, HANUMAN_CANONICAL.lipDeep);
  ctx.fillStyle = lowerGrad;
  ctx.fill();

  // Gloss highlight on lower lip
  ctx.beginPath();
  ctx.ellipse(muzzleX, mouthY + 4.8, 5.5, 2.0, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.fill();

  // Mouth seam shadow line
  ctx.beginPath();
  ctx.moveTo(muzzleX - lipW * 0.5, mouthY - effSmile);
  ctx.bezierCurveTo(muzzleX - lipW * 0.2, mouthY + 0.8, muzzleX + lipW * 0.2, mouthY + 0.8, muzzleX + lipW * 0.5, mouthY - effSmile);
  ctx.strokeStyle = '#4A150D';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // -------------------------------------------------------------
  // 5. EARS WITH RADIANT SURYA KUNDALAS
  // -------------------------------------------------------------
  const drawEar = (isRight: boolean) => {
    ctx.save();
    const dir = isRight ? 1 : -1;
    const earX = dir * (headW - 2) + pan * 8;
    ctx.translate(earX, 4);

    // Ear Helix
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.bezierCurveTo(dir * 14, -14, dir * 15, 12, dir * 5, 20);
    ctx.bezierCurveTo(dir * 2, 22, 0, 20, 0, 16);
    ctx.closePath();
    ctx.fillStyle = HANUMAN_CANONICAL.skinBase;
    ctx.fill();
    ctx.strokeStyle = HANUMAN_CANONICAL.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Surya Kundala (Golden Sun Disc Earring)
    ctx.translate(dir * 4, 18);

    // Golden sun disc
    ctx.beginPath();
    ctx.arc(0, 6, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Radiating sunrays on earring
    for (let ray = 0; ray < 10; ray++) {
      const ra = (ray / 10) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ra) * 5.5, 6 + Math.sin(ra) * 5.5);
      ctx.lineTo(Math.cos(ra) * 9.0, 6 + Math.sin(ra) * 9.0);
      ctx.strokeStyle = GOLD_METALLIC.deepBronze;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    // Central Ruby Stud
    ctx.beginPath();
    ctx.arc(0, 6, 4.0, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.7;
    ctx.stroke();

    ctx.restore();
  };

  if (pan > -0.65) drawEar(false);
  if (pan < 0.65) drawEar(true);

  // -------------------------------------------------------------
  // 6. DEVOTIONAL LOTUS EYES (Kamal Nayan with Radiant Golden Spark)
  // -------------------------------------------------------------
  const drawLotusEye = (centerX: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(centerX, eyeY);

    const eyeW = 19;
    const eyeH = 9.8 * (1 - blink);

    if (eyeH <= 0.8) {
      // Closed meditative eyelid line
      ctx.beginPath();
      ctx.moveTo(-eyeW, 0);
      ctx.bezierCurveTo(-eyeW * 0.5, 3.5, eyeW * 0.5, 3.5, eyeW, 0);
      ctx.strokeStyle = '#0F0602';
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.restore();
      return;
    }

    // 1. Sclera
    ctx.beginPath();
    ctx.moveTo(-eyeW, 0);
    ctx.bezierCurveTo(-eyeW * 0.5, -eyeH * 1.35, eyeW * 0.5, -eyeH * 1.35, eyeW, -0.5);
    ctx.bezierCurveTo(eyeW * 0.5, eyeH * 0.82, -eyeW * 0.5, eyeH * 0.82, -eyeW, 0);
    ctx.closePath();
    ctx.fillStyle = '#F5F7FB';
    ctx.fill();

    // 2. Sclera ambient shadow under upper lid
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.rect(-eyeW - 2, -eyeH * 1.5, (eyeW + 2) * 2, eyeH * 0.95);
    ctx.fillStyle = 'rgba(35, 45, 60, 0.28)';
    ctx.fill();

    // 3. Glowing Golden-Amber Iris & Pupil (Gracefully tucked under upper eyelid!)
    const irisX = gazeX * 5.0;
    const irisY = -2.2 + gazeY * 2.5; // Noble, calm, focused gaze (no wide-eyed staring!)
    const irisR = 7.2;

    const irisGrad = ctx.createRadialGradient(irisX - 1.2, irisY - 1.2, 1, irisX, irisY, irisR);
    irisGrad.addColorStop(0.0, '#FAD02C'); // radiant golden core
    irisGrad.addColorStop(0.35, '#E67E22'); // warm amber
    irisGrad.addColorStop(0.75, '#935116'); // rich bronze
    irisGrad.addColorStop(1.0, '#3E1F0B'); // deep dark ring

    ctx.beginPath();
    ctx.arc(irisX, irisY, irisR, 0, Math.PI * 2);
    ctx.fillStyle = irisGrad;
    ctx.fill();

    // Pupil
    ctx.beginPath();
    ctx.arc(irisX, irisY, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#080503';
    ctx.fill();

    // Primary Crisp Specular Catchlight
    ctx.beginPath();
    ctx.arc(irisX - 2.2, irisY - 2.2, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Secondary Soft Warm Catchlight (Atmospheric bounce)
    ctx.beginPath();
    ctx.arc(irisX + 1.6, irisY + 1.6, 0.9, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 245, 200, 0.65)';
    ctx.fill();

    ctx.restore(); // Unclip sclera

    // 4. Winged Black Kohl Eyeliner (Anjana kajal)
    ctx.beginPath();
    ctx.moveTo(-eyeW - 1, 0);
    ctx.bezierCurveTo(-eyeW * 0.5, -eyeH * 1.35, eyeW * 0.5, -eyeH * 1.35, eyeW, -0.5);
    const flickDir = isRight ? 1 : -1;
    ctx.bezierCurveTo(eyeW + flickDir * 2, -1.8, eyeW + flickDir * 4, -3.2, eyeW + flickDir * 5.5, -4.0);
    ctx.strokeStyle = '#0F0602';
    ctx.lineWidth = 1.9;
    ctx.stroke();

    // 5. Double Eyelid Crease
    ctx.beginPath();
    ctx.moveTo(-eyeW * 0.7, -eyeH * 1.55);
    ctx.bezierCurveTo(-eyeW * 0.2, -eyeH * 1.85, eyeW * 0.3, -eyeH * 1.85, eyeW * 0.7, -eyeH * 1.55);
    ctx.strokeStyle = `${HANUMAN_CANONICAL.skinDeepShadow}55`;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // 6. Tear Duct (Lacrimal Caruncle)
    const innerDir = isRight ? -1 : 1;
    ctx.beginPath();
    ctx.arc(eyeW * innerDir + innerDir * 1.2, 0, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(230, 115, 125, 0.65)';
    ctx.fill();

    ctx.restore();
  };

  drawLotusEye(-22 + pan * 8, false);
  drawLotusEye(22 + pan * 8, true);

  // -------------------------------------------------------------
  // 7. STRONG ARCHED WARRIOR EYEBROWS
  // -------------------------------------------------------------
  const browLevel = browY - 2;
  const browShiftY = -browRaise * 3 + det * 2.5;

  drawTaperedStroke(
    ctx,
    { x: -36 + pan * 8, y: browLevel + browShiftY + 2 },
    { x: -24 + pan * 8, y: browLevel - 4 + browShiftY },
    { x: -14 + pan * 9, y: browLevel - 3 + browShiftY },
    { x: -5 + pan * 10, y: browLevel + browShiftY + det * 2 },
    1.4,
    3.6,
    '#120803'
  );

  drawTaperedStroke(
    ctx,
    { x: 5 + pan * 10, y: browLevel + browShiftY + det * 2 },
    { x: 14 + pan * 9, y: browLevel - 3 + browShiftY },
    { x: 24 + pan * 8, y: browLevel - 4 + browShiftY },
    { x: 36 + pan * 8, y: browLevel + browShiftY + 2 },
    3.6,
    1.4,
    '#120803'
  );

  // -------------------------------------------------------------
  // 8. SACRED BAJRANGBALI SINDOOR TILAK (100% Proudly Visible on Forehead!)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(pan * 8, browLevel - 2);

  // 1. Auspicious Pure White Chandan Urdhva Pundra (U-Shape)
  ctx.beginPath();
  ctx.moveTo(-6.5, -16);
  ctx.bezierCurveTo(-5.5, -7, -3.5, 0, 0, 4);
  ctx.bezierCurveTo(3.5, 0, 5.5, -7, 6.5, -16);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Chandan inner glow
  ctx.beginPath();
  ctx.moveTo(-6.5, -16);
  ctx.bezierCurveTo(-5.5, -7, -3.5, 0, 0, 4);
  ctx.bezierCurveTo(3.5, 0, 5.5, -7, 6.5, -16);
  ctx.strokeStyle = '#FFFDD0';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 2. Radiant Vermilion (Sindoor) Teardrop Flame in Center
  ctx.beginPath();
  ctx.ellipse(0, -6, 3.2, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#E53935';
  ctx.fill();
  ctx.strokeStyle = '#B71C1C';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Sindoor inner bright highlight
  ctx.beginPath();
  ctx.ellipse(0, -6, 1.5, 6, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FF7043';
  ctx.fill();

  // Golden Bindu Dot at Base
  ctx.beginPath();
  ctx.arc(0, 3.2, 1.8, 0, Math.PI * 2);
  ctx.fillStyle = '#FFD700';
  ctx.fill();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 0.6;
  ctx.stroke();

  ctx.restore();

  // -------------------------------------------------------------
  // 9. VEERA MUKUTA (Magnificent Golden Warrior Crown)
  // Sits proudly on the upper forehead at crownBaseY (-42)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(pan * 6, crownBaseY);

  const bandW = 60;
  const bandH = 24;
  const bandShift = pan * 6;

  // Diadem subtle contact shadow on cranium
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

  // Pearl fringe along diadem rim (arches gracefully above the tilak flame)
  const pearlCount = 11;
  for (let i = 0; i < pearlCount; i++) {
    const u = (i / (pearlCount - 1)) * 2 - 1;
    const px = u * (bandW - 8) + bandShift * 0.4;
    const py = -Math.cos(u * Math.PI * 0.5) * 6 + 3.2;

    ctx.beginPath();
    ctx.arc(px, py, 2.8, 0, Math.PI * 2);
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
    ctx.arc(dir * 16, 2, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.restore();
  };
  drawKarnaPatra(false);
  drawKarnaPatra(true);

  // Middle Tier: Arching filigree body with royal presence
  const midH = 58;
  const midGrad = createGoldGradient(ctx, -bandW * 0.85, -bandH - midH, bandW * 0.85, -bandH);
  ctx.beginPath();
  ctx.moveTo(-bandW * 0.88 + bandShift * 0.5, -bandH);
  ctx.bezierCurveTo(-bandW * 0.75, -bandH - midH * 0.5, -bandW * 0.4 + bandShift, -bandH - midH, 0 + bandShift, -bandH - midH);
  ctx.bezierCurveTo(bandW * 0.4 + bandShift, -bandH - midH, bandW * 0.75, -bandH - midH * 0.5, bandW * 0.88 + bandShift * 0.5, -bandH);
  ctx.closePath();
  ctx.fillStyle = midGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Top Tier: Peaked Spire Crest (Shikhara)
  const spireH = 125;
  const spireGrad = createGoldGradient(ctx, -28, -spireH, 28, -bandH - midH);
  ctx.beginPath();
  ctx.moveTo(-34 + bandShift * 0.7, -bandH - midH + 8);
  ctx.bezierCurveTo(-26 + bandShift, -bandH - midH - 26, -16 + bandShift, -spireH + 14, 0 + bandShift * 1.1, -spireH);
  ctx.bezierCurveTo(16 + bandShift, -spireH + 14, 26 + bandShift, -bandH - midH - 26, 34 + bandShift * 0.7, -bandH - midH + 8);
  ctx.closePath();
  ctx.fillStyle = spireGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Gold kalasha finial ball at pinnacle
  ctx.beginPath();
  ctx.arc(0 + bandShift * 1.1, -spireH - 5, 6.5, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Sacred Gold Flame finial tip
  ctx.beginPath();
  ctx.moveTo(0 + bandShift * 1.1, -spireH - 12);
  ctx.bezierCurveTo(-3, -spireH - 7, -3, -spireH - 3, 0 + bandShift * 1.1, -spireH - 2);
  ctx.bezierCurveTo(3, -spireH - 3, 3, -spireH - 7, 0 + bandShift * 1.1, -spireH - 12);
  ctx.fillStyle = '#FFD700';
  ctx.fill();

  // Gemstones on Crown
  // Central auspicious oval ruby cabochon (Surya-Mani)
  drawGemCabochon(ctx, 0 + bandShift * 0.85, -bandH - midH * 0.45, 9, 13, 'ruby');

  // Flanking emerald cabochons
  drawGemCabochon(ctx, -24 + bandShift * 0.6, -bandH - midH * 0.35, 6.0, 8.5, 'emerald');
  drawGemCabochon(ctx, 24 + bandShift * 0.6, -bandH - midH * 0.35, 6.0, 8.5, 'emerald');

  // Upper spire ruby
  drawGemCabochon(ctx, 0 + bandShift * 1.0, -bandH - midH - 22, 5.5, 8, 'ruby');

  ctx.restore(); // Mukut
  ctx.restore(); // Head
}

/**
 * Main render function for Shri Hanuman
 * Calibrated Anatomy: Feet land exactly at (p.x, p.y)
 */
export function renderHanumanPremium(
  ctx: CanvasRenderingContext2D,
  params: Partial<HanumanPremiumParams> = {}
): void {
  const p = { ...DEFAULT_HANUMAN_PARAMS, ...params };
  const scale = p.scale ?? 1.0;
  const power = p.powerStance ?? 1.0;
  const det = p.determination ?? 0.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  // Proportions: Feet at y = 0
  const hipY = -460 + breathOff * 0.5;
  const torsoBaseY = -710 + breathOff;
  const shoulderY = torsoBaseY + 12 - breath * 4;
  const headCenterY = -795;

  const skin: SkinShading = {
    highlight: HANUMAN_CANONICAL.skinHighlight,
    midtone: HANUMAN_CANONICAL.skinMidtone,
    base: HANUMAN_CANONICAL.skinBase,
    shadow: HANUMAN_CANONICAL.skinShadow,
    deepShadow: HANUMAN_CANONICAL.skinDeepShadow,
    inkOutline: HANUMAN_CANONICAL.inkOutline,
  };

  // -------------------------------------------------------------
  // 1. DIVINE GOLDEN AURA (Vayuputra Tejas)
  // -------------------------------------------------------------
  if (p.auraIntensity && p.auraIntensity > 0.05) {
    const auraRad = 380 + p.auraIntensity * 120;
    const auraGrad = ctx.createRadialGradient(0, torsoBaseY + 90, 50, 0, torsoBaseY + 90, auraRad);
    auraGrad.addColorStop(0.0, `rgba(255, 245, 170, ${p.auraIntensity * 0.55})`);
    auraGrad.addColorStop(0.35, `rgba(243, 156, 18, ${p.auraIntensity * 0.35})`);
    auraGrad.addColorStop(0.7, `rgba(214, 137, 16, ${p.auraIntensity * 0.15})`);
    auraGrad.addColorStop(1.0, 'rgba(180, 100, 10, 0.0)');

    ctx.save();
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, torsoBaseY + 90, auraRad, 0, Math.PI * 2);
    ctx.fill();

    if (p.auraIntensity > 0.35) {
      const rayCount = 16;
      for (let r = 0; r < rayCount; r++) {
        const angle = (r / rayCount) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * 75, torsoBaseY + 90 + Math.sin(angle) * 75);
        ctx.lineTo(Math.cos(angle) * (auraRad * 0.88), torsoBaseY + 90 + Math.sin(angle) * (auraRad * 0.88));
        ctx.strokeStyle = `rgba(255, 245, 190, ${p.auraIntensity * 0.28})`;
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // -------------------------------------------------------------
  // 2. GROUND CONTACT SHADOW
  // -------------------------------------------------------------
  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, 12, 180 + power * 36, 34, 0.75);
  }

  // -------------------------------------------------------------
  // 3. ARTICULATED VANARA TAIL (Flowing curve arching high behind body)
  // -------------------------------------------------------------
  ctx.save();
  const tailBaseX = -20 - (p.weightShift ?? 0) * 8;
  const tailBaseY = hipY + 15;
  const curl = p.tailCurl ?? (0.5 + det * 0.45);
  const sway = p.tailSway ?? 0;

  const tMidX = -150 - curl * 65 + Math.sin(sway) * 16;
  const tMidY = hipY - 160 - curl * 80;
  const tHighX = -95 + curl * 75 + Math.cos(sway) * 20;
  const tHighY = shoulderY - 170 - (1.0 - curl) * 60;
  const tTipX = -10 + curl * 60;
  const tTipY = shoulderY - 130 + Math.sin(sway * 1.2) * 16;

  ctx.beginPath();
  ctx.moveTo(tailBaseX, tailBaseY);
  ctx.bezierCurveTo(tMidX, tMidY, tHighX, tHighY, tTipX, tTipY);
  ctx.strokeStyle = HANUMAN_CANONICAL.skinBase;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Highlight along upper ridge of tail
  ctx.beginPath();
  ctx.moveTo(tailBaseX, tailBaseY - 2);
  ctx.bezierCurveTo(tMidX, tMidY - 3, tHighX, tHighY - 3, tTipX, tTipY - 2);
  ctx.strokeStyle = `${HANUMAN_CANONICAL.skinHighlight}AA`;
  ctx.lineWidth = 5.2;
  ctx.stroke();

  // Soft tufted fur brush tip
  ctx.save();
  ctx.translate(tTipX, tTipY);
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 16, 0.4, 0, Math.PI * 2);
  ctx.fillStyle = HANUMAN_CANONICAL.skinHighlight;
  ctx.fill();
  ctx.strokeStyle = HANUMAN_CANONICAL.skinShadow;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 8);
    ctx.lineTo(Math.cos(a) * 23, Math.sin(a) * 17);
    ctx.strokeStyle = HANUMAN_CANONICAL.skinHighlight;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();

  // -------------------------------------------------------------
  // 4. LOWER BODY & SAFFRON WARRIOR DHOTI (Seamless at hipY)
  // -------------------------------------------------------------
  drawHanumanWarriorDhoti(ctx, 0, hipY, {
    powerStance: power,
    sashSway: p.sashSway,
    skin,
  });

  // -------------------------------------------------------------
  // 6. BACK HAIR & FRAMING SHOULDER LOCKS
  // -------------------------------------------------------------
  drawHanumanBackHair(ctx, headCenterY, p.headPan, p.headTilt);

  // -------------------------------------------------------------
  // 7. MUSCULAR NECK
  // -------------------------------------------------------------
  drawHanumanNeck(ctx, headCenterY, p.headPan);

  // -------------------------------------------------------------
  // 8. SCULPTED HEROIC ATHLETIC TORSO (Vajra-Anga)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(0, torsoBaseY);
  ctx.rotate(p.torsoLean ?? 0);

  const effShoulderW = 100 + power * 10;
  const effChestW = 86 + power * 8;
  const effWaistW = 62;
  const effHipW = 76;
  const torsoH = 250; // Reaches exactly from torsoBaseY (-710) to hipY (-460)!

  // Natural sloping trapezius into rounded deltoid shoulders and tapering waist
  ctx.beginPath();
  ctx.moveTo(0, 10);
  // Sloping Left Trap & Deltoid
  ctx.bezierCurveTo(-30, 8, -effShoulderW * 0.65, 0, -effShoulderW, 14);
  ctx.bezierCurveTo(-effShoulderW - 8, 38, -effChestW - 6, 75, -effChestW, 105);
  ctx.bezierCurveTo(-effChestW + 4, 155, -effWaistW - 4, 205, -effWaistW, 220);
  ctx.bezierCurveTo(-effWaistW - 2, 235, -effHipW, 245, -effHipW, torsoH);
  ctx.lineTo(effHipW, torsoH);
  ctx.bezierCurveTo(effHipW, 245, effWaistW + 2, 235, effWaistW, 220);
  ctx.bezierCurveTo(effWaistW + 4, 205, effChestW - 4, 155, effChestW, 105);
  ctx.bezierCurveTo(effChestW + 6, 75, effShoulderW + 8, 38, effShoulderW, 14);
  ctx.bezierCurveTo(effShoulderW * 0.65, 0, 30, 8, 0, 10);
  ctx.closePath();

  const torsoGrad = createSkinGradient(ctx, -effChestW, 0, effChestW, torsoH, skin);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Clavicles (Collarbones)
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.6, 20);
  ctx.bezierCurveTo(-effShoulderW * 0.3, 26, -16, 28, -3, 32);
  ctx.moveTo(3, 32);
  ctx.bezierCurveTo(16, 28, effShoulderW * 0.3, 26, effShoulderW * 0.6, 20);
  ctx.strokeStyle = `${HANUMAN_CANONICAL.skinHighlight}CC`;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Sculpted Pectoral Muscle Plates
  const pecY = 82;
  const pecW = effChestW * 0.44;
  const pecH = 38;

  // Left Pec
  ctx.beginPath();
  ctx.moveTo(-3, pecY - 14);
  ctx.quadraticCurveTo(-pecW * 0.5, pecY - 18, -pecW - 4, pecY);
  ctx.bezierCurveTo(-pecW - 6, pecY + pecH, -pecW * 0.4, pecY + pecH + 4, -4, pecY + pecH);
  ctx.closePath();
  ctx.fillStyle = `${HANUMAN_CANONICAL.skinHighlight}22`;
  ctx.fill();
  ctx.strokeStyle = `${HANUMAN_CANONICAL.skinShadow}77`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Right Pec
  ctx.beginPath();
  ctx.moveTo(3, pecY - 14);
  ctx.quadraticCurveTo(pecW * 0.5, pecY - 18, pecW + 4, pecY);
  ctx.bezierCurveTo(pecW + 6, pecY + pecH, pecW * 0.4, pecY + pecH + 4, 4, pecY + pecH);
  ctx.closePath();
  ctx.fillStyle = `${HANUMAN_CANONICAL.skinHighlight}22`;
  ctx.fill();
  ctx.strokeStyle = `${HANUMAN_CANONICAL.skinShadow}77`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Sternum furrow & Linea Alba
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(0, pecY + pecH + 16);
  ctx.strokeStyle = `${HANUMAN_CANONICAL.skinDeepShadow}45`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Navel
  const abY = pecY + pecH + 20;
  ctx.beginPath();
  ctx.ellipse(0, abY + 50, 2.8, 4.0, 0, 0, Math.PI * 2);
  ctx.fillStyle = HANUMAN_CANONICAL.skinDeepShadow;
  ctx.fill();

  // Mūñja Janeū (Sacred thread draped diagonally across chest)
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.52, 18);
  ctx.bezierCurveTo(-effShoulderW * 0.15, pecY + 30, effWaistW * 0.35, pecY + 110, effHipW * 0.85, torsoH);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.52 + 1, 18);
  ctx.bezierCurveTo(-effShoulderW * 0.15 + 1, pecY + 30, effWaistW * 0.35 + 1, pecY + 110, effHipW * 0.85 + 1, torsoH);
  ctx.strokeStyle = GOLD_METALLIC.paleGold;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Golden Kantha Collar Necklace
  ctx.beginPath();
  ctx.arc(0, 24, effShoulderW * 0.38, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 4.8;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 24, effShoulderW * 0.38, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Central Ruby Pendant
  ctx.beginPath();
  ctx.ellipse(0, 24 + effShoulderW * 0.38, 6.0, 9.0, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#D32F2F';
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.restore(); // Torso

  // -------------------------------------------------------------
  // 9. GOLDEN WAIST KAMARBANDH (Drawn on top of Torso & Dhoti to seal the seam!)
  // -------------------------------------------------------------
  drawGoldenKamarbandh(ctx, 0, hipY, p.weightShift ?? 0);

  // -------------------------------------------------------------
  // 10. ARTICULATED ARMS & 5-FINGER HANDS
  // -------------------------------------------------------------
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  if (p.leftArm) {
    drawArticulatedArm(ctx, -armShoulderW + (p.headPan ?? 0) * 8, armShoulderY, {
      ...p.leftArm,
      isRight: false,
      muscleMass: 1.35,
      skin,
      ornamentType: 'gold_armlet',
      isClawed: false,
      showAlta: false,
    });
  }

  if (p.rightArm) {
    drawArticulatedArm(ctx, armShoulderW + (p.headPan ?? 0) * 8, armShoulderY, {
      ...p.rightArm,
      ...(p.showGada && {
        mudra: 'resolute_fist' as const,
        drawHeldProp: (hand: CanvasRenderingContext2D) => {
          // The shaft crosses the fist. Place the head on its outward side.
          hand.rotate(Math.PI / 2);
          hand.scale(0.58, 0.58);
          drawGoldenGada(hand, 0, 85, 0);
        },
      }),
      isRight: true,
      muscleMass: 1.35,
      skin,
      ornamentType: 'gold_armlet',
      isClawed: false,
      showAlta: false,
    });
  }

  // -------------------------------------------------------------
  // 11. CANONICAL AUTHORITATIVE HANUMAN HEAD & FACE
  // -------------------------------------------------------------
  drawCanonicalHanumanFace(ctx, headCenterY, p);

  ctx.restore();
}
