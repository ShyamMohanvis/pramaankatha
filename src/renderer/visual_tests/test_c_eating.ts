/**
 * test_c_eating.ts - Test C: Opening the Gift and Eating (4.0s @ 30 FPS = 120 Frames)
 * 
 * Scene: 3/4 Medium close-up of Krishna and Sudama.
 * 
 * Choreography:
 * - 0.0s - 0.8s: Sudama presents the tied cloth bundle with both hands; Krishna's hands reach forward and gently take custody.
 * - 0.8s - 1.6s: Krishna's right fingers pull the knot loop; the overhand knot loosens and slips open smoothly.
 * - 1.6s - 2.4s: The four cloth flaps unfurl back, revealing the golden-white mound of flattened rice (चिवड़ा).
 * - 2.4s - 3.1s: Krishna's right thumb, index, and middle fingers pinch a small portion of rice flakes.
 * - 3.1s - 3.6s: Hand moves smoothly in a parabolic arc from the bundle up to Krishna's mouth.
 * - 3.6s - 4.0s: Flakes enter lips, mouth closes softly, eyes beam with supreme divine gratitude, and jaw performs subtle dignified chewing.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp, smootherstep } from '../math.js';
import { drawDetailedHead, drawDetailedHand } from '../characters/anatomy_art.js';
import { drawContinuousCloth, ClothInteractionState } from '../props/cloth_interaction.js';
import { drawPalaceHall } from '../environments/palace.js';

export function renderTestCFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  totalFrames: number,
  fps: number,
  timeSec: number
) {
  const t = timeSec;

  // Background: Soft twilight Dwarka palace pillars out of focus
  drawPalaceHall(ctx, w, h, 0, 0, 1.1, true);

  // Motivated camera framing (focused 3/4 medium close-up on hands, bundle, and Krishna's face)
  ctx.save();
  ctx.translate(w * 0.5, h * 0.52);
  const camZoom = lerp(1.15, 1.25, smootherstep(1.5, 3.8, t));
  ctx.scale(camZoom, camZoom);
  ctx.translate(-w * 0.5, -h * 0.52);

  const bundleBaseX = w * 0.50;
  const bundleBaseY = h * 0.62;

  // Timeline Progresses
  const pTransfer = smootherstep(0.0, 0.8, t); // ownership handover
  const pUntie = smootherstep(0.8, 1.7, t);    // knot loop opening
  const pUnfold = smootherstep(1.5, 2.4, t);   // cloth flaps opening
  const pPinch = smootherstep(2.3, 3.0, t);    // fingers pinching rice
  const pLift = smootherstep(2.9, 3.6, t);     // hand lifting to mouth
  const pChew = smootherstep(3.5, 4.0, t);     // chewing & gratitude

  // Cloth interaction state
  const clothState: ClothInteractionState = {
    cx: bundleBaseX,
    cy: bundleBaseY,
    scale: 1.6,
    // When untying, corners open outward (1 -> 0)
    foldCorner1: 1.0 - pUnfold,
    foldCorner2: 1.0 - pUnfold,
    foldCorner3: 1.0 - pUnfold,
    foldCorner4: 1.0 - pUnfold,
    knotLoopTightness: 1.0 - pUntie,
    knotEarPull: 1.0 - pUntie,
    riceVisible: pUnfold > 0.15
  };

  // 1. Draw Sudama on the Left (Supporting character holding base initially, looking with humility)
  ctx.save();
  const sudamaX = w * 0.28;
  const sudamaY = h * 0.75;
  ctx.translate(sudamaX, sudamaY);

  // Sudama Torso & Dhoti
  ctx.fillStyle = PALETTE.SUDAMA_DHOTI;
  ctx.strokeStyle = '#524A3E';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(-34, -220, 68, 150, 10);
  ctx.fill();
  ctx.stroke();

  // Sudama Head (gaze fixed on Krishna, humble and anxious smile)
  drawDetailedHead(ctx, 0, -300, 1.05, {
    character: 'sudama',
    expression: pChew > 0.2 ? 'warm_smile' : 'anxious',
    eyeOpen: 1.0,
    gazeX: 0.8, // looking at Krishna's face
    gazeY: -0.1,
    mouthOpen: 0.1
  });

  // Sudama Left Hand (supporting the bundle base during initial seconds)
  const sHandAlpha = clamp(1.0 - pTransfer * 1.5, 0, 1);
  if (sHandAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = sHandAlpha;
    drawDetailedHand(ctx, 95, -125, 0.95, -0.2, {
      side: 'right',
      pose: 'holding_base',
      flex: 0.4,
      skinToneBase: PALETTE.SUDAMA_SKIN_BASE,
      skinToneShadow: PALETTE.SUDAMA_SKIN_SHADOW
    });
    ctx.restore();
  }
  ctx.restore();

  // 2. Draw Krishna on the Right (Hero character receiving, opening, eating)
  ctx.save();
  const krishnaX = w * 0.68;
  const krishnaY = h * 0.74;
  ctx.translate(krishnaX, krishnaY);

  // Krishna Torso with Pitambar & Jewels
  ctx.fillStyle = PALETTE.KRISHNA_PITAMBAR;
  ctx.strokeStyle = '#543604';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-42, -235, 84, 160, 12);
  ctx.fill();
  ctx.stroke();

  // Royal Golden Necklace & Kaustubha Jewel
  ctx.strokeStyle = PALETTE.ANTIQUE_GOLD;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, -185, 26, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.fillStyle = '#D50000';
  ctx.beginPath();
  ctx.ellipse(0, -160, 6, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Krishna Sculpted Head (Lotus eyes looking down at bundle, then up at mouth; chewing motion)
  let kGazeX = -0.7;
  let kGazeY = 0.5; // looking down at bundle
  if (pLift > 0.5) {
    kGazeX = -0.3;
    kGazeY = 0.1; // looking at incoming hand/mouth
  }
  if (pChew > 0.3) {
    kGazeX = -0.7; // gaze shifts back to Sudama with divine gratitude!
    kGazeY = 0.1;
  }

  // Chewing jaw movement: rhythmic subtle open-close
  const chewJaw = pChew > 0.1 ? Math.abs(Math.sin((t - 3.5) * Math.PI * 5.0)) * 0.35 : 0.0;
  const kMouthOpen = pLift > 0.7 && pLift < 1.0 ? 0.45 : chewJaw;

  drawDetailedHead(ctx, 0, -325, 1.15, {
    character: 'krishna',
    expression: pChew > 0.2 ? 'warm_smile' : 'joyful_recognize',
    eyeOpen: 1.1,
    gazeX: kGazeX,
    gazeY: kGazeY,
    mouthOpen: kMouthOpen
  });

  // Krishna Left Hand (steadies the bundle base from underneath)
  drawDetailedHand(ctx, -95, -125, 1.05, 0.35, {
    side: 'left',
    pose: 'holding_base',
    flex: 0.5,
    skinToneBase: PALETTE.KRISHNA_SKIN_BASE,
    skinToneShadow: PALETTE.KRISHNA_SKIN_SHADOW
  });

  ctx.restore(); // end Krishna body

  // 3. Draw Continuous Cloth & Flattened Rice Prop
  drawContinuousCloth(ctx, clothState);

  // 4. Krishna's Right Hand (Dynamic trajectory: knot grasp -> untie -> pinch rice -> mouth)
  let kRhX: number, kRhY: number, kRhRot: number, kRhPose: any, kRhFlex = 0.3, kPinchP = 0.0, kHasRice = false;

  const mouthTargetX = w * 0.68 - 25;
  const mouthTargetY = h * 0.74 - 295;

  if (t < 0.8) {
    // Reaching forward to bundle knot
    kRhX = lerp(w * 0.64, bundleBaseX + 25, pTransfer);
    kRhY = lerp(bundleBaseY - 60, bundleBaseY - 80, pTransfer);
    kRhRot = -0.4;
    kRhPose = 'open_palm';
  } else if (t < 1.7) {
    // Grasping knot loop and pulling loose
    kRhX = lerp(bundleBaseX + 25, bundleBaseX + 65, pUntie);
    kRhY = lerp(bundleBaseY - 80, bundleBaseY - 55, pUntie);
    kRhRot = lerp(-0.4, -0.65, pUntie);
    kRhPose = 'grip_cloth';
    kRhFlex = 0.7;
  } else if (t < 2.4) {
    // Hand opening and moving above chivda mound
    kRhX = lerp(bundleBaseX + 65, bundleBaseX + 15, pUnfold);
    kRhY = lerp(bundleBaseY - 55, bundleBaseY - 35, pUnfold);
    kRhRot = -0.3;
    kRhPose = 'open_palm';
    kRhFlex = 0.3;
  } else if (t < 3.0) {
    // Pinching 3 grains of rice
    kRhX = bundleBaseX + 12;
    kRhY = bundleBaseY - 22;
    kRhRot = -0.15;
    kRhPose = 'pinch_rice';
    kPinchP = pPinch;
    kHasRice = pPinch > 0.5;
  } else {
    // Parabolic trajectory from rice mound up to mouth
    // Parabolic arc: X moves from bundleBaseX+12 to mouthTargetX; Y arches upward
    const liftT = pLift;
    kRhX = lerp(bundleBaseX + 12, mouthTargetX, liftT);
    // Smooth parabolic curve: Y reaches peak height before settling at mouth
    const arcHeight = Math.sin(liftT * Math.PI) * 45;
    kRhY = lerp(bundleBaseY - 22, mouthTargetY, liftT) - arcHeight;
    kRhRot = lerp(-0.15, -0.85, liftT);
    kRhPose = 'pinch_rice';
    kPinchP = 1.0;
    kHasRice = liftT < 0.95; // grains disappear as they enter mouth!
  }

  // Draw Krishna's Right Arm & Hand
  ctx.save();
  // Forearm connection from shoulder to hand
  ctx.strokeStyle = PALETTE.KRISHNA_SKIN_SHADOW;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  const kShoulderX = w * 0.68 + 25;
  const kShoulderY = h * 0.74 - 230;
  ctx.moveTo(kShoulderX, kShoulderY);
  ctx.quadraticCurveTo((kShoulderX + kRhX) * 0.5 + 25, (kShoulderY + kRhY) * 0.5 + 20, kRhX, kRhY);
  ctx.stroke();

  // Gold bajuband (armlet) on Krishna's arm
  ctx.save();
  ctx.translate((kShoulderX * 2 + kRhX) / 3, (kShoulderY * 2 + kRhY) / 3);
  ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
  ctx.beginPath();
  ctx.roundRect(-7, -8, 14, 16, 3);
  ctx.fill();
  ctx.restore();

  // Draw 5-Finger Articulated Hand
  drawDetailedHand(ctx, kRhX, kRhY, 1.25, kRhRot, {
    side: 'right',
    pose: kRhPose,
    flex: kRhFlex,
    pinchProgress: kPinchP,
    hasRiceGrains: kHasRice,
    skinToneBase: PALETTE.KRISHNA_SKIN_BASE,
    skinToneShadow: PALETTE.KRISHNA_SKIN_SHADOW
  });
  ctx.restore();

  ctx.restore(); // end camera

  // Subtitle banner inside safe zone
  ctx.save();
  ctx.font = '600 36px "Segoe UI", "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
  ctx.shadowBlur = 10;
  ctx.fillText('कृष्ण ने पोटली खोली और प्रेम से चिवड़ा खाया।', w * 0.5, h * 0.88);
  ctx.restore();
}
