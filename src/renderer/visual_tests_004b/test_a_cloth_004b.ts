/**
 * test_a_cloth_004b.ts - Milestone 004b Cloth Interaction & Tying (4.0s @ 30 FPS = 120 Frames)
 * 
 * Progressive Action:
 * - 0.0s - 0.8s: Flat cloth on mat with centered rice mound; hands poised.
 * - 0.8s - 1.6s: Left fingers grasp Corner 1 and fold it diagonally over rice.
 * - 1.6s - 2.4s: Right fingers grasp Corner 2 and fold across; Corners 3 & 4 gather. Rice fully covered!
 * - 2.4s - 3.2s: Hands wrap cloth tails into an overhand knot loop.
 * - 3.2s - 3.7s: Hands pull tails outward; knot tightens firmly with creases.
 * - 3.7s - 4.0s: Right hand lifts the tied bundle 100px up off mat; bundle holds form; zero rice escapes.
 */

import { clamp, lerp, smootherstep } from '../math.js';
import { drawArtHand, drawArtRiceMound } from './art_primitives.js';

export function renderTestA004bFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  totalFrames: number,
  fps: number,
  timeSec: number
) {
  const t = timeSec;

  // Background: Warm rustic domestic floor/mat
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#1E1410');
  bgGrad.addColorStop(0.5, '#2D1B13');
  bgGrad.addColorStop(1, '#1A0E0A');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Woven Bamboo Mat in Perspective
  const matY = 960;
  ctx.save();
  ctx.fillStyle = '#4A3323';
  ctx.beginPath();
  ctx.moveTo(120, matY + 360);
  ctx.lineTo(240, matY - 240);
  ctx.lineTo(840, matY - 240);
  ctx.lineTo(960, matY + 360);
  ctx.closePath();
  ctx.fill();

  // Mat weave pattern
  ctx.strokeStyle = 'rgba(20, 10, 5, 0.35)';
  ctx.lineWidth = 1.2;
  for (let y = matY - 220; y < matY + 340; y += 22) {
    ctx.beginPath();
    ctx.moveTo(150, y);
    ctx.lineTo(930, y);
    ctx.stroke();
  }
  ctx.restore();

  const cx = 540;
  const cy = 1000;
  const clothSize = 220;

  // Timeline Progressions
  const pReach = smootherstep(0.0, 0.8, t);
  const pFold1 = smootherstep(0.8, 1.6, t);
  const pFold2 = smootherstep(1.6, 2.4, t);
  const pLoop  = smootherstep(2.4, 3.2, t);
  const pTight = smootherstep(3.2, 3.7, t);
  const pLift  = smootherstep(3.7, 4.0, t);

  // Vertical bundle lift
  const bundleLiftY = pLift * 110;
  const curBundleY = cy - bundleLiftY;

  // Ground shadow
  const shadowAlpha = lerp(0.4, 0.18, pLift);
  const shadowScale = lerp(1.0, 0.75, pLift);
  ctx.fillStyle = `rgba(20, 10, 5, ${shadowAlpha})`;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 40, 75 * shadowScale, 25 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  if (pLoop < 0.1) {
    // Stage 1: Flat cloth folding over rice
    drawFoldingClothProcess(ctx, cx, cy, clothSize, pFold1, pFold2);

    // Rice mound is visible only until Corner 2 folds over it
    if (pFold2 < 0.85) {
      const riceAlpha = 1.0 - pFold2 * 1.1;
      ctx.save();
      ctx.globalAlpha = clamp(riceAlpha, 0, 1);
      drawArtRiceMound(ctx, cx, cy, 50);
      ctx.restore();
    }

    // Susheela's Hands folding
    const leftHandX = lerp(cx - 260, cx - 60, pFold1);
    const leftHandY = lerp(cy + 30, cy - 20, pFold1);
    drawArtHand(ctx, leftHandX, leftHandY, 1.15, lerp(0.3, 0.2, pFold1), {
      side: 'left',
      pose: pReach > 0.5 ? 'grip' : 'open',
      skinColor: '#CF9B72',
      shadowColor: '#8C5A37'
    });

    const rightHandX = lerp(cx + 260, cx + 90, pFold2);
    const rightHandY = lerp(cy + 30, cy + 40, pFold2);
    drawArtHand(ctx, rightHandX, rightHandY, 1.15, lerp(-0.3, -0.4, pFold2), {
      side: 'right',
      pose: pFold1 > 0.5 ? 'grip' : 'open',
      skinColor: '#CF9B72',
      shadowColor: '#8C5A37'
    });

  } else {
    // Stage 2: Corners gathered into overhand knot, tightening and lifting!
    drawGatheredAndKnottingCloth(ctx, cx, curBundleY, pTight);

    if (pLift < 0.2) {
      // Both hands pulling tails outward to cinch knot
      const pullDist = pTight * 45;
      drawArtHand(ctx, cx - 80 - pullDist, curBundleY - 80, 1.15, 0.45, {
        side: 'left',
        pose: 'grip',
        skinColor: '#CF9B72',
        shadowColor: '#8C5A37'
      });
      drawArtHand(ctx, cx + 75 + pullDist, curBundleY - 70, 1.15, -0.5, {
        side: 'right',
        pose: 'grip',
        skinColor: '#CF9B72',
        shadowColor: '#8C5A37'
      });
    } else {
      // Right hand lifting bundle up by its knot!
      drawArtHand(ctx, cx, curBundleY - 95, 1.15, 0.05, {
        side: 'right',
        pose: 'lift',
        skinColor: '#CF9B72',
        shadowColor: '#8C5A37'
      });
      // Left hand resting gracefully beside it
      drawArtHand(ctx, cx - 180, cy + 20, 1.15, 0.2, {
        side: 'left',
        pose: 'open',
        skinColor: '#CF9B72',
        shadowColor: '#8C5A37'
      });
    }
  }

  // Safe-Zone Subtitle Banner
  ctx.save();
  ctx.font = '600 36px "Segoe UI", "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5C542';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
  ctx.shadowBlur = 10;
  ctx.fillText('कपड़े में बाँध दिया।', w * 0.5, h * 0.88);
  ctx.restore();
}

function drawFoldingClothProcess(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number,
  pFold1: number,
  pFold2: number
) {
  ctx.save();
  // Bottom flat cloth
  const cGrad = ctx.createLinearGradient(cx - s, cy - s, cx + s, cy + s);
  cGrad.addColorStop(0, '#FFFFFF');
  cGrad.addColorStop(0.5, '#F5EDE0');
  cGrad.addColorStop(1, '#D8C7B0');

  ctx.fillStyle = cGrad;
  ctx.strokeStyle = '#B39E82';
  ctx.lineWidth = 1.4;

  ctx.beginPath();
  ctx.moveTo(cx, cy - s * 0.7);
  ctx.lineTo(cx + s * 1.05, cy);
  ctx.lineTo(cx, cy + s * 0.7);
  ctx.lineTo(cx - s * 1.05, cy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Corner 1 fold (top-left moving diagonally to center-right)
  if (pFold1 > 0.02) {
    const tipX = lerp(cx - s * 1.05, cx + 30, pFold1);
    const tipY = lerp(cy, cy + 40, pFold1);
    ctx.fillStyle = '#EBE0D0';
    ctx.beginPath();
    ctx.moveTo(cx - s * 1.05, cy);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(cx, cy - s * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Corner 2 fold (bottom-right moving diagonally across to top-left)
  if (pFold2 > 0.02) {
    const tipX = lerp(cx + s * 1.05, cx - 40, pFold2);
    const tipY = lerp(cy, cy - 30, pFold2);
    ctx.fillStyle = '#F2E8DC';
    ctx.beginPath();
    ctx.moveTo(cx + s * 1.05, cy);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(cx, cy + s * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawGatheredAndKnottingCloth(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  pTight: number
) {
  ctx.save();
  // Spherical gathered cotton pouch
  const bGrad = ctx.createRadialGradient(cx - 18, cy - 12, 10, cx, cy, 75);
  bGrad.addColorStop(0, '#FFFFFF');
  bGrad.addColorStop(0.65, '#E5D8C3');
  bGrad.addColorStop(1, '#BBA88E');

  ctx.fillStyle = bGrad;
  ctx.strokeStyle = '#99846A';
  ctx.lineWidth = 1.6;

  // Gathering shape
  ctx.beginPath();
  ctx.moveTo(cx - 68, cy + 10);
  ctx.quadraticCurveTo(cx - 72, cy + 50, cx, cy + 55);
  ctx.quadraticCurveTo(cx + 72, cy + 50, cx + 68, cy + 10);
  ctx.quadraticCurveTo(cx + 50, cy - 35, cx + 18, cy - 45);
  ctx.lineTo(cx - 18, cy - 45);
  ctx.quadraticCurveTo(cx - 50, cy - 35, cx - 68, cy + 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gathering tension creases
  ctx.strokeStyle = 'rgba(100, 75, 55, 0.35)';
  ctx.lineWidth = 1.3;
  for (let r = -40; r <= 40; r += 16) {
    ctx.beginPath();
    ctx.moveTo(cx + r, cy - 10);
    ctx.quadraticCurveTo(cx + r * 0.5, cy - 35, cx + r * 0.25, cy - 45);
    ctx.stroke();
  }

  // Knot Core & Ears
  const knotSize = lerp(24, 16, pTight); // Contracts as it tightens!
  ctx.fillStyle = '#F2E9DD';
  ctx.strokeStyle = '#8B745A';
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(cx, cy - 50, knotSize, knotSize * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tied ears
  const earSpread = lerp(35, 26, pTight);
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy - 54);
  ctx.quadraticCurveTo(cx - earSpread, cy - 80, cx - 22, cy - 88);
  ctx.quadraticCurveTo(cx - 8, cy - 80, cx - 4, cy - 56);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx + 4, cy - 56);
  ctx.quadraticCurveTo(cx + 15, cy - 84, cx + earSpread, cy - 82);
  ctx.quadraticCurveTo(cx + earSpread, cy - 70, cx + 12, cy - 54);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}
