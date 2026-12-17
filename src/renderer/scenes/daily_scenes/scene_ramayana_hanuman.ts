/**
 * scene_ramayana_hanuman.ts - Complete scene rendering for daily01_ramayana_hanuman
 * 100% Canvas2D procedural vector rendering using the approved Premium Illustration Engine.
 * Dynamic character acting, fluid joint interpolation, breathing, speech & camera moves.
 */

import { drawPremiumKishkindhaSeashore } from '../../environments/premium_kishkindha_seashore';
import { renderHanumanPremium } from '../../characters/premium/hanuman_premium';
import { renderJambavanPremium } from '../../characters/premium/jambavan_premium';
import { easeInOutCubic, easeOutCubic, lerp, clamp } from '../../math';

export function renderRamayanaShot(
  ctx: CanvasRenderingContext2D,
  shotIndex: number,
  frame: number,
  totalFrames: number,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = totalFrames > 1 ? frame / (totalFrames - 1) : 0;
  const time = frame / 30;
  const breathCycle = Math.sin(time * 2.4) * 0.5 + 0.5;
  const oceanWindSway = Math.sin(time * 2.8) * 0.08;

  // Cinematic Camera Zoom and Framing
  ctx.save();
  const cameraZoom = 1.0 + progress * 0.06; // Smooth 6% push-in
  ctx.translate(width * 0.5, height * 0.65);
  ctx.scale(cameraZoom, cameraZoom);
  ctx.translate(-width * 0.5, -height * 0.65);

  // 1. Draw Multi-Plane Cinematic Coastal Environment
  drawPremiumKishkindhaSeashore(ctx, width, height, time, oceanWindSway);

  const groundY = 1460;

  // 2. Shot-Specific Staging & Dynamic Character Acting
  if (shotIndex === 1 || shotIndex === 2) {
    // Shot 1 & 2: Ocean crisis, vastness & humble contemplation
    // Dynamic motion: Hanuman looks down at the crashing surf, then slowly turns head toward ocean
    const tHead = easeInOutCubic(clamp((progress - 0.25) / 0.5, 0, 1));
    const headPan = lerp(0.25, -0.18, tHead);
    const headTilt = lerp(0.08, -0.03, tHead);
    const gazeX = lerp(-0.35, 0.45, tHead);
    const gazeY = lerp(0.4, -0.1, tHead);
    const blink = (frame % 75 > 70) ? 0.9 : 0.0;

    renderHanumanPremium(ctx, {
      x: 420 + Math.sin(time * 1.2) * 4,
      y: groundY,
      scale: 0.92,
      powerStance: 0.0,
      headPan,
      headTilt,
      blink,
      gazeX,
      gazeY,
      browRaise: -0.05 + tHead * 0.15,
      determination: 0.1 + tHead * 0.2,
      tailCurl: 0.35 + Math.sin(time * 2.0) * 0.1,
      tailSway: oceanWindSway * 1.4,
      sashSway: oceanWindSway * 1.2,
      breath: breathCycle,
      leftArm: {
        shoulderAngle: lerp(0.45, 0.38, tHead),
        elbowAngle: lerp(0.95, 0.75, tHead),
        wristAngle: -0.1,
        mudra: 'thoughtful_chin_touch',
      },
      rightArm: {
        shoulderAngle: -0.15,
        elbowAngle: 0.25 + Math.sin(time * 2.4) * 0.05,
        wristAngle: 0.05,
        mudra: 'relaxed',
      },
      showFloorShadow: true,
    });

  } else if (shotIndex === 3) {
    // Shot 3: Hanuman seated in silent meditation as ancient advice approaches
    const tBlink = (frame % 80 > 76) ? 0.85 : 0.0;
    const chinShift = Math.sin(time * 1.8) * 0.04;

    renderHanumanPremium(ctx, {
      x: 520,
      y: groundY,
      scale: 0.96,
      powerStance: 0.0,
      headPan: -0.15 + chinShift,
      headTilt: 0.04,
      blink: tBlink,
      gazeX: -0.1,
      gazeY: 0.2,
      browRaise: -0.1,
      determination: 0.25,
      tailCurl: 0.45 + Math.sin(time * 2.2) * 0.08,
      tailSway: oceanWindSway * 1.4,
      sashSway: oceanWindSway * 1.2,
      breath: breathCycle,
      leftArm: {
        shoulderAngle: 0.25,
        elbowAngle: 0.55 + chinShift,
        wristAngle: 0.0,
        mudra: 'relaxed',
      },
      rightArm: {
        shoulderAngle: -0.22,
        elbowAngle: 0.45,
        wristAngle: 0.05,
        mudra: 'relaxed',
      },
      showFloorShadow: true,
    });

  } else if (shotIndex === 4) {
    // Shot 4: Jambavan steps forward, staff in hand, reminding Hanuman of his lineage
    // Dynamic motion: Jambavan walks forward with weight shift, arm gesturing
    const walkProg = easeOutCubic(clamp(progress / 0.7, 0, 1));
    const jambavanX = lerp(200, 310, walkProg);
    const jambavanBob = Math.sin(progress * 14) * (1 - walkProg) * 8;
    const speechPhoneme = Math.abs(Math.sin(time * 9.0)) * 0.75 * (progress < 0.88 ? 1 : 0);

    renderJambavanPremium(ctx, {
      x: jambavanX,
      y: groundY + jambavanBob,
      scale: 0.94,
      headPan: 0.28,
      headTilt: 0.02,
      speechOpen: speechPhoneme,
      breath: breathCycle,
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
      staffAngle: 0.04 + Math.sin(time * 2.0) * 0.03,
      beardSway: oceanWindSway * 0.9,
      robeSway: oceanWindSway * 1.2,
      showFloorShadow: true,
    });

    // Seated Hanuman turns head towards Jambavan, listening intently
    const turnToJambavan = easeInOutCubic(clamp(progress / 0.6, 0, 1));
    renderHanumanPremium(ctx, {
      x: 720,
      y: groundY,
      scale: 0.98,
      powerStance: 0.0,
      headPan: lerp(-0.1, 0.38, turnToJambavan),
      headTilt: lerp(0.02, -0.04, turnToJambavan),
      blink: (frame % 90 > 85) ? 0.9 : 0.0,
      gazeX: lerp(0.1, -0.5, turnToJambavan),
      gazeY: lerp(0.2, -0.1, turnToJambavan),
      browRaise: lerp(0.0, 0.3, turnToJambavan),
      determination: lerp(0.2, 0.65, turnToJambavan),
      tailCurl: 0.5 + Math.sin(time * 2.5) * 0.12,
      tailSway: oceanWindSway * 1.5,
      sashSway: oceanWindSway * 1.3,
      breath: breathCycle,
      leftArm: {
        shoulderAngle: 0.22,
        elbowAngle: 0.35,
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

  } else if (shotIndex === 5) {
    // Shot 5 (Hardest Action / Power Awakening):
    // Hanuman actively rises from seated to full monumental power stance, aura flaring
    const awakenProg = easeInOutCubic(clamp(progress * 1.25, 0, 1));

    // Distant Jambavan watching with growing awe
    renderJambavanPremium(ctx, {
      x: 230,
      y: groundY,
      scale: 0.82,
      headPan: 0.38,
      headTilt: 0.04,
      speechOpen: 0.0,
      breath: breathCycle,
      leftArm: {
        shoulderAngle: 0.48,
        elbowAngle: 0.6,
        wristAngle: -0.1,
        mudra: 'abhaya',
      },
      rightArm: {
        shoulderAngle: -0.15,
        elbowAngle: 0.2,
        wristAngle: 0.0,
        mudra: 'staff_grip',
      },
      staffAngle: 0.02,
      beardSway: oceanWindSway * 0.7,
      robeSway: oceanWindSway * 0.9,
      showFloorShadow: true,
    });

    // Hanuman rises into monumental heroic stature
    const hanumanScale = lerp(0.96, 1.15, awakenProg);
    const hanumanY = groundY - awakenProg * 18; // Physical rise off the rock
    const leftArmShoulder = lerp(0.25, 0.18, awakenProg);
    const leftArmElbow = lerp(0.45, -0.38, awakenProg);
    const rightArmShoulder = lerp(-0.2, -0.18, awakenProg);
    const rightArmElbow = lerp(0.3, 0.38, awakenProg);
    const fistMudra = awakenProg > 0.35 ? 'resolute_fist' : 'relaxed';

    renderHanumanPremium(ctx, {
      x: 630 + Math.sin(time * 2.0) * 3,
      y: hanumanY,
      scale: hanumanScale,
      powerStance: awakenProg,
      headPan: lerp(0.25, 0.0, awakenProg),
      headTilt: lerp(0.02, -0.08, awakenProg),
      blink: 0.0,
      gazeX: lerp(-0.2, 0.0, awakenProg),
      gazeY: lerp(0.1, -0.15, awakenProg),
      browRaise: -0.22,
      determination: lerp(0.5, 1.0, awakenProg),
      tailCurl: lerp(0.5, 0.95, awakenProg) + Math.sin(time * 3.5) * 0.08,
      tailSway: oceanWindSway * (1.5 + awakenProg * 1.5),
      sashSway: oceanWindSway * (1.2 + awakenProg * 1.5),
      auraIntensity: awakenProg * 1.3,
      breath: breathCycle,
      leftArm: {
        shoulderAngle: leftArmShoulder,
        elbowAngle: leftArmElbow,
        wristAngle: -0.1,
        mudra: fistMudra,
      },
      rightArm: {
        shoulderAngle: rightArmShoulder,
        elbowAngle: rightArmElbow,
        wristAngle: 0.1,
        mudra: fistMudra,
      },
      showFloorShadow: true,
    });

  } else {
    // Shot 6: Monumental Full Realization / Preparing for the Leap
    // Hanuman crouches and rocks back ready to spring across the ocean
    const leapCrouch = Math.sin(time * 3.0) * 12;

    renderHanumanPremium(ctx, {
      x: 540,
      y: groundY + leapCrouch,
      scale: 1.12,
      powerStance: 1.0,
      headPan: 0.0,
      headTilt: -0.06 + Math.sin(time * 2.0) * 0.03,
      blink: 0.0,
      gazeX: 0.0,
      gazeY: -0.15,
      browRaise: -0.18,
      determination: 1.0,
      tailCurl: 0.92 + Math.sin(time * 4.0) * 0.1,
      tailSway: oceanWindSway * 2.2,
      sashSway: oceanWindSway * 2.0,
      auraIntensity: 1.1 + Math.sin(time * 3.0) * 0.2,
      breath: breathCycle,
      leftArm: {
        shoulderAngle: 0.22 + Math.sin(time * 3.0) * 0.05,
        elbowAngle: -0.42,
        wristAngle: -0.1,
        mudra: 'resolute_fist',
      },
      rightArm: {
        shoulderAngle: -0.22 - Math.sin(time * 3.0) * 0.05,
        elbowAngle: 0.42,
        wristAngle: 0.1,
        mudra: 'resolute_fist',
      },
      showFloorShadow: true,
    });
  }

  ctx.restore();
}
