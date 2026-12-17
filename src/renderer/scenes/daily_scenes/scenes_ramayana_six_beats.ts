/**
 * scenes_ramayana_six_beats.ts - Six Distinct Narrative Scenes for Ramayana
 * 100% Vector Canvas 2D Code. Zero Bitmaps. Zero AI Frames.
 *
 * Implements the six canonical story beats with distinct camera compositions,
 * environments, character stagings, and dynamic airborne motion.
 */

import { SceneSpec } from '../../scene_registry';
import { drawPremiumKishkindhaSeashore } from '../../environments/premium_kishkindha_seashore';
import { renderHanumanPremium } from '../../characters/premium/hanuman_premium';
import { renderJambavanPremium } from '../../characters/premium/jambavan_premium';
import { easeInOutCubic, easeOutCubic, easeInCubic, lerp, clamp } from '../../math';

// Conservative screen-space envelope for the existing rig, including gada and tail.
const HERO_ENVELOPE = { left: -360, right: 390, top: -1080, bottom: 85 };

export function ramayanaFlightCamera(progress: number, time: number, width: number, height: number) {
  const rise = easeOutCubic(progress);
  const travel = progress * progress * (3 - 2 * progress);
  const tilt = lerp(-0.08, -0.48, rise) + Math.sin(time * 1.7) * 0.04;
  const envelopeWidth = HERO_ENVELOPE.right - HERO_ENVELOPE.left;
  const envelopeHeight = HERO_ENVELOPE.bottom - HERO_ENVELOPE.top;
  const cos = Math.cos(tilt), sin = Math.sin(tilt);
  const scale = Math.min(
    Math.min(width / 1080, height / 1920) * lerp(0.96, 0.84, travel),
    width * 0.86 / (envelopeWidth * Math.abs(cos) + envelopeHeight * Math.abs(sin)),
    height * 0.72 / (envelopeWidth * Math.abs(sin) + envelopeHeight * Math.abs(cos)),
  );
  const corners = [HERO_ENVELOPE.left, HERO_ENVELOPE.right].flatMap(x =>
    [HERO_ENVELOPE.top, HERO_ENVELOPE.bottom].map(y => [
      scale * (x * cos - y * sin),
      scale * (x * sin + y * cos),
    ]),
  );
  const xs = corners.map(c => c[0]), ys = corners.map(c => c[1]);
  const x = clamp(width * lerp(0.5, 0.74, travel), width * 0.07 - Math.min(...xs), width * 0.93 - Math.max(...xs));
  const y = clamp(height * lerp(0.74, 0.53, rise) + Math.sin(time * 2.0) * 10,
    height * 0.10 - Math.min(...ys), height * 0.82 - Math.max(...ys));
  return { x, y, scale, tilt, bounds: [x + Math.min(...xs), y + Math.min(...ys), x + Math.max(...xs), y + Math.max(...ys)] };
}

// ============================================================================
// SCENE 1: OCEAN CHALLENGE — WARRIORS AT THE SHORELINE
// Beat 1: प्राचीन समुद्र-तट पर सभी वीर सोच में थे। (0.0s - 3.2s, Frames 0-96)
// Camera: Wide panoramic establishing composition
// ============================================================================
export function renderRamayanaScene1_OceanChallenge(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;
  const oceanWind = Math.sin(localTime * 2.5) * 0.08;

  ctx.save();
  // Wide panoramic camera slow pan
  const camPanX = lerp(-30, 20, progress);
  ctx.translate(camPanX, 0);

  // 1. Draw Kishkindha coastal environment (wide ocean)
  drawPremiumKishkindhaSeashore(ctx, width + 60, height, localTime, oceanWind);

  // 2. Silhouetted Vanara Army on cliff watching the turbulent ocean
  drawVanaraWarriorsSilhouette(ctx, 320, 1420, 0.75, localTime);
  drawVanaraWarriorsSilhouette(ctx, 480, 1440, 0.82, localTime + 0.5);
  drawVanaraWarriorsSilhouette(ctx, 640, 1430, 0.78, localTime + 1.0);

  // Bring the hero into the foreground while retaining the horizon and the council.
  renderHanumanPremium(ctx, {
    x: 745,
    y: 1530,
    scale: lerp(0.93, 1.00, progress),
    powerStance: 0.0,
    headPan: -0.25,
    headTilt: 0.05,
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: -0.3,
    gazeY: 0.2,
    breath: Math.sin(localTime * 2.2) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 2: VANARA UNCERTAINTY — ANGADA & WARRIORS IN COUNCIL
// Beat 2: लंका तक इतनी विशाल छलाँग कौन लगाएगा? (3.2s - 6.08s, Frames 96-182)
// Camera: Medium-shot Vanara Council / Sea Cliff Edge
// ============================================================================
export function renderRamayanaScene2_VanaraUncertainty(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;
  const oceanWind = Math.sin(localTime * 3.0) * 0.1;

  ctx.save();
  drawPremiumKishkindhaSeashore(ctx, width, height, localTime, oceanWind);

  // The council becomes the focus after the cut. Keep Angada readable against the sea.
  const tTurn = easeInOutCubic(clamp(progress / 0.7, 0, 1));
  drawVanaraWarriorsSilhouette(ctx, 710, 1430, 1.14, localTime);
  drawVanaraWarriorsSilhouette(ctx, 876, 1445, 1.08, localTime + 0.7);
  ctx.translate(lerp(410, 470, tTurn), 1450);
  ctx.scale(2.55, 2.55);
  drawAngadaCouncilHero(ctx, 0, 0, tTurn, localTime);

  ctx.restore();
}

// ============================================================================
// SCENE 3: HANUMAN'S SILENCE — CONTEMPLATIVE CLOSE-UP
// Beat 3: हनुमान जी शांत बैठे थे। (6.08s - 8.16s, Frames 182-245)
// Camera: Intimate Medium Close-up on Hanuman
// ============================================================================
export function renderRamayanaScene3_HanumanSilence(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;
  const breath = Math.sin(localTime * 2.0) * 0.5 + 0.5;

  ctx.save();
  // Push in gently with breathing room above the crown.
  ctx.translate(width * 0.5, height * 0.55);
  const push = lerp(1.21, 1.31, easeInOutCubic(progress));
  ctx.scale(push, push);
  ctx.translate(-width * 0.5, -height * 0.55);

  // Soft atmospheric background (deep ocean blur)
  drawPremiumKishkindhaSeashore(ctx, width, height, localTime, 0.04);

  // Vignette shadow for intimate focus
  const vig = ctx.createRadialGradient(width * 0.5, height * 0.5, 300, width * 0.5, height * 0.5, 900);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(10, 5, 2, 0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  // Hanuman in quiet introspective meditation
  const gazeProg = Math.sin(progress * Math.PI);
  renderHanumanPremium(ctx, {
    x: 540,
    y: 1380,
    scale: 1.15,
    powerStance: 0.0,
    headPan: -0.12 + gazeProg * 0.04,
    headTilt: lerp(0.09, -0.015, gazeProg),
    blink: Math.max(0, 1 - Math.abs(progress - 0.6) / 0.055),
    gazeX: -0.15,
    gazeY: 0.28,
    browRaise: -0.12,
    determination: 0.2,
    tailCurl: 0.42,
    tailSway: 0.05,
    sashSway: 0.06,
    breath: breath,
    leftArm: {
      shoulderAngle: 0.28,
      elbowAngle: lerp(0.58, 0.76, gazeProg),
      wristAngle: -0.05,
      mudra: 'thoughtful_chin_touch',
    },
    rightArm: {
      shoulderAngle: -0.2,
      elbowAngle: 0.35,
      wristAngle: 0.05,
      mudra: 'relaxed',
    },
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 4: JAMBAVAN'S REMINDER — MEANINGFUL TWO-CHARACTER INTERACTION
// Beat 4: तभी वृद्ध जाम्बवान आगे आए। उन्होंने हनुमान को उनकी अद्भुत शक्ति और साहस याद दिलाया।
// (8.16s - 14.8s, Frames 245-444)
// Camera: Balanced Dynamic Two-Shot
// ============================================================================
export function renderRamayanaScene4_JambavanReminder(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;
  const oceanWind = Math.sin(localTime * 2.8) * 0.08;
  const breath = Math.sin(localTime * 2.4) * 0.5 + 0.5;

  ctx.save();
  // Balanced two-character composition
  ctx.translate(width * 0.5, height * 0.66);
  ctx.scale(1.08, 1.08);
  ctx.translate(-width * 0.5, -height * 0.66);

  drawPremiumKishkindhaSeashore(ctx, width, height, localTime, oceanWind);

  const groundY = 1460;

  // Jambavan steps forward with staff, speaking with deep wisdom
  const walkProg = easeOutCubic(clamp(progress / 0.5, 0, 1));
  const jambavanX = lerp(280, 375, walkProg);
  const speechPhoneme = Math.abs(Math.sin(localTime * 8.5)) * 0.8 * (progress < 0.9 ? 1 : 0);

  renderJambavanPremium(ctx, {
    x: jambavanX,
    y: groundY,
    scale: 0.96,
    headPan: 0.3,
    headTilt: 0.02,
    speechOpen: speechPhoneme,
    breath: breath,
    leftArm: {
      shoulderAngle: lerp(0.2, 0.55, walkProg),
      elbowAngle: lerp(0.35, 0.68, walkProg),
      wristAngle: -0.12,
      mudra: 'abhaya',
    },
    rightArm: {
      shoulderAngle: -0.15,
      elbowAngle: 0.22,
      wristAngle: 0.0,
      mudra: 'staff_grip',
    },
    staffAngle: 0.04,
    beardSway: oceanWind * 0.9,
    robeSway: oceanWind * 1.2,
    showFloorShadow: true,
  });

  // Hanuman turns head towards Jambavan, posture transforming as memory returns
  const tListen = easeInOutCubic(clamp(progress / 0.7, 0, 1));
  renderHanumanPremium(ctx, {
    x: 740,
    y: groundY,
    scale: 1.0,
    powerStance: 0.0,
    headPan: lerp(-0.15, 0.38, tListen),
    headTilt: lerp(0.04, -0.04, tListen) + 0.10 * Math.sin(Math.PI * clamp((progress - 0.40) / 0.38, 0, 1)),
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: lerp(0.0, -0.55, tListen),
    gazeY: lerp(0.2, -0.1, tListen),
    browRaise: lerp(-0.1, 0.3, tListen),
    determination: lerp(0.2, 0.75, tListen),
    tailCurl: 0.55 + Math.sin(localTime * 2.5) * 0.1,
    tailSway: oceanWind * 1.5,
    sashSway: oceanWind * 1.3,
    breath: breath,
    leftArm: {
      shoulderAngle: lerp(0.25, 0.18, tListen),
      elbowAngle: lerp(0.55, 0.25, tListen),
      wristAngle: -0.05,
      mudra: 'relaxed',
    },
    rightArm: {
      shoulderAngle: -0.18,
      elbowAngle: 0.28,
      wristAngle: 0.05,
      mudra: 'relaxed',
    },
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 5: HANUMAN'S AWAKENING — MONUMENTAL HEROIC PREPARATION
// Beat 5: बात सुनते ही हनुमान का आत्मविश्वास जाग उठा। वे उठे, सामने फैले समुद्र को देखा...
// (14.8s - 23.92s, Frames 444-718)
// Camera: Low-Angle Heroic Stature, Golden Tejas Aura
// ============================================================================
export function renderRamayanaScene5_HanumanAwakening(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;
  const oceanWind = Math.sin(localTime * 3.5) * 0.14;
  const breath = Math.sin(localTime * 2.6) * 0.5 + 0.5;

  ctx.save();
  // Heroic low angle camera tilt upwards
  const camTiltY = lerp(0, -40, progress);
  ctx.translate(width * 0.5, height * 0.68 + camTiltY);
  ctx.scale(1.18, 1.18);
  ctx.translate(-width * 0.5, -height * 0.68);

  drawPremiumKishkindhaSeashore(ctx, width, height, localTime, oceanWind);

  const groundY = 1460;
  const awakenProg = easeInOutCubic(clamp(progress * 1.25, 0, 1));

  // Distant Jambavan watching with reverence
  renderJambavanPremium(ctx, {
    x: 210,
    y: groundY,
    scale: 0.78,
    headPan: 0.42,
    headTilt: 0.05,
    speechOpen: 0.0,
    breath: breath,
    leftArm: { shoulderAngle: 0.45, elbowAngle: 0.6, wristAngle: -0.1, mudra: 'abhaya' },
    rightArm: { shoulderAngle: -0.15, elbowAngle: 0.2, wristAngle: 0.0, mudra: 'staff_grip' },
    staffAngle: 0.02,
    beardSway: oceanWind * 0.8,
    robeSway: oceanWind * 1.0,
    showFloorShadow: true,
  });

  // Hanuman rises to monumental stature with flaring Tejas aura
  const fistMudra = awakenProg > 0.3 ? 'resolute_fist' : 'relaxed';
  renderHanumanPremium(ctx, {
    x: 620,
    y: groundY - awakenProg * 25,
    scale: lerp(1.0, 1.13, awakenProg),
    powerStance: awakenProg,
    headPan: lerp(0.2, 0.0, awakenProg),
    headTilt: lerp(0.02, -0.1, awakenProg),
    blink: 0.0,
    gazeX: 0.0,
    gazeY: -0.2,
    browRaise: -0.25,
    determination: 1.0,
    tailCurl: lerp(0.5, 0.98, awakenProg),
    tailSway: oceanWind * 2.2,
    sashSway: oceanWind * 2.0,
    auraIntensity: awakenProg * 0.92,
    breath: breath,
    leftArm: {
      shoulderAngle: lerp(0.28, 0.03, awakenProg) + 0.20 * Math.sin(awakenProg * Math.PI),
      elbowAngle: lerp(0.50, -0.56, awakenProg),
      wristAngle: -0.1,
      mudra: fistMudra,
    },
    rightArm: {
      shoulderAngle: lerp(-0.2, -0.15, awakenProg),
      elbowAngle: lerp(0.3, 0.42, awakenProg),
      wristAngle: 0.1,
      mudra: fistMudra,
    },
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 6: THE LEAP — DYNAMIC AIRBORNE SOARING ACROSS THE OCEAN
// Beat 6: कभी-कभी शक्ति बाहर से नहीं आती। कोई हमें बस याद दिलाता है...
// (23.92s - 30.64s, Frames 718-919)
// Camera: Airborne Dynamic High-Altitude Tracking Composition
// VISIBLY SHOWS THE LEAP OVER THE SEA!
// ============================================================================
export function renderRamayanaScene6_TheLeap(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;

  ctx.save();

  // 1. Draw High-Altitude Airborne Sky & Endless Ocean Below
  drawHighAltitudeOceanAerial(ctx, width, height, progress, localTime);

  // 2. Trailing Golden Wind Speedlines
  drawLeapGoldenSpeedlines(ctx, width, height, progress, localTime);

  // Track the rotated rig envelope while the aerial layers drift independently.
  const camera = ramayanaFlightCamera(progress, localTime, width, height);
  const extend = easeOutCubic(clamp(progress / 0.32, 0, 1));
  const settle = easeInOutCubic(clamp((progress - 0.32) / 0.62, 0, 1));
  ctx.save();
  ctx.translate(camera.x, camera.y);
  ctx.rotate(camera.tilt);

  renderHanumanPremium(ctx, {
    x: 0,
    y: 0,
    scale: camera.scale,
    powerStance: 1.0,
    headPan: 0.05,
    headTilt: -0.15, // Head tilted forward piercing the air
    blink: 0.0,
    gazeX: 0.2,
    gazeY: -0.3,
    browRaise: -0.3,
    determination: 1.0,
    tailCurl: 0.95,
    tailSway: Math.sin(localTime * 6.0) * 0.25,
    sashSway: Math.sin(localTime * 7.0) * 0.35,
    auraIntensity: lerp(1.00, 0.52, settle),
    breath: 0.5 + 0.16 * Math.sin(localTime * 2.6),
    leftArm: {
      shoulderAngle: lerp(0.35, -0.56, extend) + 0.18 * settle,
      elbowAngle: lerp(0.74, -0.28, extend) + 0.22 * settle,
      wristAngle: -0.15,
      mudra: 'resolute_fist',
    },
    rightArm: {
      shoulderAngle: lerp(-0.32, 0.24, extend),
      elbowAngle: lerp(0.28, 0.61, extend),
      wristAngle: 0.1,
      mudra: 'resolute_fist',
    },
    showFloorShadow: false, // In mid-air!
  });

  ctx.restore();

  // 4. Foreground Atmospheric Cloud Whisp
  drawHighAltitudeClouds(ctx, width, height, progress, localTime);

  ctx.restore();
}

// ============================================================================
// HELPER DRAWING PRIMITIVES FOR UNIQUE SCENE COMPOSITIONS
// ============================================================================

function drawVanaraWarriorsSilhouette(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, time: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#18121E'; // Silhouetted warrior tone

  // Torso
  ctx.beginPath();
  ctx.ellipse(0, -60, 26, 45, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head & Crown
  ctx.beginPath();
  ctx.arc(0, -125, 20, 0, Math.PI * 2);
  ctx.fill();

  // Tail
  ctx.beginPath();
  ctx.moveTo(15, -35);
  ctx.bezierCurveTo(40, -40, 55, -90, 45 + Math.sin(time * 3) * 6, -110);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#18121E';
  ctx.stroke();

  // Arms (pointing at ocean)
  ctx.beginPath();
  ctx.moveTo(-18, -85);
  ctx.lineTo(-55, -115 + Math.sin(time * 2) * 5);
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.restore();
}

function drawAngadaCouncilHero(ctx: CanvasRenderingContext2D, x: number, y: number, tTurn: number, time: number): void {
  ctx.save();
  ctx.translate(x, y);

  // Regal bronze armor highlights on silhouetted prince
  const rim = ctx.createLinearGradient(-35, 0, 32, 0);
  rim.addColorStop(0, '#e5a862');
  rim.addColorStop(0.2, '#704738');
  rim.addColorStop(1, '#352735');
  ctx.fillStyle = rim;
  ctx.rotate(lerp(-0.07, 0.08, tTurn));

  // Body
  ctx.beginPath();
  ctx.ellipse(0, -75, 32, 55, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head with royal diadem
  ctx.beginPath();
  ctx.arc(0, -155, 24, 0, Math.PI * 2);
  ctx.fill();

  // Golden diadem crown glint
  ctx.fillStyle = '#DDA836';
  ctx.beginPath();
  ctx.moveTo(-16, -172);
  ctx.lineTo(0, -195);
  ctx.lineTo(16, -172);
  ctx.closePath();
  ctx.fill();

  // Arm shielding eyes towards horizon
  ctx.strokeStyle = '#9e674a';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(-20, -110);
  ctx.lineTo(-65, -155);
  ctx.lineTo(-35, -165);
  ctx.stroke();

  // Royal sash fluttering
  ctx.strokeStyle = '#C84B31';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(15, -60);
  ctx.bezierCurveTo(45, -50, 75, -65 + Math.sin(time * 3.5) * 12, 105, -55);
  ctx.stroke();

  ctx.restore();
}

function drawHighAltitudeOceanAerial(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number, time: number): void {
  // Vast panoramic aerial perspective: Horizon curved in lower third, immense blue-green waters below
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.75);
  skyGrad.addColorStop(0, '#0F1A30');
  skyGrad.addColorStop(0.35, '#1B355A');
  skyGrad.addColorStop(0.7, '#D47E38'); // Sunset glow on horizon
  skyGrad.addColorStop(1, '#FFB266');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Curved horizon of Earth at lower quadrant
  const seaY = height * 0.68;
  const oceanGrad = ctx.createLinearGradient(0, seaY, 0, height);
  oceanGrad.addColorStop(0, '#104E5B');
  oceanGrad.addColorStop(0.5, '#0A333E');
  oceanGrad.addColorStop(1, '#051C22');

  ctx.beginPath();
  ctx.moveTo(0, seaY);
  ctx.bezierCurveTo(width * 0.5, seaY - 18, width * 0.8, seaY - 12, width, seaY);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fillStyle = oceanGrad;
  ctx.fill();

  // Miniature moving whitecap wave patterns on aerial ocean
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 2.0;
  for (let i = 0; i < 16; i++) {
    const wy = seaY + 40 + i * 45;
    const wx = ((i * 137 + time * 65) % (width + 200)) - 100;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx + 30, wy - 4, wx + 60, wy);
    ctx.stroke();
  }
}

function drawLeapGoldenSpeedlines(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number, time: number): void {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 215, 0, 0.45)';
  ctx.lineWidth = 3.0;

  for (let i = 0; i < 12; i++) {
    const startX = ((i * 95 + time * 350) % (width + 400)) - 200;
    const startY = height * 0.2 + i * 55;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(startX + 180, startY - 45); // Upward angle speedline
    ctx.stroke();
  }
  ctx.restore();
}

function drawHighAltitudeClouds(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number, time: number): void {
  ctx.save();
  const cloudX = ((time * 80) % (width + 400)) - 200;
  const grad = ctx.createRadialGradient(cloudX, height * 0.22, 20, cloudX, height * 0.22, 180);
  grad.addColorStop(0, 'rgba(255, 230, 200, 0.25)');
  grad.addColorStop(0.7, 'rgba(255, 210, 170, 0.1)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cloudX, height * 0.22, 180, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
