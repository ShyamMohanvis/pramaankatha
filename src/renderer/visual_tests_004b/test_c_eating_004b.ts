/**
 * test_c_eating_004b.ts - Milestone 004b Gift Opening & Eating (4.0s @ 30 FPS = 120 Frames)
 * 
 * Staging: Medium close-up of Krishna and Sudama.
 * 
 * Choreography:
 * - 0.0s - 0.8s: Sudama presents small tied bundle; Krishna receives it into his palms.
 * - 0.8s - 1.6s: Krishna holds bundle resting in left palm; right hand pinches knot tail.
 * - 1.6s - 2.4s: Right fingers pull knot open; cloth flaps unfurl across palm, exposing rice!
 * - 2.4s - 3.2s: Krishna's 3-finger pinch lifts 3-4 rice flakes in a parabolic arc to lips.
 * - 3.2s - 4.0s: Flakes enter lips; hand withdraws to chest (leaving mouth unblocked!);
 *                dignified chewing motion and profound divine gratitude.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp, smootherstep } from '../math.js';
import { drawArtFace, drawArtHand, drawArtRiceMound } from './art_primitives.js';

export function renderTestC004bFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  totalFrames: number,
  fps: number,
  timeSec: number
) {
  const t = timeSec;

  // Background: Royal Chamber Twilight
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#0F0B18');
  bgGrad.addColorStop(0.5, '#221530');
  bgGrad.addColorStop(1, '#160B20');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  const kx = 680;
  const sx = 360;
  const hy = 800; // Face height
  const bundleY = 1140;

  // Timeline Progressions
  const pTransfer = smootherstep(0.0, 0.8, t);
  const pUntie    = smootherstep(0.8, 1.6, t);
  const pUnfurl   = smootherstep(1.6, 2.4, t);
  const pPinchArc = smootherstep(2.4, 3.2, t);
  const pChew     = smootherstep(3.2, 4.0, t);

  // Sudama on left
  drawArtFace(ctx, sx, hy, {
    char: 'sudama',
    expr: pChew > 0.5 ? 'gratitude_tear' : 'warm_smile',
    scale: 1.25
  });

  // Krishna on right
  const isChewing = pChew > 0.2;
  const mouthState = pPinchArc > 0.8 && pChew < 0.2 ? 0.35 : (isChewing ? 0.05 : 0);
  drawArtFace(ctx, kx, hy, {
    char: 'krishna',
    expr: pChew > 0.3 ? 'loving_bliss' : 'warm_smile',
    chewing: isChewing ? 0.85 : 0,
    mouthOpen: mouthState,
    gazeX: -0.4,
    gazeY: pPinchArc > 0.7 ? -0.2 : 0.35,
    scale: 1.3
  });

  // Prop Staging: Tied Bundle vs Open Cloth with Rice
  if (pUnfurl < 0.7) {
    // Tied Bundle (Same geometry as Test A!)
    const bX = lerp(520, 550, pTransfer);
    drawCompletedTiedBundle(ctx, bX, bundleY);

    if (pTransfer < 0.9) {
      // Sudama palms supporting
      drawArtHand(ctx, 470, bundleY + 20, 1.15, 0.3, { side: 'right', pose: 'cup', skinColor: PALETTE.SUDAMA_SKIN_BASE });
    }
    // Krishna left palm underneath
    drawArtHand(ctx, 550, bundleY + 45, 1.25, -0.1, { side: 'left', pose: 'cup', skinColor: PALETTE.KRISHNA_SKIN_BASE });

    if (pUntie > 0.1) {
      // Right fingers pinching knot tail to untie
      const pinchX = lerp(620, 570, pUntie);
      const pinchY = lerp(bundleY - 20, bundleY - 50, pUntie);
      drawArtHand(ctx, pinchX, pinchY, 1.2, -0.4, { side: 'right', pose: 'pinch', skinColor: PALETTE.KRISHNA_SKIN_BASE });
    }

  } else {
    // Open Cloth with Rice Resting on Krishna's Palm
    drawOpenClothWithRice(ctx, 530, bundleY, pUnfurl);
    // Left hand holding cloth
    drawArtHand(ctx, 500, bundleY + 50, 1.25, 0.1, { side: 'left', pose: 'cup', skinColor: PALETTE.KRISHNA_SKIN_BASE });

    if (pPinchArc < 0.98) {
      // Hand Pinching Rice traveling in parabolic arc to lips
      // Arc: from (560, 1100) -> peak (620, 900) -> mouth (665, 825)
      const tA = pPinchArc;
      const hx = (1 - tA) * (1 - tA) * 560 + 2 * (1 - tA) * tA * 620 + tA * tA * 665;
      const hyArc = (1 - tA) * (1 - tA) * 1100 + 2 * (1 - tA) * tA * 890 + tA * tA * 825;
      const rotArc = lerp(-0.2, -0.75, tA);

      drawArtHand(ctx, hx, hyArc, 1.25, rotArc, {
        side: 'right',
        pose: 'pinch',
        skinColor: PALETTE.KRISHNA_SKIN_BASE,
        hasRice: true
      });

    } else {
      // Flakes entered mouth! Hand withdraws downward to chest level (X=680, Y=1040),
      // COMPLETELY UNBLOCKING LIPS AND CHIN!
      const wD = pChew;
      const hx = lerp(665, 680, wD);
      const hyW = lerp(825, 1040, wD);
      const rotW = lerp(-0.75, -0.1, wD);

      drawArtHand(ctx, hx, hyW, 1.25, rotW, {
        side: 'right',
        pose: 'open',
        skinColor: PALETTE.KRISHNA_SKIN_BASE,
        hasRice: false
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
  ctx.fillText('प्रेम से चिवड़ा खाया।', w * 0.5, h * 0.88);
  ctx.restore();
}

function drawCompletedTiedBundle(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  const bGrad = ctx.createRadialGradient(cx - 18, cy - 12, 10, cx, cy, 75);
  bGrad.addColorStop(0, '#FFFFFF');
  bGrad.addColorStop(0.65, '#E5D8C3');
  bGrad.addColorStop(1, '#BBA88E');

  ctx.fillStyle = bGrad;
  ctx.strokeStyle = '#99846A';
  ctx.lineWidth = 1.6;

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

  // Knot Core & Ears
  ctx.fillStyle = '#F2E9DD';
  ctx.strokeStyle = '#8B745A';
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(cx, cy - 50, 16, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - 10, cy - 54);
  ctx.quadraticCurveTo(cx - 32, cy - 78, cx - 20, cy - 86);
  ctx.quadraticCurveTo(cx - 6, cy - 78, cx - 4, cy - 56);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx + 4, cy - 56);
  ctx.quadraticCurveTo(cx + 15, cy - 82, cx + 30, cy - 80);
  ctx.quadraticCurveTo(cx + 32, cy - 68, cx + 12, cy - 54);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawOpenClothWithRice(ctx: CanvasRenderingContext2D, cx: number, cy: number, pUnfurl: number) {
  ctx.save();
  ctx.fillStyle = '#F5EDE0';
  ctx.strokeStyle = '#B39E82';
  ctx.lineWidth = 1.3;

  const spread = lerp(45, 80, pUnfurl);
  ctx.beginPath();
  ctx.moveTo(cx - spread, cy);
  ctx.quadraticCurveTo(cx - spread - 10, cy - 35, cx - 35, cy - 40);
  ctx.quadraticCurveTo(cx, cy - 50, cx + 45, cy - 35);
  ctx.quadraticCurveTo(cx + spread + 10, cy, cx + spread - 15, cy + 30);
  ctx.quadraticCurveTo(cx, cy + 45, cx - spread + 15, cy + 30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  drawArtRiceMound(ctx, cx, cy - 5, 38);
  ctx.restore();
}
