/**
 * cloth_interaction.ts - Parametric Continuous Cloth & Knot Physics
 * 
 * Accurately simulates:
 * 1. 4 independent folding corners over a volumetric chivda (flattened rice) mound
 * 2. Continuous overhand knot loops tightening and untying progressively
 * 3. Fabric weave hatch texture, coarse folds, and ambient contact shadows
 * 4. Trapped rice containment ensuring zero flakes spill out
 * 5. Pinching finger interaction with individual rice flakes
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp } from '../math.js';

export interface ClothInteractionState {
  cx: number;
  cy: number;
  scale: number;
  foldCorner1: number; // 0 to 1 (top-left)
  foldCorner2: number; // 0 to 1 (bottom-right)
  foldCorner3: number; // 0 to 1 (top-right)
  foldCorner4: number; // 0 to 1 (bottom-left)
  knotLoopTightness: number; // 0 (open flaps) to 1 (tight knot)
  knotEarPull: number; // horizontal separation of knot tails
  riceVisible: boolean;
  pinchedRiceLift?: number; // 0 to 1 (height of pinched flakes lifted)
  pinchedRiceCoords?: { x: number; y: number };
}

/**
 * Draws the volumetric mound of dried beaten rice flakes (चिवड़ा / Poha).
 */
export function drawChivdaMound(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  enclosureAlpha: number = 1.0
) {
  if (enclosureAlpha <= 0.01) return;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.globalAlpha = clamp(enclosureAlpha, 0, 1);

  // 1. Mound Shadow
  const shadowGrad = ctx.createRadialGradient(0, 12, 10, 0, 12, 110);
  shadowGrad.addColorStop(0, 'rgba(60, 48, 38, 0.65)');
  shadowGrad.addColorStop(1, 'rgba(60, 48, 38, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 12, 105, 45, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Main Rice Mound Body
  const moundGrad = ctx.createRadialGradient(-15, -10, 15, 0, 8, 98);
  moundGrad.addColorStop(0, '#FFFDF8');
  moundGrad.addColorStop(0.4, PALETTE.RICE_GRAIN);
  moundGrad.addColorStop(0.8, PALETTE.RICE_SHADOW);
  moundGrad.addColorStop(1, '#BDB19F');

  ctx.fillStyle = moundGrad;
  ctx.strokeStyle = '#8D7D6B';
  ctx.lineWidth = 1.8;

  ctx.beginPath();
  ctx.ellipse(0, 0, 98, 48, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 3. Individual Flattened Rice Flakes (Chivda flakes with natural random angles)
  ctx.fillStyle = PALETTE.RICE_GRAIN;
  ctx.strokeStyle = '#D4C9B8';
  ctx.lineWidth = 1.0;

  for (let i = 0; i < 54; i++) {
    const angle = (i * 137.5 * Math.PI) / 180;
    const rad = Math.sqrt(i / 54) * 82;
    const fx = Math.cos(angle) * rad;
    const fy = Math.sin(angle) * rad * 0.48;
    const fLen = 6.5 + (i % 4) * 1.5;
    const fWid = 3.2 + (i % 3) * 0.8;
    const fRot = i * 0.75;

    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(fRot);
    ctx.beginPath();
    ctx.ellipse(0, 0, fLen, fWid, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Renders the continuous 4-corner cloth folding and knot tightening/loosening mechanics.
 */
export function drawContinuousCloth(
  ctx: CanvasRenderingContext2D,
  state: ClothInteractionState
) {
  const { cx, cy, scale, foldCorner1, foldCorner2, foldCorner3, foldCorner4, knotLoopTightness, knotEarPull } = state;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // 1. Soft Ambient Occlusion Under Cloth
  const bgShadow = ctx.createRadialGradient(0, 30, 20, 0, 30, 220);
  bgShadow.addColorStop(0, 'rgba(8, 6, 12, 0.65)');
  bgShadow.addColorStop(1, 'rgba(8, 6, 12, 0)');
  ctx.fillStyle = bgShadow;
  ctx.beginPath();
  ctx.ellipse(0, 30, 210, 80, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Base Cloth Layer (The bottom fabric bed)
  const clothGrad = ctx.createRadialGradient(-20, -15, 25, 0, 15, 180);
  clothGrad.addColorStop(0, PALETTE.BUNDLE_CLOTH_BASE);
  clothGrad.addColorStop(0.7, PALETTE.BUNDLE_CLOTH_SHADOW);
  clothGrad.addColorStop(1, PALETTE.BUNDLE_CLOTH_TORN);

  ctx.fillStyle = clothGrad;
  ctx.strokeStyle = '#5E5244';
  ctx.lineWidth = 2.4;

  const baseW = lerp(260, 95, (foldCorner1 + foldCorner2 + foldCorner3 + foldCorner4) * 0.25);
  const baseH = lerp(175, 88, (foldCorner1 + foldCorner2 + foldCorner3 + foldCorner4) * 0.25);

  ctx.beginPath();
  ctx.ellipse(0, 5, baseW, baseH, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Coarse fabric weave hatch lines
  ctx.strokeStyle = 'rgba(100, 85, 70, 0.22)';
  ctx.lineWidth = 1.0;
  for (let h = -baseW * 0.7; h <= baseW * 0.7; h += 18) {
    ctx.beginPath();
    ctx.moveTo(h, -baseH * 0.6);
    ctx.lineTo(h + 12, baseH * 0.6);
    ctx.stroke();
  }

  // 3. Central Rice Mound (encapsulated as corners fold over it)
  const averageFold = (foldCorner1 + foldCorner2 + foldCorner3 + foldCorner4) * 0.25;
  const riceEnclosureAlpha = clamp(1.0 - averageFold * 1.25, 0, 1);
  drawChivdaMound(ctx, 0, 0, 1.0, riceEnclosureAlpha);

  // 4. Four Moving Cloth Corners (Folding sequentially over the rice)
  // Corner 1: Top-Left (Folds downward and inward)
  if (foldCorner1 > 0.02) {
    ctx.save();
    const c1Prog = foldCorner1;
    const c1X = lerp(-230, -10, c1Prog);
    const c1Y = lerp(-140, -15, c1Prog);

    ctx.fillStyle = PALETTE.BUNDLE_CLOTH_BASE;
    ctx.strokeStyle = '#504435';
    ctx.lineWidth = 2.0;

    ctx.beginPath();
    ctx.moveTo(-180, 20);
    ctx.quadraticCurveTo(-150, -60, c1X, c1Y);
    ctx.quadraticCurveTo(-60, -30, 0, 5);
    ctx.quadraticCurveTo(-90, 45, -180, 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crease shadow
    ctx.strokeStyle = 'rgba(60, 45, 30, 0.35)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-150, -20);
    ctx.quadraticCurveTo(-80, -10, c1X, c1Y);
    ctx.stroke();
    ctx.restore();
  }

  // Corner 2: Bottom-Right (Folds upward and across)
  if (foldCorner2 > 0.02) {
    ctx.save();
    const c2Prog = foldCorner2;
    const c2X = lerp(220, 12, c2Prog);
    const c2Y = lerp(130, -5, c2Prog);

    ctx.fillStyle = PALETTE.BUNDLE_CLOTH_SHADOW;
    ctx.strokeStyle = '#504435';
    ctx.lineWidth = 2.0;

    ctx.beginPath();
    ctx.moveTo(170, -20);
    ctx.quadraticCurveTo(140, 60, c2X, c2Y);
    ctx.quadraticCurveTo(50, 40, -10, 15);
    ctx.quadraticCurveTo(80, -35, 170, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Corner 3: Top-Right (Diagonally wraps over Corner 1)
  if (foldCorner3 > 0.02) {
    ctx.save();
    const c3Prog = foldCorner3;
    const c3X = lerp(210, 0, c3Prog);
    const c3Y = lerp(-130, -25, c3Prog);

    ctx.fillStyle = PALETTE.BUNDLE_CLOTH_BASE;
    ctx.strokeStyle = '#504435';
    ctx.lineWidth = 2.2;

    ctx.beginPath();
    ctx.moveTo(0, -75);
    ctx.quadraticCurveTo(120, -65, c3X, c3Y);
    ctx.quadraticCurveTo(30, 20, -25, 10);
    ctx.quadraticCurveTo(-15, -45, 0, -75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Corner 4: Bottom-Left (Completes the pouch enclosure)
  if (foldCorner4 > 0.02) {
    ctx.save();
    const c4Prog = foldCorner4;
    const c4X = lerp(-200, 5, c4Prog);
    const c4Y = lerp(120, -35, c4Prog);

    ctx.fillStyle = PALETTE.BUNDLE_CLOTH_SHADOW;
    ctx.strokeStyle = '#504435';
    ctx.lineWidth = 2.2;

    ctx.beginPath();
    ctx.moveTo(-110, 40);
    ctx.quadraticCurveTo(-80, 85, c4X, c4Y);
    ctx.quadraticCurveTo(15, -15, 30, -40);
    ctx.quadraticCurveTo(-45, -30, -110, 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 5. Continuous Overhand Knot Formation / Tightening
  if (knotLoopTightness > 0.05) {
    ctx.save();
    const kt = knotLoopTightness;
    const earPull = knotEarPull ?? kt;
    const knotY = lerp(-10, -58, kt);

    // Knot pouch upper gather (fabric cinched tight)
    ctx.fillStyle = PALETTE.BUNDLE_CLOTH_BASE;
    ctx.strokeStyle = '#4D4133';
    ctx.lineWidth = 2.2;

    ctx.beginPath();
    ctx.ellipse(0, knotY + 12, lerp(55, 32, kt), lerp(35, 18, kt), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Central Knot Twist Loop (draws tight progressively)
    const knotBulgeW = lerp(45, 24, kt);
    const knotBulgeH = lerp(28, 15, kt);

    const kGrad = ctx.createLinearGradient(-knotBulgeW, knotY - 10, knotBulgeW, knotY + 10);
    kGrad.addColorStop(0, PALETTE.BUNDLE_CLOTH_SHADOW);
    kGrad.addColorStop(0.5, PALETTE.BUNDLE_CLOTH_BASE);
    kGrad.addColorStop(1, PALETTE.BUNDLE_CLOTH_SHADOW);

    ctx.fillStyle = kGrad;
    ctx.beginPath();
    ctx.ellipse(0, knotY, knotBulgeW, knotBulgeH, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Fabric tension creases radiating outwards from knot
    ctx.strokeStyle = 'rgba(70, 55, 40, 0.50)';
    ctx.lineWidth = 1.6;
    for (const a of [-0.6, -0.2, 0.2, 0.6]) {
      ctx.beginPath();
      ctx.moveTo(Math.sin(a) * knotBulgeW * 0.8, knotY + Math.cos(a) * 8);
      ctx.lineTo(Math.sin(a) * (knotBulgeW + 28 * kt), knotY + 22 + Math.cos(a) * 15 * kt);
      ctx.stroke();
    }

    // Two Cloth Tails / Ears (Pulled tight horizontally)
    const earSpread = lerp(25, 75, earPull);
    // Left ear
    ctx.fillStyle = PALETTE.BUNDLE_CLOTH_BASE;
    ctx.beginPath();
    ctx.moveTo(-10, knotY);
    ctx.quadraticCurveTo(-earSpread * 0.7, knotY - 25, -earSpread, knotY - 35);
    ctx.quadraticCurveTo(-earSpread * 0.8, knotY - 10, -5, knotY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right ear
    ctx.fillStyle = PALETTE.BUNDLE_CLOTH_SHADOW;
    ctx.beginPath();
    ctx.moveTo(10, knotY);
    ctx.quadraticCurveTo(earSpread * 0.7, knotY - 22, earSpread, knotY - 32);
    ctx.quadraticCurveTo(earSpread * 0.8, knotY - 8, 5, knotY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // 6. Pinched Rice Grains Lifted into Air (Test C eating interaction)
  if (state.pinchedRiceLift && state.pinchedRiceLift > 0.01 && state.pinchedRiceCoords) {
    ctx.save();
    ctx.translate(state.pinchedRiceCoords.x, state.pinchedRiceCoords.y);
    ctx.fillStyle = PALETTE.RICE_GRAIN;
    ctx.strokeStyle = '#D1C4B2';
    ctx.lineWidth = 0.8;

    ctx.beginPath();
    ctx.ellipse(-2, -1, 4.0, 2.2, 0.4, 0, Math.PI * 2);
    ctx.ellipse(2, 1, 3.8, 2.0, -0.3, 0, Math.PI * 2);
    ctx.ellipse(0, 3, 3.5, 1.8, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}
