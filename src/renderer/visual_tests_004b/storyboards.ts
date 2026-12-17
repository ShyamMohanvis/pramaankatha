/**
 * storyboards.ts - 5 Key Poses per Test for Milestone 004b
 * 
 * Provides deterministic render functions for the 5 key poses of:
 * - Test A: Detailed Cloth Interaction & Tying
 * - Test B: Krishna and Sudama Emotional Embrace
 * - Test C: Gift Opening and Eating
 * - Test D: Sudama's Astonishment & Palace Reaction
 */

import { PALETTE } from '../palette.js';
import { drawArtFace, drawArtHand, drawArtRiceMound } from './art_primitives.js';

export type KeyPoseIndex = 0 | 1 | 2 | 3 | 4;

export const POSE_NAMES = [
  '1. Initial Pose',
  '2. Anticipation Pose',
  '3. First Contact',
  '4. Peak Action',
  '5. Completed Action'
];

/**
 * Render a single key pose for a specific test.
 */
export function renderKeyPose(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  testId: 'test_a' | 'test_b' | 'test_c' | 'test_d',
  poseIdx: KeyPoseIndex
) {
  ctx.save();
  ctx.clearRect(0, 0, w, h);

  if (testId === 'test_a') {
    renderTestAKeyPose(ctx, w, h, poseIdx);
  } else if (testId === 'test_b') {
    renderTestBKeyPose(ctx, w, h, poseIdx);
  } else if (testId === 'test_c') {
    renderTestCKeyPose(ctx, w, h, poseIdx);
  } else if (testId === 'test_d') {
    renderTestDKeyPose(ctx, w, h, poseIdx);
  }

  // Draw Pose Header Badge
  ctx.save();
  ctx.fillStyle = 'rgba(10, 8, 16, 0.85)';
  ctx.fillRect(40, 40, 420, 60);
  ctx.strokeStyle = PALETTE.ANTIQUE_GOLD;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, 420, 60);

  ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
  ctx.font = '600 26px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(POSE_NAMES[poseIdx], 60, 80);
  ctx.restore();

  ctx.restore();
}

// ============================================================================
// TEST A: CLOTH INTERACTION KEY POSES
// ============================================================================
function renderTestAKeyPose(ctx: CanvasRenderingContext2D, w: number, h: number, pose: KeyPoseIndex) {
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
  const clothSize = 220; // 440px across, realistic human scale

  if (pose === 0) {
    // 1. INITIAL POSE: Flat square cloth spread on mat; small mound of rice centered; hands poised
    drawFlatCloth(ctx, cx, cy, clothSize);
    drawArtRiceMound(ctx, cx, cy, 50);

    // Susheela's hands hovering gracefully at left and right
    drawArtHand(ctx, cx - 260, cy + 30, 1.2, 0.3, { side: 'left', pose: 'open', skinColor: '#CF9B72', shadowColor: '#8C5A37' });
    drawArtHand(ctx, cx + 260, cy + 30, 1.2, -0.3, { side: 'right', pose: 'open', skinColor: '#CF9B72', shadowColor: '#8C5A37' });

  } else if (pose === 1) {
    // 2. ANTICIPATION POSE: Hands reach inward, left pinching Corner 1, right moving to Corner 2
    drawFlatCloth(ctx, cx, cy, clothSize);
    drawArtRiceMound(ctx, cx, cy, 50);

    // Left hand gripping Corner 1 (top-left)
    drawArtHand(ctx, cx - clothSize * 0.75, cy - clothSize * 0.55, 1.15, 0.6, { side: 'left', pose: 'grip', skinColor: '#CF9B72', shadowColor: '#8C5A37' });
    // Right hand reaching for Corner 2 (bottom-right)
    drawArtHand(ctx, cx + clothSize * 0.85, cy + clothSize * 0.55, 1.15, -0.7, { side: 'right', pose: 'reach', skinColor: '#CF9B72', shadowColor: '#8C5A37' });

  } else if (pose === 2) {
    // 3. FIRST CONTACT / FOLD: Corner 1 folded over rice; Corner 2 folded across it; rice fully covered!
    drawFoldedCloth(ctx, cx, cy, clothSize, 2);

    // Left hand pressing corner down, right hand smoothing fabric
    drawArtHand(ctx, cx - 60, cy - 20, 1.15, 0.2, { side: 'left', pose: 'grip', skinColor: '#CF9B72', shadowColor: '#8C5A37' });
    drawArtHand(ctx, cx + 90, cy + 40, 1.15, -0.4, { side: 'right', pose: 'grip', skinColor: '#CF9B72', shadowColor: '#8C5A37' });

  } else if (pose === 3) {
    // 4. PEAK ACTION: All 4 corners gathered into tails; hands wrap them into an unmistakable overhand loop
    drawGatheredKnotLoop(ctx, cx, cy);

    // Left hand holding loop base, right hand threading the tail through
    drawArtHand(ctx, cx - 80, cy - 80, 1.15, 0.45, { side: 'left', pose: 'grip', skinColor: '#CF9B72', shadowColor: '#8C5A37' });
    drawArtHand(ctx, cx + 75, cy - 70, 1.15, -0.5, { side: 'right', pose: 'grip', skinColor: '#CF9B72', shadowColor: '#8C5A37' });

  } else if (pose === 4) {
    // 5. COMPLETED ACTION: Knot tightened firmly; right hand lifts the tied bundle up off the mat!
    // Lifted bundle is 120px above mat surface
    const liftY = cy - 120;
    // Ground shadow separated from bundle
    ctx.fillStyle = 'rgba(20, 10, 5, 0.4)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 40, 70, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    drawCompletedTiedBundle(ctx, cx, liftY);

    // Right hand lifting the bundle by its knot
    drawArtHand(ctx, cx, liftY - 95, 1.15, 0.05, { side: 'right', pose: 'lift', skinColor: '#CF9B72', shadowColor: '#8C5A37' });
    // Left hand resting proudly beside it
    drawArtHand(ctx, cx - 180, cy + 20, 1.15, 0.2, { side: 'left', pose: 'open', skinColor: '#CF9B72', shadowColor: '#8C5A37' });
  }
}

function drawFlatCloth(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
  ctx.save();
  // Cast shadow
  ctx.fillStyle = 'rgba(20, 12, 6, 0.35)';
  ctx.beginPath();
  ctx.moveTo(cx, cy - s * 0.7 + 6);
  ctx.lineTo(cx + s * 1.05, cy + 6);
  ctx.lineTo(cx, cy + s * 0.7 + 6);
  ctx.lineTo(cx - s * 1.05, cy + 6);
  ctx.closePath();
  ctx.fill();

  // Khadi cotton fabric body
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

  // Hem stitching along cloth border
  ctx.strokeStyle = 'rgba(150, 120, 90, 0.35)';
  ctx.lineWidth = 1.0;
  ctx.setLineDash([4, 4]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function drawFoldedCloth(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number, foldStage: number) {
  ctx.save();
  // Bottom layer of cloth
  drawFlatCloth(ctx, cx, cy, s);

  // Fold 1: Top-left corner folded across to bottom-right
  ctx.fillStyle = '#EBE0D0';
  ctx.strokeStyle = '#B39E82';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - s * 1.05, cy);
  ctx.lineTo(cx + 30, cy + 40);
  ctx.lineTo(cx, cy - s * 0.7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Fold 2: Bottom-right corner folded across top-left, fully encapsulating rice!
  ctx.fillStyle = '#F2E8DC';
  ctx.beginPath();
  ctx.moveTo(cx + s * 1.05, cy);
  ctx.lineTo(cx - 40, cy - 30);
  ctx.lineTo(cx, cy + s * 0.7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Contact shadow under folds
  ctx.strokeStyle = 'rgba(80, 50, 30, 0.25)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(cx - 38, cy - 28);
  ctx.lineTo(cx + s * 1.05, cy);
  ctx.stroke();
  ctx.restore();
}

function drawGatheredKnotLoop(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  // Rounded fabric body with rice inside
  const bGrad = ctx.createRadialGradient(cx - 15, cy - 10, 10, cx, cy, 80);
  bGrad.addColorStop(0, '#FFFFFF');
  bGrad.addColorStop(0.7, '#E8DCB8');
  bGrad.addColorStop(1, '#C2B095');

  ctx.fillStyle = bGrad;
  ctx.strokeStyle = '#9E886D';
  ctx.lineWidth = 1.4;

  ctx.beginPath();
  ctx.ellipse(cx, cy, 75, 55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Overhand Knot Loop forming on top
  ctx.fillStyle = '#F4EDE1';
  ctx.strokeStyle = '#9E886D';
  ctx.lineWidth = 1.5;

  // Loop curve
  ctx.beginPath();
  ctx.arc(cx - 15, cy - 65, 26, 0.5, Math.PI * 2);
  ctx.stroke();

  // Tail 1 threaded through
  ctx.beginPath();
  ctx.moveTo(cx - 28, cy - 50);
  ctx.quadraticCurveTo(cx - 10, cy - 85, cx + 45, cy - 75);
  ctx.quadraticCurveTo(cx + 25, cy - 55, cx + 5, cy - 45);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCompletedTiedBundle(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  // Spherical gathered cotton pouch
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

  // Radial gathering wrinkles leading up to knot collar
  ctx.strokeStyle = 'rgba(100, 75, 55, 0.35)';
  ctx.lineWidth = 1.3;
  for (let r = -40; r <= 40; r += 16) {
    ctx.beginPath();
    ctx.moveTo(cx + r, cy - 10);
    ctx.quadraticCurveTo(cx + r * 0.5, cy - 35, cx + r * 0.25, cy - 45);
    ctx.stroke();
  }

  // Cinched Overhand Knot & Two Ears
  ctx.fillStyle = '#F2E9DD';
  ctx.strokeStyle = '#8B745A';
  ctx.lineWidth = 1.5;

  // Knot center core
  ctx.beginPath();
  ctx.ellipse(cx, cy - 50, 16, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Left ear
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy - 54);
  ctx.quadraticCurveTo(cx - 38, cy - 80, cx - 25, cy - 88);
  ctx.quadraticCurveTo(cx - 8, cy - 80, cx - 4, cy - 56);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right ear
  ctx.beginPath();
  ctx.moveTo(cx + 4, cy - 56);
  ctx.quadraticCurveTo(cx + 15, cy - 84, cx + 32, cy - 82);
  ctx.quadraticCurveTo(cx + 35, cy - 70, cx + 12, cy - 54);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// ============================================================================
// TEST B: KRISHNA & SUDAMA EMBRACE KEY POSES
// ============================================================================
function renderTestBKeyPose(ctx: CanvasRenderingContext2D, w: number, h: number, pose: KeyPoseIndex) {
  // Royal Dwarka Palace Interior (Medium Shot Framing)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#0A0814');
  bgGrad.addColorStop(0.4, '#1C152B');
  bgGrad.addColorStop(0.85, '#2D1B36');
  bgGrad.addColorStop(1, '#1A0E1F');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Background Royal Pillars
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

  // Medium framing: waist-up to crown (scale ~1.5 for clear readable anatomy)
  const groundY = 1500;

  if (pose === 0) {
    // 1. INITIAL: Medium two-shot. Sudama on left (uncertain), Krishna on right (recognizing, smiling)
    drawMediumSudama(ctx, 360, groundY, { expr: 'neutral', armPose: 'hold_staff', headTilt: 0.05 });
    drawMediumKrishna(ctx, 720, groundY, { expr: 'recognize', armPose: 'reach_out', headTilt: -0.05 });

  } else if (pose === 1) {
    // 2. ANTICIPATION: Both step forward, closing distance; arms extending
    drawMediumSudama(ctx, 420, groundY, { expr: 'recognize', armPose: 'reach_out', headTilt: 0.08 });
    drawMediumKrishna(ctx, 660, groundY, { expr: 'warm_smile', armPose: 'reach_out', headTilt: -0.06 });

  } else if (pose === 2) {
    // 3. FIRST CONTACT: Distance closed to touch; Krishna's arms reaching around shoulders
    drawMediumSudama(ctx, 480, groundY, { expr: 'warm_smile', armPose: 'chest_touch', headTilt: 0.1 });
    drawMediumKrishna(ctx, 600, groundY, { expr: 'warm_smile', armPose: 'shoulder_wrap', headTilt: -0.08 });

  } else if (pose === 3) {
    // 4. PEAK ACTION: FULL GENUINE EMBRACE! True unmistakable hug!
    // Torsos touching chest-to-chest, Krishna wrapping back, Sudama head on shoulder
    renderTrueFullEmbrace(ctx, 540, groundY);

  } else if (pose === 4) {
    // 5. COMPLETED ACTION: Gentle natural separation; hands resting warmly on shoulders; joyful smiles
    drawMediumSudama(ctx, 430, groundY, { expr: 'gratitude_tear', armPose: 'on_krishna_shoulder', headTilt: -0.05 });
    drawMediumKrishna(ctx, 650, groundY, { expr: 'warm_smile', armPose: 'on_sudama_shoulder', headTilt: 0.05 });
  }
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

  // Arms based on pose
  if (opts.armPose === 'reach_out') {
    // Reaching forward to embrace
    drawArtHand(ctx, -60, -220, 1.2, 0.4, { side: 'right', pose: 'reach', skinColor: PALETTE.KRISHNA_SKIN_BASE });
    drawArtHand(ctx, -80, -180, 1.2, 0.6, { side: 'left', pose: 'reach', skinColor: PALETTE.KRISHNA_SKIN_BASE });
  } else if (opts.armPose === 'shoulder_wrap') {
    drawArtHand(ctx, -100, -240, 1.2, 0.2, { side: 'right', pose: 'reach', skinColor: PALETTE.KRISHNA_SKIN_BASE });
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

  // Sacred Thread (Janeu)
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-25, -260);
  ctx.lineTo(25, -100);
  ctx.stroke();

  // White Uttariya Shawl across left shoulder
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

  // Arms based on pose
  if (opts.armPose === 'hold_staff') {
    // Holding bamboo staff
    ctx.strokeStyle = '#5D4037';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(40, -340);
    ctx.lineTo(40, 0);
    ctx.stroke();
    drawArtHand(ctx, 40, -180, 1.1, 0.1, { side: 'right', pose: 'grip', skinColor: PALETTE.SUDAMA_SKIN_BASE, shadowColor: PALETTE.SUDAMA_SKIN_SHADOW });
  } else if (opts.armPose === 'reach_out') {
    drawArtHand(ctx, 60, -200, 1.15, -0.4, { side: 'right', pose: 'reach', skinColor: PALETTE.SUDAMA_SKIN_BASE, shadowColor: PALETTE.SUDAMA_SKIN_SHADOW });
  } else if (opts.armPose === 'on_krishna_shoulder') {
    drawArtHand(ctx, 120, -250, 1.15, 0.3, { side: 'right', pose: 'hug_back', skinColor: PALETTE.SUDAMA_SKIN_BASE, shadowColor: PALETTE.SUDAMA_SKIN_SHADOW });
  }

  ctx.restore();
}

/**
 * Draws a true, unmistakable chest-to-chest embrace between Krishna and Sudama.
 */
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

  // Hand resting on Sudama's far back
  drawArtHand(ctx, -85, -250, 1.25, 0.3, { side: 'left', pose: 'hug_back', skinColor: PALETTE.KRISHNA_SKIN_BASE });

  // 2. LAYER 2: Sudama Torso (leaning into Krishna)
  ctx.save();
  ctx.translate(-35, 0);
  ctx.rotate(0.08); // Leaning in
  const sGrad = ctx.createLinearGradient(-35, -260, 35, 0);
  sGrad.addColorStop(0, '#E5B288');
  sGrad.addColorStop(1, PALETTE.SUDAMA_SKIN_SHADOW);
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.roundRect(-32, -260, 64, 200, 8);
  ctx.fill();

  // Sudama Shawl
  ctx.fillStyle = '#E8DFD3';
  ctx.fillRect(-32, -260, 28, 140);

  // Sudama Head resting against Krishna's shoulder
  drawArtFace(ctx, -8, -310, {
    char: 'sudama',
    expr: 'gratitude_tear',
    eyeOpen: 0.05, // Closed eyes in blissful relief
    headTilt: 0.18,
    scale: 1.15
  });
  ctx.restore();

  // 3. LAYER 3: Krishna Torso (pressed chest-to-chest)
  ctx.save();
  ctx.translate(35, 0);
  ctx.rotate(-0.06); // Leaning in warmly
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
    eyeOpen: 0.05, // Eyes closed in divine affection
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

  // Krishna golden armlet (bajuband)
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

// ============================================================================
// TEST C: OPENING GIFT AND EATING KEY POSES
// ============================================================================
function renderTestCKeyPose(ctx: CanvasRenderingContext2D, w: number, h: number, pose: KeyPoseIndex) {
  // Clear medium close-up of Krishna and Sudama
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

  // Sudama on left
  drawArtFace(ctx, sx, hy, { char: 'sudama', expr: pose === 4 ? 'gratitude_tear' : 'warm_smile', scale: 1.25 });
  // Krishna on right
  drawArtFace(ctx, kx, hy, {
    char: 'krishna',
    expr: pose === 4 ? 'loving_bliss' : 'warm_smile',
    chewing: pose === 4 ? 0.8 : 0,
    mouthOpen: pose === 3 ? 0.25 : 0,
    gazeX: pose === 4 ? -0.2 : -0.5,
    gazeY: pose === 3 ? -0.3 : 0.4,
    scale: 1.3
  });

  if (pose === 0) {
    // 1. INITIAL: Sudama presents tied bundle in palms; Krishna reaches hands underneath to receive
    drawCompletedTiedBundle(ctx, 520, bundleY);
    // Sudama hands supporting
    drawArtHand(ctx, 470, bundleY + 20, 1.15, 0.3, { side: 'right', pose: 'cup', skinColor: PALETTE.SUDAMA_SKIN_BASE });
    // Krishna hands extending underneath
    drawArtHand(ctx, 560, bundleY + 40, 1.25, -0.2, { side: 'left', pose: 'open', skinColor: PALETTE.KRISHNA_SKIN_BASE });

  } else if (pose === 1) {
    // 2. ANTICIPATION: Krishna holds bundle in left palm; right fingers grasp knot tail
    drawCompletedTiedBundle(ctx, 550, bundleY);
    drawArtHand(ctx, 520, bundleY + 45, 1.25, 0.1, { side: 'left', pose: 'cup', skinColor: PALETTE.KRISHNA_SKIN_BASE });
    drawArtHand(ctx, 580, bundleY - 45, 1.2, -0.4, { side: 'right', pose: 'pinch', skinColor: PALETTE.KRISHNA_SKIN_BASE });

  } else if (pose === 2) {
    // 3. FIRST CONTACT / UNTYING: Right fingers pull knot; cloth flaps fall open across palm, exposing rice!
    // Open cloth resting on palm
    drawOpenClothWithRice(ctx, 550, bundleY);
    drawArtHand(ctx, 510, bundleY + 50, 1.25, 0.1, { side: 'left', pose: 'cup', skinColor: PALETTE.KRISHNA_SKIN_BASE });
    // Right fingers withdrawing after untying
    drawArtHand(ctx, 620, bundleY - 20, 1.2, -0.2, { side: 'right', pose: 'pinch', skinColor: PALETTE.KRISHNA_SKIN_BASE });

  } else if (pose === 3) {
    // 4. PEAK ACTION: Krishna's 3-finger pinch holds rice flakes moving in parabolic arc toward lips!
    drawOpenClothWithRice(ctx, 520, bundleY);
    drawArtHand(ctx, 490, bundleY + 50, 1.25, 0.1, { side: 'left', pose: 'cup', skinColor: PALETTE.KRISHNA_SKIN_BASE });

    // Hand halfway along arc to mouth (at X=640, Y=920), pinching rice visibly!
    drawArtHand(ctx, 640, 920, 1.25, -0.6, { side: 'right', pose: 'pinch', skinColor: PALETTE.KRISHNA_SKIN_BASE, hasRice: true });

  } else if (pose === 4) {
    // 5. COMPLETED ACTION: Rice entered mouth; hand lowered to chest (lips unblocked!); dignified chewing
    drawOpenClothWithRice(ctx, 520, bundleY);
    drawArtHand(ctx, 490, bundleY + 50, 1.25, 0.1, { side: 'left', pose: 'cup', skinColor: PALETTE.KRISHNA_SKIN_BASE });

    // Right hand lowered to chest level (X=670, Y=1040), completely leaving lips unblocked!
    drawArtHand(ctx, 670, 1040, 1.25, -0.1, { side: 'right', pose: 'open', skinColor: PALETTE.KRISHNA_SKIN_BASE });
  }
}

function drawOpenClothWithRice(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  // 4 Cloth flaps open in palm
  ctx.fillStyle = '#F5EDE0';
  ctx.strokeStyle = '#B39E82';
  ctx.lineWidth = 1.3;

  ctx.beginPath();
  ctx.moveTo(cx - 75, cy);
  ctx.quadraticCurveTo(cx - 85, cy - 35, cx - 35, cy - 40);
  ctx.quadraticCurveTo(cx, cy - 50, cx + 45, cy - 35);
  ctx.quadraticCurveTo(cx + 85, cy, cx + 60, cy + 30);
  ctx.quadraticCurveTo(cx, cy + 45, cx - 60, cy + 30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rice mound nestled inside
  drawArtRiceMound(ctx, cx, cy - 5, 38);
  ctx.restore();
}

// ============================================================================
// TEST D: SUDAMA'S ASTONISHMENT KEY POSES
// ============================================================================
function renderTestDKeyPose(ctx: CanvasRenderingContext2D, w: number, h: number, pose: KeyPoseIndex) {
  if (pose === 0) {
    // 1. INITIAL: Wide Approach. Sudama walking along village road carrying staff
    renderShotWide(ctx, w, h, 240, false);
  } else if (pose === 1) {
    // 2. ANTICIPATION: Wide shot. Sudama stops abruptly mid-step, looking forward in surprise
    renderShotWide(ctx, w, h, 380, true);
  } else if (pose === 2) {
    // 3. FIRST CONTACT / SHIFT: Cut to Medium Close-Up. Staff planted, head begins tilting up, brows furrow
    renderSudamaMCU(ctx, w, h, { expr: 'recognize', tilt: 0.08, gazeY: -0.2, mouth: 0.05 });
  } else if (pose === 3) {
    // 4. PEAK ACTION: Astonishment! Head tilted high, eyes wide, jaw slacked open in awe
    renderSudamaMCU(ctx, w, h, { expr: 'deep_awe', tilt: 0.28, gazeY: -0.85, mouth: 0.45 });
  } else if (pose === 4) {
    // 5. COMPLETED ACTION: Tear of relief, trembling smile, hand on heart, bathed in golden light
    renderSudamaMCU(ctx, w, h, { expr: 'gratitude_tear', tilt: 0.22, gazeY: -0.6, mouth: 0.15, handOnChest: true });
  }
}

function renderShotWide(ctx: CanvasRenderingContext2D, w: number, h: number, sudamaX: number, isStopped: boolean) {
  // Rustic twilight village landscape
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.7);
  skyGrad.addColorStop(0, '#1A0E18');
  skyGrad.addColorStop(0.7, '#6E3A20');
  skyGrad.addColorStop(1, '#D97C2B');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Distant golden glow where hut used to be
  const gGrad = ctx.createRadialGradient(w * 0.75, h * 0.55, 20, w * 0.75, h * 0.55, 300);
  gGrad.addColorStop(0, 'rgba(255, 220, 100, 0.75)');
  gGrad.addColorStop(1, 'rgba(255, 120, 20, 0)');
  ctx.fillStyle = gGrad;
  ctx.beginPath();
  ctx.arc(w * 0.75, h * 0.55, 300, 0, Math.PI * 2);
  ctx.fill();

  // Ground road
  ctx.fillStyle = '#3E2718';
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  // Full-body Sudama walking/stopping
  const sy = h * 0.68 + 120;
  ctx.save();
  ctx.translate(sudamaX, sy);

  // Staff
  ctx.strokeStyle = '#5D4037';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(35, -280);
  ctx.lineTo(isStopped ? 45 : 30, 0);
  ctx.stroke();

  // Dhoti
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-20, -110, 40, 100);

  // Torso
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.fillRect(-18, -210, 36, 100);

  // Head
  drawArtFace(ctx, 0, -255, {
    char: 'sudama',
    expr: isStopped ? 'recognize' : 'neutral',
    headTilt: isStopped ? 0.15 : 0,
    gazeX: 0.8,
    scale: 0.95
  });

  ctx.restore();
}

function renderSudamaMCU(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: { expr: any; tilt: number; gazeY: number; mouth: number; handOnChest?: boolean }
) {
  // Radiant Golden Light from Swarna Mandir washing across background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#421508');
  bgGrad.addColorStop(0.4, '#A84C12');
  bgGrad.addColorStop(0.75, '#F59E1B');
  bgGrad.addColorStop(1, '#FFE082');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Medium Close-Up of Sudama (Large, expressive, emotional focal point!)
  const cx = w * 0.5;
  const rootY = h * 0.78;

  ctx.save();
  ctx.translate(cx, rootY);

  // Torso with ribs and emaciated neck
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

  // Shawl draped over shoulder
  ctx.fillStyle = '#ECE4D8';
  ctx.beginPath();
  ctx.moveTo(-60, -300);
  ctx.lineTo(-10, -300);
  ctx.lineTo(-30, -100);
  ctx.lineTo(-65, -120);
  ctx.closePath();
  ctx.fill();

  // Bamboo Staff resting on right side
  ctx.strokeStyle = '#5D4037';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(90, -420);
  ctx.lineTo(90, 100);
  ctx.stroke();

  drawArtHand(ctx, 90, -200, 1.3, 0.1, { side: 'right', pose: 'grip', skinColor: PALETTE.SUDAMA_SKIN_BASE });

  if (opts.handOnChest) {
    // Left hand on heart/throat in emotional reverence
    drawArtHand(ctx, -10, -220, 1.3, -0.8, { side: 'left', pose: 'hug_back', skinColor: PALETTE.SUDAMA_SKIN_BASE });
  }

  // Large, expressive, detailed face
  drawArtFace(ctx, 0, -390, {
    char: 'sudama',
    expr: opts.expr,
    headTilt: opts.tilt,
    gazeX: 0.1,
    gazeY: opts.gazeY,
    mouthOpen: opts.mouth,
    scale: 1.65 // Large, deeply readable facial acting!
  });

  ctx.restore();
}
