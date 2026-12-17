/**
 * test_d_astonishment.ts - Test D: Sudama's Astonishment & Palace Architecture Reveal (4.0s @ 30 FPS = 120 Frames)
 * 
 * Scene: Arrival at the Golden Palace (Swarna Mandir). Human-scale upward perspective.
 * 
 * Choreography:
 * - 0.0s - 1.4s: Sudama approaches, walking rhythm slows from weary stride to a grounded halt.
 *                Walking staff plants firmly into the stone ground.
 * - 1.4s - 2.5s: Neck and head articulate upwards naturally towards the towering golden spires.
 *                Eyes widen, eyebrows lift, jaw slacks open in awe.
 * - 2.5s - 4.0s: Emotional astonishment deepens into reverent gratitude.
 *                Left hand lifts instinctively to chest in wonder.
 *                Golden dawn god-rays bathe the scene in warm divine light.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp, smootherstep } from '../math.js';
import { drawDetailedHead, drawDetailedHand } from '../characters/anatomy_art.js';

export function renderTestDFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number,
  totalFrames: number,
  fps: number,
  timeSec: number
) {
  const t = timeSec;

  // Camera Motion: Motivated upward tilt as Sudama looks up at the towering golden architecture
  const pCamTilt = smootherstep(1.0, 3.2, t);
  const camPanY = lerp(0, 110, pCamTilt);
  const camZoom = lerp(1.0, 1.05, pCamTilt);

  ctx.save();
  ctx.translate(w * 0.5, h * 0.6 + camPanY);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-w * 0.5, -h * 0.6);

  // 1. SKY & GOLDEN HOUR LIGHTING
  const skyGrad = ctx.createLinearGradient(0, -100, 0, h);
  skyGrad.addColorStop(0, '#5D1005');    // Deep saffron-crimson dawn zenith
  skyGrad.addColorStop(0.35, '#C4460E'); // Warm terracotta orange
  skyGrad.addColorStop(0.65, '#E58A13'); // Radiant amber gold
  skyGrad.addColorStop(0.85, '#FFC947'); // Brilliant solar horizon
  skyGrad.addColorStop(1.0, '#FFE8A3');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-100, -200, w + 200, h + 400);

  // Radiant Solar Corona behind Main Temple Spire
  const sunX = w * 0.58;
  const sunY = h * 0.38;
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 15, sunX, sunY, 480);
  sunGrad.addColorStop(0, 'rgba(255, 255, 220, 0.95)');
  sunGrad.addColorStop(0.2, 'rgba(255, 215, 100, 0.65)');
  sunGrad.addColorStop(0.5, 'rgba(255, 170, 40, 0.28)');
  sunGrad.addColorStop(1, 'rgba(255, 140, 0, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 480, 0, Math.PI * 2);
  ctx.fill();

  // Volumetric God Rays
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let r = 0; r < 10; r++) {
    const angle = -0.7 + (r / 9) * 1.5;
    const rayWidth = 0.08 + (r % 3) * 0.03;
    const rayAlpha = 0.12 + Math.sin(t * 1.5 + r * 1.2) * 0.04;
    ctx.fillStyle = `rgba(255, 235, 160, ${rayAlpha})`;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY - 40);
    ctx.lineTo(sunX + Math.cos(angle - rayWidth) * 1200, sunY + Math.sin(angle - rayWidth) * 1200);
    ctx.lineTo(sunX + Math.cos(angle + rayWidth) * 1200, sunY + Math.sin(angle + rayWidth) * 1200);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 2. LAYERED SWARNA MANDIR (GOLDEN PALACE / TEMPLE ARCHITECTURE)
  // Horizon Ground Baseline
  const groundBaseY = h * 0.74;

  // Background Tier: Distant subsidiary Shikharas & Saffron Flags
  drawDistantSpires(ctx, w, groundBaseY, t);

  // Midground Tier: Main Sabha Mandapa, Shikhara, Jharokhas & Carved Pillars
  drawGrandTempleStructure(ctx, w, groundBaseY, t);

  // Foreground: Stepped Sandstone Plinth & Entrance Balustrade
  drawForegroundPlinth(ctx, w, groundBaseY);

  // 3. SUDAMA CHARACTER RIG & ANIMATION
  // Walk Timeline:
  // 0.0s - 1.4s: Walking forward and decelerating smoothly
  // 1.4s - 4.0s: Firmly stopped, articulated upward head tilt and awe acting
  const pWalkDecel = 1.0 - smootherstep(0.0, 1.4, t);
  const walkDist = (1.0 - Math.pow(1.0 - clamp(t / 1.4, 0, 1), 2.2)) * 140;
  const sudamaX = 220 + walkDist; // Travels from 220 to 360 px
  const sudamaFootY = groundBaseY + 45;

  // Subtle vertical bobbing during walk, settling gently on halt
  const walkPhase = t * 7.5;
  const bobY = pWalkDecel > 0.05 ? Math.abs(Math.sin(walkPhase)) * 10 * pWalkDecel : 0;
  const sudamaRootY = sudamaFootY - 260 + bobY;

  // Leg articulation based on walk phase and deceleration
  const legStride = Math.sin(walkPhase) * 22 * pWalkDecel;

  ctx.save();
  ctx.translate(sudamaX, sudamaRootY);

  // A. Back Leg (Left Leg)
  ctx.save();
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.lineWidth = 1.8;

  const leftFootX = -12 - legStride * 0.8;
  const leftFootY = 260 - bobY;

  // Leg thigh/shin
  ctx.beginPath();
  ctx.moveTo(-10, 80);
  ctx.lineTo(leftFootX, leftFootY - 15);
  ctx.lineTo(leftFootX + 18, leftFootY);
  ctx.lineTo(leftFootX - 8, leftFootY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // B. Fore Dhoti (Layered ascetic white khadi dhoti with folds)
  drawSudamaDhoti(ctx, 0, 70, legStride, pWalkDecel);

  // C. Front Leg (Right Leg)
  ctx.save();
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.lineWidth = 1.8;

  const rightFootX = 14 + legStride;
  const rightFootY = 260 - bobY;

  ctx.beginPath();
  ctx.moveTo(12, 80);
  ctx.lineTo(rightFootX, rightFootY - 15);
  ctx.lineTo(rightFootX + 22, rightFootY);
  ctx.lineTo(rightFootX - 4, rightFootY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Foot sole shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(rightFootX + 8, rightFootY + 2, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // D. Torso with visible emaciation, ribs, and ascetic sacred thread (Yajnopavita)
  drawSudamaTorso(ctx, 0, 0, t);

  // E. Right Arm & Walking Staff (Lathi)
  // Staff moves during walk, then plants firmly into the ground
  const pStaffPlant = smootherstep(1.0, 1.5, t);
  const staffAngle = lerp(-0.18 + Math.cos(walkPhase) * 0.12 * pWalkDecel, 0.08, pStaffPlant);
  const staffX = lerp(45, 62, pStaffPlant);
  const staffY = lerp(12, 20, pStaffPlant);

  // Bamboo Walking Staff
  ctx.save();
  ctx.translate(staffX, staffY);
  ctx.rotate(staffAngle);

  // Staff pole
  const staffGrad = ctx.createLinearGradient(-4, 0, 4, 0);
  staffGrad.addColorStop(0, '#5D4037');
  staffGrad.addColorStop(0.5, '#8D6E63');
  staffGrad.addColorStop(1, '#3E2723');
  ctx.fillStyle = staffGrad;
  ctx.fillRect(-3.5, -90, 7, 335);

  // Bamboo knot rings
  ctx.fillStyle = '#271810';
  for (let k = -60; k < 220; k += 45) {
    ctx.fillRect(-5, k, 10, 3.5);
  }
  ctx.restore();

  // Right Hand gripping staff
  drawDetailedHand(ctx, staffX, staffY, 0.88, staffAngle + 0.15, {
    side: 'right',
    pose: 'grip_cloth',
    flex: 0.85,
    tension: 0.6,
    skinToneBase: PALETTE.SUDAMA_SKIN_BASE,
    skinToneShadow: PALETTE.SUDAMA_SKIN_SHADOW
  });

  // F. Left Arm: Starts resting/swinging, then rises towards chest in awe ($1.4s - 3.0s)
  const pAweArm = smootherstep(1.4, 2.8, t);
  const leftHandX = lerp(-32, -8, pAweArm);
  const leftHandY = lerp(50, -18, pAweArm);
  const leftHandRot = lerp(0.3, -0.65, pAweArm);

  // Forearm line
  ctx.save();
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-28, -25);
  ctx.quadraticCurveTo(-48, 10, leftHandX, leftHandY);
  ctx.stroke();

  // Hand in reverence/awe
  drawDetailedHand(ctx, leftHandX, leftHandY, 0.88, leftHandRot, {
    side: 'left',
    pose: pAweArm > 0.5 ? 'awe_spread' : 'open_palm',
    flex: lerp(0.2, 0.45, pAweArm),
    tension: lerp(0.2, 0.6, pAweArm),
    fingerSpread: lerp(0.5, 0.85, pAweArm),
    skinToneBase: PALETTE.SUDAMA_SKIN_BASE,
    skinToneShadow: PALETTE.SUDAMA_SKIN_SHADOW
  });
  ctx.restore();

  // G. Head and Neck: Dramatic Upward Articulation and Facial Transformation
  // Neck
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-12, -45);
  ctx.lineTo(-10, -68);
  ctx.lineTo(10, -68);
  ctx.lineTo(12, -45);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Head Articulation Parameters:
  // t < 1.2s: Weary traveler looking down/forward (tilt: -0.05, gazeY: 0.1)
  // 1.2s - 2.5s: Neck tilts up smoothly (tilt: +0.28, gazeY: -0.85)
  // Eyes widen from 0.72 to 1.15; jaw drops open from 0.0 to 0.45
  const pHeadUp = smootherstep(1.1, 2.6, t);
  const headTilt = lerp(-0.06, 0.28, pHeadUp);
  const gazeY = lerp(0.12, -0.85, pHeadUp);
  const eyeOpen = lerp(0.72, 1.18, pHeadUp);
  const mouthOpen = lerp(0.04, 0.46, pHeadUp);
  const browRaise = lerp(0.0, 0.85, pHeadUp);

  const headExpr = pHeadUp > 0.45 ? 'deep_awe' : 'anxious';

  // Draw Expressive Detailed Head
  drawDetailedHead(ctx, 0, -88, 1.05, {
    headTilt: headTilt,
    char: 'sudama',
    expr: headExpr,
    eyeOpen: eyeOpen,
    gazeX: 0.15,
    gazeY: gazeY,
    mouthOpen: mouthOpen,
    browRaise: browRaise,
    smile: lerp(-0.1, 0.25, smootherstep(2.5, 4.0, t)) // Shifts to peaceful tearful relief
  });

  ctx.restore(); // end Sudama character

  ctx.restore(); // end camera

  // 4. SUBTITLE BANNER INSIDE MOBILE SAFE ZONE
  ctx.save();
  ctx.font = '600 38px "Segoe UI", "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
  ctx.shadowBlur = 12;
  ctx.fillText('लौटकर देखा—उनकी झोपड़ी की जगह भव्य महल खड़ा था।', w * 0.5, h * 0.88);
  ctx.restore();
}

/**
 * Draws layered Swarna Mandir Sabha Mandapa, Shikhara tower, and Jharokha balconies.
 */
function drawGrandTempleStructure(ctx: CanvasRenderingContext2D, w: number, groundY: number, t: number) {
  const cx = w * 0.58; // Center of main sanctum

  ctx.save();

  // 1. Mandapa Hall Base (Central Structure)
  const hallW = 460;
  const hallH = 320;
  const hallX = cx - hallW * 0.5;
  const hallY = groundY - hallH;

  // Rich warm golden sandstone gradient
  const hallGrad = ctx.createLinearGradient(hallX, 0, hallX + hallW, 0);
  hallGrad.addColorStop(0, '#B27918');
  hallGrad.addColorStop(0.2, '#E5A932');
  hallGrad.addColorStop(0.5, '#FFD56B');
  hallGrad.addColorStop(0.8, '#D89824');
  hallGrad.addColorStop(1, '#996010');

  ctx.fillStyle = hallGrad;
  ctx.strokeStyle = '#6E4205';
  ctx.lineWidth = 2.5;

  // Hall rectangular block
  ctx.beginPath();
  ctx.roundRect(hallX, hallY, hallW, hallH, [12, 12, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // 2. Central Sanctuary Portal (Grand Cusped Torana Arch)
  const archW = 160;
  const archH = 220;
  const archX = cx - archW * 0.5;
  const archY = groundY - archH;

  // Deep sanctum doorway interior
  const doorGrad = ctx.createRadialGradient(cx, groundY - 90, 20, cx, groundY - 90, 140);
  doorGrad.addColorStop(0, '#FFF59D'); // Glowing interior divine diya
  doorGrad.addColorStop(0.4, '#FFB300');
  doorGrad.addColorStop(0.85, '#4E2600');
  doorGrad.addColorStop(1, '#1A0C00');

  ctx.fillStyle = doorGrad;
  ctx.beginPath();
  ctx.moveTo(archX, groundY);
  ctx.lineTo(archX, archY + 50);
  // Multi-foil cusped arch
  ctx.quadraticCurveTo(archX, archY, archX + 40, archY);
  ctx.quadraticCurveTo(cx - 20, archY - 30, cx, archY - 45);
  ctx.quadraticCurveTo(cx + 20, archY - 30, archX + archW - 40, archY);
  ctx.quadraticCurveTo(archX + archW, archY, archX + archW, archY + 50);
  ctx.lineTo(archX + archW, groundY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 3. Ornate Carved Pillars (Stambhas) Framing Portal
  for (const px of [archX - 35, archX + archW + 15]) {
    drawCarvedPillar(ctx, px, hallY + 30, 24, hallH - 30);
  }

  // 4. Overhanging Projecting Cornices (Chhajja / Eaves)
  ctx.fillStyle = '#FFE082';
  ctx.strokeStyle = '#6E4205';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(hallX - 25, hallY);
  ctx.lineTo(hallX + hallW + 25, hallY);
  ctx.lineTo(hallX + hallW + 15, hallY + 22);
  ctx.lineTo(hallX - 15, hallY + 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cornice ornamental brackets
  ctx.fillStyle = '#B27918';
  for (let bx = hallX - 15; bx <= hallX + hallW + 15; bx += 32) {
    ctx.fillRect(bx, hallY + 22, 10, 14);
  }

  // 5. Projecting Upper Jharokha Balconies with Jali latticework
  drawJharokhaBalcony(ctx, cx, hallY - 80, 130, 95);

  // 6. Towering Central Shikhara (Golden Spire)
  const shikharaBaseW = 280;
  const shikharaTopY = hallY - 380;
  const shikharaBaseY = hallY - 60;

  const spireGrad = ctx.createLinearGradient(cx - shikharaBaseW * 0.5, 0, cx + shikharaBaseW * 0.5, 0);
  spireGrad.addColorStop(0, '#B2720F');
  spireGrad.addColorStop(0.25, '#FFD54F');
  spireGrad.addColorStop(0.5, '#FFF9C4');
  spireGrad.addColorStop(0.75, '#FFCA28');
  spireGrad.addColorStop(1, '#8C5203');

  ctx.fillStyle = spireGrad;
  ctx.strokeStyle = '#5E3802';
  ctx.lineWidth = 2.4;

  // Curvilinear Rekha-Deula Shikhara silhouette
  ctx.beginPath();
  ctx.moveTo(cx - shikharaBaseW * 0.5, shikharaBaseY);
  ctx.bezierCurveTo(cx - shikharaBaseW * 0.45, shikharaBaseY - 140, cx - 60, shikharaTopY + 70, cx - 22, shikharaTopY);
  ctx.lineTo(cx + 22, shikharaTopY);
  ctx.bezierCurveTo(cx + 60, shikharaTopY + 70, cx + shikharaBaseW * 0.45, shikharaBaseY - 140, cx + shikharaBaseW * 0.5, shikharaBaseY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Urushringa (Miniature tiered spire clusters on flanks)
  for (const side of [-1, 1]) {
    const ux = cx + side * 95;
    const uw = 65;
    ctx.beginPath();
    ctx.moveTo(ux - uw * 0.5, shikharaBaseY);
    ctx.quadraticCurveTo(ux, shikharaBaseY - 130, ux, shikharaBaseY - 170);
    ctx.quadraticCurveTo(ux, shikharaBaseY - 130, ux + uw * 0.5, shikharaBaseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Amalaka (Fluted Stone Disc Finial)
  ctx.fillStyle = '#FFE082';
  ctx.strokeStyle = '#5E3802';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.ellipse(cx, shikharaTopY - 12, 38, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Golden Kalasha (Sacred Pitcher Finial)
  ctx.beginPath();
  ctx.ellipse(cx, shikharaTopY - 32, 16, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Spire needle tip
  ctx.beginPath();
  ctx.moveTo(cx, shikharaTopY - 50);
  ctx.lineTo(cx - 3, shikharaTopY - 32);
  ctx.lineTo(cx + 3, shikharaTopY - 32);
  ctx.closePath();
  ctx.fill();

  // 7. Waving Saffron Dhvaja (Royal Temple Flag)
  ctx.save();
  ctx.translate(cx, shikharaTopY - 52);
  // Flagpole
  ctx.strokeStyle = '#E0A928';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(0, -65);
  ctx.stroke();

  // Waving swallowtail flag with wind flutter
  const flagT = t * 5.5;
  const fL = 85;
  const w1 = Math.sin(flagT) * 9;
  const w2 = Math.sin(flagT + 1.2) * 12;

  ctx.fillStyle = '#FF5722'; // Saffron orange
  ctx.beginPath();
  ctx.moveTo(0, -62);
  ctx.bezierCurveTo(28, -62 + w1, 55, -60 + w2, fL, -55 + w1);
  ctx.lineTo(fL - 25, -45 + w2); // Swallowtail notch
  ctx.lineTo(fL, -35 + w1);
  ctx.bezierCurveTo(55, -40 + w2, 28, -42 + w1, 0, -42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Draws carved sandstone pillars with bell capitals.
 */
function drawCarvedPillar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  const pGrad = ctx.createLinearGradient(x, 0, x + w, 0);
  pGrad.addColorStop(0, '#8D5204');
  pGrad.addColorStop(0.3, '#E5A932');
  pGrad.addColorStop(0.7, '#FFD56B');
  pGrad.addColorStop(1, '#6E3E02');

  ctx.fillStyle = pGrad;
  ctx.strokeStyle = '#4A2A01';
  ctx.lineWidth = 1.5;

  // Pillar Shaft
  ctx.fillRect(x, y + 25, w, h - 50);
  ctx.strokeRect(x, y + 25, w, h - 50);

  // Lotus Base Plinth
  ctx.beginPath();
  ctx.roundRect(x - 6, y + h - 25, w + 12, 25, 4);
  ctx.fill();
  ctx.stroke();

  // Carved Lotus Bell Capital (Top)
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 25);
  ctx.quadraticCurveTo(x + w * 0.5, y + 8, x + w + 8, y + 25);
  ctx.lineTo(x + w + 14, y);
  ctx.lineTo(x - 14, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws an ornate Rajasthani Jharokha (projecting balcony).
 */
function drawJharokhaBalcony(ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number) {
  ctx.save();
  const bx = cx - w * 0.5;

  // Balcony projecting base brackets
  ctx.fillStyle = '#8D5204';
  ctx.beginPath();
  ctx.moveTo(bx + 15, cy + h);
  ctx.lineTo(cx, cy + h + 24);
  ctx.lineTo(bx + w - 15, cy + h);
  ctx.closePath();
  ctx.fill();

  // Balcony balustrade with Jali lattice
  ctx.fillStyle = '#FFE082';
  ctx.strokeStyle = '#5E3802';
  ctx.lineWidth = 1.8;
  ctx.fillRect(bx, cy + 30, w, h - 30);
  ctx.strokeRect(bx, cy + 30, w, h - 30);

  // Jali lattice diamond pattern
  ctx.strokeStyle = 'rgba(90, 45, 5, 0.45)';
  ctx.lineWidth = 1.2;
  for (let ix = bx + 12; ix < bx + w - 10; ix += 14) {
    ctx.beginPath();
    ctx.moveTo(ix, cy + 32);
    ctx.lineTo(ix + 8, cy + h - 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ix + 8, cy + 32);
    ctx.lineTo(ix, cy + h - 4);
    ctx.stroke();
  }

  // Domed Chhatri Canopy Roof
  ctx.fillStyle = '#FFCA28';
  ctx.strokeStyle = '#5E3802';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(bx - 10, cy + 30);
  ctx.quadraticCurveTo(cx, cy - 25, bx + w + 10, cy + 30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws distant subsidiary shikharas for scale depth.
 */
function drawDistantSpires(ctx: CanvasRenderingContext2D, w: number, groundY: number, t: number) {
  ctx.save();
  ctx.fillStyle = '#C68018';
  ctx.strokeStyle = '#7D4704';
  ctx.lineWidth = 1.5;

  const distant = [
    { x: w * 0.18, w: 120, h: 260 },
    { x: w * 0.32, w: 150, h: 320 },
    { x: w * 0.82, w: 140, h: 290 },
    { x: w * 0.94, w: 110, h: 230 }
  ];

  for (const s of distant) {
    ctx.beginPath();
    ctx.moveTo(s.x - s.w * 0.5, groundY);
    ctx.quadraticCurveTo(s.x - s.w * 0.3, groundY - s.h * 0.6, s.x, groundY - s.h);
    ctx.quadraticCurveTo(s.x + s.w * 0.3, groundY - s.h * 0.6, s.x + s.w * 0.5, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Spire finial
    ctx.beginPath();
    ctx.arc(s.x, groundY - s.h - 8, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draws the stepped grand sandstone terrace & plinth.
 */
function drawForegroundPlinth(ctx: CanvasRenderingContext2D, w: number, groundY: number) {
  ctx.save();
  // Stepped terraces
  const steps = [
    { y: groundY, h: 25, c1: '#BF8020', c2: '#7E4B03' },
    { y: groundY + 25, h: 30, c1: '#A86D12', c2: '#683A00' },
    { y: groundY + 55, h: 45, c1: '#8C560A', c2: '#522B00' },
    { y: groundY + 100, h: 250, c1: '#4A2A01', c2: '#1F0F00' }
  ];

  for (const step of steps) {
    const sGrad = ctx.createLinearGradient(0, step.y, 0, step.y + step.h);
    sGrad.addColorStop(0, step.c1);
    sGrad.addColorStop(1, step.c2);
    ctx.fillStyle = sGrad;
    ctx.fillRect(-50, step.y, w + 100, step.h);

    ctx.strokeStyle = 'rgba(255, 230, 160, 0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-50, step.y);
    ctx.lineTo(w + 50, step.y);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draws Sudama's ascetic white khadi dhoti with cloth fold lines.
 */
function drawSudamaDhoti(ctx: CanvasRenderingContext2D, x: number, y: number, legStride: number, pWalk: number) {
  ctx.save();
  ctx.translate(x, y);

  const dhotiGrad = ctx.createLinearGradient(-35, 0, 35, 140);
  dhotiGrad.addColorStop(0, '#FFFFFF');
  dhotiGrad.addColorStop(0.5, '#F5EDE2');
  dhotiGrad.addColorStop(1, '#D8C9B5');

  ctx.fillStyle = dhotiGrad;
  ctx.strokeStyle = '#B3A18B';
  ctx.lineWidth = 1.6;

  // Waistband & dhoti drape
  ctx.beginPath();
  ctx.moveTo(-32, 0);
  ctx.quadraticCurveTo(-45 - legStride * 0.3, 70, -28 - legStride * 0.6, 145);
  ctx.quadraticCurveTo(0, 155, 28 + legStride * 0.6, 145);
  ctx.quadraticCurveTo(42 + legStride * 0.3, 70, 32, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Vertical pleat folds (kaccha)
  ctx.strokeStyle = 'rgba(120, 100, 85, 0.4)';
  ctx.lineWidth = 1.4;
  for (let f = -18; f <= 18; f += 9) {
    ctx.beginPath();
    ctx.moveTo(f, 5);
    ctx.quadraticCurveTo(f + legStride * 0.2, 75, f * 1.2, 142);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draws Sudama's emaciated ascetic torso with collarbones, ribs, and sacred thread.
 */
function drawSudamaTorso(ctx: CanvasRenderingContext2D, x: number, y: number, t: number) {
  ctx.save();
  ctx.translate(x, y);

  const skinGrad = ctx.createLinearGradient(-30, -50, 30, 70);
  skinGrad.addColorStop(0, '#E5B288');
  skinGrad.addColorStop(0.5, PALETTE.SUDAMA_SKIN_BASE);
  skinGrad.addColorStop(1, PALETTE.SUDAMA_SKIN_SHADOW);

  ctx.fillStyle = skinGrad;
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.lineWidth = 1.8;

  // Slender torso contour
  ctx.beginPath();
  ctx.moveTo(-28, -48); // Left shoulder
  ctx.lineTo(28, -48);  // Right shoulder
  ctx.quadraticCurveTo(24, 10, 22, 70); // Waist
  ctx.lineTo(-22, 70);
  ctx.quadraticCurveTo(-24, 10, -28, -48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Collarbones (Clavicles)
  ctx.strokeStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-24, -40);
  ctx.quadraticCurveTo(-10, -36, -2, -38);
  ctx.moveTo(24, -40);
  ctx.quadraticCurveTo(10, -36, 2, -38);
  ctx.stroke();

  // Emaciated Ribcage Shading (subtle ascetic realism)
  ctx.strokeStyle = 'rgba(90, 48, 25, 0.28)';
  ctx.lineWidth = 1.3;
  for (let r = 0; r < 4; r++) {
    const ry = -15 + r * 16;
    ctx.beginPath();
    ctx.moveTo(-18, ry);
    ctx.quadraticCurveTo(-8, ry + 4, -2, ry);
    ctx.moveTo(18, ry);
    ctx.quadraticCurveTo(8, ry + 4, 2, ry);
    ctx.stroke();
  }

  // Sacred Thread (Yajnopavita / Janeu) running diagonally from left shoulder to right hip
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-20, -48);
  ctx.quadraticCurveTo(-4, 10, 20, 68);
  ctx.stroke();

  // Torn Ascetic Shawl (Uttariya) draped over left shoulder
  ctx.fillStyle = '#E8DFD3';
  ctx.strokeStyle = '#8D7B68';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-26, -48);
  ctx.quadraticCurveTo(-38, -10, -28, 45);
  ctx.quadraticCurveTo(-12, 50, -6, 25);
  ctx.quadraticCurveTo(-15, -15, -18, -48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Torn fray hatch lines on shawl hem
  ctx.strokeStyle = '#6E5D4B';
  ctx.lineWidth = 1.0;
  for (let f = -28; f <= -6; f += 4) {
    ctx.beginPath();
    ctx.moveTo(f, 45);
    ctx.lineTo(f - 2, 53);
    ctx.stroke();
  }

  ctx.restore();
}
