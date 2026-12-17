/**
 * limbs.ts - Contoured arms, joints, and feet for Shri Krishna
 * Seamless deltoid shoulder pivot, fluid elbow bend, golden Keyuras (armlets),
 * Kankanas (bangles), and Nupuras (anklets).
 */

import {
  createGoldGradient,
  createSkinGradient,
  GOLD_METALLIC,
  KRISHNA_SKIN,
  SkinShading,
} from '../../illustration/materials';
import { drawKrishnaHand, HandMudra } from './hands';

export interface ArmParams {
  shoulderAngle: number;
  elbowAngle: number;
  wristAngle?: number;
  mudra?: HandMudra;
  isRight: boolean;
  skin?: SkinShading;
  showOrnaments?: boolean;
  ornamentStyle?: 'gold_royal' | 'glass_bangles' | 'none';
  showAlta?: boolean;
}

/**
 * Renders an articulated arm with deltoid cap, bicep, elbow, forearm, wrist, and hand
 */
export function drawKrishnaArm(
  ctx: CanvasRenderingContext2D,
  shoulderX: number,
  shoulderY: number,
  params: ArmParams
): void {
  const {
    shoulderAngle,
    elbowAngle,
    wristAngle = 0,
    mudra = 'welcoming',
    isRight,
    skin = KRISHNA_SKIN,
    showOrnaments = true,
    ornamentStyle = 'gold_royal',
    showAlta = true,
  } = params;

  ctx.save();
  ctx.translate(shoulderX, shoulderY);
  ctx.rotate(shoulderAngle);

  const upperLen = 170;
  const upperR = 21;

  // -------------------------------------------------------------
  // 1. Upper Arm (Deltoid cap & Bicep)
  // -------------------------------------------------------------
  const upperGrad = createSkinGradient(ctx, -upperR, 0, upperR, upperLen, skin);

  ctx.beginPath();
  // Rounded shoulder deltoid cap (fits seamlessly into torso deltoid socket)
  ctx.arc(0, 0, upperR, Math.PI, 0);
  // Outer tricep/bicep contour
  ctx.bezierCurveTo(upperR * 1.1, upperLen * 0.4, upperR * 1.05, upperLen * 0.8, upperR * 0.8, upperLen);
  // Rounded elbow joint base
  ctx.arc(0, upperLen, upperR * 0.8, 0, Math.PI);
  // Inner bicep contour
  ctx.bezierCurveTo(-upperR * 1.05, upperLen * 0.8, -upperR * 1.1, upperLen * 0.4, -upperR, 0);
  ctx.closePath();
  ctx.fillStyle = upperGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Golden Keyura (Armlet) around bicep - only for royal ornaments
  if (showOrnaments && ornamentStyle === 'gold_royal') {
    const keyuraY = upperLen * 0.35;
    const keyuraH = 17;
    const keyuraGrad = createGoldGradient(ctx, -upperR, keyuraY, upperR, keyuraY + keyuraH);

    ctx.beginPath();
    ctx.rect(-upperR * 1.08, keyuraY, upperR * 2.16, keyuraH);
    ctx.fillStyle = keyuraGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Keyura ruby inset
    ctx.beginPath();
    ctx.arc(0, keyuraY + keyuraH * 0.5, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // -------------------------------------------------------------
  // 2. Forearm (Elbow to Wrist)
  // -------------------------------------------------------------
  ctx.translate(0, upperLen);
  ctx.rotate(elbowAngle);

  const foreLen = 155;
  const wristR = 15;

  const foreGrad = createSkinGradient(ctx, -upperR * 0.8, 0, wristR, foreLen, skin);

  ctx.beginPath();
  // Rounded elbow socket
  ctx.arc(0, 0, upperR * 0.78, Math.PI, 0);
  // Outer forearm contour (brachioradialis curve)
  ctx.bezierCurveTo(wristR * 1.25, foreLen * 0.4, wristR * 1.15, foreLen * 0.8, wristR, foreLen);
  // Wrist base
  ctx.lineTo(-wristR, foreLen);
  // Inner forearm contour
  ctx.bezierCurveTo(-wristR * 1.15, foreLen * 0.8, -upperR * 0.95, foreLen * 0.4, -upperR * 0.78, 0);
  ctx.closePath();
  ctx.fillStyle = foreGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Soft elbow crease line
  ctx.beginPath();
  ctx.arc(0, 2, upperR * 0.55, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = `${skin.deepShadow}66`;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Wrist Bangles
  if (showOrnaments && ornamentStyle === 'gold_royal') {
    // Golden Kankanas (Wrist Bangles - 2 layered gold bands)
    const bangleH = 15;
    const bangleGrad = createGoldGradient(ctx, -wristR, foreLen - bangleH - 2, wristR, foreLen - 2);

    ctx.beginPath();
    ctx.rect(-wristR * 1.12, foreLen - bangleH - 2, wristR * 2.24, bangleH);
    ctx.fillStyle = bangleGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Middle groove on bangles
    ctx.beginPath();
    ctx.moveTo(-wristR * 1.12, foreLen - bangleH * 0.5 - 2);
    ctx.lineTo(wristR * 1.12, foreLen - bangleH * 0.5 - 2);
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  } else if (showOrnaments && ornamentStyle === 'glass_bangles') {
    // Traditional modest red/green glass bangles for married women
    const bangleH = 10;
    ctx.beginPath();
    ctx.rect(-wristR * 1.08, foreLen - bangleH - 2, wristR * 2.16, 4);
    ctx.fillStyle = '#C62828';
    ctx.fill();
    ctx.strokeStyle = '#5A0B0B';
    ctx.lineWidth = 0.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.rect(-wristR * 1.08, foreLen - 5, wristR * 2.16, 4);
    ctx.fillStyle = '#E5B63E';
    ctx.fill();
    ctx.strokeStyle = '#5A3D0B';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // -------------------------------------------------------------
  // 3. Hand & Mudra
  // -------------------------------------------------------------
  drawKrishnaHand(ctx, 0, foreLen, wristAngle, {
    mudra,
    isRight,
    scale: 0.95,
    skin,
    showAlta,
  });

  ctx.restore();
}

/**
 * Renders feet with golden anklets (Nupuras) and articulated toes
 */
export function drawKrishnaFoot(
  ctx: CanvasRenderingContext2D,
  ankleX: number,
  ankleY: number,
  isRight: boolean = true,
  skin: SkinShading = KRISHNA_SKIN,
  showNupura: boolean = true
): void {
  ctx.save();
  ctx.translate(ankleX, ankleY);
  if (!isRight) {
    ctx.scale(-1, 1);
  }

  const footW = 52;
  const footH = 24;

  const footGrad = createSkinGradient(ctx, -18, 0, footW, footH, skin);

  ctx.beginPath();
  ctx.moveTo(-14, -5);
  ctx.bezierCurveTo(-20, 8, -16, footH, -5, footH);
  ctx.lineTo(footW - 12, footH);
  ctx.bezierCurveTo(footW - 3, footH, footW + 3, footH - 5, footW, footH - 10);
  ctx.bezierCurveTo(footW - 6, footH - 16, footW - 20, -3, 4, -5);
  ctx.closePath();
  ctx.fillStyle = footGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Toe delineations & nails
  for (let i = 0; i < 4; i++) {
    const toeX = footW - 7 - i * 8.5;
    ctx.beginPath();
    ctx.moveTo(toeX, footH - 2);
    ctx.lineTo(toeX, footH - 9);
    ctx.strokeStyle = `${skin.deepShadow}66`;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Toenail highlight
    ctx.beginPath();
    ctx.ellipse(toeX + 2.5, footH - 9, 1.8, 1.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(245, 250, 255, 0.55)';
    ctx.fill();
  }

  // Golden Nupura (Anklet with bells) - royal only
  if (showNupura) {
    const nupuraGrad = createGoldGradient(ctx, -16, -11, 8, -4);
    ctx.beginPath();
    ctx.rect(-16, -11, 25, 6.5);
    ctx.fillStyle = nupuraGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Dangling small golden bells (ghunghroos)
    for (let b = 0; b < 4; b++) {
      ctx.beginPath();
      ctx.arc(-12 + b * 6.5, -3, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = GOLD_METALLIC.brightSpecular;
      ctx.fill();
    }
  }

  ctx.restore();
}
