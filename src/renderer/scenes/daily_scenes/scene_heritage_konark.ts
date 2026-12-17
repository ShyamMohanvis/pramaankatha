/**
 * scene_heritage_konark.ts - Complete scene rendering for daily04_heritage_konark
 * 100% Canvas2D procedural vector rendering using the approved Premium Illustration Engine.
 * Dynamic character acting, walking strides, chisel & strike mechanics, & cinematic camera moves.
 */

import { drawKonarkTemple } from '../../environments/daily_environments/konark_sun_temple';
import { drawKonarkWheel } from '../../props/daily_props/konark_wheel';
import { renderSculptorPremium } from '../../characters/premium/sculptor_premium';
import { easeInOutCubic, easeOutCubic, lerp, clamp } from '../../math';

export function renderKonarkShot(
  ctx: CanvasRenderingContext2D,
  shotIndex: number,
  frame: number,
  totalFrames: number,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = totalFrames > 1 ? frame / (totalFrames - 1) : 0;
  const time = frame / 30;
  const breathCycle = Math.sin(time * 2.2) * 0.5 + 0.5;

  // Cinematic Camera Zoom and Staging
  ctx.save();
  const cameraZoom = 1.0 + progress * 0.06;
  ctx.translate(width * 0.5, height * 0.65);
  ctx.scale(cameraZoom, cameraZoom);
  ctx.translate(-width * 0.5, -height * 0.65);

  // 1. Draw Konark Temple Sunrise Environment (with god rays & birds)
  drawKonarkTemple(ctx, width, height, time);

  const groundY = 1460;

  // 2. Shot-Specific Staging & Dynamic Character Acting
  if (shotIndex === 1) {
    // Shot 1: Monumental stone chariot reveal (Grand panoramic dawn)
    // Dynamic motion: Camera sweeps across plinth; artisan walks into frame carrying iron chisel & mallet
    drawKonarkWheel(ctx, width * 0.45, height * 0.66, 310, 0.4);

    const walkProg = easeOutCubic(clamp(progress / 0.75, 0, 1));
    const sculptorX = lerp(1120, 840, walkProg);
    const stepBob = Math.sin(progress * 14) * (1 - walkProg) * 6;

    renderSculptorPremium(ctx, {
      x: sculptorX,
      y: groundY + stepBob,
      scale: 0.95,
      pose: 'walking',
      walkProgress: progress * 2.5,
      headPan: -0.22,
      headTilt: 0.02,
      blink: (frame % 85 > 80) ? 0.9 : 0.0,
      gazeX: -0.35,
      gazeY: 0.1,
      breath: breathCycle,
      showFloorShadow: true,
    });

  } else if (shotIndex === 2) {
    // Shot 2 (Hardest Action / 13th-Century Artisan Chisel & Strike):
    // Natural compound strike cadence: Strike 1 -> Quick Strike 2 -> Inspection Pause
    drawKonarkWheel(ctx, 360, height * 0.65, 330, 0.5);

    // Dynamic shift of artisan's position and focus
    const shiftX = Math.sin(progress * Math.PI) * 12;
    const compoundFrame = frame % 45;
    let strikeCycle = 0.0;
    if (compoundFrame < 18) {
      // Strike 1: Wind-up, strike, recoil (0 to 18)
      strikeCycle = compoundFrame / 18;
    } else if (compoundFrame < 32) {
      // Strike 2: Sharp follow-up chisel tap (18 to 32)
      strikeCycle = (compoundFrame - 18) / 14;
    } else {
      // Inspection micro-pause: chisel tip resting firmly on stone relief
      strikeCycle = 0.12;
    }

    const tBlink = (frame % 75 > 70) ? 0.85 : 0.0;
    const isInspecting = compoundFrame >= 32;

    renderSculptorPremium(ctx, {
      x: 740 + shiftX,
      y: groundY,
      scale: 1.05,
      pose: isInspecting ? 'inspecting' : 'chiseling',
      strikeProgress: strikeCycle,
      headPan: isInspecting ? -0.25 : -0.15,
      headTilt: isInspecting ? 0.04 : -0.06,
      blink: tBlink,
      gazeX: -0.5,
      gazeY: 0.42,
      breath: breathCycle,
      showFloorShadow: true,
    });

  } else if (shotIndex === 3) {
    // Shot 3: Close-up on the monumental sundial wheels and time calculation
    // Dynamic motion: Camera zooms into the 16 spokes, artisan reaches out to read the sundial shadow
    drawKonarkWheel(ctx, 420, height * 0.64, 380, 0.65);

    const inspectProg = easeInOutCubic(clamp(progress / 0.6, 0, 1));
    const sculptorX = lerp(860, 780, inspectProg);

    renderSculptorPremium(ctx, {
      x: sculptorX,
      y: groundY,
      scale: 1.06,
      pose: 'inspecting',
      headPan: -0.28,
      headTilt: lerp(-0.02, 0.06, inspectProg),
      blink: (frame % 80 > 75) ? 0.9 : 0.0,
      gazeX: -0.45,
      gazeY: 0.25,
      breath: breathCycle,
      showFloorShadow: true,
    });

  } else if (shotIndex === 4 || shotIndex === 5) {
    // Shot 4 & 5: Intricate stone craftsmanship and living architectural heritage
    // Artisan chisels along the outer rim beadwork, stepping slightly to adjust stance
    drawKonarkWheel(ctx, 400, height * 0.65, 340, 0.55);

    const stepProg = Math.sin(progress * Math.PI);
    const compoundFrame = (frame + 12) % 45;
    let strikeCycle = 0.0;
    if (compoundFrame < 18) {
      strikeCycle = compoundFrame / 18;
    } else if (compoundFrame < 32) {
      strikeCycle = (compoundFrame - 18) / 14;
    } else {
      strikeCycle = 0.1;
    }

    const tSpeech = Math.abs(Math.sin(time * 7.0)) * 0.5; // Chanting / reciting sthapati shilpa shastra verses

    renderSculptorPremium(ctx, {
      x: 790 + stepProg * 14,
      y: groundY,
      scale: 1.02,
      pose: 'chiseling',
      strikeProgress: strikeCycle,
      headPan: -0.18,
      headTilt: -0.04,
      speechOpen: tSpeech,
      blink: (frame % 85 > 80) ? 0.85 : 0.0,
      gazeX: -0.45,
      gazeY: 0.4,
      breath: breathCycle,
      showFloorShadow: true,
    });

  } else {
    // Shot 6: Living heritage in eternal stone / Surya devotion
    // Artisan steps back and turns toward the rising sun in reverence before the completed wheel
    drawKonarkWheel(ctx, width * 0.42, height * 0.66, 360, 0.5);

    const devotionProg = easeOutCubic(clamp(progress / 0.6, 0, 1));
    const sculptorX = lerp(800, 830, devotionProg);

    renderSculptorPremium(ctx, {
      x: sculptorX,
      y: groundY,
      scale: 1.0,
      pose: 'reverence',
      headPan: lerp(-0.2, 0.05, devotionProg),
      headTilt: lerp(-0.04, -0.12, devotionProg), // Gazing up in reverence at the monumental temple
      blink: (frame % 90 > 85) ? 0.9 : 0.0,
      gazeX: 0.1,
      gazeY: -0.25,
      breath: breathCycle,
      showFloorShadow: true,
    });
  }

  ctx.restore();
}
