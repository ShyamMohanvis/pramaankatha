/**
 * krishna_welcoming_animation.ts - Five-second continuous animation prototype
 * Scene: "Krishna welcomes an old friend" (Sudama)
 * 150 frames @ 30 FPS.
 *
 * Timeline:
 * - 0.0–1.0s: Stands calmly, breathing subtly
 * - 1.0–2.0s: Eyes turn towards someone arriving
 * - 2.0–3.0s: Face blooms into a warm smile and head turns
 * - 3.0–4.0s: Shoulders and arms move into a welcoming gesture
 * - 4.0–5.0s: Holds welcoming pose with natural secondary motion
 */

import { KrishnaRigParams, renderKrishna } from '../characters/krishna_code/character';
import { drawPalaceAtmosphere } from './krishna_poses_test';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function getKrishnaAnimationParams(frame: number, totalFrames: number = 150): {
  rig: KrishnaRigParams;
  cameraScale: number;
} {
  const fps = 30;
  const time = frame / fps;
  const clampedTime = Math.max(0, Math.min(5.0, time));

  const breathCycle = Math.sin((time / 3.0) * Math.PI * 2) * 0.5 + 0.5;
  const baseSway = Math.sin(time * 2.5) * 0.04;
  const featherSecondary = Math.sin(time * 3.2 - 0.4) * 0.06;

  // 1. Stage 0.0 - 1.0s: Standing calmly
  let gazeX = 0.0;
  let gazeY = 0.0;
  let headPan = 0.0;
  let headTilt = 0.0;
  let smile = 0.28;
  let browRaise = 0.0;
  let leftArmShoulder = 0.12;
  let leftArmElbow = 0.22;
  let rightArmShoulder = -0.12;
  let rightArmElbow = -0.22;
  let leftMudra: 'relaxed' | 'welcoming' = 'relaxed';
  let rightMudra: 'relaxed' | 'welcoming' = 'relaxed';

  // 2. Stage 1.0 - 2.0s: Eyes turn towards doorway
  if (clampedTime > 1.0 && clampedTime <= 2.0) {
    const t = easeInOutCubic((clampedTime - 1.0) / 1.0);
    gazeX = lerp(0.0, -0.42, t);
    gazeY = lerp(0.0, 0.02, t);
    browRaise = lerp(0.0, 0.15, t);
    smile = lerp(0.28, 0.42, t);
  } else if (clampedTime > 2.0) {
    gazeX = -0.42;
    gazeY = 0.02;
    browRaise = 0.15;
    smile = 0.42;
  }

  // 3. Stage 2.0 - 3.0s: Warm smile blooms & head turns
  if (clampedTime > 2.0 && clampedTime <= 3.0) {
    const t = easeInOutCubic((clampedTime - 2.0) / 1.0);
    headPan = lerp(0.0, -0.42, t);
    headTilt = lerp(0.0, 0.06, t);
    smile = lerp(0.42, 0.76, t);
    browRaise = lerp(0.15, 0.35, t);
    gazeX = lerp(-0.42, -0.15, t);
  } else if (clampedTime > 3.0) {
    headPan = -0.42;
    headTilt = 0.06;
    smile = 0.76;
    browRaise = 0.35;
    gazeX = -0.15;
  }

  // 4. Stage 3.0 - 4.0s: Arms gracefully sweep wide open in welcoming embrace
  if (clampedTime > 3.0 && clampedTime <= 4.0) {
    const t = easeInOutCubic((clampedTime - 3.0) / 1.0);
    leftArmShoulder = lerp(0.12, 1.35, t);
    leftArmElbow = lerp(0.22, 0.42, t);
    rightArmShoulder = lerp(-0.12, -1.35, t);
    rightArmElbow = lerp(-0.22, -0.42, t);
    if (t > 0.4) {
      leftMudra = 'welcoming';
      rightMudra = 'welcoming';
    }
  } else if (clampedTime > 4.0) {
    leftArmShoulder = 1.35;
    leftArmElbow = 0.42;
    rightArmShoulder = -1.35;
    rightArmElbow = -0.42;
    leftMudra = 'welcoming';
    rightMudra = 'welcoming';
  }

  // 5. Stage 4.0 - 5.0s: Holding pose with subtle settling & breathing
  if (clampedTime > 4.0) {
    const settle = Math.sin((clampedTime - 4.0) * Math.PI) * 0.025;
    leftArmShoulder += settle;
    rightArmShoulder -= settle;
  }

  // Camera subtle cinematic push-in (1.0 to 1.06)
  const cameraProgress = clampedTime / 5.0;
  const cameraScale = 1.0 + cameraProgress * 0.06;

  const rig: KrishnaRigParams = {
    x: 540,
    y: 1220,
    scale: 1.0,
    headPan,
    headTilt,
    smile,
    blink: 0.0,
    gazeX,
    gazeY,
    browRaise,
    torsoLean: headPan * 0.08,
    breath: breathCycle,
    weightShift: headPan * 0.35,
    leftArm: {
      shoulderAngle: leftArmShoulder,
      elbowAngle: leftArmElbow,
      wristAngle: -0.1,
      mudra: leftMudra,
    },
    rightArm: {
      shoulderAngle: rightArmShoulder,
      elbowAngle: rightArmElbow,
      wristAngle: 0.1,
      mudra: rightMudra,
    },
    sashSway: baseSway + (clampedTime > 3.0 ? 0.06 : 0.0),
    hairSway: baseSway * 0.8,
    featherSway: featherSecondary,
    closeUp: false,
    auraIntensity: 0.35 + smile * 0.15,
  };

  return { rig, cameraScale };
}

export function renderKrishnaAnimationFrame(
  ctx: CanvasRenderingContext2D,
  frame: number,
  totalFrames: number = 150,
  width: number = 1080,
  height: number = 1920
): void {
  const { rig, cameraScale } = getKrishnaAnimationParams(frame, totalFrames);

  ctx.save();
  ctx.translate(width * 0.5, height * 0.5);
  ctx.scale(cameraScale, cameraScale);
  ctx.translate(-width * 0.5, -height * 0.5);

  drawPalaceAtmosphere(ctx, width, height);
  renderKrishna(ctx, rig);

  ctx.restore();
}
