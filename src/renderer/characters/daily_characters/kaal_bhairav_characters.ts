/**
 * kaal_bhairav_characters.ts - Seamless Anatomical Vector Rigs for Reel 12: Kaal Bhairav Avatara
 * 100% deterministic TypeScript Canvas2D procedural geometry. Zero bitmaps, zero Blender.
 *
 * Upgraded Seamless Joint Architecture:
 * - Contoured organic muscle curves across shoulder->bicep->forearm & thigh->calf (zero dark mannequin tube cracks!)
 * - Grip-anchored props rendered INSIDE sculpted palm before foreground fingers & thumb overlap (verified grip occlusion)
 * - Expressive headPan / headTilt / blink / gaze / clothSway / hairSway secondary physics
 * - Full-anatomy seated Rishis & sacred Shvan vahana hound
 */

import {
  createGoldGradient,
  createRadialSkinGradient,
  createSkinGradient,
  drawGemCabochon,
  GOLD_METALLIC,
  SkinShading,
} from '../../illustration/materials';
import { SHIVA_SKIN } from '../../illustration/daily_materials';
import { BRAHMA_SKIN } from './bhrigu_characters';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from '../premium/face';

export const BHAIRAVA_SKIN: SkinShading = {
  highlight: '#93D5FF',
  midtone: '#4A96D2',
  base: '#215B94',
  shadow: '#12365E',
  deepShadow: '#081A33',
  inkOutline: '#040C18',
};

export type DivineMudra =
  | 'resolute_fist'
  | 'open_reach'
  | 'abhaya'
  | 'anjali_mudra'
  | 'chin_mudra'
  | 'proclaim';

export interface BrahmaFifthHeadParams {
  x: number;
  y: number;
  scale?: number;
  wrathLevel?: number;
  hasFifthHead?: boolean;
  fifthHeadDissolve?: number;
  humbleLevel?: number;
  headPan?: number;
  headTilt?: number;
  gazeX?: number;
  gazeY?: number;
  blink?: number;
  breath?: number;
  clothSway?: number;
  rightArmLift?: number;
}

export interface KaalBhairavPoseParams {
  x: number;
  y: number;
  scale?: number;
  action?: 'manifest_strike' | 'kapala_wandering' | 'kashi_release' | 'kashi_kotwal';
  strikeProgress?: number;
  walkPhase?: number;
  kapalaReleased?: boolean;
  kapalaAdhered?: boolean;
  headPan?: number;
  headTilt?: number;
  gazeX?: number;
  gazeY?: number;
  blink?: number;
  breath?: number;
  hairSway?: number;
  clothSway?: number;
  nailGlow?: number;
}

export interface RishiSeatedParams {
  x: number;
  y: number;
  scale?: number;
  facingRight?: boolean;
  gesturePhase?: number;
  robeColor?: string;
}

export interface SacredShvanParams {
  x: number;
  y: number;
  scale?: number;
  timeSeed?: number;
  lookUp?: number;
}

/**
 * Draws an organic shaded neck + trapezius slope without any horizontal neck collar seam.
 */
function drawNeckAndTrapeziusBridge(
  ctx: CanvasRenderingContext2D,
  topY: number,
  bottomY: number,
  neckHalfW: number,
  trapHalfW: number,
  skin: SkinShading,
  headPan: number = 0
): void {
  const neckGrad = createSkinGradient(ctx, -trapHalfW, topY, trapHalfW, bottomY, skin);
  const shift = headPan * 6;
  ctx.beginPath();
  ctx.moveTo(-neckHalfW + shift * 0.4, topY);
  ctx.lineTo(neckHalfW + shift * 0.4, topY);
  ctx.bezierCurveTo(
    neckHalfW * 1.15 + shift * 0.3,
    (topY + bottomY) * 0.55,
    trapHalfW * 0.85,
    bottomY - 8,
    trapHalfW,
    bottomY + 14
  );
  ctx.lineTo(-trapHalfW, bottomY + 14);
  ctx.bezierCurveTo(
    -trapHalfW * 0.85,
    bottomY - 8,
    -neckHalfW * 1.15 + shift * 0.3,
    (topY + bottomY) * 0.55,
    -neckHalfW + shift * 0.4,
    topY
  );
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Soft jawline cast shadow onto upper neck
  ctx.fillStyle = 'rgba(10, 18, 34, 0.28)';
  ctx.beginPath();
  ctx.ellipse(shift * 0.5, topY + 6, neckHalfW * 1.1, 10, 0, 0, Math.PI);
  ctx.fill();

  ctx.save();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-neckHalfW + shift * 0.4, topY + 4);
  ctx.bezierCurveTo(
    -neckHalfW * 1.1 + shift * 0.3,
    (topY + bottomY) * 0.55,
    -trapHalfW * 0.8,
    bottomY - 8,
    -trapHalfW * 0.92,
    bottomY
  );
  ctx.moveTo(neckHalfW + shift * 0.4, topY + 4);
  ctx.bezierCurveTo(
    neckHalfW * 1.1 + shift * 0.3,
    (topY + bottomY) * 0.55,
    trapHalfW * 0.8,
    bottomY - 8,
    trapHalfW * 0.92,
    bottomY
  );
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws the sculpted hand with grip-anchored props rendered INSIDE the palm
 * BEFORE foreground fingers and thumb overlap the shaft/rim (guarantees physical grip!).
 */
function drawSculptedDevaHand(
  ctx: CanvasRenderingContext2D,
  options: {
    mudra: DivineMudra;
    isRight: boolean;
    skin: SkinShading;
    nailGlow?: number;
    drawHeldProp?: (propCtx: CanvasRenderingContext2D) => void;
  }
): void {
  const { mudra, isRight, skin, nailGlow = 0, drawHeldProp } = options;
  const dir = isRight ? 1 : -1;

  ctx.save();
  // Base palm backdrop
  const palmGrad = createSkinGradient(ctx, -14, -4, 14, 24, skin);
  ctx.fillStyle = palmGrad;
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.ellipse(0, 11, 12, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (mudra === 'resolute_fist') {
    // 1. Render held object RIGHT ON THE PALM ORIGIN (before closing fingers overlap!)
    if (drawHeldProp) {
      ctx.save();
      ctx.translate(0, 10);
      drawHeldProp(ctx);
      ctx.restore();
    }

    // 2. Foreground curled finger knuckles occluding the front of the staff/bowl
    ctx.fillStyle = skin.midtone;
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.95;
    for (let i = 0; i < 4; i++) {
      const fy = 2 + i * 5.2;
      ctx.beginPath();
      ctx.roundRect(-10.5, fy, 17, 5.2, 2.4);
      ctx.fill();
      ctx.stroke();
    }

    // 3. Foreground thumb clamping across front
    ctx.fillStyle = skin.highlight;
    ctx.beginPath();
    ctx.roundRect(dir * -2, -2, dir * 13, 8, 4);
    ctx.fill();
    ctx.stroke();

    // Glowing Bhairava left thumbnail razor crescent on strike
    if (!isRight && nailGlow > 0.05) {
      ctx.save();
      ctx.fillStyle = `rgba(224, 242, 254, ${Math.min(1, nailGlow)})`;
      ctx.shadowColor = '#38BDF8';
      ctx.shadowBlur = 18 * nailGlow;
      ctx.beginPath();
      ctx.moveTo(dir * -12, -2);
      ctx.quadraticCurveTo(dir * -22, 2, dir * -11, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (mudra === 'abhaya' || mudra === 'open_reach' || mudra === 'proclaim') {
    const spread = mudra === 'open_reach' ? 0.14 : 0.04;
    for (let f = -1.5; f <= 1.5; f += 1) {
      ctx.save();
      ctx.translate(f * 5.2, 19);
      ctx.rotate(f * spread);
      ctx.fillStyle = skin.midtone;
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 0.85;
      const fLen = f === -0.5 ? 20 : 18 - Math.abs(f) * 1.8;
      ctx.beginPath();
      ctx.roundRect(-2.4, -2, 4.8, fLen, 2.4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    // Abhaya serene palm tilak circle
    if (mudra === 'abhaya') {
      ctx.fillStyle = 'rgba(253, 224, 71, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 11, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    // Outstretched thumb
    ctx.save();
    ctx.translate(-dir * 10, 8);
    ctx.rotate(-dir * 0.55);
    ctx.fillStyle = skin.highlight;
    ctx.beginPath();
    ctx.roundRect(-2.6, 0, 5.2, 13, 2.6);
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();
  } else if (mudra === 'chin_mudra') {
    for (let f = 0; f < 3; f++) {
      ctx.fillStyle = skin.midtone;
      ctx.beginPath();
      ctx.roundRect((f - 1) * 5.2 - 2.2, 18, 4.4, 15, 2.2);
      ctx.fill();
      ctx.stroke();
    }
    // Thumb + index ring
    ctx.strokeStyle = skin.highlight;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(-dir * 5, 19, 4.8, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Anjali reverence mudra (palms pressed inward in prayer profile)
    ctx.fillStyle = skin.highlight;
    ctx.beginPath();
    ctx.ellipse(0, 14, 7, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Seamless organic single-path arm with blended shoulder socket and continuous elbow contour
 * (zero dark or pale joint circle seams!).
 */
function drawSeamlessDevaArm(
  ctx: CanvasRenderingContext2D,
  shoulderX: number,
  shoulderY: number,
  params: {
    shoulderAngle: number;
    elbowAngle: number;
    wristAngle?: number;
    mudra: DivineMudra;
    isRight: boolean;
    muscleMass?: number;
    skin: SkinShading;
    ornamentType?: 'gold_armlet' | 'rudraksha_wristlet' | 'none';
    nailGlow?: number;
    drawHeldProp?: (propCtx: CanvasRenderingContext2D) => void;
  }
): void {
  const {
    shoulderAngle,
    elbowAngle,
    wristAngle = 0,
    mudra,
    isRight,
    muscleMass = 1.08,
    skin,
    ornamentType = 'none',
    nailGlow = 0,
    drawHeldProp,
  } = params;

  const upperLen = 148;
  const foreLen = 132;
  const shR = 19 * muscleMass;
  const elR = 15 * muscleMass;
  const wrR = 11.2 * muscleMass;

  // Forearm vectors relative to elbow (0, upperLen) under Canvas rotate(elbowAngle)
  const cosE = Math.cos(elbowAngle);
  const sinE = Math.sin(elbowAngle);
  // Side unit normal of forearm: (cosE, sinE); forward axis: (-sinE, cosE)
  const wx = -foreLen * sinE;
  const wy = upperLen + foreLen * cosE;

  const wrLx = wx - wrR * cosE;
  const wrLy = wy - wrR * sinE;
  const wrRx = wx + wrR * cosE;
  const wrRy = wy + wrR * sinE;

  const elLx = -elR * cosE;
  const elLy = upperLen - elR * sinE;
  const elRx = elR * cosE;
  const elRy = upperLen + elR * sinE;

  ctx.save();
  ctx.translate(shoulderX, shoulderY);
  ctx.rotate(shoulderAngle);

  // Harmonized arm gradient matching global top-left key light so right shoulder blends seamlessly into chest
  const armG = ctx.createLinearGradient(-shR, 0, Math.max(shR, wx + wrR), Math.max(upperLen, wy));
  armG.addColorStop(0.0, isRight ? skin.midtone : skin.highlight);
  armG.addColorStop(0.45, skin.midtone);
  armG.addColorStop(0.82, skin.base);
  armG.addColorStop(1.0, skin.shadow);

  // Single continuous closed skin path across upper arm, elbow bend & forearm (zero internal seams!)
  ctx.fillStyle = armG;
  ctx.beginPath();
  ctx.ellipse(0, 0, shR, shR * 0.42, 0, Math.PI, 0);
  // Outer right shoulder -> right elbow -> right wrist
  ctx.bezierCurveTo(shR * 1.08, upperLen * 0.35, (shR + elRx) * 0.55, upperLen * 0.8, elRx, elRy);
  ctx.bezierCurveTo(
    elRx - (foreLen * 0.4) * sinE,
    elRy + (foreLen * 0.4) * cosE,
    wrRx + (foreLen * 0.25) * sinE,
    wrRy - (foreLen * 0.25) * cosE,
    wrRx,
    wrRy
  );
  // Across wrist cuff
  ctx.lineTo(wrLx, wrLy);
  // Left wrist -> left elbow -> left shoulder
  ctx.bezierCurveTo(
    wrLx + (foreLen * 0.25) * sinE,
    wrLy - (foreLen * 0.25) * cosE,
    elLx - (foreLen * 0.4) * sinE,
    elLy + (foreLen * 0.4) * cosE,
    elLx,
    elLy
  );
  ctx.bezierCurveTo((-shR + elLx) * 0.55, upperLen * 0.8, -shR * 1.08, upperLen * 0.35, -shR, 0);
  ctx.closePath();
  ctx.fill();

  // Gentle anatomical outer contour lines (no cross-joint cut lines!)
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(shR, 0);
  ctx.bezierCurveTo(shR * 1.08, upperLen * 0.35, (shR + elRx) * 0.55, upperLen * 0.8, elRx, elRy);
  ctx.bezierCurveTo(
    elRx - (foreLen * 0.4) * sinE,
    elRy + (foreLen * 0.4) * cosE,
    wrRx + (foreLen * 0.25) * sinE,
    wrRy - (foreLen * 0.25) * cosE,
    wrRx,
    wrRy
  );
  ctx.moveTo(-shR, 0);
  ctx.bezierCurveTo(-shR * 1.08, upperLen * 0.35, (-shR + elLx) * 0.55, upperLen * 0.8, elLx, elLy);
  ctx.bezierCurveTo(
    elLx - (foreLen * 0.4) * sinE,
    elLy + (foreLen * 0.4) * cosE,
    wrLx + (foreLen * 0.25) * sinE,
    wrLy - (foreLen * 0.25) * cosE,
    wrLx,
    wrLy
  );
  ctx.stroke();

  // Subtle translucent inner elbow crease arc
  ctx.strokeStyle = `${skin.deepShadow}48`;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(0, upperLen, elR * 0.52, elbowAngle > 0 ? Math.PI * 0.65 : -Math.PI * 0.15, elbowAngle > 0 ? Math.PI * 1.15 : Math.PI * 0.35);
  ctx.stroke();

  // Keyura armlet or Rudraksha upper armband on bicep
  if (ornamentType === 'gold_armlet') {
    const ay = upperLen * 0.34;
    ctx.fillStyle = createGoldGradient(ctx, -shR, ay, shR, ay + 13);
    ctx.beginPath();
    ctx.roundRect(-shR * 0.94, ay, shR * 1.88, 12, 4);
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();
    drawGemCabochon(ctx, 0, ay + 6, 3.4, 3.4, 'ruby');
  } else if (ornamentType === 'rudraksha_wristlet') {
    const ay = upperLen * 0.34;
    ctx.fillStyle = '#7C2D12';
    for (let b = -3; b <= 3; b++) {
      ctx.beginPath();
      ctx.arc(b * 4.6, ay + 4, 3.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Advance cleanly to wrist frame for bracelet/bangle + sculpted hand/prop
  ctx.translate(0, upperLen);
  ctx.rotate(elbowAngle);

  if (ornamentType === 'gold_armlet') {
    ctx.fillStyle = createGoldGradient(ctx, -wrR, foreLen - 12, wrR, foreLen - 2);
    ctx.beginPath();
    ctx.roundRect(-wrR * 1.06, foreLen - 12, wrR * 2.12, 10, 3);
    ctx.fill();
  } else if (ornamentType === 'rudraksha_wristlet') {
    ctx.fillStyle = '#7C2D12';
    for (let b = -2.5; b <= 2.5; b += 1) {
      ctx.beginPath();
      ctx.arc(b * 4.2, foreLen - 6, 3.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.translate(0, foreLen);
  ctx.rotate(wristAngle);
  drawSculptedDevaHand(ctx, { mudra, isRight, skin, nailGlow, drawHeldProp });
  ctx.restore();
}

/**
 * Seamless contoured leg with thigh->knee->calf->anklet->bare foot (no dark knee crack!).
 */
function drawSeamlessDevaLeg(
  ctx: CanvasRenderingContext2D,
  hipX: number,
  hipY: number,
  params: {
    hipAngle: number;
    kneeAngle: number;
    isRight: boolean;
    muscleMass?: number;
    skin: SkinShading;
    footTilt?: number;
  }
): void {
  const { hipAngle, kneeAngle, isRight, muscleMass = 1.1, skin, footTilt = 0 } = params;
  const dir = isRight ? 1 : -1;
  const thighLen = 118;
  const calfLen = 116;
  const thR = 23 * muscleMass;
  const knR = 16.5 * muscleMass;
  const anR = 10.5 * muscleMass;

  ctx.save();
  ctx.translate(hipX, hipY);
  ctx.rotate(hipAngle);

  // Thigh
  const thighG = createSkinGradient(ctx, -thR, 0, thR, thighLen, skin);
  ctx.fillStyle = thighG;
  ctx.beginPath();
  ctx.moveTo(-thR, 0);
  ctx.bezierCurveTo(-thR * 1.04, thighLen * 0.45, -knR * 1.12, thighLen * 0.85, -knR, thighLen);
  ctx.arc(0, thighLen, knR, Math.PI, 0, true);
  ctx.bezierCurveTo(knR * 1.12, thighLen * 0.85, thR * 1.04, thighLen * 0.45, thR, 0);
  ctx.closePath();
  ctx.fill();

  // Calf
  ctx.translate(0, thighLen);
  ctx.rotate(kneeAngle);

  const calfG = createSkinGradient(ctx, -knR, 0, anR, calfLen, skin);
  ctx.fillStyle = calfG;
  ctx.beginPath();
  ctx.arc(0, 0, knR * 0.96, Math.PI, 0);
  ctx.bezierCurveTo(knR * 1.18, calfLen * 0.34, anR * 1.25, calfLen * 0.78, anR, calfLen);
  ctx.lineTo(-anR, calfLen);
  ctx.bezierCurveTo(-anR * 1.25, calfLen * 0.78, -knR * 1.18, calfLen * 0.34, -knR * 0.96, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(-knR * 0.96, 0);
  ctx.bezierCurveTo(-knR * 1.18, calfLen * 0.34, -anR * 1.25, calfLen * 0.78, -anR, calfLen);
  ctx.moveTo(knR * 0.96, 0);
  ctx.bezierCurveTo(knR * 1.18, calfLen * 0.34, anR * 1.25, calfLen * 0.78, anR, calfLen);
  ctx.stroke();

  // Golden Nupura Anklet
  ctx.fillStyle = createGoldGradient(ctx, -anR * 1.15, calfLen - 9, anR * 1.15, calfLen);
  ctx.beginPath();
  ctx.ellipse(0, calfLen - 4, anR * 1.16, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Contoured Bare Foot
  ctx.translate(0, calfLen);
  ctx.rotate(footTilt);
  ctx.fillStyle = skin.midtone;
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-dir * 10, -2);
  ctx.bezierCurveTo(dir * 14, -4, dir * 32, 6, dir * 34, 15);
  ctx.quadraticCurveTo(dir * 10, 20, -dir * 11, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws the sacred golden-ivory Kapala vessel prop anchored cleanly inside an articulated hand grip.
 */
export function drawKapalaProp(
  ctx: CanvasRenderingContext2D,
  scale: number = 1.0,
  adhered: boolean = false,
  timeSeed: number = 0
): void {
  ctx.save();
  ctx.scale(scale, scale);

  const aura = ctx.createRadialGradient(0, -10, 4, 0, -10, 46);
  aura.addColorStop(0.0, adhered ? 'rgba(252, 165, 165, 0.75)' : 'rgba(254, 240, 138, 0.72)');
  aura.addColorStop(0.55, adhered ? 'rgba(220, 38, 38, 0.32)' : 'rgba(245, 158, 11, 0.28)');
  aura.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, -10, 46, 0, Math.PI * 2);
  ctx.fill();

  const bowlGrad = ctx.createRadialGradient(-6, -12, 4, 0, -10, 26);
  bowlGrad.addColorStop(0.0, '#FFFDF5');
  bowlGrad.addColorStop(0.5, '#F3E5C2');
  bowlGrad.addColorStop(1.0, '#B08D57');

  ctx.fillStyle = bowlGrad;
  ctx.strokeStyle = '#4A3214';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-24, -18);
  ctx.bezierCurveTo(-24, 6, -10, 16, 0, 16);
  ctx.bezierCurveTo(10, 16, 24, 6, 24, -18);
  ctx.quadraticCurveTo(0, -24, -24, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(0, -18, 24, 6, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Pulsing karma-binding filaments around rim when stuck to Bhairava's hand
  if (adhered) {
    ctx.strokeStyle = `rgba(248, 113, 113, ${0.55 + Math.sin(timeSeed * 8) * 0.3})`;
    ctx.lineWidth = 2.0;
    for (let t = -1; t <= 1; t += 1) {
      ctx.beginPath();
      ctx.moveTo(t * 10, 12);
      ctx.quadraticCurveTo(t * 16 + Math.sin(timeSeed * 6 + t) * 5, -4, t * 20, -18);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Draws Kaal Bhairava's golden Trishula with bevel tines and animated Damaru ribbons.
 */
function drawBhairavaTrishulProp(
  ctx: CanvasRenderingContext2D,
  blazing: boolean = true,
  ribbonSway: number = 0
): void {
  ctx.save();
  if (blazing) {
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.48)';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(0, 200);
    ctx.lineTo(0, -295);
    ctx.stroke();
  }

  const shaft = createGoldGradient(ctx, -5, -295, 5, 205);
  ctx.fillStyle = shaft;
  ctx.fillRect(-4.5, -295, 9, 500);
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.strokeRect(-4.5, -295, 9, 500);

  // Ornamental lotus ferrule ring below trident blades
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.beginPath();
  ctx.ellipse(0, -288, 12, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const headG = createGoldGradient(ctx, -45, -372, 45, -282);
  ctx.fillStyle = headG;
  ctx.beginPath();
  ctx.moveTo(-6, -288);
  ctx.lineTo(0, -378);
  ctx.lineTo(6, -288);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -292);
    ctx.bezierCurveTo(dir * 38, -292, dir * 48, -330, dir * 38, -364);
    ctx.bezierCurveTo(dir * 31, -336, dir * 22, -308, 0, -308);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Damaru hourglass drum tied below tines with flowing red silk tassel
  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-12, -238);
  ctx.quadraticCurveTo(-24 + ribbonSway * 16, -214, -18 + ribbonSway * 24, -185);
  ctx.stroke();

  ctx.fillStyle = '#7C2D12';
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-17, -254);
  ctx.lineTo(17, -254);
  ctx.lineTo(-8, -238);
  ctx.lineTo(8, -238);
  ctx.lineTo(-17, -222);
  ctx.lineTo(17, -222);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Renders Lord Brahma on a sculpted lotus throne featuring detailed side profiles,
 * striated flowing silver beard, expressive mudras, and severable/dissolving 5th crown.
 */
export function drawBrahmaWithFifthHead(
  ctx: CanvasRenderingContext2D,
  params: BrahmaFifthHeadParams
): void {
  const {
    x,
    y,
    scale = 1.0,
    wrathLevel = 0.5,
    hasFifthHead = true,
    fifthHeadDissolve = 0.0,
    humbleLevel = 0.0,
    headPan = 0.0,
    headTilt = 0.0,
    gazeX = 0.0,
    gazeY = 0.0,
    blink = 0.0,
    breath = 0.0,
    clothSway = 0.0,
    rightArmLift = 0.0,
  } = params;

  const breathOff = Math.sin(breath * Math.PI * 2) * 3.0;
  const skin = BRAHMA_SKIN;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // 1. Solar / Hubris Halo
  const haloR = 235 + wrathLevel * 35;
  const haloGrad = ctx.createRadialGradient(0, -395, 25, 0, -395, haloR);
  if (wrathLevel > 0.5 && humbleLevel < 0.3) {
    haloGrad.addColorStop(0.0, 'rgba(255, 232, 128, 0.85)');
    haloGrad.addColorStop(0.45, 'rgba(245, 158, 11, 0.42)');
    haloGrad.addColorStop(0.85, 'rgba(220, 38, 38, 0.24)');
    haloGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  } else {
    haloGrad.addColorStop(0.0, 'rgba(255, 245, 190, 0.72)');
    haloGrad.addColorStop(0.55, 'rgba(241, 196, 15, 0.24)');
    haloGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(0, -395, haloR, 0, Math.PI * 2);
  ctx.fill();

  // 2. Sculpted Multi-Petal Pink Lotus Pedestal
  for (let l = -4; l <= 4; l++) {
    const lx = l * 36;
    const ly = -22 + Math.abs(l) * 3;
    const angle = l * 0.14;
    const petGrad = ctx.createRadialGradient(lx, ly - 15, 4, lx, ly, 45);
    petGrad.addColorStop(0.0, '#FFF1F2');
    petGrad.addColorStop(0.45, '#FDA4AF');
    petGrad.addColorStop(1.0, '#9F1239');

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(angle);
    ctx.fillStyle = petGrad;
    ctx.beginPath();
    ctx.moveTo(0, -38);
    ctx.bezierCurveTo(28, -16, 26, 22, 0, 36);
    ctx.bezierCurveTo(-26, 22, -28, -16, 0, -38);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#881337';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.beginPath();
  ctx.ellipse(0, -45, 152, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Crossed Padmasana Legs Draped in Pleated Ivory-Gold Silk Dhoti
  ctx.save();
  ctx.translate(0, -82);
  const dhotiG = ctx.createLinearGradient(-145, -35, 145, 45);
  dhotiG.addColorStop(0.0, '#FFFDF9');
  dhotiG.addColorStop(0.55, '#E2E8F0');
  dhotiG.addColorStop(1.0, '#94A3B8');
  ctx.fillStyle = dhotiG;
  ctx.beginPath();
  ctx.moveTo(-142, 10);
  ctx.bezierCurveTo(-155, -22, -85, -38, -25, -24);
  ctx.bezierCurveTo(0, -18, 0, -18, 25, -24);
  ctx.bezierCurveTo(85, -38, 155, -22, 142, 10);
  ctx.bezierCurveTo(120, 44, -120, 44, -142, 10);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(100, 116, 139, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-95, 22);
  ctx.quadraticCurveTo(-20, -4, 45, 22);
  ctx.moveTo(-45, 26);
  ctx.quadraticCurveTo(25, -2, 95, 20);
  ctx.stroke();

  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.beginPath();
  ctx.roundRect(-68, -42, 136, 15, 6);
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  // Flowing Saffron-Cream Angavastram Sash behind shoulders
  ctx.save();
  const sWave = clothSway * 16;
  const sashG = ctx.createLinearGradient(-120, -340, 120, -130);
  sashG.addColorStop(0.0, 'rgba(253, 224, 71, 0.72)');
  sashG.addColorStop(1.0, 'rgba(217, 119, 6, 0.42)');
  ctx.fillStyle = sashG;
  ctx.beginPath();
  ctx.moveTo(-78, -320 + breathOff);
  ctx.bezierCurveTo(-132 + sWave, -240, -125 - sWave, -165, -92 + sWave, -110);
  ctx.lineTo(-54, -115);
  ctx.bezierCurveTo(-78, -180, -76, -240, -56, -310 + breathOff);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(78, -320 + breathOff);
  ctx.bezierCurveTo(132 - sWave, -240, 125 + sWave, -165, 92 - sWave, -110);
  ctx.lineTo(54, -115);
  ctx.bezierCurveTo(78, -180, 76, -240, 56, -310 + breathOff);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 4. Seamless Neck, Arms (behind shoulders when open) & Sculpted Torso
  const torsoTopY = -352 + breathOff;
  const shoulderY = torsoTopY + 30;
  const effShoulderW = 82;
  const effHipW = 66;
  const headCenterY = -422 + breathOff + humbleLevel * 12;

  const drawBrahmaArms = () => {
    const leftMudra: DivineMudra = humbleLevel > 0.5 ? 'anjali_mudra' : 'chin_mudra';
    drawSeamlessDevaArm(ctx, -effShoulderW * 0.78, shoulderY + 14, {
      shoulderAngle: humbleLevel > 0.5 ? -0.35 : 0.26,
      elbowAngle: humbleLevel > 0.5 ? 1.15 : 0.78,
      mudra: leftMudra,
      isRight: false,
      muscleMass: 1.04,
      skin,
      ornamentType: 'gold_armlet',
    });

    drawSeamlessDevaArm(ctx, effShoulderW * 0.78, shoulderY + 14, {
      shoulderAngle: humbleLevel > 0.5 ? 0.35 : -0.34 - wrathLevel * 0.18 - rightArmLift,
      elbowAngle: humbleLevel > 0.5 ? 1.15 : 0.65 - rightArmLift * 0.4,
      mudra: humbleLevel > 0.5 ? 'anjali_mudra' : wrathLevel > 0.6 ? 'proclaim' : 'open_reach',
      isRight: true,
      muscleMass: 1.04,
      skin,
      ornamentType: 'gold_armlet',
    });
  };

  if (humbleLevel <= 0.5) {
    drawBrahmaArms();
  }

  drawNeckAndTrapeziusBridge(ctx, headCenterY + 26, shoulderY + 4, 24, 74, skin, headPan);

  ctx.save();
  ctx.translate(0, torsoTopY);
  ctx.fillStyle = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 240, skin);
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-28, 12, -effShoulderW * 0.6, 16, -effShoulderW, 30);
  ctx.bezierCurveTo(-effShoulderW - 4, 65, -68, 105, -65, 135);
  ctx.bezierCurveTo(-62, 175, -effHipW, 210, -effHipW, 240);
  ctx.lineTo(effHipW, 240);
  ctx.bezierCurveTo(effHipW, 210, 62, 175, 65, 135);
  ctx.bezierCurveTo(68, 105, effShoulderW + 4, 65, effShoulderW, 30);
  ctx.bezierCurveTo(effShoulderW * 0.6, 16, 28, 12, 0, 10);
  ctx.closePath();
  ctx.fill();

  // Soft anatomical pectoral shading + clavicle highlight
  ctx.strokeStyle = 'rgba(120, 53, 15, 0.28)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-48, 66);
  ctx.quadraticCurveTo(-24, 82, -4, 72);
  ctx.moveTo(48, 66);
  ctx.quadraticCurveTo(24, 82, 4, 72);
  ctx.stroke();

  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-effShoulderW, 30);
  ctx.bezierCurveTo(-68, 105, -62, 175, -effHipW, 232);
  ctx.moveTo(effShoulderW, 30);
  ctx.bezierCurveTo(68, 105, 62, 175, effHipW, 232);
  ctx.stroke();

  // Sacred white Janeu
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.5, 18);
  ctx.lineTo(effHipW * 0.8, 232);
  ctx.stroke();
  ctx.restore();

  if (humbleLevel > 0.5) {
    drawBrahmaArms();
  }

  // 6. Sculpted Left & Right Side-Profile Heads (nose bridge, beard, golden ear kundala, jeweled crown)
  for (const sDir of [-1, 1]) {
    ctx.save();
    ctx.translate(sDir * 52 + headPan * 5, headCenterY + 6);
    ctx.scale(0.84, 0.84);

    // Sweeping white side beard lock
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(0, 16);
    ctx.quadraticCurveTo(sDir * 34, 42, sDir * 14, 78);
    ctx.quadraticCurveTo(-sDir * 4, 52, -sDir * 6, 18);
    ctx.closePath();
    ctx.fill();

    // Sculpted side-profile cranium & projecting aquiline nose bridge
    ctx.fillStyle = skin.shadow;
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(0, -38);
    ctx.bezierCurveTo(sDir * 24, -36, sDir * 28, -14, sDir * 34, 2); // projecting nose tip
    ctx.lineTo(sDir * 26, 8);
    ctx.bezierCurveTo(sDir * 26, 28, sDir * 12, 36, 0, 34);
    ctx.bezierCurveTo(-sDir * 20, 30, -sDir * 24, -20, 0, -38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp side eye slit
    ctx.strokeStyle = '#3B1804';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(sDir * 10, -10);
    ctx.lineTo(sDir * 22, -12);
    ctx.stroke();

    // Detailed tiered crown on side profile
    ctx.fillStyle = createGoldGradient(ctx, -20, -90, 22, -26);
    ctx.beginPath();
    ctx.moveTo(-sDir * 16, -28);
    ctx.lineTo(sDir * 2, -92);
    ctx.lineTo(sDir * 24, -28);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.0;
    ctx.stroke();
    ctx.restore();
  }

  // 7. Proud 5th Upper Head (severs, rotates & sparkles upward on dissolve!)
  if (hasFifthHead && fifthHeadDissolve < 0.98) {
    ctx.save();
    ctx.translate(headPan * 4, headCenterY - 124 - fifthHeadDissolve * 68);
    ctx.rotate(fifthHeadDissolve * 0.42);
    const fScale = 0.84 * (1 - fifthHeadDissolve * 0.32);
    ctx.scale(fScale, fScale);
    ctx.globalAlpha = Math.max(0, 1 - fifthHeadDissolve);

    const fifthGlow = ctx.createRadialGradient(0, -15, 8, 0, -15, 88);
    fifthGlow.addColorStop(0.0, 'rgba(251, 191, 36, 0.88)');
    fifthGlow.addColorStop(0.55, 'rgba(220, 38, 38, 0.40)');
    fifthGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = fifthGlow;
    ctx.beginPath();
    ctx.arc(0, -15, 88, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = createRadialSkinGradient(ctx, 0, -5, 45, -0.2, -0.2, skin);
    ctx.beginPath();
    ctx.ellipse(0, -5, 36, 44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.strokeStyle = '#7F1D1D';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-24, -22);
    ctx.lineTo(-5, -14);
    ctx.lineTo(5, -14);
    ctx.lineTo(24, -22);
    ctx.stroke();

    drawDetailedEye(ctx, -14, -10, { isRight: false, blink, gazeX, gazeY, eyeColor: 'amber_gold', skin, eyeWidth: 12, eyeHeight: 6 });
    drawDetailedEye(ctx, 14, -10, { isRight: true, blink, gazeX, gazeY, eyeColor: 'amber_gold', skin, eyeWidth: 12, eyeHeight: 6 });

    ctx.fillStyle = createGoldGradient(ctx, -32, -102, 32, -32);
    ctx.beginPath();
    ctx.moveTo(-32, -34);
    ctx.lineTo(-18, -84);
    ctx.lineTo(0, -106);
    ctx.lineTo(18, -84);
    ctx.lineTo(32, -34);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    drawGemCabochon(ctx, 0, -72, 5.2, 5.2, 'ruby');
    ctx.restore();
  }

  // 8. Central Primary Head of Brahma with Ears, Kundalas, Sculpted Beard & Mukut
  ctx.save();
  ctx.translate(headPan * 6, headCenterY);
  ctx.rotate(headTilt + humbleLevel * 0.16);

  // Ears & Lotus Golden Kundala Earrings
  for (const eDir of [-1, 1]) {
    ctx.fillStyle = skin.base;
    ctx.beginPath();
    ctx.ellipse(eDir * 42, -4, 7, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.beginPath();
    ctx.arc(eDir * 43, 12, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flowing sculpted silver-white beard with layered wave locks
  const bBeardGrad = ctx.createLinearGradient(0, 20, 0, 148);
  bBeardGrad.addColorStop(0.0, '#FFFFFF');
  bBeardGrad.addColorStop(0.6, '#E2E8F0');
  bBeardGrad.addColorStop(1.0, '#94A3B8');
  ctx.fillStyle = bBeardGrad;
  ctx.beginPath();
  ctx.moveTo(-38, 24);
  ctx.bezierCurveTo(-48, 75, -34, 126, 0, 150);
  ctx.bezierCurveTo(34, 126, 48, 75, 38, 24);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
  ctx.lineWidth = 1.1;
  for (let bs = -2; bs <= 2; bs++) {
    ctx.beginPath();
    ctx.moveTo(bs * 10, 38);
    ctx.quadraticCurveTo(bs * 14, 92, bs * 4, 136 - Math.abs(bs) * 8);
    ctx.stroke();
  }

  // Face oval
  ctx.fillStyle = createRadialSkinGradient(ctx, 0, -5, 56, -0.25, -0.25, skin);
  ctx.beginPath();
  ctx.ellipse(0, -5, 42, 50, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Golden Vaishnava/Brahma Tilak on forehead
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.ellipse(0, -28, 3, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive eyebrows (furrowed in hubris -> arched awe on humble)
  if (humbleLevel < 0.4) {
    ctx.strokeStyle = '#78281F';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-28, -26 + wrathLevel * 4);
    ctx.lineTo(-6, -18 + wrathLevel * 5);
    ctx.moveTo(6, -18 + wrathLevel * 5);
    ctx.lineTo(28, -26 + wrathLevel * 4);
    ctx.stroke();
  }

  drawDetailedEye(ctx, -18 + headPan * 4, -12, {
    isRight: false,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: wrathLevel > 0.5 && humbleLevel < 0.4 ? 'amber_gold' : 'lotus_brown',
    skin,
  });
  drawDetailedEye(ctx, 18 + headPan * 4, -12, {
    isRight: true,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: wrathLevel > 0.5 && humbleLevel < 0.4 ? 'amber_gold' : 'lotus_brown',
    skin,
  });
  drawSculptedNose(ctx, headPan * 5, -9, 16, { skin, width: 14 });

  // Flowing handlebar silver moustache framing upper lip
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.moveTo(headPan * 4, 24);
  ctx.bezierCurveTo(-18, 22, -32, 32, -36, 40);
  ctx.bezierCurveTo(-22, 36, -12, 30, headPan * 4, 28);
  ctx.bezierCurveTo(12, 30, 22, 36, 36, 40);
  ctx.bezierCurveTo(32, 32, 18, 22, headPan * 4, 24);
  ctx.fill();

  drawSculptedMouth(ctx, headPan * 4, 34, {
    smile: humbleLevel > 0.4 ? 0.12 : -0.35 * wrathLevel,
    determination: wrathLevel * (1 - humbleLevel),
    width: 22,
  });

  // Tiered jeweled Brahma Crown
  ctx.fillStyle = createGoldGradient(ctx, -42, -112, 42, -32);
  ctx.beginPath();
  ctx.moveTo(-40, -34);
  ctx.lineTo(-24, -86);
  ctx.lineTo(0, -110);
  ctx.lineTo(24, -86);
  ctx.lineTo(40, -34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Horizontal filigree band & central ruby
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-36, -42);
  ctx.quadraticCurveTo(0, -36, 36, -42);
  ctx.stroke();
  drawGemCabochon(ctx, 0, -76, 6.5, 6.5, 'ruby');

  ctx.restore();
  ctx.restore();
}

/**
 * Renders Lord Kaal Bhairava with seamless contoured muscle anatomy, flowing multi-strand Jata locks,
 * Sarpa-Kundalas, organic tiger-skin Vyaghracharma with cloth sway, grip-anchored Trishul + Kapala.
 */
export function drawKaalBhairava(
  ctx: CanvasRenderingContext2D,
  params: KaalBhairavPoseParams
): void {
  const {
    x,
    y,
    scale = 1.0,
    action = 'kashi_kotwal',
    strikeProgress = 0.0,
    walkPhase = 0.0,
    kapalaReleased = false,
    kapalaAdhered = false,
    headPan = 0.0,
    headTilt = 0.0,
    gazeX = 0.0,
    gazeY = 0.0,
    blink = 0.0,
    breath = 0.0,
    hairSway = 0.0,
    clothSway = 0.0,
    nailGlow = 0.0,
  } = params;

  const skin = action === 'kashi_kotwal' ? SHIVA_SKIN : BHAIRAVA_SKIN;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.5;
  const strideY = action === 'kapala_wandering' ? Math.abs(Math.sin(walkPhase)) * 11 : 0;
  const torsoTwist = action === 'kapala_wandering' ? Math.sin(walkPhase) * 0.035 : 0;

  ctx.save();
  ctx.translate(x, y - strideY);
  ctx.scale(scale, scale);

  // 1. Cosmic Bhairava Radiance Halo
  const haloGrad = ctx.createRadialGradient(0, -455, 25, 0, -455, 265);
  if (action === 'manifest_strike') {
    haloGrad.addColorStop(0.0, 'rgba(224, 242, 254, 0.90)');
    haloGrad.addColorStop(0.4, 'rgba(56, 189, 248, 0.52)');
    haloGrad.addColorStop(0.8, 'rgba(239, 68, 68, 0.25)');
    haloGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  } else {
    haloGrad.addColorStop(0.0, 'rgba(254, 240, 138, 0.68)');
    haloGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.36)');
    haloGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(0, -455, 265, 0, Math.PI * 2);
  ctx.fill();

  const waistY = -230 + breathOff;
  const torsoTopY = -435 + breathOff;
  const shoulderY = torsoTopY + 34;
  const shoulderW = 86;
  const headY = -502 + breathOff;

  // 2. Flowing Multi-Strand Indigo-Obsidian Jata Locks behind shoulders (secondary hairSway physics!)
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * 26, headY + 14);
    ctx.rotate(dir * -0.05 + hairSway * 0.9);
    const hairG = ctx.createLinearGradient(0, 0, dir * 70, 165);
    hairG.addColorStop(0.0, '#172554');
    hairG.addColorStop(0.5, '#0F172A');
    hairG.addColorStop(1.0, '#04060D');
    ctx.fillStyle = hairG;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 58, 22, dir * 82, 85, dir * 56, 152);
    ctx.quadraticCurveTo(dir * 38, 128, dir * 28, 146);
    ctx.bezierCurveTo(dir * 42, 92, dir * 28, 42, 0, 14);
    ctx.closePath();
    ctx.fill();

    // Midnight-blue specular curl highlight
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(dir * 16, 18);
    ctx.bezierCurveTo(dir * 46, 52, dir * 56, 98, dir * 42, 134);
    ctx.stroke();
    ctx.restore();
  }

  // 3. Seamless Contoured Legs
  const leftHipA = action === 'kapala_wandering' ? Math.sin(walkPhase) * 0.30 : 0.05;
  const rightHipA = action === 'kapala_wandering' ? -Math.sin(walkPhase) * 0.30 : -0.05;
  drawSeamlessDevaLeg(ctx, -36, -225, {
    hipAngle: leftHipA,
    kneeAngle: action === 'kapala_wandering' ? Math.max(0, Math.cos(walkPhase) * 0.25) : 0.02,
    isRight: false,
    muscleMass: 1.12,
    skin,
    footTilt: action === 'kapala_wandering' ? -Math.sin(walkPhase) * 0.14 : 0,
  });
  drawSeamlessDevaLeg(ctx, 36, -225, {
    hipAngle: rightHipA,
    kneeAngle: action === 'kapala_wandering' ? Math.max(0, -Math.cos(walkPhase) * 0.25) : 0.02,
    isRight: true,
    muscleMass: 1.12,
    skin,
    footTilt: action === 'kapala_wandering' ? Math.sin(walkPhase) * 0.14 : 0,
  });

  // 4. Organic Tiger-Skin Vyaghracharma + Flowing Fluttering Waist Sash Tails
  ctx.save();
  ctx.rotate(torsoTwist);
  // Flowing saffron cloth sashes hanging from hips
  const sashFlutter = clothSway * 22 + (action === 'kapala_wandering' ? Math.sin(walkPhase) * 14 : 0);
  ctx.fillStyle = '#C2410C';
  for (const sDir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sDir * 58, waistY - 2);
    ctx.bezierCurveTo(sDir * 88 + sashFlutter, waistY + 55, sDir * 94 + sashFlutter * 1.4, waistY + 115, sDir * 78 + sashFlutter * 1.6, waistY + 158);
    ctx.lineTo(sDir * 56 + sashFlutter, waistY + 142);
    ctx.bezierCurveTo(sDir * 68, waistY + 85, sDir * 64, waistY + 40, sDir * 44, waistY + 4);
    ctx.closePath();
    ctx.fill();
  }

  const wrapGrad = ctx.createLinearGradient(-76, waistY, 76, waistY + 135);
  wrapGrad.addColorStop(0.0, '#F59E0B');
  wrapGrad.addColorStop(0.45, '#C2410C');
  wrapGrad.addColorStop(1.0, '#6E2C00');
  ctx.fillStyle = wrapGrad;
  ctx.beginPath();
  ctx.moveTo(-66, waistY - 6);
  ctx.lineTo(66, waistY - 6);
  ctx.bezierCurveTo(86, waistY + 48, 84, waistY + 95, 72, waistY + 128);
  ctx.quadraticCurveTo(0, waistY + 144, -72, waistY + 128);
  ctx.bezierCurveTo(-84, waistY + 95, -86, waistY + 48, -66, waistY - 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3B1804';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Asymmetric organic tiger pelt markings
  ctx.fillStyle = 'rgba(28, 25, 23, 0.85)';
  const stripePositions = [-46, -24, 0, 24, 46];
  for (let i = 0; i < stripePositions.length; i++) {
    const sx = stripePositions[i];
    const dir = i % 2 === 0 ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(sx, waistY + 14);
    ctx.bezierCurveTo(sx + dir * 12, waistY + 45, sx - dir * 8, waistY + 75, sx + dir * 4, waistY + 105);
    ctx.bezierCurveTo(sx - dir * 2, waistY + 75, sx + dir * 5, waistY + 45, sx - 3, waistY + 14);
    ctx.closePath();
    ctx.fill();
  }

  // Golden Waist Girdle Belt + Central Clasp
  ctx.fillStyle = createGoldGradient(ctx, -68, waistY - 8, 68, waistY + 8);
  ctx.beginPath();
  ctx.roundRect(-68, waistY - 8, 136, 15, 5);
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  drawGemCabochon(ctx, 0, waistY, 5.5, 5.5, 'sapphire');
  ctx.restore();

  // 5. Arms inset seamlessly behind rounded deltoid shoulders (100% eliminates shoulder-dome seams!)
  const walkSwing = action === 'kapala_wandering' ? Math.sin(walkPhase) * 0.08 : 0;
  const rShA = -0.28 + walkSwing;
  const rElA = -1.29 - walkSwing * 0.65;
  drawSeamlessDevaArm(ctx, shoulderW * 0.78, shoulderY + 14, {
    shoulderAngle: rShA,
    elbowAngle: rElA,
    wristAngle: 0.0,
    mudra: 'resolute_fist',
    isRight: true,
    muscleMass: 1.12,
    skin,
    ornamentType: 'rudraksha_wristlet',
    drawHeldProp: (propCtx) => {
      propCtx.rotate(-(rShA + rElA) + walkSwing * 0.25);
      drawBhairavaTrishulProp(propCtx, action === 'manifest_strike', clothSway);
    },
  });

  if (action === 'manifest_strike') {
    const sweepAngle = 1.15 + strikeProgress * 0.75;
    drawSeamlessDevaArm(ctx, -shoulderW * 0.78, shoulderY + 14, {
      shoulderAngle: sweepAngle,
      elbowAngle: 0.25 - strikeProgress * 0.20,
      mudra: 'resolute_fist',
      isRight: false,
      muscleMass: 1.12,
      skin,
      ornamentType: 'rudraksha_wristlet',
      nailGlow,
    });
  } else if (action === 'kapala_wandering') {
    const lShA = 0.38 - walkSwing * 1.1;
    const lElA = 0.82 + walkSwing * 0.6;
    drawSeamlessDevaArm(ctx, -shoulderW * 0.78, shoulderY + 14, {
      shoulderAngle: lShA,
      elbowAngle: lElA,
      wristAngle: -0.2,
      mudra: 'resolute_fist',
      isRight: false,
      muscleMass: 1.12,
      skin,
      ornamentType: 'rudraksha_wristlet',
      drawHeldProp: (propCtx) => {
        if (!kapalaReleased) {
          propCtx.rotate(-1.0);
          drawKapalaProp(propCtx, 1.08, kapalaAdhered, walkPhase);
        }
      },
    });
  } else if (action === 'kashi_release') {
    drawSeamlessDevaArm(ctx, -shoulderW * 0.78, shoulderY + 14, {
      shoulderAngle: 0.42,
      elbowAngle: 0.48,
      mudra: 'open_reach',
      isRight: false,
      muscleMass: 1.12,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });
  } else {
    drawSeamlessDevaArm(ctx, -shoulderW * 0.78, shoulderY + 14, {
      shoulderAngle: 0.36,
      elbowAngle: 1.48,
      mudra: 'abhaya',
      isRight: false,
      muscleMass: 1.12,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });
  }

  // 6. Seamless Neck & Muscular Sculpted Ascetic Torso overlapping shoulder sockets smoothly
  drawNeckAndTrapeziusBridge(ctx, headY + 32, shoulderY + 4, 24, 74, skin, headPan);

  ctx.save();
  ctx.translate(0, torsoTopY);
  ctx.rotate(torsoTwist * 0.6);
  ctx.fillStyle = createSkinGradient(ctx, -shoulderW, 0, shoulderW, 215, skin);
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-30, 14, -shoulderW * 0.6, 18, -shoulderW, 32);
  ctx.bezierCurveTo(-shoulderW - 4, 78, -66, 138, -58, 206);
  ctx.lineTo(58, 206);
  ctx.bezierCurveTo(66, 138, shoulderW + 4, 78, shoulderW, 32);
  ctx.bezierCurveTo(shoulderW * 0.6, 18, 30, 14, 0, 10);
  ctx.closePath();
  ctx.fill();

  // Anatomical clavicles & sculpted pectorals
  ctx.strokeStyle = skin.highlight;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-58, 30);
  ctx.quadraticCurveTo(-24, 38, -4, 39);
  ctx.moveTo(58, 30);
  ctx.quadraticCurveTo(24, 38, 4, 39);
  ctx.stroke();

  ctx.strokeStyle = `${skin.deepShadow}66`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-54, 72);
  ctx.bezierCurveTo(-34, 88, -12, 86, -3, 76);
  ctx.moveTo(54, 72);
  ctx.bezierCurveTo(34, 88, 12, 86, 3, 76);
  ctx.stroke();

  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-shoulderW, 32);
  ctx.bezierCurveTo(-66, 138, -58, 200, -58, 204);
  ctx.moveTo(shoulderW, 32);
  ctx.bezierCurveTo(66, 138, 58, 200, 58, 204);
  ctx.stroke();

  // Sacred Tripundra ash stripes + Rudraksha Mala necklace
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-42, 74);
  ctx.quadraticCurveTo(0, 82, 42, 74);
  ctx.moveTo(-36, 86);
  ctx.quadraticCurveTo(0, 94, 36, 86);
  ctx.stroke();

  for (let b = -6; b <= 6; b++) {
    const bx = b * 7.8;
    const by = 40 + Math.cos(b * 0.22) * 26;
    ctx.fillStyle = '#7C2D12';
    ctx.beginPath();
    ctx.arc(bx, by, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3E1C00';
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }
  ctx.restore();

  // 8. Head, Layered Jata Crown, Crescent Moon, Ears & Trinetra
  ctx.save();
  ctx.translate(headPan * 5, headY);
  ctx.rotate(headTilt);

  // Ears + Gold Serpent Kundalas
  for (const eDir of [-1, 1]) {
    ctx.fillStyle = skin.base;
    ctx.beginPath();
    ctx.ellipse(eDir * 42, -2, 7.5, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(eDir * 43, 14, 6.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Sculpted tiered Jata topknot + Rudraksha chaplet band
  const bunGrad = ctx.createRadialGradient(-8, -56, 8, 0, -52, 46);
  bunGrad.addColorStop(0.0, '#1E293B');
  bunGrad.addColorStop(0.6, '#0F172A');
  bunGrad.addColorStop(1.0, '#020617');
  ctx.fillStyle = bunGrad;
  ctx.beginPath();
  ctx.ellipse(0, -54, 34, 44, 0, 0, Math.PI * 2);
  ctx.fill();

  // Layered hair strand bevel lines inside topknot
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, -54, 24, -Math.PI * 0.85, -Math.PI * 0.15);
  ctx.arc(0, -48, 28, -Math.PI * 0.8, -Math.PI * 0.2);
  ctx.stroke();

  // Rudraksha hairband tying topknot base
  ctx.fillStyle = '#7C2D12';
  for (let hb = -4; hb <= 4; hb++) {
    ctx.beginPath();
    ctx.arc(hb * 6.8, -34, 3.0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Luminous Crescent Chandra nestled neatly into Jata
  ctx.fillStyle = '#F8FAFC';
  ctx.shadowColor = '#7DD3FC';
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.arc(-20, -64, 13, 0.5, Math.PI * 1.5);
  ctx.quadraticCurveTo(-13, -58, -20, -48);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;

  // Sculpted Face Jawline
  ctx.fillStyle = createRadialSkinGradient(ctx, 0, -5, 58, -0.25, -0.25, skin);
  ctx.beginPath();
  ctx.moveTo(-38, -36);
  ctx.bezierCurveTo(-46, 0, -38, 36, -20, 56);
  ctx.bezierCurveTo(-8, 66, 8, 66, 20, 56);
  ctx.bezierCurveTo(38, 36, 46, 0, 38, -36);
  ctx.bezierCurveTo(20, -48, -20, -48, -38, -36);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Forehead Sacred White Tripundra
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.6;
  for (let t = -1; t <= 1; t++) {
    const ty = -28 + t * 5;
    ctx.beginPath();
    ctx.moveTo(-22, ty);
    ctx.quadraticCurveTo(0, ty + 2.5, 22, ty);
    ctx.stroke();
  }

  // Animated Trinetra Third Eye flame
  ctx.fillStyle = action === 'kashi_kotwal' ? '#F59E0B' : '#EF4444';
  ctx.shadowColor = '#F97316';
  ctx.shadowBlur = action === 'manifest_strike' ? 24 : 16;
  ctx.beginPath();
  ctx.ellipse(0, -28, 4.8, 10.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FEF08A';
  ctx.beginPath();
  ctx.arc(0, -28, 2.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Expressive Eyes & Eyebrows
  drawDetailedEye(ctx, -17 + headPan * 4, -7, {
    isRight: false,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 14,
    eyeHeight: 7.2,
    eyeColor: action === 'manifest_strike' ? 'amber_gold' : 'wise_charcoal',
    skin,
  });
  drawDetailedEye(ctx, 17 + headPan * 4, -7, {
    isRight: true,
    blink,
    gazeX,
    gazeY,
    eyeWidth: 14,
    eyeHeight: 7.2,
    eyeColor: action === 'manifest_strike' ? 'amber_gold' : 'wise_charcoal',
    skin,
  });

  if (action === 'manifest_strike') {
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-29, -18);
    ctx.lineTo(-9, -12);
    ctx.moveTo(9, -12);
    ctx.lineTo(29, -18);
    ctx.stroke();
  }

  drawSculptedNose(ctx, headPan * 4, -10, 15, { skin, width: 14 });
  drawSculptedMouth(ctx, headPan * 3, 31, {
    smile: action === 'kashi_kotwal' ? 0.28 : -0.18,
    determination: action === 'kashi_kotwal' ? 0.3 : 0.85,
    width: 22,
  });
  ctx.restore();

  ctx.restore();
}

/**
 * Full anatomical seated Vedic Rishi figure (replaces plain geometric cones in Beat 02 council!).
 */
export function drawVedicRishiSeated(ctx: CanvasRenderingContext2D, params: RishiSeatedParams): void {
  const { x, y, scale = 0.85, facingRight = true, gesturePhase = 0, robeColor = '#C2410C' } = params;
  const dir = facingRight ? 1 : -1;
  const wave = Math.sin(gesturePhase) * 0.14;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * scale, scale);

  // Kusha grass meditation mat
  ctx.fillStyle = '#854D0E';
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 72, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Seated cross-legged lower ochre drape
  const lowerG = ctx.createLinearGradient(-56, -34, 56, 4);
  lowerG.addColorStop(0.0, '#EA580C');
  lowerG.addColorStop(1.0, '#7C2D12');
  ctx.fillStyle = lowerG;
  ctx.beginPath();
  ctx.ellipse(0, -14, 54, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draped chest robe
  ctx.fillStyle = robeColor;
  ctx.beginPath();
  ctx.moveTo(-36, -18);
  ctx.bezierCurveTo(-34, -68, -24, -104, 0, -108);
  ctx.bezierCurveTo(28, -104, 38, -68, 34, -18);
  ctx.closePath();
  ctx.fill();

  // White Rudraksha / Cotton Janeu across shoulder
  ctx.strokeStyle = '#FEF3C7';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-18, -102);
  ctx.lineTo(24, -22);
  ctx.stroke();

  // Raised debating gesture hand facing toward center altar
  ctx.save();
  ctx.translate(22, -88);
  ctx.rotate(-0.55 + wave);
  ctx.fillStyle = '#D99B66';
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 46, 7);
  ctx.fill();
  ctx.translate(0, 44);
  ctx.rotate(-0.9 + wave * 0.8);
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 38, 6);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 42, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Ascetic Rishi head + Jata topknot + silver-white beard looking toward Yajna Kund
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.ellipse(-4, -148, 16, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#D99B66';
  ctx.beginPath();
  ctx.ellipse(4, -126, 20, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rishi sweeping silver beard
  ctx.fillStyle = '#F1F5F9';
  ctx.beginPath();
  ctx.moveTo(4, -108);
  ctx.quadraticCurveTo(26, -88, 10, -56);
  ctx.quadraticCurveTo(-8, -74, -4, -106);
  ctx.closePath();
  ctx.fill();

  // Serene focused eye & forehead tilak
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(13, -129, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(10, -138, 8, 2);

  ctx.restore();
}

/**
 * Renders Bhairava's faithful Sacred Black Dog Vahana (Shvan) alert beside Kashi Kotwal (Beat 07).
 */
export function drawSacredShvan(ctx: CanvasRenderingContext2D, params: SacredShvanParams): void {
  const { x, y, scale = 1.0, timeSeed = 0, lookUp = 0.25 } = params;
  const tailWag = Math.sin(timeSeed * 6.5) * 0.22;
  const earPerk = Math.sin(timeSeed * 2.5) * 0.05;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Subtle floor shadow
  ctx.fillStyle = 'rgba(2, 6, 15, 0.55)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 62, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  const coatG = ctx.createLinearGradient(-45, -145, 50, 0);
  coatG.addColorStop(0.0, '#1E293B');
  coatG.addColorStop(0.55, '#0F172A');
  coatG.addColorStop(1.0, '#020617');

  // Wagging curled tail
  ctx.save();
  ctx.translate(-34, -30);
  ctx.rotate(-0.4 + tailWag);
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-28, -18, -32, -52);
  ctx.stroke();
  ctx.restore();

  // Seated haunch & chest silhouette
  ctx.fillStyle = coatG;
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-36, -6);
  ctx.bezierCurveTo(-48, -42, -26, -78, 4, -92);
  ctx.bezierCurveTo(22, -98, 34, -84, 34, -52);
  ctx.lineTo(36, -4);
  ctx.lineTo(22, -4);
  ctx.lineTo(22, -38);
  ctx.bezierCurveTo(4, -22, -8, -4, -36, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gold & Silver Guardian Temple Collar + Small Ghungroo Bell
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(10, -88);
  ctx.lineTo(36, -78);
  ctx.stroke();
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.beginPath();
  ctx.arc(33, -72, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Alert sculpted head looking dutifully up toward Kashi Kotwal Bhairava
  ctx.save();
  ctx.translate(22, -104);
  ctx.rotate(-lookUp);

  // Pointed alert ears
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.moveTo(-8, -14);
  ctx.lineTo(-14, -44 + earPerk * 12);
  ctx.lineTo(2, -18);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(4, -14);
  ctx.lineTo(4, -42 - earPerk * 10);
  ctx.lineTo(14, -14);
  ctx.closePath();
  ctx.fill();

  // Snout + cranium
  ctx.fillStyle = coatG;
  ctx.beginPath();
  ctx.ellipse(2, -6, 18, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(10, -10);
  ctx.lineTo(34, -4);
  ctx.quadraticCurveTo(36, 4, 28, 7);
  ctx.lineTo(8, 8);
  ctx.closePath();
  ctx.fill();

  // Loyal gleaming amber eye
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.arc(14, -9, 3.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.arc(14.5, -9, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

/**
 * Upgraded Brahmahatya spectre: hooded menacing crimson-violet phantom with 9 billowing tendrils
 * and shard dissolution upon striking Kashi's sacred threshold barrier.
 */
export function drawBrahmahatyaShadow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  timeSeed: number,
  dissolve: number = 0.0
): void {
  if (dissolve >= 0.99) return;
  ctx.save();
  ctx.translate(x, y);
  const lunge = Math.sin(timeSeed * 3.8) * 14 * (1 - dissolve);
  ctx.translate(lunge, 0);
  ctx.globalAlpha = Math.max(0, (1 - dissolve) * 0.94);

  // Backlit eerie violet-crimson aura
  const halo = ctx.createRadialGradient(-25, -45, 18, -25, -45, 225);
  halo.addColorStop(0.0, 'rgba(220, 38, 38, 0.48)');
  halo.addColorStop(0.5, 'rgba(107, 33, 168, 0.36)');
  halo.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(-25, -45, 225, 0, Math.PI * 2);
  ctx.fill();

  // Pointed menacing spectral hood silhouette
  ctx.fillStyle = '#1E0826';
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.65)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(0, -152);
  ctx.bezierCurveTo(42, -120, 48, -68, 28, -32);
  ctx.lineTo(-34, -22);
  ctx.bezierCurveTo(-56, -72, -38, -126, 0, -152);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 9 sinuous shadow & crimson shroud plumes billowing behind
  for (let r = 0; r < 9; r++) {
    const wave = Math.sin(timeSeed * 5.2 + r * 0.95) * 34;
    const grad = ctx.createLinearGradient(40, -135, -200, 145);
    grad.addColorStop(0.0, 'rgba(239, 68, 68, 0.88)');
    grad.addColorStop(0.42, 'rgba(126, 34, 206, 0.72)');
    grad.addColorStop(1.0, 'rgba(15, 23, 42, 0.04)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 20 - r * 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -130 + r * 22);
    ctx.bezierCurveTo(
      -52 + wave,
      -45 + r * 18,
      -135 - wave,
      45 + r * 18,
      -215 - dissolve * 110,
      125 + wave
    );
    ctx.stroke();
  }

  // Reeling golden scatter sparks when dissolving at Kashi gate
  if (dissolve > 0.1) {
    ctx.fillStyle = '#FEF08A';
    for (let s = 0; s < 14; s++) {
      const sx = (s * 31 - 80) + Math.sin(timeSeed * 12 + s) * 28 + dissolve * 60;
      const sy = -130 + s * 18 - dissolve * 75;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2 * (1 - dissolve), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Fierce ember eyes glowing inside dark hood
  ctx.fillStyle = '#FEF08A';
  ctx.shadowColor = '#EF4444';
  ctx.shadowBlur = 24;
  ctx.beginPath();
  ctx.ellipse(-14, -92, 9.5, 4.4, -0.24, 0, Math.PI * 2);
  ctx.ellipse(15, -92, 9.5, 4.4, 0.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
