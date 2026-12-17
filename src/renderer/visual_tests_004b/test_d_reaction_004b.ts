/**
 * test_d_reaction_004b.ts - Milestone 004b Sudama's Reaction & Palace Reveal (4.0s @ 30 FPS = 120 Frames)
 * 
 * Cinematic 4-Shot Progression:
 * - Shot 1 (0.0s - 1.0s, Frames 0-30): Wide Approach. Sudama walking along road; halts mid-stride.
 * - Shot 2 (1.0s - 2.4s, Frames 30-72): Medium Close-Up. Staff planted; head tilts up, eyes widen,
 *                                       brows lift, jaw slacks in disbelief.
 * - Shot 3 (2.4s - 3.3s, Frames 72-99): Sudama's POV. Upward view of the magnificent golden palace
 *                                       standing where his hut was.
 * - Shot 4 (3.3s - 4.0s, Frames 99-120): Close-Up Reaction. Sudama's face in golden reflection; hand on
 *                                        chest; trembling smile and tearful relief.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp, smootherstep } from '../math.js';
import { drawArtFace, drawArtHand } from './art_primitives.js';

export function renderTestD004bFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  totalFrames: number,
  fps: number,
  timeSec: number
) {
  const t = timeSec;

  if (t < 1.0) {
    // ========================================================================
    // SHOT 1: WIDE APPROACH (0.0s - 1.0s)
    // ========================================================================
    const pWalk = clamp(t / 0.8, 0, 1);
    const sudamaX = lerp(200, 380, pWalk);
    const isStopped = t >= 0.8;

    renderShot1Wide(ctx, w, h, sudamaX, isStopped, t);

  } else if (t < 2.4) {
    // ========================================================================
    // SHOT 2: MEDIUM CLOSE-UP OF SUDAMA (1.0s - 2.4s)
    // ========================================================================
    const pAwe = smootherstep(1.0, 2.4, t);
    const headTilt = lerp(0.04, 0.28, pAwe);
    const gazeY = lerp(-0.1, -0.85, pAwe);
    const eyeOpen = lerp(0.75, 1.25, pAwe);
    const mouthOpen = lerp(0.02, 0.45, pAwe);

    renderShot2SudamaMCU(ctx, w, h, {
      expr: pAwe > 0.4 ? 'deep_awe' : 'recognize',
      tilt: headTilt,
      gazeY: gazeY,
      eyeOpen: eyeOpen,
      mouth: mouthOpen,
      handOnChest: false
    });

  } else if (t < 3.3) {
    // ========================================================================
    // SHOT 3: SUDAMA'S POINT-OF-VIEW — MAGNIFICENT SWARNA MANDIR (2.4s - 3.3s)
    // ========================================================================
    const pPan = (t - 2.4) / 0.9;
    renderShot3PalacePOV(ctx, w, h, pPan);

  } else {
    // ========================================================================
    // SHOT 4: CLOSE-UP REACTION & TEARFUL GRATITUDE (3.3s - 4.0s)
    // ========================================================================
    const pRelief = smootherstep(3.3, 4.0, t);
    renderShot4ReactionCloseUp(ctx, w, h, pRelief);
  }

  // Safe-Zone Subtitle Banner
  ctx.save();
  ctx.font = '600 36px "Segoe UI", "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5C542';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
  ctx.shadowBlur = 10;
  ctx.fillText('उनकी झोपड़ी की जगह भव्य महल खड़ा था।', w * 0.5, h * 0.88);
  ctx.restore();
}

function renderShot1Wide(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sudamaX: number,
  isStopped: boolean,
  t: number
) {
  // Twilight Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.7);
  skyGrad.addColorStop(0, '#1A0E18');
  skyGrad.addColorStop(0.7, '#6E3A20');
  skyGrad.addColorStop(1, '#D97C2B');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Distant warm golden aura where hut stood
  const gGrad = ctx.createRadialGradient(w * 0.78, h * 0.55, 10, w * 0.78, h * 0.55, 260);
  gGrad.addColorStop(0, 'rgba(255, 220, 100, 0.85)');
  gGrad.addColorStop(0.5, 'rgba(255, 140, 20, 0.35)');
  gGrad.addColorStop(1, 'rgba(255, 120, 20, 0)');
  ctx.fillStyle = gGrad;
  ctx.beginPath();
  ctx.arc(w * 0.78, h * 0.55, 260, 0, Math.PI * 2);
  ctx.fill();

  // Silhouette of palace spires in distance
  ctx.fillStyle = '#422212';
  ctx.beginPath();
  ctx.moveTo(w * 0.7, h * 0.68);
  ctx.lineTo(w * 0.74, h * 0.45);
  ctx.lineTo(w * 0.78, h * 0.38);
  ctx.lineTo(w * 0.82, h * 0.45);
  ctx.lineTo(w * 0.86, h * 0.68);
  ctx.closePath();
  ctx.fill();

  // Ground road
  ctx.fillStyle = '#3E2718';
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  // Sudama Full-Body Figure
  const groundY = h * 0.68 + 120;
  const bob = isStopped ? 0 : Math.abs(Math.sin(t * 8)) * 6;

  ctx.save();
  ctx.translate(sudamaX, groundY - bob);

  // Walking Staff
  ctx.strokeStyle = '#5D4037';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(35, -280);
  ctx.lineTo(isStopped ? 48 : 32, 0);
  ctx.stroke();

  // Dhoti & Legs
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-20, -110, 40, 100);

  // Torso
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.fillRect(-18, -210, 36, 100);

  // Head
  drawArtFace(ctx, 0, -255, {
    char: 'sudama',
    expr: isStopped ? 'recognize' : 'neutral',
    headTilt: isStopped ? 0.16 : 0,
    gazeX: 0.8,
    scale: 0.95
  });

  ctx.restore();
}

function renderShot2SudamaMCU(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: { expr: any; tilt: number; gazeY: number; eyeOpen: number; mouth: number; handOnChest: boolean }
) {
  // Golden palace glow washing across background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#421508');
  bgGrad.addColorStop(0.4, '#A84C12');
  bgGrad.addColorStop(0.75, '#F59E1B');
  bgGrad.addColorStop(1, '#FFE082');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const rootY = h * 0.78;

  ctx.save();
  ctx.translate(cx, rootY);

  // Torso
  const skinGrad = ctx.createLinearGradient(-60, -320, 60, 0);
  skinGrad.addColorStop(0, '#E5B288');
  skinGrad.addColorStop(1, PALETTE.SUDAMA_SKIN_SHADOW);
  ctx.fillStyle = skinGrad;
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.lineWidth = 2.0;

  ctx.beginPath();
  ctx.moveTo(-60, -300);
  ctx.lineTo(60, -300);
  ctx.lineTo(50, 0);
  ctx.lineTo(-50, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sacred Thread
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-45, -300);
  ctx.lineTo(40, -50);
  ctx.stroke();

  // Ascetic Shawl
  ctx.fillStyle = '#ECE4D8';
  ctx.beginPath();
  ctx.moveTo(-60, -300);
  ctx.lineTo(-10, -300);
  ctx.lineTo(-30, -100);
  ctx.lineTo(-65, -120);
  ctx.closePath();
  ctx.fill();

  // Planted Bamboo Staff
  ctx.strokeStyle = '#5D4037';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(90, -420);
  ctx.lineTo(90, 100);
  ctx.stroke();

  drawArtHand(ctx, 90, -200, 1.3, 0.1, { side: 'right', pose: 'grip', skinColor: PALETTE.SUDAMA_SKIN_BASE });

  // Large, expressive, readable head
  drawArtFace(ctx, 0, -390, {
    char: 'sudama',
    expr: opts.expr,
    headTilt: opts.tilt,
    gazeX: 0.1,
    gazeY: opts.gazeY,
    eyeOpen: opts.eyeOpen,
    mouthOpen: opts.mouth,
    scale: 1.65
  });

  ctx.restore();
}

function renderShot3PalacePOV(ctx: CanvasRenderingContext2D, w: number, h: number, pPan: number) {
  // Upward perspective: Camera tilts upward across the golden palace
  const camY = lerp(0, 140, pPan);

  ctx.save();
  ctx.translate(0, camY);

  // Brilliant Dawn Sky
  const skyGrad = ctx.createLinearGradient(0, -100, 0, h);
  skyGrad.addColorStop(0, '#5D1005');
  skyGrad.addColorStop(0.35, '#C4460E');
  skyGrad.addColorStop(0.65, '#E58A13');
  skyGrad.addColorStop(0.85, '#FFC947');
  skyGrad.addColorStop(1.0, '#FFE8A3');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-100, -200, w + 200, h + 400);

  const cx = w * 0.5;
  const groundY = h * 0.82;

  // Layer 1: Base Plinth (Adhisthana)
  ctx.fillStyle = '#996010';
  ctx.fillRect(cx - 380, groundY - 60, 760, 200);

  // Layer 2: Main Hall & Pillars
  const hallGrad = ctx.createLinearGradient(cx - 300, 0, cx + 300, 0);
  hallGrad.addColorStop(0, '#B27918');
  hallGrad.addColorStop(0.5, '#FFD56B');
  hallGrad.addColorStop(1, '#996010');
  ctx.fillStyle = hallGrad;
  ctx.strokeStyle = '#5E3802';
  ctx.lineWidth = 2.0;

  ctx.beginPath();
  ctx.roundRect(cx - 320, groundY - 360, 640, 300, 10);
  ctx.fill();
  ctx.stroke();

  // Grand Portal
  ctx.fillStyle = '#4A2A01';
  ctx.beginPath();
  ctx.roundRect(cx - 100, groundY - 260, 200, 200, [60, 60, 0, 0]);
  ctx.fill();

  // Jharokha Balconies
  ctx.fillStyle = '#FFE082';
  ctx.fillRect(cx - 240, groundY - 320, 80, 70);
  ctx.fillRect(cx + 160, groundY - 320, 80, 70);

  // Layer 3: Towering Golden Shikhara (Spire)
  const spireGrad = ctx.createLinearGradient(cx - 180, 0, cx + 180, 0);
  spireGrad.addColorStop(0, '#B2720F');
  spireGrad.addColorStop(0.5, '#FFF9C4');
  spireGrad.addColorStop(1, '#8C5203');
  ctx.fillStyle = spireGrad;

  ctx.beginPath();
  ctx.moveTo(cx - 200, groundY - 360);
  ctx.quadraticCurveTo(cx - 50, groundY - 700, cx, groundY - 760);
  ctx.quadraticCurveTo(cx + 50, groundY - 700, cx + 200, groundY - 360);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Kalasha Finial & Waving Saffron Flag
  ctx.fillStyle = '#FF5722';
  ctx.beginPath();
  ctx.moveTo(cx, groundY - 765);
  ctx.lineTo(cx + 70, groundY - 785);
  ctx.lineTo(cx + 50, groundY - 770);
  ctx.lineTo(cx + 70, groundY - 755);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function renderShot4ReactionCloseUp(ctx: CanvasRenderingContext2D, w: number, h: number, pRelief: number) {
  // Golden Ambient Warmth
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#3E1705');
  bgGrad.addColorStop(0.5, '#99450D');
  bgGrad.addColorStop(1, '#FFC947');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const rootY = h * 0.82;

  ctx.save();
  ctx.translate(cx, rootY);

  // Torso
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.beginPath();
  ctx.roundRect(-80, -320, 160, 260, 10);
  ctx.fill();

  // Left hand rising to chest/throat in emotional reverence
  const handY = lerp(-140, -220, pRelief);
  drawArtHand(ctx, -15, handY, 1.45, -0.75, {
    side: 'left',
    pose: 'hug_back',
    skinColor: PALETTE.SUDAMA_SKIN_BASE
  });

  // Emotional, detailed facial expression: pure gratitude, tears of joy, gentle smile
  drawArtFace(ctx, 0, -420, {
    char: 'sudama',
    expr: 'gratitude_tear',
    headTilt: 0.18,
    gazeX: 0.05,
    gazeY: -0.4,
    eyeOpen: lerp(1.15, 0.85, pRelief), // Softening eyes
    browRaise: 0.4,
    mouthOpen: 0.12,
    scale: 1.85 // Intimate close-up!
  });

  ctx.restore();
}
