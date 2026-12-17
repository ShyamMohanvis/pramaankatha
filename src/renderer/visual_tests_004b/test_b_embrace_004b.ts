/**
 * test_b_embrace_004b.ts - Milestone 004b Krishna & Sudama Emotional Embrace (5.0s @ 30 FPS = 150 Frames)
 * 
 * Staging: Medium two-shot framing in royal Dwarka palace hall.
 * 
 * Choreography:
 * - 0.0s - 1.0s: Recognition: Krishna turns, eyes light up, loving smile, arms begin opening.
 * - 1.0s - 2.2s: Grounded approach: Both close distance with natural footwork.
 * - 2.2s - 3.0s: Arms wrap around shoulders and back; torsos close in.
 * - 3.0s - 4.2s: TRUE UNMISTAKABLE CHEST-TO-CHEST HUG:
 *                Krishna's far arm around Sudama's back, near hand flat on Sudama's upper back.
 *                Sudama's head rests against Krishna's shoulder; Sudama's arms around Krishna's ribs.
 *                Both eyes closed in pure affection and relief.
 * - 4.2s - 5.0s: Gentle natural separation; hands resting warmly on shoulders; joyful smiles.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp, smootherstep } from '../math.js';
import { drawArtFace, drawArtHand } from './art_primitives.js';

export function renderTestB004bFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  totalFrames: number,
  fps: number,
  timeSec: number
) {
  const t = timeSec;

  // Background: Royal Dwarka Palace Interior
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#0A0814');
  bgGrad.addColorStop(0.4, '#1C152B');
  bgGrad.addColorStop(0.85, '#2D1B36');
  bgGrad.addColorStop(1, '#1A0E1F');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Background Pillars
  ctx.fillStyle = '#221630';
  ctx.strokeStyle = '#482D60';
  ctx.lineWidth = 2.0;
  ctx.fillRect(100, 200, 90, h - 200);
  ctx.fillRect(890, 200, 90, h - 200);

  // Golden Torch Auras
  for (const tx of [145, 935]) {
    const tGrad = ctx.createRadialGradient(tx, 450, 10, tx, 450, 180);
    tGrad.addColorStop(0, 'rgba(255, 200, 80, 0.45)');
    tGrad.addColorStop(1, 'rgba(255, 120, 20, 0)');
    ctx.fillStyle = tGrad;
    ctx.beginPath();
    ctx.arc(tx, 450, 180, 0, Math.PI * 2);
    ctx.fill();
  }

  const groundY = 1500;

  // Timeline Progressions
  const pApproach = smootherstep(1.0, 2.2, t);
  const pHug      = smootherstep(2.2, 3.0, t);
  const pHold     = clamp((t - 3.0) / 1.2, 0, 1);
  const pSeparate = smootherstep(4.2, 5.0, t);

  if (pHug < 0.85) {
    // Approach & First Contact Phase
    const sudamaX = lerp(360, 480, pApproach);
    const krishnaX = lerp(720, 600, pApproach);

    // Sudama on left
    drawMediumSudama(ctx, sudamaX, groundY, {
      expr: pApproach > 0.5 ? 'warm_smile' : 'recognize',
      armPose: pApproach > 0.5 ? 'reach_out' : 'hold_staff',
      headTilt: lerp(0.02, 0.1, pApproach)
    });

    // Krishna on right
    drawMediumKrishna(ctx, krishnaX, groundY, {
      expr: pApproach > 0.5 ? 'warm_smile' : 'recognize',
      armPose: 'reach_out',
      headTilt: lerp(-0.02, -0.08, pApproach)
    });

  } else if (pSeparate < 0.1) {
    // Climax Phase: Full Chest-to-Chest Genuine Embrace!
    renderTrueFullEmbrace(ctx, 540, groundY);

  } else {
    // Separation Phase: Easing back an arm's length; hands warmly on shoulders
    const sudamaX = lerp(480, 420, pSeparate);
    const krishnaX = lerp(600, 660, pSeparate);

    drawMediumSudama(ctx, sudamaX, groundY, {
      expr: 'gratitude_tear',
      armPose: 'on_krishna_shoulder',
      headTilt: lerp(0.12, -0.05, pSeparate)
    });

    drawMediumKrishna(ctx, krishnaX, groundY, {
      expr: 'warm_smile',
      armPose: 'on_sudama_shoulder',
      headTilt: lerp(-0.1, 0.05, pSeparate)
    });
  }

  // Safe-Zone Subtitle Banner
  ctx.save();
  ctx.font = '600 36px "Segoe UI", "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5C542';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
  ctx.shadowBlur = 10;
  ctx.fillText('आसन छोड़कर गले लगा लिया।', w * 0.5, h * 0.88);
  ctx.restore();
}

function drawMediumKrishna(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: { expr?: any; armPose?: string; headTilt?: number }
) {
  ctx.save();
  ctx.translate(x, y);

  // Regal Torso (Pitambara yellow silk & jewelry)
  const tGrad = ctx.createLinearGradient(-45, -280, 45, 0);
  tGrad.addColorStop(0, '#FFE082');
  tGrad.addColorStop(0.5, '#FFCA28');
  tGrad.addColorStop(1, '#FF8F00');
  ctx.fillStyle = tGrad;
  ctx.strokeStyle = '#B26A00';
  ctx.lineWidth = 1.8;

  ctx.beginPath();
  ctx.moveTo(-45, -280);
  ctx.lineTo(45, -280);
  ctx.lineTo(40, -60);
  ctx.lineTo(-40, -60);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Pearl necklaces (Haras)
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, -260, 24, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Head
  drawArtFace(ctx, 0, -340, {
    char: 'krishna',
    expr: opts.expr ?? 'warm_smile',
    headTilt: opts.headTilt ?? 0,
    scale: 1.2
  });

  // Arms
  if (opts.armPose === 'reach_out') {
    drawArtHand(ctx, -60, -220, 1.2, 0.4, { side: 'right', pose: 'reach', skinColor: PALETTE.KRISHNA_SKIN_BASE });
    drawArtHand(ctx, -80, -180, 1.2, 0.6, { side: 'left', pose: 'reach', skinColor: PALETTE.KRISHNA_SKIN_BASE });
  } else if (opts.armPose === 'on_sudama_shoulder') {
    drawArtHand(ctx, -120, -260, 1.2, -0.2, { side: 'left', pose: 'hug_back', skinColor: PALETTE.KRISHNA_SKIN_BASE });
  }

  ctx.restore();
}

function drawMediumSudama(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: { expr?: any; armPose?: string; headTilt?: number }
) {
  ctx.save();
  ctx.translate(x, y);

  // Ascetic Torso & Shawl
  const skinGrad = ctx.createLinearGradient(-35, -260, 35, 0);
  skinGrad.addColorStop(0, '#E5B288');
  skinGrad.addColorStop(1, PALETTE.SUDAMA_SKIN_SHADOW);
  ctx.fillStyle = skinGrad;
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.lineWidth = 1.6;

  ctx.beginPath();
  ctx.moveTo(-35, -260);
  ctx.lineTo(35, -260);
  ctx.lineTo(30, -60);
  ctx.lineTo(-30, -60);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sacred Thread
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-25, -260);
  ctx.lineTo(25, -100);
  ctx.stroke();

  // White Uttariya Shawl
  ctx.fillStyle = '#ECE4D8';
  ctx.strokeStyle = '#A89682';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-35, -260);
  ctx.lineTo(-5, -260);
  ctx.lineTo(-20, -120);
  ctx.lineTo(-40, -140);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Head
  drawArtFace(ctx, 0, -320, {
    char: 'sudama',
    expr: opts.expr ?? 'neutral',
    headTilt: opts.headTilt ?? 0,
    scale: 1.15
  });

  // Arms
  if (opts.armPose === 'hold_staff') {
    ctx.strokeStyle = '#5D4037';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(40, -340);
    ctx.lineTo(40, 0);
    ctx.stroke();
    drawArtHand(ctx, 40, -180, 1.1, 0.1, { side: 'right', pose: 'grip', skinColor: PALETTE.SUDAMA_SKIN_BASE });
  } else if (opts.armPose === 'reach_out') {
    drawArtHand(ctx, 60, -200, 1.15, -0.4, { side: 'right', pose: 'reach', skinColor: PALETTE.SUDAMA_SKIN_BASE });
  } else if (opts.armPose === 'on_krishna_shoulder') {
    drawArtHand(ctx, 120, -250, 1.15, 0.3, { side: 'right', pose: 'hug_back', skinColor: PALETTE.SUDAMA_SKIN_BASE });
  }

  ctx.restore();
}

function renderTrueFullEmbrace(ctx: CanvasRenderingContext2D, cx: number, groundY: number) {
  ctx.save();
  ctx.translate(cx, groundY);

  // 1. LAYER 1: Krishna Far Arm wrapping behind Sudama's back
  ctx.strokeStyle = PALETTE.KRISHNA_SKIN_BASE;
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(35, -270);
  ctx.quadraticCurveTo(-20, -240, -85, -250);
  ctx.stroke();

  drawArtHand(ctx, -85, -250, 1.25, 0.3, { side: 'left', pose: 'hug_back', skinColor: PALETTE.KRISHNA_SKIN_BASE });

  // 2. LAYER 2: Sudama Torso (leaning into Krishna)
  ctx.save();
  ctx.translate(-35, 0);
  ctx.rotate(0.08);
  const sGrad = ctx.createLinearGradient(-35, -260, 35, 0);
  sGrad.addColorStop(0, '#E5B288');
  sGrad.addColorStop(1, PALETTE.SUDAMA_SKIN_SHADOW);
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.roundRect(-32, -260, 64, 200, 8);
  ctx.fill();

  ctx.fillStyle = '#E8DFD3';
  ctx.fillRect(-32, -260, 28, 140);

  // Sudama Head resting against Krishna's shoulder
  drawArtFace(ctx, -8, -310, {
    char: 'sudama',
    expr: 'gratitude_tear',
    eyeOpen: 0.05,
    headTilt: 0.18,
    scale: 1.15
  });
  ctx.restore();

  // 3. LAYER 3: Krishna Torso (pressed chest-to-chest)
  ctx.save();
  ctx.translate(35, 0);
  ctx.rotate(-0.06);
  const kGrad = ctx.createLinearGradient(-40, -280, 40, 0);
  kGrad.addColorStop(0, '#FFE082');
  kGrad.addColorStop(0.5, '#FFCA28');
  kGrad.addColorStop(1, '#FF8F00');
  ctx.fillStyle = kGrad;
  ctx.beginPath();
  ctx.roundRect(-36, -280, 72, 220, 8);
  ctx.fill();

  // Krishna Head
  drawArtFace(ctx, 12, -340, {
    char: 'krishna',
    expr: 'loving_bliss',
    eyeOpen: 0.05,
    smile: 0.4,
    headTilt: -0.15,
    scale: 1.2
  });
  ctx.restore();

  // 4. LAYER 4: Sudama's Arms wrapping around Krishna's chest/ribs
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-50, -220);
  ctx.quadraticCurveTo(0, -200, 45, -210);
  ctx.stroke();

  drawArtHand(ctx, 45, -210, 1.15, -0.4, {
    side: 'right',
    pose: 'hug_back',
    skinColor: PALETTE.SUDAMA_SKIN_BASE,
    shadowColor: PALETTE.SUDAMA_SKIN_SHADOW
  });

  // 5. LAYER 5: Krishna Near Arm wrapping over Sudama's shoulder
  ctx.strokeStyle = PALETTE.KRISHNA_SKIN_BASE;
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(50, -260);
  ctx.quadraticCurveTo(0, -285, -60, -245);
  ctx.stroke();

  ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
  ctx.fillRect(10, -285, 16, 20);

  // 6. LAYER 6: Krishna Near Hand resting flat on Sudama's upper back/scapula
  drawArtHand(ctx, -60, -245, 1.25, 0.4, {
    side: 'right',
    pose: 'hug_back',
    skinColor: PALETTE.KRISHNA_SKIN_BASE,
    shadowColor: PALETTE.KRISHNA_SKIN_SHADOW
  });

  ctx.restore();
}
