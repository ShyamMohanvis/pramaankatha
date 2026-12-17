/**
 * test_b_embrace.ts - Test B: Krishna and Sudama Emotional Embrace (5.0s @ 30 FPS = 150 Frames)
 * 
 * Scene: Royal Dwarka Palace Hall. Detailed medium two-shot.
 * 
 * Choreography:
 * - 0.0s - 1.2s: Krishna rises from golden throne, leaning forward naturally as weight transfers to feet.
 * - 1.2s - 2.6s: Krishna takes 3 grounded walking steps towards Sudama. Sudama's eyes widen with joy and awe.
 * - 2.6s - 3.8s: Both characters reach forward; arms wrap around each other without intersecting torso.
 *   - Krishna's far arm wraps behind Sudama's shoulder.
 *   - Krishna's near arm embraces Sudama's upper back.
 *   - Sudama's arms rest gently on Krishna's chest/shoulder.
 *   - Weight transfers naturally as torsos make warm contact.
 * - 3.8s - 5.0s: Gentle, natural separation; hands resting warmly on each other's shoulders with loving smiles.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp, smootherstep } from '../math.js';
import { drawDetailedHead, drawDetailedHand } from '../characters/anatomy_art.js';
import { drawPalaceHall } from '../environments/palace.js';

export function renderTestBFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  totalFrames: number,
  fps: number,
  timeSec: number
) {
  const t = timeSec;

  // 1. Draw Royal Dwarka Palace Interior
  drawPalaceHall(ctx, w, h, 0, 0, 1.0, false);

  // Motivated lighting & camera framing
  // Subtle push-in from medium shot to emotional close-two shot
  const camZoom = lerp(1.0, 1.12, smootherstep(1.5, 4.0, t));
  const camY = lerp(0, -40, smootherstep(1.5, 4.0, t));

  ctx.save();
  ctx.translate(w * 0.5, h * 0.65 + camY);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-w * 0.5, -h * 0.65);

  const groundY = h * 0.72;

  // Timeline Progresses
  const pRise = smootherstep(0.0, 1.2, t);
  const pWalk = smootherstep(1.2, 2.6, t);
  const pEmbrace = smootherstep(2.6, 3.6, t);
  const pSeparate = smootherstep(4.0, 4.9, t);

  // Krishna Position (starts near throne on right, approaches Sudama on left)
  const krishnaStartX = w * 0.68;
  const krishnaEmbraceX = w * 0.56;
  const krishnaX = lerp(krishnaStartX, krishnaEmbraceX, pWalk) + (pSeparate * 25);
  const krishnaY = groundY;

  // Sudama Position (stands on left, takes one gentle step forward)
  const sudamaStartX = w * 0.32;
  const sudamaEmbraceX = w * 0.44;
  const sudamaX = lerp(sudamaStartX, sudamaEmbraceX, pWalk * 0.6) - (pSeparate * 15);
  const sudamaY = groundY;

  // Walking cycle calculations for Krishna (3 steps between 1.2s and 2.6s)
  const walkPhase = pWalk > 0 && pWalk < 1 ? (t - 1.2) * Math.PI * 4.5 : 0;
  const legSwingK = Math.sin(walkPhase) * 24 * (1 - pEmbrace);
  const breathK = Math.sin(t * 2.2) * 3;
  const breathS = Math.sin(t * 2.6) * 3;

  // Contact Depth Sorting:
  // Layer 1: Krishna's Throne (background)
  // Layer 2: Krishna Far Arm (passes behind Sudama)
  // Layer 3: Sudama Body & Legs
  // Layer 4: Krishna Body & Legs
  // Layer 5: Sudama Arms (resting on Krishna's chest)
  // Layer 6: Krishna Near Arm (wrapping over Sudama's shoulder)

  // --- LAYER 2: Krishna's Far Arm (Behind Sudama) ---
  if (pEmbrace > 0.05) {
    ctx.save();
    ctx.translate(krishnaX - 25, krishnaY - 260 + breathK);
    ctx.strokeStyle = PALETTE.KRISHNA_SKIN_SHADOW;
    ctx.lineWidth = 20 * (1 - pSeparate * 0.5);
    ctx.lineCap = 'round';
    ctx.beginPath();
    // Far shoulder to elbow, elbow passing behind Sudama's back
    const kFarReach = lerp(0, -90, pEmbrace) * (1 - pSeparate * 0.7);
    ctx.moveTo(10, 0);
    ctx.quadraticCurveTo(-40, 20, kFarReach - 40, -10);
    ctx.stroke();

    // Far hand resting behind Sudama's left shoulder blade
    drawDetailedHand(ctx, kFarReach - 40, -10, 0.9, -0.4, {
      side: 'left',
      pose: 'embrace_back',
      flex: 0.6,
      skinToneBase: PALETTE.KRISHNA_SKIN_BASE,
      skinToneShadow: PALETTE.KRISHNA_SKIN_SHADOW
    });
    ctx.restore();
  }

  // --- LAYER 3: Sudama Full Body ---
  ctx.save();
  ctx.translate(sudamaX, sudamaY);

  // Sudama Feet Contact Shadow
  ctx.fillStyle = 'rgba(10, 8, 14, 0.60)';
  ctx.beginPath();
  ctx.ellipse(0, 10, 95, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sudama Legs & Dhoti
  const sDhotiGrad = ctx.createLinearGradient(-45, -180, 45, 0);
  sDhotiGrad.addColorStop(0, PALETTE.SUDAMA_DHOTI);
  sDhotiGrad.addColorStop(0.7, PALETTE.SUDAMA_DHOTI_SHADOW);
  sDhotiGrad.addColorStop(1, '#8A8275');

  ctx.fillStyle = sDhotiGrad;
  ctx.strokeStyle = '#4E4639';
  ctx.lineWidth = 2.0;

  // Dhoti skirt with natural folds
  ctx.beginPath();
  ctx.moveTo(-45, -180 + breathS);
  ctx.quadraticCurveTo(-60, -90, -42, 0);
  ctx.quadraticCurveTo(0, 10, 42, 0);
  ctx.quadraticCurveTo(60, -90, 45, -180 + breathS);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ascetic bare feet
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.beginPath();
  ctx.ellipse(-18, 5, 20, 8, -0.05, 0, Math.PI * 2);
  ctx.ellipse(18, 5, 20, 8, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Sudama Torso & Ascetic Angavastram Scarf
  ctx.save();
  ctx.translate(0, -260 + breathS);
  const sTorsoGrad = ctx.createRadialGradient(-10, -25, 12, 0, 0, 75);
  sTorsoGrad.addColorStop(0, '#DDA37A');
  sTorsoGrad.addColorStop(0.7, PALETTE.SUDAMA_SKIN_BASE);
  sTorsoGrad.addColorStop(1, PALETTE.SUDAMA_SKIN_SHADOW);

  ctx.fillStyle = sTorsoGrad;
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.lineWidth = 2.0;

  ctx.beginPath();
  ctx.roundRect(-36, -65, 72, 85, 10);
  ctx.fill();
  ctx.stroke();

  // Faded cotton cloth draped across shoulder
  ctx.fillStyle = PALETTE.SUDAMA_DHOTI;
  ctx.strokeStyle = '#5E5448';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-36, -65);
  ctx.quadraticCurveTo(0, -10, 36, 15);
  ctx.lineTo(34, -50);
  ctx.quadraticCurveTo(0, -68, -36, -65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore(); // end torso

  // Sudama Sculpted Head (Facial acting: recognition, tears of joy, warmth)
  const sExpr = pEmbrace > 0.3 ? 'warm_smile' : (pWalk > 0.2 ? 'joyful_recognize' : 'anxious');
  const sMouth = pEmbrace > 0.3 ? 0.35 : (pWalk > 0.2 ? 0.2 : 0.0);
  drawDetailedHead(ctx, 0, -350 + breathS, 1.15, {
    character: 'sudama',
    expression: sExpr as any,
    eyeOpen: lerp(1.0, 1.25, pWalk),
    gazeX: 0.6, // looking up at Krishna!
    gazeY: -0.2,
    mouthOpen: sMouth
  });

  ctx.restore(); // end Sudama

  // --- LAYER 4: Krishna Full Body ---
  ctx.save();
  ctx.translate(krishnaX, krishnaY);

  // Krishna Feet Contact Shadow
  ctx.fillStyle = 'rgba(10, 8, 14, 0.65)';
  ctx.beginPath();
  ctx.ellipse(0, 10, 110, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Krishna Silk Pitambar (Royal Gold Dhoti)
  const kDhotiGrad = ctx.createLinearGradient(-55, -190, 55, 0);
  kDhotiGrad.addColorStop(0, PALETTE.KRISHNA_PITAMBAR);
  kDhotiGrad.addColorStop(0.6, PALETTE.KRISHNA_PITAMBAR_DARK);
  kDhotiGrad.addColorStop(1, '#8C5A06');

  ctx.fillStyle = kDhotiGrad;
  ctx.strokeStyle = '#543604';
  ctx.lineWidth = 2.2;

  // Standing/walking dhoti pleats with leg swing
  ctx.beginPath();
  ctx.moveTo(-52, -190 + breathK);
  ctx.quadraticCurveTo(-75 + legSwingK * 0.4, -90, -48 - legSwingK * 0.5, 0);
  ctx.quadraticCurveTo(0, 12, 48 + legSwingK * 0.5, 0);
  ctx.quadraticCurveTo(75 - legSwingK * 0.4, -90, 52, -190 + breathK);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gold zari border hem
  ctx.strokeStyle = '#FFE082';
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.moveTo(-45, -5);
  ctx.quadraticCurveTo(0, 8, 45, -5);
  ctx.stroke();

  // Krishna Torso with Golden Jewelry & Vanamala Garland
  ctx.save();
  ctx.translate(0, -270 + breathK);
  const kTorsoGrad = ctx.createRadialGradient(-10, -30, 15, 0, 0, 85);
  kTorsoGrad.addColorStop(0, '#82D1FF');
  kTorsoGrad.addColorStop(0.65, PALETTE.KRISHNA_SKIN_BASE);
  kTorsoGrad.addColorStop(1, PALETTE.KRISHNA_SKIN_SHADOW);

  ctx.fillStyle = kTorsoGrad;
  ctx.strokeStyle = PALETTE.KRISHNA_SKIN_SHADOW;
  ctx.lineWidth = 2.2;

  ctx.beginPath();
  ctx.roundRect(-42, -75, 84, 95, 12);
  ctx.fill();
  ctx.stroke();

  // Royal Golden Necklaces (Har & Kaustubha gem)
  ctx.strokeStyle = PALETTE.ANTIQUE_GOLD;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, -45, 24, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Kaustubha jewel pendant
  ctx.fillStyle = '#D50000';
  ctx.beginPath();
  ctx.ellipse(0, -20, 6.5, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Vanamala (Floral Garland flowing gracefully)
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.arc(0, -25, 36, 0.3, Math.PI - 0.3);
  ctx.stroke();
  ctx.restore(); // end Krishna torso

  // Krishna Sculpted Head (Facial acting: recognition, radiant divine love, gentle smile)
  const kExpr = pEmbrace > 0.3 ? 'warm_smile' : 'joyful_recognize';
  drawDetailedHead(ctx, 0, -370 + breathK, 1.22, {
    character: 'krishna',
    expression: kExpr,
    eyeOpen: 1.15,
    gazeX: -0.6, // looking down with overflowing love at Sudama!
    gazeY: 0.3,
    mouthOpen: lerp(0.1, 0.3, pEmbrace)
  });

  ctx.restore(); // end Krishna

  // --- LAYER 5: Sudama's Arms (Resting against Krishna's chest) ---
  ctx.save();
  ctx.translate(sudamaX, sudamaY - 260 + breathS);
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';

  const sArmReach = lerp(20, 85, pEmbrace) * (1 - pSeparate * 0.3);
  ctx.beginPath();
  // Sudama right arm reaching around Krishna
  ctx.moveTo(25, -45);
  ctx.quadraticCurveTo(55, -20, sArmReach, -35);
  ctx.stroke();

  drawDetailedHand(ctx, sArmReach, -35, 0.9, -0.2, {
    side: 'right',
    pose: 'embrace_back',
    flex: 0.5,
    skinToneBase: PALETTE.SUDAMA_SKIN_BASE,
    skinToneShadow: PALETTE.SUDAMA_SKIN_SHADOW
  });
  ctx.restore();

  // --- LAYER 6: Krishna's Near Arm (Wrapping warmly over Sudama's shoulder) ---
  ctx.save();
  ctx.translate(krishnaX, krishnaY - 270 + breathK);
  ctx.strokeStyle = PALETTE.KRISHNA_SKIN_SHADOW;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';

  let kNearArmX: number, kNearArmY: number, kNearRot: number;
  if (pEmbrace < 0.1) {
    // Open arms welcoming
    const openW = lerp(45, 95, pWalk);
    kNearArmX = -openW;
    kNearArmY = -15;
    kNearRot = 0.4;
  } else {
    // Wrapping across Sudama's upper back
    const reach = lerp(45, 115, pEmbrace) * (1 - pSeparate * 0.4);
    kNearArmX = -reach;
    kNearArmY = -35 + (pSeparate * 15);
    kNearRot = -0.35;
  }

  ctx.beginPath();
  ctx.moveTo(-32, -55);
  ctx.quadraticCurveTo(-65, -25, kNearArmX, kNearArmY);
  ctx.stroke();

  // Golden Royal Armlet (Bajuband on upper arm)
  ctx.save();
  ctx.translate(-50, -42);
  ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
  ctx.beginPath();
  ctx.roundRect(-6, -8, 12, 16, 3);
  ctx.fill();
  ctx.restore();

  // Krishna Near Hand embracing Sudama
  drawDetailedHand(ctx, kNearArmX, kNearArmY, 1.05, kNearRot, {
    side: 'right',
    pose: 'embrace_back',
    flex: 0.65,
    tension: 0.4,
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
  ctx.fillText('आसन छोड़कर गले लगा लिया।', w * 0.5, h * 0.88);
  ctx.restore();
}
