/**
 * test_a_cloth.ts - Test A: Detailed Cloth Interaction (4.0s @ 30 FPS = 120 Frames)
 * 
 * Scene: Extreme close-up of Susheela folding and tying the cloth containing flattened rice.
 * 
 * Choreography:
 * - 0.0s - 0.8s: Flat cloth open with mound of chivda (flattened rice). Hands enter from left and right.
 * - 0.8s - 1.6s: Left hand fingers grasp Corner 1 (top-left) and fold diagonally over rice.
 * - 1.6s - 2.4s: Right hand fingers grasp Corner 2 (bottom-right) and fold upward; Corner 3 & 4 fold.
 * - 2.4s - 3.2s: Both hands cross cloth tails to form knot loop; fingers grasp knot ears.
 * - 3.2s - 4.0s: Hands pull horizontally outward in opposite directions; knot tightens continuously with radiating fabric folds!
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp, smootherstep } from '../math.js';
import { drawDetailedHand } from '../characters/anatomy_art.js';
import { drawContinuousCloth, ClothInteractionState } from '../props/cloth_interaction.js';

export function renderTestAFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  totalFrames: number,
  fps: number,
  timeSec: number
) {
  const t = timeSec;
  const progress = clamp(t / 4.0, 0, 1);

  // Clear background: Warm earthen clay floor of Sudama's humble home
  const floorGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 100, w * 0.5, h * 0.5, 900);
  floorGrad.addColorStop(0, '#3E2A1E');
  floorGrad.addColorStop(0.7, '#24160E');
  floorGrad.addColorStop(1, '#120A06');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 0, w, h);

  // Soft morning light beam entering through window/doorway
  ctx.save();
  const lightGrad = ctx.createLinearGradient(0, 0, w, h);
  lightGrad.addColorStop(0, 'rgba(255, 235, 190, 0.18)');
  lightGrad.addColorStop(0.5, 'rgba(255, 220, 160, 0.08)');
  lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = lightGrad;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  // Subtle camera drift (slight organic push-in)
  const camZoom = lerp(1.0, 1.05, smootherstep(0, 4.0, t));
  ctx.save();
  ctx.translate(w * 0.5, h * 0.52);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-w * 0.5, -h * 0.52);

  // Center coordinates for cloth
  const clothCX = w * 0.5;
  const clothCY = h * 0.52;

  // Animation timeline phases:
  // Phase 1: 0.0s - 0.9s (Open cloth & hand approach)
  // Phase 2: 0.9s - 1.7s (Corner 1 fold)
  // Phase 3: 1.7s - 2.5s (Corner 2, 3, 4 folds)
  // Phase 4: 2.5s - 3.3s (Knot loop crossing)
  // Phase 5: 3.3s - 4.0s (Knot tension pull)
  const pFold1 = smootherstep(0.8, 1.6, t);
  const pFold2 = smootherstep(1.4, 2.1, t);
  const pFold3 = smootherstep(1.9, 2.5, t);
  const pFold4 = smootherstep(2.2, 2.8, t);
  const pKnotTight = smootherstep(2.6, 3.8, t);
  const pEarPull = smootherstep(3.1, 3.9, t);

  const clothState: ClothInteractionState = {
    cx: clothCX,
    cy: clothCY,
    scale: 2.1,
    foldCorner1: pFold1,
    foldCorner2: pFold2,
    foldCorner3: pFold3,
    foldCorner4: pFold4,
    knotLoopTightness: pKnotTight,
    knotEarPull: pEarPull,
    riceVisible: pFold1 < 0.9
  };

  // 1. Draw Cloth and Flattened Rice
  drawContinuousCloth(ctx, clothState);

  // 2. Susheela's Hands (Articulated 5-finger hands with gold-glass bangles)
  const handScale = 2.1;
  const susheelaSkin = {
    skinToneBase: PALETTE.SUSHEELA_SKIN_BASE,
    skinToneShadow: PALETTE.SUSHEELA_SKIN_SHADOW,
    skinToneHighlight: '#E8B692'
  };

  // Left Hand Position & Rotation
  let lhX: number, lhY: number, lhRot: number, lhPose: any = 'open_palm', lhFlex = 0.2;
  if (t < 0.8) {
    // Resting beside corner 1
    lhX = clothCX - 320 + t * 40;
    lhY = clothCY - 160 + t * 20;
    lhRot = 0.45;
  } else if (t < 1.7) {
    // Gripping corner 1 and bringing it inward
    const prog = smootherstep(0.8, 1.7, t);
    lhX = lerp(clothCX - 280, clothCX - 50, prog);
    lhY = lerp(clothCY - 140, clothCY - 40, prog);
    lhRot = lerp(0.45, 0.85, prog);
    lhPose = 'grip_cloth';
    lhFlex = 0.65;
  } else if (t < 2.6) {
    // Guiding Corner 4 into center
    const prog = smootherstep(1.7, 2.6, t);
    lhX = lerp(clothCX - 50, clothCX - 120, prog);
    lhY = lerp(clothCY - 40, clothCY - 80, prog);
    lhRot = lerp(0.85, 0.40, prog);
    lhPose = 'grip_cloth';
    lhFlex = 0.55;
  } else {
    // Grasping left knot ear and pulling outward to tighten
    const prog = smootherstep(2.6, 3.9, t);
    lhX = lerp(clothCX - 60, clothCX - 210, prog);
    lhY = lerp(clothCY - 110, clothCY - 140, prog);
    lhRot = lerp(0.50, 0.25, prog);
    lhPose = 'grip_cloth';
    lhFlex = 0.75 + pEarPull * 0.2;
  }

  // Right Hand Position & Rotation
  let rhX: number, rhY: number, rhRot: number, rhPose: any = 'open_palm', rhFlex = 0.2;
  if (t < 1.4) {
    // Approaching corner 2
    rhX = clothCX + 310 - t * 30;
    rhY = clothCY + 150 - t * 20;
    rhRot = -0.45;
  } else if (t < 2.3) {
    // Gripping corner 2 and folding upward
    const prog = smootherstep(1.4, 2.3, t);
    rhX = lerp(clothCX + 270, clothCX + 40, prog);
    rhY = lerp(clothCY + 120, clothCY - 20, prog);
    rhRot = lerp(-0.45, -0.80, prog);
    rhPose = 'grip_cloth';
    rhFlex = 0.65;
  } else if (t < 2.8) {
    // Crossing over Corner 3
    const prog = smootherstep(2.3, 2.8, t);
    rhX = lerp(clothCX + 40, clothCX + 80, prog);
    rhY = lerp(clothCY - 20, clothCY - 90, prog);
    rhRot = lerp(-0.80, -0.45, prog);
    rhPose = 'grip_cloth';
    rhFlex = 0.60;
  } else {
    // Grasping right knot ear and pulling outward in opposite direction
    const prog = smootherstep(2.8, 3.9, t);
    rhX = lerp(clothCX + 60, clothCX + 210, prog);
    rhY = lerp(clothCY - 100, clothCY - 135, prog);
    rhRot = lerp(-0.45, -0.22, prog);
    rhPose = 'grip_cloth';
    rhFlex = 0.75 + pEarPull * 0.2;
  }

  // Draw Left Hand (Susheela)
  drawDetailedHand(ctx, lhX, lhY, handScale, lhRot, {
    side: 'left',
    pose: lhPose,
    flex: lhFlex,
    tension: pEarPull * 0.6,
    ...susheelaSkin
  });

  // Susheela's Silver-Glass Bangles (Left Wrist)
  ctx.save();
  ctx.translate(lhX, lhY);
  ctx.rotate(lhRot);
  ctx.strokeStyle = '#90CAF9';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, 32 * handScale * 0.4, 18, -0.5, Math.PI + 0.5);
  ctx.stroke();
  ctx.strokeStyle = '#D1D5DB';
  ctx.beginPath();
  ctx.arc(0, 42 * handScale * 0.4, 18, -0.5, Math.PI + 0.5);
  ctx.stroke();
  ctx.restore();

  // Draw Right Hand (Susheela)
  drawDetailedHand(ctx, rhX, rhY, handScale, rhRot, {
    side: 'right',
    pose: rhPose,
    flex: rhFlex,
    tension: pEarPull * 0.6,
    ...susheelaSkin
  });

  // Susheela's Silver-Glass Bangles (Right Wrist)
  ctx.save();
  ctx.translate(rhX, rhY);
  ctx.rotate(rhRot);
  ctx.strokeStyle = '#90CAF9';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, 32 * handScale * 0.4, 18, -0.5, Math.PI + 0.5);
  ctx.stroke();
  ctx.strokeStyle = '#D1D5DB';
  ctx.beginPath();
  ctx.arc(0, 42 * handScale * 0.4, 18, -0.5, Math.PI + 0.5);
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // end camera

  // Title / Subtitle Banner inside mobile safe zone
  ctx.save();
  ctx.font = '600 36px "Segoe UI", "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
  ctx.shadowBlur = 10;
  ctx.fillText('थोड़ा चिवड़ा जुटाकर कपड़े में बाँध दिया।', w * 0.5, h * 0.88);
  ctx.restore();
}
