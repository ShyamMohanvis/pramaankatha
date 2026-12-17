/**
 * hanuman_jambavan_benchmark.ts - Authoritative 5-Second Benchmark Scene
 * Scene: "Jambavan reminds Hanuman of his forgotten strength"
 * 150 frames @ 30 FPS (5.0 seconds).
 *
 * Visual Staging:
 * - Detailed rocky coastal environment of Mahendra Parvata overlooking the southern ocean.
 * - Hanuman begins in a thoughtful, contemplative seated pose.
 * - Jambavan walks in with staff, plants it, and gestures with impassioned counsel.
 * - Hanuman looks up, expression transforms from humble reflection to heroic resolve.
 * - Hanuman rises into a monumental power stance; golden aura ignites; tail arches high.
 * - Continuous natural ocean wave swells, secondary drapery sway, and camera push-in.
 * 100% executable TypeScript Canvas code. Zero raster dependencies.
 */

import {
  HanumanPremiumParams,
  renderHanumanPremium,
} from '../characters/premium/hanuman_premium';
import {
  JambavanPremiumParams,
  renderJambavanPremium,
} from '../characters/premium/jambavan_premium';
import { drawPremiumKishkindhaSeashore } from '../environments/premium_kishkindha_seashore';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function getBenchmarkSceneParams(frame: number, totalFrames: number = 150): {
  hanuman: HanumanPremiumParams;
  jambavan: JambavanPremiumParams;
  cameraScale: number;
  cameraPanX: number;
  time: number;
} {
  const fps = 30;
  const time = frame / fps;
  const t = Math.max(0, Math.min(5.0, time));

  const breathCycle = Math.sin(time * 2.2) * 0.5 + 0.5;
  const oceanWindSway = Math.sin(time * 2.8) * 0.08;

  // Ground level for characters on the coastal rock platform
  const groundY = 1460;

  // Default initial states:
  // Hanuman: Seated on seaside boulder at x: 380, contemplative
  let hX = 380;
  let hY = groundY;
  let hScale = 0.98;
  let hPowerStance = 0.0;
  let hHeadPan = 0.25;
  let hHeadTilt = 0.08;
  let hBlink = 0.15;
  let hGazeX = -0.3;
  let hGazeY = 0.45;
  let hBrowRaise = -0.05;
  let hDetermination = 0.0;
  let hAuraIntensity = 0.15;
  let hTailCurl = 0.35;
  let hLeftArmShoulder = 0.45;
  let hLeftArmElbow = 0.95;
  let hLeftMudra: 'thoughtful_chin_touch' | 'resolute_fist' | 'relaxed' = 'thoughtful_chin_touch';
  let hRightArmShoulder = -0.15;
  let hRightArmElbow = 0.35;
  let hRightMudra: 'relaxed' | 'resolute_fist' = 'relaxed';

  // Jambavan: Walking in from right (x: 890 -> 730)
  let jX = 890;
  let jY = groundY;
  let jScale = 0.96;
  let jWalkPhase = 0.0;
  let jSpeechOpen = 0.0;
  let jHeadPan = -0.35;
  let jHeadTilt = 0.04;
  let jLeftArmShoulder = 0.25;
  let jLeftArmElbow = 0.45;
  let jLeftMudra: 'relaxed' | 'chin_mudra' | 'abhaya' = 'relaxed';
  let jStaffAngle = 0.05;

  // Stage 1 (0.0s - 1.2s): Contemplation & Jambavan's Approach
  if (t <= 1.2) {
    const p1 = t / 1.2;
    jX = lerp(890, 770, p1);
    jWalkPhase = p1 * 2.5;
    jLeftArmShoulder = lerp(0.25, 0.55, p1);
    jLeftArmElbow = lerp(0.45, 0.75, p1);
    hTailCurl = 0.35 + Math.sin(time * 2.0) * 0.06;

  // Stage 2 (1.2s - 2.5s): Jambavan Halts & Speaks Impassioned Counsel
  } else if (t > 1.2 && t <= 2.5) {
    const p2 = (t - 1.2) / 1.3;
    const easeP2 = easeInOutCubic(p2);

    jX = lerp(770, 730, Math.min(1.0, p2 * 1.5));
    jWalkPhase = 0.0;
    jStaffAngle = 0.02;

    jLeftArmShoulder = lerp(0.55, 0.85, easeP2);
    jLeftArmElbow = lerp(0.75, 1.05, easeP2);
    jLeftMudra = 'chin_mudra';
    jSpeechOpen = 0.35 + Math.abs(Math.sin(time * 10)) * 0.45;
    jHeadTilt = 0.06;

    // Hanuman turns head toward Jambavan, eyes widen
    hHeadPan = lerp(0.25, 0.45, easeP2);
    hHeadTilt = lerp(0.08, -0.02, easeP2);
    hBlink = 0.0;
    hGazeX = lerp(-0.3, 0.5, easeP2);
    hGazeY = lerp(0.45, -0.15, easeP2);
    hBrowRaise = lerp(-0.05, 0.28, easeP2);
    hDetermination = lerp(0.0, 0.35, easeP2);

  // Stage 3 (2.5s - 3.8s): The Awakening & Monumental Rise
  } else if (t > 2.5 && t <= 3.8) {
    const p3 = (t - 2.5) / 1.3;
    const easeP3 = easeInOutCubic(p3);

    jX = 730;
    jWalkPhase = 0.0;
    jLeftArmShoulder = 0.85;
    jLeftArmElbow = 1.05;
    jLeftMudra = 'chin_mudra';
    jSpeechOpen = Math.max(0, 0.4 - p3 * 0.4);

    // Hanuman rises from seated to full heroic standing stance
    hPowerStance = easeP3;
    hScale = lerp(0.98, 1.05, easeP3);

    // Head faces forward with fierce resolve
    hHeadPan = lerp(0.45, 0.0, easeP3);
    hHeadTilt = lerp(-0.02, -0.06, easeP3);
    hGazeX = lerp(0.5, 0.0, easeP3);
    hGazeY = lerp(-0.15, 0.0, easeP3);
    hBrowRaise = lerp(0.28, -0.2, easeP3);
    hDetermination = lerp(0.35, 0.95, easeP3);

    // Clenching fists & power arm stance
    hLeftMudra = 'resolute_fist';
    hRightMudra = 'resolute_fist';
    hLeftArmShoulder = lerp(0.45, 0.28, easeP3);
    hLeftArmElbow = lerp(0.95, 0.65, easeP3);
    hRightArmShoulder = lerp(-0.15, -0.28, easeP3);
    hRightArmElbow = lerp(0.35, 0.65, easeP3);

    // Tail curls high with power
    hTailCurl = lerp(0.4, 0.88, easeP3);
    hAuraIntensity = lerp(0.15, 0.65, easeP3);

  // Stage 4 (3.8s - 5.0s): Heroic Awakened Stance & Golden Radiance
  } else {
    const p4 = (t - 3.8) / 1.2;

    jX = 730;
    jWalkPhase = 0.0;
    jLeftArmShoulder = 0.55;
    jLeftArmElbow = 0.65;
    jLeftMudra = 'abhaya';
    jSpeechOpen = 0.0;

    hPowerStance = 1.0;
    hScale = 1.05;
    hHeadPan = 0.0;
    hHeadTilt = -0.06;
    hGazeX = 0.0;
    hGazeY = 0.0;
    hBrowRaise = -0.2;
    hDetermination = 1.0;
    hLeftMudra = 'resolute_fist';
    hRightMudra = 'resolute_fist';
    hLeftArmShoulder = 0.18 + Math.sin(time * 3.0) * 0.02;
    hLeftArmElbow = -0.38;
    hRightArmShoulder = -0.18 - Math.sin(time * 3.0) * 0.02;
    hRightArmElbow = 0.38;

    hTailCurl = 0.88 + Math.sin(time * 3.5) * 0.05;
    hAuraIntensity = Math.min(1.0, 0.65 + p4 * 0.35);
  }

  // Camera subtle cinematic push-in (1.0 to 1.06)
  const cameraProgress = t / 5.0;
  const cameraScale = 1.0 + cameraProgress * 0.06;
  const cameraPanX = lerp(0, -20, cameraProgress);

  const hanumanParams: HanumanPremiumParams = {
    x: hX,
    y: hY,
    scale: hScale,
    headPan: hHeadPan,
    headTilt: hHeadTilt,
    blink: hBlink,
    gazeX: hGazeX,
    gazeY: hGazeY,
    browRaise: hBrowRaise,
    determination: hDetermination,
    powerStance: hPowerStance,
    breath: breathCycle,
    leftArm: {
      shoulderAngle: hLeftArmShoulder,
      elbowAngle: hLeftArmElbow,
      wristAngle: -0.1,
      mudra: hLeftMudra,
    },
    rightArm: {
      shoulderAngle: hRightArmShoulder,
      elbowAngle: hRightArmElbow,
      wristAngle: 0.1,
      mudra: hRightMudra,
    },
    tailCurl: hTailCurl,
    tailSway: oceanWindSway * 1.5,
    sashSway: oceanWindSway,
    auraIntensity: hAuraIntensity,
    showFloorShadow: true,
  };

  const jambavanParams: JambavanPremiumParams = {
    x: jX,
    y: jY,
    scale: jScale,
    headPan: jHeadPan,
    headTilt: jHeadTilt,
    speechOpen: jSpeechOpen,
    walkPhase: jWalkPhase,
    breath: breathCycle,
    leftArm: {
      shoulderAngle: jLeftArmShoulder,
      elbowAngle: jLeftArmElbow,
      wristAngle: -0.1,
      mudra: jLeftMudra,
    },
    rightArm: {
      shoulderAngle: -0.2,
      elbowAngle: 0.25,
      wristAngle: 0.0,
      mudra: 'staff_grip',
    },
    staffAngle: jStaffAngle,
    beardSway: oceanWindSway * 0.8,
    robeSway: oceanWindSway,
    showFloorShadow: true,
  };

  return {
    hanuman: hanumanParams,
    jambavan: jambavanParams,
    cameraScale,
    cameraPanX,
    time,
  };
}

export function renderBenchmarkFrame(
  ctx: CanvasRenderingContext2D,
  frame: number,
  totalFrames: number = 150,
  width: number = 1080,
  height: number = 1920
): void {
  const { hanuman, jambavan, cameraScale, cameraPanX, time } = getBenchmarkSceneParams(frame, totalFrames);

  ctx.save();
  ctx.translate(width * 0.5 + cameraPanX, height * 0.5);
  ctx.scale(cameraScale, cameraScale);
  ctx.translate(-width * 0.5, -height * 0.5);

  // 1. Coastal Seashore Environment
  drawPremiumKishkindhaSeashore(ctx, width, height, time);

  // 2. Jambavan (midground)
  renderJambavanPremium(ctx, jambavan);

  // 3. Hanuman (foreground hero)
  renderHanumanPremium(ctx, hanuman);

  ctx.restore();
}
