/**
 * scene_upanishad_salt.ts - Complete scene rendering for daily03_upanishad_salt
 * 100% Canvas2D procedural vector rendering using the approved Premium Illustration Engine.
 * Dynamic character acting, hand-to-bowl interactions, sipping mechanics, & camera moves.
 */

import { drawVedicHermitage } from '../../environments/daily_environments/vedic_hermitage';
import {
  renderUddalakaPremium,
  renderShvetaketuPremium,
} from '../../characters/premium/upanishad_characters_premium';
import { easeInOutCubic, easeOutCubic, lerp, clamp } from '../../math';

export function renderUpanishadShot(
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
  const cameraZoom = 1.0 + progress * 0.05;
  ctx.translate(width * 0.5, height * 0.65);
  ctx.scale(cameraZoom, cameraZoom);
  ctx.translate(-width * 0.5, -height * 0.65);

  // 1. Draw Vedic Hermitage Environment
  drawVedicHermitage(ctx, width, height);

  const groundY = 1450;

  // 2. Shot-Specific Staging & Dynamic Character Acting
  if (shotIndex === 1 || shotIndex === 2) {
    // Shot 1 & 2: Sage Uddalaka instructs Shvetaketu to put salt in water
    // Dynamic motion: Uddalaka speaks and gestures; Shvetaketu listens and bows head
    const tTeach = 0.5 + Math.sin(time * 4.0) * 0.35;
    const tSpeech = Math.abs(Math.sin(time * 8.0)) * 0.7 * (progress < 0.85 ? 1 : 0);

    renderUddalakaPremium(ctx, {
      x: 360,
      y: groundY,
      scale: 0.96,
      headPan: 0.25 + Math.sin(time * 1.5) * 0.04,
      headTilt: 0.03 + Math.sin(time * 2.0) * 0.02,
      teachingGesture: tTeach,
      breath: breathCycle,
      showFloorShadow: true,
    });

    const nodListen = Math.sin(progress * 10) * 0.04;
    renderShvetaketuPremium(ctx, {
      x: 740,
      y: groundY,
      scale: 0.94,
      headPan: -0.22,
      headTilt: -0.02 + nodListen,
      sipAction: 0.0,
      wonder: 0.25,
      breath: breathCycle,
      showFloorShadow: true,
    });

  } else if (shotIndex === 3) {
    // Shot 3: Next morning — Shvetaketu searches for the salt in the bowl and finds nothing
    // Dynamic motion: Shvetaketu tilts head side to side, peers into the bowl, then looks up in wonder
    const peerProg = easeInOutCubic(clamp(progress / 0.6, 0, 1));
    const searchTilt = Math.sin(progress * 12) * 0.08;
    const wonderEyes = lerp(0.3, 0.9, peerProg);

    renderUddalakaPremium(ctx, {
      x: 360,
      y: groundY,
      scale: 0.96,
      headPan: 0.28,
      headTilt: 0.04,
      teachingGesture: 0.3,
      breath: breathCycle,
      showFloorShadow: true,
    });

    renderShvetaketuPremium(ctx, {
      x: 740,
      y: groundY,
      scale: 0.95,
      headPan: lerp(-0.25, -0.35, peerProg),
      headTilt: lerp(-0.06, 0.08, peerProg) + searchTilt,
      sipAction: lerp(0.0, 0.25, peerProg), // Brings bowl slightly closer
      wonder: wonderEyes,
      breath: breathCycle,
      showFloorShadow: true,
    });

  } else if (shotIndex === 4 || shotIndex === 5) {
    // Shot 4 & 5: The Tasting Experiment:
    // Uddalaka prompts him ("Sip from the surface; sip from the middle");
    // Shvetaketu lifts the earthen bowl to his lips, sips, and gasps with revelation!
    // Dynamic sipping arc: 0.0 -> 0.4 (lifts to mouth), 0.4 -> 0.7 (sips), 0.7 -> 1.0 (lowers and gasps)
    let sipProgress = 0.0;
    if (progress < 0.35) {
      sipProgress = easeInOutCubic(progress / 0.35) * 0.88;
    } else if (progress < 0.65) {
      sipProgress = 0.88 + Math.sin((progress - 0.35) / 0.3 * Math.PI) * 0.08;
    } else {
      sipProgress = (1.0 - easeOutCubic((progress - 0.65) / 0.35)) * 0.88;
    }

    const tUddalakaSpeech = Math.abs(Math.sin(time * 7.5)) * 0.65;
    renderUddalakaPremium(ctx, {
      x: 350,
      y: groundY,
      scale: 0.98,
      headPan: 0.26,
      headTilt: 0.03,
      teachingGesture: 0.6 + tUddalakaSpeech * 0.3,
      breath: breathCycle,
      showFloorShadow: true,
    });

    const sipWonder = progress > 0.5 ? 0.95 : 0.6;
    renderShvetaketuPremium(ctx, {
      x: 740,
      y: groundY,
      scale: 1.0,
      headPan: lerp(-0.15, -0.22, sipProgress),
      headTilt: lerp(-0.04, -0.12, sipProgress), // Tilts head slightly back to sip
      sipAction: sipProgress,
      wonder: sipWonder,
      breath: breathCycle,
      showFloorShadow: true,
    });

  } else {
    // Shot 6: Philosophical culmination ("Tat Tvam Asi" - That Thou Art)
    // Uddalaka extends arms in expansive divine teaching gesture; Shvetaketu stands enlightened
    const revealProg = easeOutCubic(clamp(progress / 0.7, 0, 1));

    renderUddalakaPremium(ctx, {
      x: 380,
      y: groundY,
      scale: 1.04,
      headPan: 0.2,
      headTilt: 0.02,
      teachingGesture: lerp(0.5, 0.95, revealProg),
      breath: breathCycle,
      showFloorShadow: true,
    });

    renderShvetaketuPremium(ctx, {
      x: 740,
      y: groundY,
      scale: 0.96,
      headPan: -0.2,
      headTilt: -0.02,
      sipAction: 0.0,
      wonder: lerp(0.75, 1.0, revealProg),
      breath: breathCycle,
      showFloorShadow: true,
    });
  }

  ctx.restore();
}
