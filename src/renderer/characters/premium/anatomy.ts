/**
 * anatomy.ts - Shared Premium Anatomical Illustration System
 * High-detail procedural vector anatomy: 5-finger articulated hands, muscular limbs,
 * sculpted torsos, knees, ankles, and seamless joint articulation for all production characters.
 * 100% executable TypeScript Canvas code. Zero raster dependencies.
 */

import {
  createRadialSkinGradient,
  createSkinGradient,
  KRISHNA_SKIN,
  SkinShading,
  GOLD_METALLIC,
} from '../../illustration/materials';
import { drawTaperedStroke } from '../../illustration/paths';

export type PremiumHandMudra =
  | 'welcoming'
  | 'relaxed'
  | 'abhaya'
  | 'open_reach'
  | 'resolute_fist'
  | 'chin_mudra'
  | 'thoughtful_chin_touch'
  | 'staff_grip'
  | 'gada_grip'
  | 'anjali_mudra'
  | 'cupped_palm';

export interface HandOptions {
  mudra?: PremiumHandMudra;
  isRight?: boolean;
  scale?: number;
  skin?: SkinShading;
  showAlta?: boolean;
  isClawed?: boolean;
  /** Draw at the fist's grip origin between the palm and foreground fingers. */
  drawHeldProp?: (ctx: CanvasRenderingContext2D) => void;
}

/**
 * Draws an articulated finger with 3 phalanx segments, knuckles, fingernail, and optional alta/claw
 * Uses organic Bézier curves for smooth anatomical contours.
 */
export function drawPremiumFinger(
  ctx: CanvasRenderingContext2D,
  rootX: number,
  rootY: number,
  length: number,
  angle: number,
  thickness: number,
  curl: number = 0,
  skin: SkinShading = KRISHNA_SKIN,
  showAlta: boolean = true,
  isClawed: boolean = false
): void {
  ctx.save();
  ctx.translate(rootX, rootY);
  ctx.rotate(angle);

  const seg1 = length * 0.42;
  const seg2 = length * 0.33;
  const seg3 = length * 0.25;

  const bend1 = curl * 0.35;
  const bend2 = curl * 0.55;

  const x1 = Math.cos(bend1) * seg1;
  const y1 = Math.sin(bend1) * seg1;

  const x2 = x1 + Math.cos(bend1 + bend2) * seg2;
  const y2 = y1 + Math.sin(bend1 + bend2) * seg2;

  const tipX = x2 + Math.cos(bend1 + bend2 * 1.4) * seg3;
  const tipY = y2 + Math.sin(bend1 + bend2 * 1.4) * seg3;

  // Smooth anatomical finger contour with organic knuckle bulges
  ctx.beginPath();
  ctx.moveTo(0, -thickness * 0.48);
  ctx.bezierCurveTo(x1 * 0.5, -thickness * 0.52, x1 * 0.8, -thickness * 0.46, x1, -thickness * 0.42);
  ctx.bezierCurveTo(x1 + (x2 - x1) * 0.5, -thickness * 0.44, x2 * 0.85, -thickness * 0.38, x2, -thickness * 0.35);

  if (isClawed) {
    ctx.bezierCurveTo(x2 + (tipX - x2) * 0.5, -thickness * 0.3, tipX, -thickness * 0.2, tipX + 5, tipY);
    ctx.bezierCurveTo(tipX, thickness * 0.2, x2 + (tipX - x2) * 0.5, thickness * 0.3, x2, thickness * 0.35);
  } else {
    ctx.arc(tipX, tipY, thickness * 0.32, -Math.PI / 2, Math.PI / 2);
  }

  ctx.bezierCurveTo(x2 * 0.85, thickness * 0.38, x1 + (x2 - x1) * 0.5, thickness * 0.44, x1, thickness * 0.42);
  ctx.bezierCurveTo(x1 * 0.8, thickness * 0.46, x1 * 0.5, thickness * 0.52, 0, thickness * 0.48);
  ctx.closePath();

  const fingerGrad = createSkinGradient(ctx, 0, -thickness, tipX, tipY, skin);
  ctx.fillStyle = fingerGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Red alta dye or elder knuckle pigmentation
  if (showAlta && !isClawed) {
    ctx.beginPath();
    ctx.arc(tipX - 1.2, tipY, thickness * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(211, 47, 47, 0.42)';
    ctx.fill();
  }

  // Soft knuckle crease lines
  ctx.beginPath();
  ctx.moveTo(x1 - 1, -thickness * 0.28);
  ctx.lineTo(x1 - 1, thickness * 0.28);
  ctx.moveTo(x2 - 1, -thickness * 0.24);
  ctx.lineTo(x2 - 1, thickness * 0.24);
  ctx.strokeStyle = `${skin.deepShadow}66`;
  ctx.lineWidth = 0.7;
  ctx.stroke();

  // Fingernail highlight (for divine/ascetic human-like figures)
  if (!isClawed) {
    ctx.beginPath();
    ctx.ellipse(tipX - 2.5, tipY, thickness * 0.22, thickness * 0.17, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Renders an articulated 5-finger hand with palm mounds and specified mudra
 */
export function drawPremiumHand(
  ctx: CanvasRenderingContext2D,
  wristX: number,
  wristY: number,
  rotation: number,
  options: HandOptions = {}
): void {
  const mudra = options.mudra ?? 'relaxed';
  const isRight = options.isRight ?? true;
  const scale = options.scale ?? 1.0;
  const skin = options.skin ?? KRISHNA_SKIN;
  const showAlta = options.showAlta ?? false;
  const isClawed = options.isClawed ?? false;

  ctx.save();
  ctx.translate(wristX, wristY);
  ctx.rotate(rotation);
  if (!isRight) {
    ctx.scale(-1, 1);
  }
  ctx.scale(scale, scale);

  // 1. Palm (Thenar & Hypothenar Mounds)
  const palmW = 26;
  const palmH = 32;

  const palmGrad = createRadialSkinGradient(ctx, 0, palmH * 0.5, palmW, -0.2, -0.2, skin);

  ctx.beginPath();
  ctx.moveTo(-palmW * 0.45, 0);
  ctx.bezierCurveTo(-palmW * 0.72, palmH * 0.3, -palmW * 0.68, palmH * 0.7, -palmW * 0.38, palmH);
  ctx.bezierCurveTo(-palmW * 0.18, palmH * 1.06, palmW * 0.18, palmH * 1.06, palmW * 0.38, palmH);
  ctx.bezierCurveTo(palmW * 0.62, palmH * 0.7, palmW * 0.58, palmH * 0.3, palmW * 0.45, 0);
  ctx.closePath();
  ctx.fillStyle = palmGrad;
  ctx.fill();

  // Subtle lateral and medial palm contour strokes (proximal wrist joint left unstroked for seamless skin flow)
  ctx.save();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  // Hypothenar outer edge
  ctx.beginPath();
  ctx.moveTo(-palmW * 0.45, 0);
  ctx.bezierCurveTo(-palmW * 0.72, palmH * 0.3, -palmW * 0.68, palmH * 0.7, -palmW * 0.38, palmH);
  ctx.stroke();
  // Thenar outer edge
  ctx.beginPath();
  ctx.moveTo(palmW * 0.45, 0);
  ctx.bezierCurveTo(palmW * 0.62, palmH * 0.7, palmW * 0.58, palmH * 0.3, palmW * 0.45, 0);
  ctx.stroke();
  ctx.restore();

  // Auspicious alta mandala in palm center (if enabled)
  if (showAlta) {
    ctx.beginPath();
    ctx.arc(0, palmH * 0.52, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(211, 47, 47, 0.32)';
    ctx.fill();
  }

  // Palm life line & thenar crease
  ctx.beginPath();
  ctx.moveTo(-palmW * 0.32, palmH * 0.35);
  ctx.quadraticCurveTo(-palmW * 0.08, palmH * 0.6, -palmW * 0.12, palmH * 0.88);
  ctx.strokeStyle = `${skin.deepShadow}55`;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 2. Articulated 5 Fingers based on Mudra
  if (mudra === 'welcoming') {
    drawPremiumFinger(ctx, -palmW * 0.48, palmH * 0.42, 23, -0.72, 6.8, 0.15, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.28, palmH, 35, 0.04, 6.0, 0.18, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.06, palmH + 2, 40, 0.08, 6.2, 0.2, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.15, palmH + 1, 36, 0.12, 5.8, 0.24, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.33, palmH - 1, 28, 0.2, 5.0, 0.3, skin, showAlta, isClawed);

  } else if (mudra === 'abhaya') {
    // Raised protective palm facing viewer
    drawPremiumFinger(ctx, -palmW * 0.42, palmH * 0.4, 21, -0.38, 6.5, 0.28, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.24, palmH, 34, -0.02, 5.8, 0.05, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -0.04, palmH + 2, 38, 0.0, 6.0, 0.05, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.15, palmH + 1, 35, 0.02, 5.6, 0.05, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.33, palmH, 28, 0.05, 4.8, 0.08, skin, showAlta, isClawed);

  } else if (mudra === 'resolute_fist') {
    // Sculpted Clenched Warrior Fist
    const fistW = palmW * 1.05;
    const fistH = palmH * 0.95;
    const fistGrad = createRadialSkinGradient(ctx, 0, fistH * 0.5, fistW, -0.2, -0.2, skin);

    // Fist body
    ctx.beginPath();
    ctx.moveTo(-fistW * 0.45, 0);
    ctx.bezierCurveTo(-fistW * 0.65, fistH * 0.35, -fistW * 0.62, fistH * 0.85, -fistW * 0.35, fistH);
    ctx.bezierCurveTo(-fistW * 0.15, fistH * 1.05, fistW * 0.15, fistH * 1.05, fistW * 0.35, fistH);
    ctx.bezierCurveTo(fistW * 0.62, fistH * 0.85, fistW * 0.65, fistH * 0.35, fistW * 0.45, 0);
    ctx.closePath();
    ctx.fillStyle = fistGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // 4 Folded Finger Rolls across the fist
    if (options.drawHeldProp) {
      ctx.save();
      ctx.translate(0, 22);
      options.drawHeldProp(ctx);
      ctx.restore();
    }
    const fingerCount = 4;
    for (let i = 0; i < fingerCount; i++) {
      const u = (i / (fingerCount - 1)) * 2 - 1; // -1 to 1
      const fx = u * (fistW * 0.32);
      const fy = fistH * 0.72 - Math.abs(u) * 2;
      const frW = fistW * 0.18;
      const frH = 8.5;

      ctx.beginPath();
      ctx.ellipse(fx, fy, frW, frH, 0, 0, Math.PI * 2);
      ctx.fillStyle = skin.midtone;
      ctx.fill();
      ctx.strokeStyle = skin.shadow;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Knuckle highlight
      ctx.beginPath();
      ctx.ellipse(fx, fy - 2, frW * 0.6, 2.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = `${skin.highlight}99`;
      ctx.fill();
    }

    // Folded Thumb across the front of index & middle fingers
    ctx.beginPath();
    ctx.moveTo(-fistW * 0.48, fistH * 0.3);
    ctx.bezierCurveTo(-fistW * 0.42, fistH * 0.55, -fistW * 0.1, fistH * 0.65, fistW * 0.12, fistH * 0.55);
    ctx.bezierCurveTo(fistW * 0.18, fistH * 0.45, fistW * 0.12, fistH * 0.35, -fistW * 0.05, fistH * 0.38);
    ctx.bezierCurveTo(-fistW * 0.2, fistH * 0.4, -fistW * 0.35, fistH * 0.32, -fistW * 0.48, fistH * 0.3);
    ctx.closePath();
    ctx.fillStyle = skin.base;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Thumb knuckle crease
    ctx.beginPath();
    ctx.moveTo(-fistW * 0.22, fistH * 0.42);
    ctx.lineTo(-fistW * 0.18, fistH * 0.56);
    ctx.strokeStyle = `${skin.deepShadow}77`;
    ctx.lineWidth = 1.1;
    ctx.stroke();

  } else if (mudra === 'gada_grip' || mudra === 'staff_grip') {
    // Powerful grip around mace or staff
    drawPremiumFinger(ctx, -palmW * 0.48, palmH * 0.35, 23, -0.15, 7.2, 1.25, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.26, palmH * 0.9, 28, 0.05, 6.4, 1.65, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.05, palmH * 0.92, 30, 0.08, 6.5, 1.7, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.16, palmH * 0.9, 29, 0.12, 6.2, 1.7, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.34, palmH * 0.85, 24, 0.18, 5.5, 1.75, skin, showAlta, isClawed);

  } else if (mudra === 'chin_mudra') {
    // Wisdom mudra
    drawPremiumFinger(ctx, -palmW * 0.25, palmH, 32, -0.25, 5.8, 0.95, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.48, palmH * 0.42, 24, -0.35, 6.6, 0.85, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -0.02, palmH + 2, 38, 0.08, 6.0, 0.12, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.18, palmH + 1, 35, 0.14, 5.6, 0.16, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.35, palmH, 29, 0.22, 4.8, 0.22, skin, showAlta, isClawed);

  } else if (mudra === 'thoughtful_chin_touch') {
    // Contemplative gesture near chin
    drawPremiumFinger(ctx, -palmW * 0.45, palmH * 0.4, 22, -0.5, 6.8, 0.4, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.25, palmH, 36, 0.02, 6.0, 0.1, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -0.04, palmH + 2, 38, 0.06, 6.2, 0.15, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.16, palmH + 1, 30, 0.15, 5.8, 0.7, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.34, palmH - 1, 24, 0.25, 5.0, 0.9, skin, showAlta, isClawed);

  } else if (mudra === 'cupped_palm') {
    // Upward cupped palm forming a bowl/chalice to hold liquids or sacred offerings
    // 1. Hollow curved palm with deep inner cavity shading
    const cupGrad = ctx.createRadialGradient(0, palmH * 0.45, 2, 0, palmH * 0.45, palmW * 0.85);
    cupGrad.addColorStop(0.0, skin.deepShadow);
    cupGrad.addColorStop(0.45, skin.shadow);
    cupGrad.addColorStop(0.80, skin.base);
    cupGrad.addColorStop(1.0, skin.highlight);

    ctx.beginPath();
    ctx.ellipse(0, palmH * 0.5, palmW * 0.65, palmH * 0.55, 0, 0, Math.PI * 2);
    ctx.fillStyle = cupGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // 2. Cupped fingers curling inward and upward around the fluid volume
    // Thumb curved along side
    drawPremiumFinger(ctx, -palmW * 0.45, palmH * 0.35, 22, -0.42, 6.5, 0.48, skin, showAlta, isClawed);
    // Index finger cupped upward
    drawPremiumFinger(ctx, -palmW * 0.22, palmH * 0.85, 30, -0.15, 6.0, 0.75, skin, showAlta, isClawed);
    // Middle finger (highest cup rim)
    drawPremiumFinger(ctx, -0.02, palmH * 0.9, 34, 0.0, 6.2, 0.82, skin, showAlta, isClawed);
    // Ring finger cupped upward
    drawPremiumFinger(ctx, palmW * 0.18, palmH * 0.86, 31, 0.14, 5.8, 0.80, skin, showAlta, isClawed);
    // Little finger cupped upward
    drawPremiumFinger(ctx, palmW * 0.35, palmH * 0.8, 25, 0.26, 5.0, 0.85, skin, showAlta, isClawed);

  } else if (mudra === 'open_reach') {
    drawPremiumFinger(ctx, -palmW * 0.52, palmH * 0.4, 24, -0.82, 7.0, 0.1, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.26, palmH, 36, -0.04, 6.2, 0.12, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -0.04, palmH + 3, 42, 0.02, 6.4, 0.14, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.17, palmH + 2, 38, 0.07, 6.0, 0.16, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.36, palmH, 30, 0.14, 5.2, 0.2, skin, showAlta, isClawed);

  } else {
    // Relaxed neutral drape
    drawPremiumFinger(ctx, -palmW * 0.42, palmH * 0.38, 20, -0.48, 6.4, 0.4, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -palmW * 0.24, palmH, 29, 0.1, 5.6, 0.45, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, -0.04, palmH + 1, 34, 0.12, 5.8, 0.5, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.15, palmH, 31, 0.15, 5.4, 0.55, skin, showAlta, isClawed);
    drawPremiumFinger(ctx, palmW * 0.33, palmH - 2, 25, 0.2, 4.6, 0.65, skin, showAlta, isClawed);
  }

  ctx.restore();
}

export interface ArmSleeveConfig {
  color: string;
  highlight?: string;
  shadow?: string;
  cuffColor?: string;
  length?: number;
}

/**
 * Renders an articulated arm with SEAMLESS ball-and-socket joints:
 * - Rounded deltoid cap that pivots seamlessly inside the shoulder socket
 * - Muscular bicep & tricep with smooth organic Bézier contours
 * - Golden Keyura (armlet) around bicep with jewel inset
 * - Optional fabric sleeve for clothed characters (kurta/tunic)
 * - Rounded elbow joint that bends organically without flat cuts
 * - Contoured forearm tapering to wrist with golden Kankana (cuff)
 * - Articulated 5-finger hand
 */
export function drawArticulatedArm(
  ctx: CanvasRenderingContext2D,
  shoulderX: number,
  shoulderY: number,
  options: {
    shoulderAngle: number;
    elbowAngle: number;
    wristAngle?: number;
    mudra?: PremiumHandMudra;
    isRight?: boolean;
    scale?: number;
    muscleMass?: number;
    skin?: SkinShading;
    ornamentType?: 'none' | 'gold_armlet' | 'rudraksha_wristlet';
    sleeve?: ArmSleeveConfig;
    isClawed?: boolean;
    showAlta?: boolean;
    drawHeldProp?: HandOptions['drawHeldProp'];
  }
): void {
  const {
    shoulderAngle,
    elbowAngle,
    wristAngle = 0,
    mudra = 'relaxed',
    isRight = true,
    scale = 1.0,
    muscleMass = 1.0,
    skin = KRISHNA_SKIN,
    ornamentType = 'gold_armlet',
    sleeve,
    isClawed = false,
    showAlta = false,
  } = options;

  ctx.save();
  ctx.translate(shoulderX, shoulderY);
  ctx.rotate(shoulderAngle);
  ctx.scale(scale, scale);

  const upperLen = 130 * Math.min(1.15, muscleMass);
  const foreLen = 115 * Math.min(1.15, muscleMass);
  const upperR = 22 * muscleMass;
  const elbowR = 17 * muscleMass;
  const wristR = 12 * muscleMass;

  // 1. Upper Arm (Deltoid Cap, Bicep, Tricep)
  // Transverse cylindrical gradient: ensures light wraps naturally around the limb with zero cross-joint dark bands
  const upperGrad = createSkinGradient(ctx, -upperR * 1.15, upperLen * 0.08, upperR * 1.15, upperLen * 0.14, skin);

  ctx.beginPath();
  // Continuous deltoid cap wrapping organically above shoulder socket (prevents disjointed corners when rotated)
  ctx.moveTo(-upperR * 0.88, -upperR * 0.22);
  ctx.bezierCurveTo(-upperR * 0.48, -upperR * 0.52, upperR * 0.48, -upperR * 0.52, upperR * 0.88, -upperR * 0.22);
  // Outer triceps & lateral bicep curve tapering gracefully into elbow
  ctx.bezierCurveTo(upperR * 1.18, upperLen * 0.32, upperR * 1.06, upperLen * 0.72, elbowR * 1.06, upperLen - 4);
  // Organic rounded olecranon (elbow point)
  ctx.bezierCurveTo(elbowR * 1.04, upperLen + elbowR * 0.38, -elbowR * 1.04, upperLen + elbowR * 0.38, -elbowR * 1.06, upperLen - 4);
  // Inner bicep & armpit curve
  ctx.bezierCurveTo(-upperR * 1.06, upperLen * 0.72, -upperR * 1.14, upperLen * 0.32, -upperR * 0.88, -upperR * 0.22);
  ctx.closePath();
  ctx.fillStyle = upperGrad;
  ctx.fill();

  // Subtle outer lateral and inner medial strokes only (zero horizontal cuts at shoulder or elbow)
  ctx.save();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  // Outer arm curve
  ctx.beginPath();
  ctx.moveTo(upperR * 0.88, -upperR * 0.22);
  ctx.bezierCurveTo(upperR * 1.18, upperLen * 0.32, upperR * 1.06, upperLen * 0.72, elbowR * 1.06, upperLen);
  ctx.stroke();
  // Inner arm curve
  ctx.beginPath();
  ctx.moveTo(-upperR * 0.88, -upperR * 0.22);
  ctx.bezierCurveTo(-upperR * 1.14, upperLen * 0.32, -upperR * 1.06, upperLen * 0.72, -elbowR * 1.06, upperLen);
  ctx.stroke();
  ctx.restore();

  // Bicep radial muscular highlight
  ctx.beginPath();
  ctx.ellipse(0, upperLen * 0.42, upperR * 0.55, upperLen * 0.28, 0, 0, Math.PI * 2);
  ctx.fillStyle = `${skin.highlight}33`;
  ctx.fill();

  // Clothed sleeve (if character wears kurta or tunic)
  if (sleeve) {
    const sLen = upperLen * (sleeve.length ?? 0.95);
    const slvGrad = ctx.createLinearGradient(-upperR * 1.1, 0, upperR * 1.1, sLen);
    slvGrad.addColorStop(0.0, sleeve.highlight ?? sleeve.color);
    slvGrad.addColorStop(0.5, sleeve.color);
    slvGrad.addColorStop(1.0, sleeve.shadow ?? sleeve.color);

    ctx.beginPath();
    ctx.moveTo(-upperR * 1.05, 0);
    ctx.bezierCurveTo(-upperR * 0.45, -upperR * 0.45, upperR * 0.45, -upperR * 0.45, upperR * 1.05, 0);
    ctx.bezierCurveTo(upperR * 1.25, sLen * 0.4, upperR * 1.15, sLen * 0.85, elbowR * 1.15, sLen);
    ctx.lineTo(-elbowR * 1.15, sLen);
    ctx.bezierCurveTo(-upperR * 1.15, sLen * 0.85, -upperR * 1.25, sLen * 0.4, -upperR * 1.05, 0);
    ctx.closePath();
    ctx.fillStyle = slvGrad;
    ctx.fill();
    ctx.strokeStyle = sleeve.shadow ?? '#111';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Fabric cuff trim
    if (sleeve.cuffColor) {
      ctx.beginPath();
      ctx.rect(-elbowR * 1.2, sLen - 6, elbowR * 2.4, 6);
      ctx.fillStyle = sleeve.cuffColor;
      ctx.fill();
      ctx.strokeStyle = GOLD_METALLIC.richGold;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }

  // Golden Keyura (Armlet) around bicep
  if (ornamentType === 'gold_armlet') {
    const keyuraY = upperLen * 0.32;
    const keyuraH = 16;
    ctx.save();
    ctx.translate(0, keyuraY);

    ctx.beginPath();
    ctx.rect(-upperR * 1.06, 0, upperR * 2.12, keyuraH);
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Keyura filigree crest
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(upperR * 0.35, 0);
    ctx.lineTo(-upperR * 0.35, 0);
    ctx.closePath();
    ctx.fillStyle = GOLD_METALLIC.paleGold;
    ctx.fill();
    ctx.stroke();

    // Ruby cabochon inset
    ctx.beginPath();
    ctx.arc(0, keyuraH * 0.5, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.6;
    ctx.stroke();

    ctx.restore();
  } else if (ornamentType === 'rudraksha_wristlet') {
    // Sacred Rudraksha Wristlet at wrist
    ctx.save();
    ctx.translate(0, foreLen - 6);

    ctx.strokeStyle = '#D35400';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-wristR * 1.1, 0);
    ctx.lineTo(wristR * 1.1, 0);
    ctx.stroke();

    const wristBeads = 5;
    for (let b = 0; b < wristBeads; b++) {
      const bx = -wristR * 0.8 + (b / (wristBeads - 1)) * (wristR * 1.6);
      const rGrad = ctx.createRadialGradient(bx - 1, -1, 0.5, bx, 0, 3.5);
      rGrad.addColorStop(0.0, '#D35400');
      rGrad.addColorStop(0.5, '#873600');
      rGrad.addColorStop(1.0, '#3E1C00');

      ctx.beginPath();
      ctx.arc(bx, 0, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = rGrad;
      ctx.fill();
      ctx.strokeStyle = '#1E0E00';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 2. Forearm & Elbow Socket
  ctx.translate(0, upperLen);
  ctx.rotate(elbowAngle);

  // Soft elbow crease line
  ctx.beginPath();
  ctx.arc(0, 0, elbowR * 0.75, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = `${skin.deepShadow}55`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Forearm with seamless elbow socket and organic brachioradialis bulge
  // Transverse cylindrical gradient: matches upper arm lighting so elbow transition is 100% seamless
  const foreGrad = createSkinGradient(ctx, -elbowR * 1.15, foreLen * 0.08, elbowR * 1.15, foreLen * 0.14, skin);

  ctx.beginPath();
  // Proximal socket softly overlapping elbow joint
  ctx.moveTo(-elbowR * 0.95, -elbowR * 0.22);
  ctx.bezierCurveTo(-elbowR * 0.45, elbowR * 0.22, elbowR * 0.45, elbowR * 0.22, elbowR * 0.95, -elbowR * 0.22);
  // Outer lateral forearm muscle contour (brachioradialis & extensors)
  ctx.bezierCurveTo(elbowR * 1.25, foreLen * 0.28, wristR * 1.30, foreLen * 0.72, wristR, foreLen);
  // Wrist end
  ctx.lineTo(-wristR, foreLen);
  // Inner medial flexor contour
  ctx.bezierCurveTo(-wristR * 1.22, foreLen * 0.72, -elbowR * 1.20, foreLen * 0.28, -elbowR * 0.95, -elbowR * 0.22);
  ctx.closePath();
  ctx.fillStyle = foreGrad;
  ctx.fill();

  // Subtle outer edge strokes only (lateral and medial contours only; zero horizontal cuts across wrist)
  ctx.save();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  // Lateral forearm outline
  ctx.beginPath();
  ctx.moveTo(elbowR * 0.95, -elbowR * 0.22);
  ctx.bezierCurveTo(elbowR * 1.25, foreLen * 0.28, wristR * 1.30, foreLen * 0.72, wristR, foreLen);
  ctx.stroke();
  // Medial forearm outline
  ctx.beginPath();
  ctx.moveTo(-elbowR * 0.95, -elbowR * 0.22);
  ctx.bezierCurveTo(-elbowR * 1.20, foreLen * 0.28, -wristR * 1.22, foreLen * 0.72, -wristR, foreLen);
  ctx.stroke();
  ctx.restore();

  // Wrist bone prominence (ulnar head)
  ctx.beginPath();
  ctx.arc(isRight ? wristR * 0.7 : -wristR * 0.7, foreLen - 5, 2.8, 0, Math.PI * 2);
  ctx.fillStyle = skin.highlight;
  ctx.fill();

  // Golden Wristlet (Kankana)
  if (ornamentType === 'gold_armlet') {
    ctx.save();
    ctx.translate(0, foreLen - 8);
    ctx.beginPath();
    ctx.rect(-wristR * 1.15, 0, wristR * 2.3, 10);
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // Central ruby gem
    ctx.beginPath();
    ctx.arc(0, 5, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
    ctx.restore();
  } else if (ornamentType === 'rudraksha_wristlet') {
    // Sacred Rudraksha Wristlet at wrist
    ctx.save();
    ctx.translate(0, foreLen - 6);

    ctx.strokeStyle = '#D35400';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-wristR * 1.1, 0);
    ctx.lineTo(wristR * 1.1, 0);
    ctx.stroke();

    const wristBeads = 5;
    for (let b = 0; b < wristBeads; b++) {
      const bx = -wristR * 0.8 + (b / (wristBeads - 1)) * (wristR * 1.6);
      const rGrad = ctx.createRadialGradient(bx - 1, -1, 0.5, bx, 0, 3.5);
      rGrad.addColorStop(0.0, '#D35400');
      rGrad.addColorStop(0.5, '#873600');
      rGrad.addColorStop(1.0, '#3E1C00');

      ctx.beginPath();
      ctx.arc(bx, 0, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = rGrad;
      ctx.fill();
      ctx.strokeStyle = '#1E0E00';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Articulated Hand at Wrist
  drawPremiumHand(ctx, 0, foreLen, wristAngle, {
    mudra,
    isRight,
    scale: 0.96 * muscleMass,
    skin,
    showAlta,
    isClawed,
    drawHeldProp: options.drawHeldProp,
  });

  ctx.restore();
}

/**
 * Renders an articulated leg from the hip origin.
 * When onlyCalfAndFoot is true (used when dhoti covers thighs):
 * - Renders only the muscular calf, ankle with golden anklet, and foot
 * - Prevents disjointed thigh blocks from poking out behind traditional attire!
 */
export function drawArticulatedLeg(
  ctx: CanvasRenderingContext2D,
  hipX: number,
  hipY: number,
  options: {
    hipAngle: number;
    kneeAngle: number;
    ankleAngle?: number;
    isRight?: boolean;
    scale?: number;
    muscleMass?: number;
    skin?: SkinShading;
    showAnklet?: boolean;
    onlyCalfAndFoot?: boolean;
  }
): void {
  const {
    hipAngle,
    kneeAngle,
    ankleAngle = 0,
    isRight = true,
    scale = 1.0,
    muscleMass = 1.0,
    skin = KRISHNA_SKIN,
    showAnklet = true,
    onlyCalfAndFoot = false,
  } = options;

  ctx.save();
  ctx.translate(hipX, hipY);
  ctx.rotate(hipAngle);
  ctx.scale(scale, scale);

  const thighLen = 140;
  const thighW = 34 * muscleMass;
  const kneeR = 19 * muscleMass;

  if (!onlyCalfAndFoot) {
    // 1. Thigh / Quadriceps (Seamless organic contour with transverse cylindrical lighting)
    const thighGrad = createSkinGradient(ctx, -thighW * 0.65, thighLen * 0.08, thighW * 0.65, thighLen * 0.16, skin);
    ctx.beginPath();
    // Rounded hip root socket
    ctx.moveTo(-thighW * 0.52, -thighW * 0.22);
    ctx.bezierCurveTo(-thighW * 0.25, -thighW * 0.52, thighW * 0.25, -thighW * 0.52, thighW * 0.52, -thighW * 0.22);
    // Outer vastus lateralis quad curve tapering to knee
    ctx.bezierCurveTo(thighW * 0.72, thighLen * 0.35, kneeR * 1.22, thighLen * 0.75, kneeR * 1.06, thighLen - 4);
    // Overlapping knee joint
    ctx.bezierCurveTo(kneeR * 1.04, thighLen + kneeR * 0.38, -kneeR * 1.04, thighLen + kneeR * 0.38, -kneeR * 1.06, thighLen - 4);
    // Inner vastus medialis curve
    ctx.bezierCurveTo(-thighW * 0.70, thighLen * 0.75, -thighW * 0.70, thighLen * 0.35, -thighW * 0.52, -thighW * 0.22);
    ctx.closePath();
    ctx.fillStyle = thighGrad;
    ctx.fill();

    // Subtle outer lateral and inner medial thigh strokes only
    ctx.save();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(thighW * 0.52, -thighW * 0.22);
    ctx.bezierCurveTo(thighW * 0.72, thighLen * 0.35, kneeR * 1.22, thighLen * 0.75, kneeR * 1.06, thighLen);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-thighW * 0.52, -thighW * 0.22);
    ctx.bezierCurveTo(-thighW * 0.70, thighLen * 0.75, -thighW * 0.70, thighLen * 0.35, -thighW * 0.52, -thighW * 0.22);
    ctx.stroke();
    ctx.restore();

    // 2. Knee Joint
    ctx.translate(0, thighLen);
    ctx.rotate(kneeAngle);

    // Realistic anatomical patella highlight (zero black oval outline!)
    ctx.beginPath();
    ctx.ellipse(0, 0, kneeR * 0.65, kneeR * 0.75, 0, 0, Math.PI * 2);
    ctx.fillStyle = `${skin.highlight}33`;
    ctx.fill();
    // Soft infrapatellar tendon shadow
    ctx.beginPath();
    ctx.arc(0, kneeR * 0.45, kneeR * 0.5, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = `${skin.deepShadow}33`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  } else {
    // When onlyCalfAndFoot is true, advance to the knee joint so the calf and foot emerge at ground level
    ctx.translate(0, thighLen);
    ctx.rotate(kneeAngle);
  }

  drawCalfFromKnee(ctx, 0, 0, { ankleAngle, isRight, muscleMass, skin, showAnklet });
  ctx.restore();
}

type CalfFromKneeOptions = {
  calfAngle?: number;
  ankleAngle?: number;
  isRight?: boolean;
  muscleMass?: number;
  skin?: SkinShading;
  showAnklet?: boolean;
};

/** Draw the calf from a knee already positioned by its parent, then pivot the foot at the ankle. */
export function drawCalfFromKnee(
  ctx: CanvasRenderingContext2D,
  kneeX: number,
  kneeY: number,
  {
    calfAngle = 0,
    ankleAngle = 0,
    isRight = true,
    muscleMass = 1,
    skin = KRISHNA_SKIN,
    showAnklet = true,
  }: CalfFromKneeOptions = {},
): void {
  ctx.save();
  ctx.translate(kneeX, kneeY);
  ctx.rotate(calfAngle);
  const shinLen = 135;
  const kneeR = 19 * muscleMass;
  const ankleR = 13 * muscleMass;

  // 3. Shin & Muscular Calf
  // Transverse cylindrical gradient matching thigh
  const shinGrad = createSkinGradient(ctx, -kneeR * 1.15, shinLen * 0.1, kneeR * 1.15, shinLen * 0.18, skin);

  ctx.beginPath();
  // Proximal calf socket softly overlapping knee
  ctx.moveTo(-kneeR * 0.95, -kneeR * 0.22);
  ctx.bezierCurveTo(-kneeR * 0.45, kneeR * 0.22, kneeR * 0.45, kneeR * 0.22, kneeR * 0.95, -kneeR * 0.22);
  // Lateral gastrocnemius muscle curve tapering into ankle
  ctx.bezierCurveTo(kneeR * 1.35, shinLen * 0.32, ankleR * 1.28, shinLen * 0.75, ankleR, shinLen);
  // Ankle base
  ctx.lineTo(-ankleR, shinLen);
  // Medial calf contour
  ctx.bezierCurveTo(-ankleR * 1.25, shinLen * 0.75, -kneeR * 1.35, shinLen * 0.32, -kneeR * 0.95, -kneeR * 0.22);
  ctx.closePath();
  ctx.fillStyle = shinGrad;
  ctx.fill();

  // Subtle lateral and medial calf strokes only (zero horizontal stroke across ankle joint!)
  ctx.save();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(kneeR * 0.95, -kneeR * 0.22);
  ctx.bezierCurveTo(kneeR * 1.35, shinLen * 0.32, ankleR * 1.28, shinLen * 0.75, ankleR, shinLen);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-kneeR * 0.95, -kneeR * 0.22);
  ctx.bezierCurveTo(-kneeR * 1.35, shinLen * 0.32, -ankleR * 1.25, shinLen * 0.75, -ankleR, shinLen);
  ctx.stroke();
  ctx.restore();

  // Golden Anklet (Nupura)
  if (showAnklet) {
    ctx.beginPath();
    ctx.ellipse(0, shinLen - 4, ankleR * 1.25, 5.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, shinLen - 4, ankleR * 1.25, 5.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // 4. Articulated Foot with Toes
  ctx.translate(0, shinLen);
  ctx.rotate(ankleAngle);

  const footLen = 50 * muscleMass;
  const footH = 18 * muscleMass;
  const dir = isRight ? 1 : -1;

  ctx.beginPath();
  ctx.moveTo(-ankleR * 0.5 * dir, 0);
  ctx.quadraticCurveTo(-ankleR * 0.8 * dir, footH * 0.5, -ankleR * 0.4 * dir, footH);
  ctx.lineTo(footLen * 0.78 * dir, footH);
  ctx.bezierCurveTo(footLen * 0.98 * dir, footH, footLen * dir, footH * 0.45, footLen * 0.85 * dir, 0);
  ctx.quadraticCurveTo(ankleR * 0.2 * dir, -2, 0, 0);
  ctx.closePath();

  const footGrad = createSkinGradient(ctx, 0, 0, footLen * dir, footH, skin);
  ctx.fillStyle = footGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Toe division lines
  for (let t = 1; t <= 4; t++) {
    const toeX = footLen * (0.58 + t * 0.08) * dir;
    ctx.beginPath();
    ctx.moveTo(toeX, footH * 0.25);
    ctx.lineTo(toeX, footH);
    ctx.strokeStyle = `${skin.deepShadow}77`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Renders a sculpted heroic or venerable torso with clavicles, pectorals, and abdominal planes
 */
export function drawPremiumTorso(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  options: {
    shoulderW?: number;
    chestW?: number;
    waistW?: number;
    torsoH?: number;
    lean?: number;
    pan?: number;
    breath?: number;
    skin?: SkinShading;
    showSacredThread?: boolean;
    muscularity?: number;
  } = {}
): void {
  const {
    shoulderW = 96,
    chestW = 82,
    waistW = 58,
    torsoH = 250,
    lean = 0,
    pan = 0,
    breath = 0.5,
    skin = KRISHNA_SKIN,
    showSacredThread = false,
    muscularity = 1.0,
  } = options;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(lean);

  const effShoulderW = (shoulderW + breath * 4) * muscularity;
  const effChestW = (chestW + breath * 5) * muscularity;
  const effWaistW = waistW * (muscularity > 1.1 ? 1.05 : 1.0);
  const shoulderY = -breath * 4;

  // 1. Torso Silhouette with Natural Sloping Trapezius
  ctx.beginPath();
  ctx.moveTo(0, shoulderY + 12);
  ctx.bezierCurveTo(-30, shoulderY + 12, -effShoulderW * 0.65, shoulderY + 4, -effShoulderW + pan * 10, shoulderY + 10);
  ctx.bezierCurveTo(-effShoulderW - 14 + pan * 10, shoulderY + 20, -effShoulderW - 12 + pan * 8, shoulderY + 50, -effChestW - 4, 75);
  ctx.bezierCurveTo(-effChestW + 2, 115, -effWaistW - 6, 165, -effWaistW, 205);
  ctx.bezierCurveTo(-effWaistW - 4, 225, -effWaistW * 1.15, 240, -effWaistW * 1.15, torsoH);
  ctx.lineTo(effWaistW * 1.15, torsoH);
  ctx.bezierCurveTo(effWaistW * 1.15, 240, effWaistW + 4, 225, effWaistW, 205);
  ctx.bezierCurveTo(effWaistW + 6, 165, effChestW - 2, 115, effChestW + 4, 75);
  ctx.bezierCurveTo(effShoulderW + 12 + pan * 8, shoulderY + 50, effShoulderW + 14 + pan * 10, shoulderY + 20, effShoulderW + pan * 10, shoulderY + 10);
  ctx.bezierCurveTo(effShoulderW * 0.65, shoulderY + 4, 30, shoulderY + 12, 0, shoulderY + 12);
  ctx.closePath();

  const torsoGrad = createSkinGradient(ctx, -effChestW, shoulderY, effChestW, torsoH, skin);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 2. Sculpted Clavicles (Collarbones)
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.7 + pan * 8, shoulderY + 18);
  ctx.bezierCurveTo(-effShoulderW * 0.4, shoulderY + 22, -18, shoulderY + 24, -3, shoulderY + 28);
  ctx.moveTo(3, shoulderY + 28);
  ctx.bezierCurveTo(18, shoulderY + 24, effShoulderW * 0.4, shoulderY + 22, effShoulderW * 0.7 + pan * 8, shoulderY + 18);
  ctx.strokeStyle = `${skin.highlight}99`;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Clavicle ambient occlusion shadow
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.65 + pan * 8, shoulderY + 21);
  ctx.bezierCurveTo(-effShoulderW * 0.38, shoulderY + 25, -18, shoulderY + 27, -3, shoulderY + 30);
  ctx.moveTo(3, shoulderY + 30);
  ctx.bezierCurveTo(18, shoulderY + 27, effShoulderW * 0.38, shoulderY + 25, effShoulderW * 0.65 + pan * 8, shoulderY + 21);
  ctx.strokeStyle = `${skin.shadow}66`;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // 3. Pectoral Musculature & Sternum
  const pecY = 65 + breath * 3;
  const pecW = effChestW * 0.44;
  const pecH = 34 * muscularity;

  // Left Pec
  ctx.beginPath();
  ctx.moveTo(-3, pecY - 15);
  ctx.quadraticCurveTo(-pecW * 0.5, pecY - 18, -pecW - 4, pecY);
  ctx.bezierCurveTo(-pecW - 6, pecY + pecH, -pecW * 0.4, pecY + pecH + 4, -4, pecY + pecH * 0.95);
  ctx.closePath();
  ctx.fillStyle = `${skin.highlight}22`;
  ctx.fill();
  ctx.strokeStyle = `${skin.shadow}66`;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Right Pec
  ctx.beginPath();
  ctx.moveTo(3, pecY - 15);
  ctx.quadraticCurveTo(pecW * 0.5, pecY - 18, pecW + 4, pecY);
  ctx.bezierCurveTo(pecW + 6, pecY + pecH, pecW * 0.4, pecY + pecH + 4, 4, pecY + pecH * 0.95);
  ctx.closePath();
  ctx.fillStyle = `${skin.highlight}22`;
  ctx.fill();
  ctx.strokeStyle = `${skin.shadow}66`;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Sternum vertical center furrow
  ctx.beginPath();
  ctx.moveTo(pan * 4, shoulderY + 32);
  ctx.lineTo(pan * 4, pecY + pecH + 18);
  ctx.strokeStyle = `${skin.deepShadow}44`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Navel
  if (muscularity >= 1.0) {
    const abY = pecY + pecH + 15;
    ctx.beginPath();
    ctx.ellipse(pan * 4, abY + 68, 2.5, 3.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = skin.deepShadow;
    ctx.fill();
  }

  // 4. Sacred Thread (Yajnopavita / Janeū)
  if (showSacredThread) {
    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.6 + pan * 6, shoulderY + 14);
    ctx.bezierCurveTo(-effShoulderW * 0.2, pecY + 30, effWaistW * 0.4, pecY + 110, effWaistW * 0.85, torsoH);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.6 + pan * 6 + 1, shoulderY + 14);
    ctx.bezierCurveTo(-effShoulderW * 0.2 + 1, pecY + 30, effWaistW * 0.4 + 1, pecY + 110, effWaistW * 0.85 + 1, torsoH);
    ctx.strokeStyle = GOLD_METALLIC.paleGold;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  ctx.restore();
}
