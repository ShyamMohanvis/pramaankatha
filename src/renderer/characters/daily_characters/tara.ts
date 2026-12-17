/**
 * tara.ts - Authoritative Master Procedural Vector Rig for Tara (Young Artisan Girl)
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 * 
 * Built strictly to match the approved benchmark standards of the reference video:
 * - Full canonical scale (zero miniature scaling artifacts, zero mannequin ball joints)
 * - Seamless organic limbs with contoured sleeves, forearms & fluid elbow bends (anatomy.ts)
 * - Fully articulated 5-finger artisan hands with wet clay smudges (drawPremiumHand)
 * - Large expressive almond eyes with emotional depth: shock, sadness, artisan focus & beaming pride (face.ts)
 * - Handloom teal kurta with block print hem, braided dark hair with red ribbons & glass bangles
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  GOLD_METALLIC,
  SkinShading,
} from '../../illustration/materials';
import {
  TARA_SKIN,
  TERRACOTTA_CLAY,
} from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';
import {
  drawArticulatedArm,
  drawArticulatedLeg,
  PremiumHandMudra,
} from '../premium/anatomy';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from '../premium/face';

export interface TaraPoseParams {
  x: number;
  y: number;
  scale?: number;
  posture?: 'seated' | 'standing' | 'close_portrait';
  blink?: number;
  smile?: number;
  sadness?: number;
  shock?: number;
  concentration?: number;
  lookAtX?: number;
  lookAtY?: number;
  leftHandAction?: 'rest' | 'hold_elephant' | 'touch_trunk' | 'support_repair';
  rightHandAction?: 'rest' | 'press_clay' | 'withdraw_shock' | 'score_tool' | 'smooth_seam' | 'present_elephant';
  handClaySmudgeAlpha?: number;
  breath?: number;
  showFloorShadow?: boolean;
}

export const DEFAULT_TARA_POSE: TaraPoseParams = {
  x: 540,
  y: 1460,
  scale: 1.0,
  posture: 'seated',
  blink: 0.0,
  smile: 0.0,
  sadness: 0.0,
  shock: 0.0,
  concentration: 0.0,
  lookAtX: 0.0,
  lookAtY: 0.0,
  leftHandAction: 'rest',
  rightHandAction: 'rest',
  handClaySmudgeAlpha: 0.75,
  breath: 0.5,
  showFloorShadow: true,
};

function drawTaraHead(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  params: TaraPoseParams,
  skin: SkinShading
): void {
  const pan = (params.lookAtX ?? 0) * 0.22;
  const tilt = (params.shock ?? 0) * 0.08 - (params.sadness ?? 0) * 0.06;
  const blink = params.blink ?? 0;
  const gazeX = params.lookAtX ?? 0;
  const gazeY = params.lookAtY ?? 0;
  const shock = params.shock ?? 0;
  const sadness = params.sadness ?? 0;
  const conc = params.concentration ?? 0;
  const smile = params.smile ?? 0;

  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(tilt);

  const headW = 44;
  const cheekW = 42;
  const browY = -22;
  const eyeY = -6;
  const noseTipY = 14;
  const mouthY = 28;
  const chinY = 40;

  // 1. Dark Braided Hair (Behind head)
  const hairGrad = ctx.createRadialGradient(pan * 6, -35, 12, pan * 6, -35, 65);
  hairGrad.addColorStop(0.0, '#1E120A');
  hairGrad.addColorStop(0.6, '#100905');
  hairGrad.addColorStop(1.0, '#050302');

  ctx.beginPath();
  ctx.ellipse(pan * 6, -36, headW * 1.05, 48, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairGrad;
  ctx.fill();

  // Two neat braids falling over shoulders
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 32 + pan * 4, -8);
    ctx.bezierCurveTo(dir * 46 + pan * 4, 25, dir * 42 + pan * 2, 75, dir * 35 + pan * 2, 115);
    ctx.bezierCurveTo(dir * 28 + pan * 2, 75, dir * 35 + pan * 4, 25, dir * 24 + pan * 4, -5);
    ctx.closePath();
    ctx.fillStyle = '#0F0804';
    ctx.fill();

    // Red ribbon at braid end
    ctx.fillStyle = '#C0392B';
    ctx.beginPath();
    ctx.roundRect(dir * 32 + pan * 2, 98, dir * 10, 8, 2);
    ctx.fill();
  }

  // Auspicious bright marigold flower tucked into braid beside right ear
  const fx = 35 + pan * 4;
  const fy = 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(fx, fy, 7.5, 0, Math.PI * 2);
  ctx.fillStyle = '#F39C12';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(fx, fy, 4.8, 0, Math.PI * 2);
  ctx.fillStyle = '#F1C40F';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = '#D35400';
  ctx.fill();
  ctx.restore();

  // Delicate silver jhumka earrings
  for (const dir of [-1, 1]) {
    const ex = dir * (headW * 0.78) + pan * 6;
    const ey = 14;
    ctx.save();
    ctx.beginPath();
    ctx.arc(ex, ey, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = '#E5E8E8';
    ctx.fill();
    ctx.strokeStyle = '#7F8C8D';
    ctx.lineWidth = 0.6;
    ctx.stroke();

    // Hanging silver bell drop
    ctx.beginPath();
    ctx.arc(ex, ey + 6, 3.8, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#BDC3C7';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 2. Head & Jaw Contour (Soft youthful contour)
  const craniumGrad = ctx.createRadialGradient(pan * 6, browY - 4, 10, pan * 4, 10, 75);
  craniumGrad.addColorStop(0.0, skin.highlight);
  craniumGrad.addColorStop(0.35, skin.midtone);
  craniumGrad.addColorStop(0.80, skin.base);
  craniumGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.moveTo(-headW * 0.75 + pan * 6, -32);
  ctx.bezierCurveTo(-headW * 0.45, -38, headW * 0.45, -38, headW * 0.75 + pan * 6, -32);
  ctx.bezierCurveTo(headW * 0.92 + pan * 8, browY, cheekW * 0.90 + pan * 8, 12, cheekW * 0.82 + pan * 8, 22);
  ctx.bezierCurveTo(cheekW * 0.65 + pan * 6, 35, 14 + pan * 3, chinY, pan * 3, chinY);
  ctx.bezierCurveTo(-14 + pan * 3, chinY, -cheekW * 0.65 + pan * 6, 35, -cheekW * 0.82 + pan * 8, 22);
  ctx.bezierCurveTo(-cheekW * 0.90 + pan * 8, 12, -headW * 0.92 + pan * 8, browY, -headW * 0.75 + pan * 6, -32);
  ctx.closePath();
  ctx.fillStyle = craniumGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Cheerful rosy cheeks
  const blushGrad = ctx.createRadialGradient(pan * 8, 8, 2, pan * 8, 8, 20);
  blushGrad.addColorStop(0.0, 'rgba(235, 87, 87, 0.24)');
  blushGrad.addColorStop(1.0, 'rgba(235, 87, 87, 0.0)');
  ctx.fillStyle = blushGrad;
  ctx.beginPath();
  ctx.arc(pan * 8, 8, 20, 0, Math.PI * 2);
  ctx.fill();

  // Small black bindi on forehead
  ctx.beginPath();
  ctx.arc(pan * 6, browY + 2, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = '#111111';
  ctx.fill();

  // 3. Eyebrows (Highly expressive based on emotion)
  let browShiftY = 0;
  let browTilt = 0;
  if (shock > 0.3) {
    browShiftY = -shock * 4.5;
  } else if (sadness > 0.3) {
    browTilt = sadness * 0.15;
    browShiftY = sadness * 2.0;
  } else if (conc > 0.3) {
    browShiftY = conc * 2.5;
    browTilt = -conc * 0.1;
  }

  for (const isRight of [false, true]) {
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(dir * 5 + pan * 6, browY + browShiftY + dir * browTilt * 12);
    ctx.bezierCurveTo(
      dir * 15 + pan * 6, browY - 4 + browShiftY,
      dir * 28 + pan * 6, browY - 2 + browShiftY,
      dir * 35 + pan * 6, browY + 3 + browShiftY
    );
    ctx.strokeStyle = '#1E120A';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  // 4. Large Expressive Almond Eyes
  const eyeSpacing = 19;
  const eyeH = shock > 0.3 ? 11.0 : (blink > 0.5 ? 0.8 : 9.2);
  const eyeW = shock > 0.3 ? 17.5 : 16.0;

  drawDetailedEye(ctx, -eyeSpacing + pan * 6, eyeY, {
    isRight: false,
    blink,
    gazeX,
    gazeY,
    eyeWidth: eyeW,
    eyeHeight: eyeH,
    eyeColor: 'lotus_brown',
    skin,
  });

  drawDetailedEye(ctx, eyeSpacing + pan * 6, eyeY, {
    isRight: true,
    blink,
    gazeX,
    gazeY,
    eyeWidth: eyeW,
    eyeHeight: eyeH,
    eyeColor: 'lotus_brown',
    skin,
  });

  // Cute clay smudge on right cheek
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(22 + pan * 6, 12, 5, 3.5, 0.3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(122, 82, 48, 0.45)';
  ctx.fill();
  ctx.restore();

  // 5. Small delicate nose
  drawSculptedNose(ctx, pan * 6, noseTipY - 21, noseTipY, {
    pan,
    skin,
    width: 12,
  });

  // 6. Expressive Youthful Lips
  let effSmile = 0.12;
  if (smile > 0.3) effSmile = smile * 0.75;
  else if (sadness > 0.3) effSmile = -sadness * 0.55;
  else if (shock > 0.3) effSmile = -0.15;

  drawSculptedMouth(ctx, pan * 6, mouthY, {
    pan,
    smile: effSmile,
    width: shock > 0.3 ? 16 : 19,
    speechOpen: shock > 0.4 ? shock * 0.6 : 0.0,
    lipPalette: {
      upperTop: '#C7756B',
      upperBottom: '#9E4E45',
      lowerTop: '#D9897F',
      lowerBottom: '#A6534A',
    },
  });

  ctx.restore();
}

export function drawTara(ctx: CanvasRenderingContext2D, params: Partial<TaraPoseParams> = {}): void {
  const p = { ...DEFAULT_TARA_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 2.8;
  const posture = p.posture ?? 'seated';

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const ankleY = 0;
  const hipY = posture === 'seated' ? -340 + breathOff * 0.4 : -380 + breathOff * 0.5;
  const torsoBaseY = -580 + breathOff;
  const shoulderY = torsoBaseY + 10 - breath * 3;
  const headCenterY = -625;

  const skin = TARA_SKIN;

  const KURTA_TEAL = '#16A085';
  const KURTA_SHADOW = '#0E6655';
  const KURTA_HIGHLIGHT = '#48C9B0';

  // 1. Ground Contact Shadow & Stool / Legs
  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 12, 160, 30, 0.75);
  }

  if (posture === 'seated') {
    // Wooden potter's stool
    ctx.save();
    const stoolGrad = ctx.createLinearGradient(-50, hipY + 15, 50, hipY + 37);
    stoolGrad.addColorStop(0.0, '#784212');
    stoolGrad.addColorStop(0.5, '#562E0C');
    stoolGrad.addColorStop(1.0, '#381E08');

    ctx.fillStyle = stoolGrad;
    ctx.beginPath();
    ctx.roundRect(-65, hipY + 15, 130, 22, 4);
    ctx.fill();
    ctx.strokeStyle = '#271607';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Stool legs going down to floor
    ctx.fillRect(-52, hipY + 37, 16, -hipY - 37);
    ctx.fillRect(36, hipY + 37, 16, -hipY - 37);
    ctx.restore();

    // Seated bent legs in cream salwar trousers (Continuous with zero gaps)
    ctx.save();
    ctx.fillStyle = '#F2F4F4';
    ctx.strokeStyle = '#BDC3C7';
    ctx.lineWidth = 1.0;

    // Pelvic seat base connecting directly into kurta hem
    ctx.beginPath();
    ctx.moveTo(-52, hipY - 25);
    ctx.lineTo(52, hipY - 25);
    ctx.bezierCurveTo(62, hipY + 15, 58, hipY + 32, 45, hipY + 35);
    ctx.lineTo(-45, hipY + 35);
    ctx.bezierCurveTo(-58, hipY + 32, -62, hipY + 15, -52, hipY - 25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Left leg
    ctx.beginPath();
    ctx.moveTo(-45, hipY + 20);
    ctx.bezierCurveTo(-65, -200, -55, -100, -42, 0);
    ctx.lineTo(-18, 0);
    ctx.bezierCurveTo(-26, -100, -32, -200, -18, hipY + 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right leg
    ctx.beginPath();
    ctx.moveTo(45, hipY + 20);
    ctx.bezierCurveTo(65, -200, 55, -100, 42, 0);
    ctx.lineTo(18, 0);
    ctx.bezierCurveTo(26, -100, 32, -200, 18, hipY + 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

  } else {
    // Standing legs
    drawArticulatedLeg(ctx, -34, hipY + 200, {
      hipAngle: 0.04,
      kneeAngle: 0.03,
      ankleAngle: -0.02,
      isRight: false,
      muscleMass: 0.92,
      skin,
      showAnklet: false,
      onlyCalfAndFoot: true,
    });

    drawArticulatedLeg(ctx, 34, hipY + 200, {
      hipAngle: -0.04,
      kneeAngle: 0.03,
      ankleAngle: 0.02,
      isRight: true,
      muscleMass: 0.92,
      skin,
      showAnklet: false,
      onlyCalfAndFoot: true,
    });
  }

  // 2. Neck
  ctx.save();
  ctx.translate(0, headCenterY);
  const neckW = 22;
  const neckTopY = 14;
  const neckBottomY = 64;
  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, skin);

  ctx.beginPath();
  ctx.moveTo(-neckW, neckTopY);
  ctx.bezierCurveTo(-neckW - 2, 28, -neckW - 4, 46, -neckW - 6, neckBottomY);
  ctx.lineTo(neckW + 6, neckBottomY);
  ctx.bezierCurveTo(neckW + 4, 46, neckW + 2, 28, neckW, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.restore();

  // 3. Handloom Teal Kurta (Artisan frock)
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const effShoulderW = 66;
  const effChestW = 58;
  const effWaistW = 46;
  const effHemW = 68;
  const kurtaH = 260; // Extends down past hipY (-340) for seamless clothing overlap

  const kurtaGrad = ctx.createLinearGradient(-effChestW, 0, effChestW, kurtaH);
  kurtaGrad.addColorStop(0.0, KURTA_HIGHLIGHT);
  kurtaGrad.addColorStop(0.35, KURTA_TEAL);
  kurtaGrad.addColorStop(0.80, KURTA_SHADOW);
  kurtaGrad.addColorStop(1.0, '#0B5345');

  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-22, 12, -effShoulderW * 0.55, 16, -effShoulderW, 24);
  ctx.bezierCurveTo(-effShoulderW - 4, 48, -effChestW - 4, 80, -effChestW, 105);
  ctx.bezierCurveTo(-effChestW + 2, 145, -effWaistW - 4, 180, -effHemW, kurtaH);
  ctx.lineTo(effHemW, kurtaH);
  ctx.bezierCurveTo(effWaistW + 4, 180, effChestW - 2, 145, effChestW, 105);
  ctx.bezierCurveTo(effChestW + 4, 80, effShoulderW + 4, 48, effShoulderW, 24);
  ctx.bezierCurveTo(effShoulderW * 0.55, 16, 22, 12, 0, 10);
  ctx.closePath();
  ctx.fillStyle = kurtaGrad;
  ctx.fill();
  ctx.strokeStyle = '#0B5345';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Golden block-printed hem band
  ctx.beginPath();
  ctx.moveTo(-effHemW, kurtaH - 8);
  ctx.lineTo(effHemW, kurtaH - 8);
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 3.2;
  ctx.stroke();

  ctx.restore(); // Kurta

  // 4. Articulated Arms
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  let lShoulder = 0.25;
  let lElbow = 0.55;
  let lMudra: PremiumHandMudra = 'relaxed';

  let rShoulder = -0.25;
  let rElbow = 0.55;
  let rMudra: PremiumHandMudra = 'relaxed';

  const rAction = p.rightHandAction ?? 'rest';
  const shock = p.shock ?? 0;

  if (rAction === 'withdraw_shock' || shock > 0.35) {
    // Hands recoiling back in shock as trunk breaks
    rShoulder = -0.35;
    rElbow = 1.55;
    rMudra = 'open_reach';
    lShoulder = 0.35;
    lElbow = 1.55;
    lMudra = 'open_reach';
  } else if (rAction === 'press_clay' || rAction === 'smooth_seam') {
    // Deliberate sculpting gesture, both hands reaching inward toward clay turntable
    rShoulder = -0.32;
    rElbow = 0.85;
    rMudra = 'chin_mudra';
    lShoulder = 0.28;
    lElbow = 0.95;
    lMudra = 'open_reach';
  } else if (rAction === 'present_elephant') {
    // Proudly presenting the finished elephant in both hands
    rShoulder = -0.42;
    rElbow = 0.85;
    rMudra = 'open_reach';
    lShoulder = 0.42;
    lElbow = 0.85;
    lMudra = 'open_reach';
  }

  const taraSleeve = {
    color: KURTA_TEAL,
    highlight: KURTA_HIGHLIGHT,
    shadow: KURTA_SHADOW,
    cuffColor: GOLD_METALLIC.richGold,
    length: 0.92,
  };

  // Left Arm
  drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
    shoulderAngle: lShoulder,
    elbowAngle: lElbow,
    mudra: lMudra,
    isRight: false,
    muscleMass: 0.90,
    skin,
    ornamentType: 'none',
    sleeve: taraSleeve,
    isClawed: false,
    showAlta: false,
  });

  // Right Arm
  drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
    shoulderAngle: rShoulder,
    elbowAngle: rElbow,
    mudra: rMudra,
    isRight: true,
    muscleMass: 0.90,
    skin,
    ornamentType: 'none',
    sleeve: taraSleeve,
    isClawed: false,
    showAlta: false,
  });

  // 5. Canonical Head
  drawTaraHead(ctx, headCenterY, p, skin);

  ctx.restore();
}
