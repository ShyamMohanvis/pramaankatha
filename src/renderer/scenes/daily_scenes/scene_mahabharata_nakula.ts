/**
 * scene_mahabharata_nakula.ts - Complete scene rendering for daily02_mahabharata_nakula
 * 100% Canvas2D procedural vector rendering using the approved Premium Illustration Engine.
 * Dynamic character acting, walking strides, emotive gestures, speech, & camera moves.
 */

import { drawDwaitaForestLake } from '../../environments/daily_environments/dwaita_forest_lake';
import { renderYudhishthiraPremium } from '../../characters/premium/yudhishthira_premium';
import { drawYaksha, drawRestingBrothers } from '../../characters/daily_characters/yaksha';
import { easeInOutCubic, easeOutCubic, lerp, clamp } from '../../math';

export function renderMahabharataShot(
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
  const forestBreeze = Math.sin(time * 2.5) * 0.06;

  // Cinematic Camera Zoom and Staging
  ctx.save();
  const cameraZoom = 1.0 + progress * 0.05;
  ctx.translate(width * 0.5, height * 0.65);
  ctx.scale(cameraZoom, cameraZoom);
  ctx.translate(-width * 0.5, -height * 0.65);

  // 1. Draw Multi-Plane Sacred Forest Lake Environment
  drawDwaitaForestLake(ctx, width, height, time);

  const groundY = 1460;

  // 2. Shot-Specific Staging & Dynamic Character Acting
  if (shotIndex === 1 || shotIndex === 2) {
    // Shot 1 & 2: Yudhishthira arrives at the lake and sees the four fallen brothers
    // Dynamic motion: Walks forward along riverbank, stops, gazes down in sorrow
    const walkProg = easeOutCubic(clamp(progress / 0.6, 0, 1));
    const yudhiX = lerp(340, 470, walkProg);
    const stepBob = Math.sin(progress * 14) * (1 - walkProg) * 6;
    const griefGaze = easeInOutCubic(clamp((progress - 0.3) / 0.5, 0, 1));

    drawRestingBrothers(ctx, 240, groundY);

    renderYudhishthiraPremium(ctx, {
      x: yudhiX,
      y: groundY + stepBob,
      scale: 0.95,
      headPan: lerp(0.15, -0.25, griefGaze),
      headTilt: lerp(0.02, 0.12, griefGaze),
      blink: (frame % 85 > 80) ? 0.9 : 0.0,
      gazeX: lerp(0.1, -0.4, griefGaze),
      gazeY: lerp(0.1, 0.48, griefGaze), // Looking down at brothers
      browRaise: lerp(0.0, -0.2, griefGaze), // Brow furrowed in grief
      breath: breathCycle,
      speechGesture: 0.0,
      leftArm: {
        shoulderAngle: lerp(0.2, 0.35, griefGaze),
        elbowAngle: lerp(0.4, 0.7, griefGaze),
        wristAngle: -0.1,
        mudra: 'thoughtful_chin_touch',
      },
      rightArm: {
        shoulderAngle: lerp(-0.15, -0.22, griefGaze),
        elbowAngle: lerp(0.3, 0.45, griefGaze),
        wristAngle: 0.05,
        mudra: 'relaxed',
      },
      shawlSway: forestBreeze,
      sashSway: forestBreeze,
      showFloorShadow: true,
    });

  } else if (shotIndex === 3) {
    // Shot 3: Ethereal Yaksha hovers above lake and poses the test
    const hoverY = 990 + Math.sin(time * 2.8) * 18;
    const yakshaPulse = 0.7 + Math.sin(time * 3.5) * 0.3;

    drawRestingBrothers(ctx, 220, groundY);
    drawYaksha(ctx, {
      x: 780,
      y: hoverY,
      scale: 0.92,
      glowProgress: yakshaPulse,
      pulseTime: time,
    });

    // Yudhishthira turns from looking down to looking up at the Yaksha
    const turnToYaksha = easeInOutCubic(clamp(progress / 0.5, 0, 1));

    renderYudhishthiraPremium(ctx, {
      x: 390 + Math.sin(time * 1.5) * 3,
      y: groundY,
      scale: 0.98,
      headPan: lerp(-0.2, 0.32, turnToYaksha),
      headTilt: lerp(0.1, -0.06, turnToYaksha),
      blink: (frame % 90 > 85) ? 0.85 : 0.0,
      gazeX: lerp(-0.3, 0.5, turnToYaksha),
      gazeY: lerp(0.3, -0.25, turnToYaksha),
      browRaise: 0.15,
      breath: breathCycle,
      leftArm: {
        shoulderAngle: 0.32,
        elbowAngle: 0.65,
        wristAngle: -0.1,
        mudra: 'thoughtful_chin_touch',
      },
      rightArm: {
        shoulderAngle: -0.18,
        elbowAngle: 0.35,
        wristAngle: 0.05,
        mudra: 'relaxed',
      },
      shawlSway: forestBreeze,
      sashSway: forestBreeze,
      showFloorShadow: true,
    });

  } else if (shotIndex === 4 || shotIndex === 5) {
    // Shot 4 & 5 (The Dharmic Choice: Nakula):
    // Yudhishthira places hand over heart for Kunti, extends right arm toward Nakula, speaks
    drawRestingBrothers(ctx, 160, groundY);
    drawYaksha(ctx, {
      x: 840,
      y: 1010 + Math.sin(time * 2.5) * 12,
      scale: 0.9,
      glowProgress: 1.0,
      pulseTime: time,
    });

    // Dynamic acting timeline:
    // 0.0 - 0.4: Left hand raises to heart (honoring Mother Kunti)
    // 0.4 - 0.8: Right arm sweeps out towards Nakula (choosing Mother Madri's son)
    // 0.8 - 1.0: Speaks with profound righteousness
    const tKunti = easeInOutCubic(clamp(progress / 0.4, 0, 1));
    const tMadri = easeInOutCubic(clamp((progress - 0.35) / 0.45, 0, 1));
    const speechPhoneme = Math.abs(Math.sin(time * 8.5)) * 0.8 * (progress > 0.25 ? 1 : 0);

    // Emotive downward glance toward Nakula before speaking
    const glanceProg = Math.sin(progress * Math.PI);
    const gazeDown = glanceProg * 0.38;

    renderYudhishthiraPremium(ctx, {
      x: 480 + Math.sin(time * 1.6) * 3,
      y: groundY,
      scale: 1.04,
      headPan: lerp(0.05, 0.18, tMadri) - glanceProg * 0.1,
      headTilt: 0.02 + glanceProg * 0.06,
      blink: (frame % 80 > 75) ? 0.85 : 0.0,
      gazeX: lerp(0.1, 0.3, tMadri) - glanceProg * 0.3,
      gazeY: gazeDown,
      browRaise: 0.12,
      breath: breathCycle,
      speechGesture: speechPhoneme,
      leftArm: {
        shoulderAngle: lerp(0.2, 0.42, tKunti),
        elbowAngle: lerp(0.4, 0.92, tKunti),
        wristAngle: -0.15,
        mudra: 'thoughtful_chin_touch', // Hand placed over heart
      },
      rightArm: {
        shoulderAngle: lerp(-0.15, -0.45, tMadri),
        elbowAngle: lerp(0.3, 0.68, tMadri),
        wristAngle: 0.15,
        mudra: tMadri > 0.4 ? 'open_reach' : 'relaxed', // Extended palm pointing to Nakula
      },
      shawlSway: forestBreeze * 1.3,
      sashSway: forestBreeze * 1.3,
      showFloorShadow: true,
    });

  } else {
    // Shot 6: Life Restored — Divine Dharma Victorious
    // Yaksha beams in approval; Yudhishthira smiles with relief, welcoming his revived brothers
    const reliefSmile = easeOutCubic(clamp(progress / 0.6, 0, 1));

    drawRestingBrothers(ctx, 220, groundY);
    drawYaksha(ctx, {
      x: 780,
      y: 1010 + Math.sin(time * 2.2) * 10,
      scale: 0.95,
      glowProgress: 1.0 + Math.sin(time * 4) * 0.2,
      pulseTime: time,
    });

    renderYudhishthiraPremium(ctx, {
      x: 480,
      y: groundY,
      scale: 1.05,
      headPan: 0.0,
      headTilt: -0.02,
      smile: lerp(0.1, 0.48, reliefSmile),
      blink: (frame % 95 > 90) ? 0.9 : 0.0,
      gazeX: 0.0,
      gazeY: 0.05,
      browRaise: 0.15,
      breath: breathCycle,
      leftArm: {
        shoulderAngle: lerp(0.35, 0.25, reliefSmile),
        elbowAngle: lerp(0.7, 0.42, reliefSmile),
        wristAngle: -0.05,
        mudra: 'abhaya',
      },
      rightArm: {
        shoulderAngle: lerp(-0.35, -0.25, reliefSmile),
        elbowAngle: lerp(0.6, 0.42, reliefSmile),
        wristAngle: 0.05,
        mudra: 'welcoming',
      },
      shawlSway: forestBreeze * 1.2,
      sashSway: forestBreeze * 1.2,
      showFloorShadow: true,
    });
  }

  ctx.restore();
}
