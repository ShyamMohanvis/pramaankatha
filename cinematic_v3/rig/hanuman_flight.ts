/**
 * cinematic_v3/rig/hanuman_flight.ts
 * Complete 12-Second Hanuman Flight State Machine:
 * preparation -> grounded_anticipation -> crouching -> takeoff ->
 * acceleration -> forward_flight -> banking -> heroic_wide
 */

import { HanumanV3Pose, VisualStyleMode } from '../characters/hanuman_v3';
import { easeInBack, easeInOutCubic, easeOutQuint, lerp } from './skeletal_v3';

export type FlightState =
  | 'preparation'
  | 'grounded_anticipation'
  | 'crouching'
  | 'takeoff'
  | 'acceleration'
  | 'forward_flight'
  | 'banking'
  | 'heroic_wide';

export function getFlightState(t: number): FlightState {
  if (t < 1.2) return 'preparation';
  if (t < 2.2) return 'grounded_anticipation';
  if (t < 3.0) return 'crouching';
  if (t < 4.0) return 'takeoff';
  if (t < 5.5) return 'acceleration';
  if (t < 7.5) return 'forward_flight';
  if (t < 10.0) return 'banking';
  return 'heroic_wide';
}

export function computeHanumanFlightPose(t: number, style: VisualStyleMode = 'cel_shaded'): HanumanV3Pose {
  const breath = Math.sin(t * 2.8) * 0.03;

  // Base defaults (standing on Mahendragiri cliff at y=1480)
  let x = 520;
  let y = 1480;
  let scale = 1.65;
  let bodyRotation = 0.0;
  let squashY = 1.0 + breath;
  let torsoLean = 0.05;
  let headTilt = -0.05;
  let gazeX = 0.35;
  let gazeY = -0.15;
  let blink = (t % 3.7) > 3.55 ? 0.9 : 0.0;
  let auraIntensity = 0.35;
  let windStrength = 0.45;
  let windAngle = Math.PI * 0.92;
  let tailBaseAngle = Math.PI * 0.85;

  let leftHandTarget = { x: -62, y: -115 };
  let rightHandTarget = { x: 64, y: -118 };
  let leftFootTarget = { x: -34, y: 0 };
  let rightFootTarget = { x: 36, y: 0 };

  if (t < 2.0) {
    // 0-2s: Preparation & Grounded Anticipation (close-up focus on upper body & resolve)
    const p = easeInOutCubic(t / 2.0);
    x = 520;
    y = 1480;
    scale = lerp(1.95, 1.78, p);
    torsoLean = lerp(0.04, 0.14, p);
    headTilt = lerp(0.06, -0.08, p);
    gazeX = lerp(0.1, 0.65, p);
    gazeY = lerp(0.1, -0.25, p);
    squashY = lerp(1.0, 0.92, p);
    leftHandTarget = { x: lerp(-58, -72, p), y: lerp(-118, -95, p) };
    rightHandTarget = { x: lerp(60, 74, p), y: lerp(-120, -100, p) };
    auraIntensity = lerp(0.25, 0.55, p);
  } else if (t < 3.0) {
    // 2.0-3.0s: Deep Coiled Crouch Anticipation (Principle #2 + #1 Squash)
    const p = easeInOutCubic((t - 2.0) / 1.0);
    x = 520;
    y = lerp(1480, 1520, p);
    scale = lerp(1.78, 1.68, p);
    squashY = lerp(0.92, 0.78, p);
    torsoLean = lerp(0.14, 0.52, p);
    headTilt = lerp(-0.08, -0.35, p);
    leftHandTarget = { x: lerp(-72, -92, p), y: lerp(-95, -52, p) };
    rightHandTarget = { x: lerp(74, 82, p), y: lerp(-100, -58, p) };
    leftFootTarget = { x: -46, y: 0 };
    rightFootTarget = { x: 48, y: -6 };
    tailBaseAngle = lerp(Math.PI * 0.85, Math.PI * 1.15, p);
    auraIntensity = lerp(0.55, 0.95, p);
    windStrength = lerp(0.45, 0.85, p);
  } else if (t < 4.0) {
    // 3.0-4.0s: Explosive Takeoff Launch (Principle #1 Stretch + #7 Arc)
    const p = easeOutQuint((t - 3.0) / 1.0);
    x = lerp(520, 560, p);
    y = lerp(1520, 960, p);
    scale = lerp(1.68, 1.28, p);
    squashY = lerp(1.32, 1.12, p);
    bodyRotation = lerp(0.05, 0.68, p);
    torsoLean = lerp(0.52, 0.12, p);
    headTilt = -0.32;
    rightHandTarget = { x: lerp(82, 85, p), y: lerp(-58, -285, p) }; // Heroic fist thrust skyward!
    leftHandTarget = { x: lerp(-92, -68, p), y: lerp(-52, -78, p) };
    leftFootTarget = { x: -24, y: 12 }; // trailing rear leg
    rightFootTarget = { x: 26, y: -42 }; // bent lead knee
    tailBaseAngle = Math.PI * 0.92;
    windAngle = Math.PI * 0.72;
    windStrength = 1.1;
    auraIntensity = 1.0;
  } else if (t < 7.0) {
    // 4.0-7.0s: Dynamic Forward Flight over Ocean
    const p = easeInOutCubic((t - 4.0) / 3.0);
    x = lerp(460, 580, p);
    y = 920 + Math.sin(t * 2.4) * 28;
    scale = lerp(1.28, 1.12, p);
    bodyRotation = lerp(0.68, 1.12, p); // Aerodynamic forward flight angle!
    squashY = 1.06;
    torsoLean = 0.08;
    headTilt = -0.58; // Eyes & face pitched forward toward Lanka!
    gazeX = 0.6;
    gazeY = -0.1;
    rightHandTarget = { x: 78, y: -292 }; // Leading outstretched fist
    leftHandTarget = { x: -64, y: -62 }; // Swept-back balancing arm
    leftFootTarget = { x: -22, y: 18 };
    rightFootTarget = { x: 24, y: -36 };
    tailBaseAngle = Math.PI * 0.95;
    windAngle = Math.PI;
    windStrength = 1.35;
    auraIntensity = 0.9;
  } else if (t < 10.0) {
    // 7.0-10.0s: Banking & Tracking Shot
    const p = easeInOutCubic((t - 7.0) / 3.0);
    x = lerp(580, 540, p);
    y = lerp(920, 840, p) + Math.sin(t * 2.0) * 22;
    scale = lerp(1.12, 0.92, p);
    bodyRotation = lerp(1.12, 0.95, p) + Math.sin(p * Math.PI) * 0.14; // Banking arc
    squashY = 1.04;
    headTilt = -0.48;
    gazeX = 0.7;
    rightHandTarget = { x: 74, y: -285 };
    leftHandTarget = { x: -70, y: -74 };
    leftFootTarget = { x: -20, y: 16 };
    rightFootTarget = { x: 28, y: -32 };
    windAngle = Math.PI * 0.98;
    windStrength = 1.25;
    auraIntensity = 0.85;
  } else {
    // 10.0-12.0s: Heroic Wide Scale Composition toward Horizon
    const p = easeInOutCubic((t - 10.0) / 2.0);
    x = lerp(540, 610, p);
    y = lerp(840, 760, p);
    scale = lerp(0.92, 0.68, p);
    bodyRotation = lerp(0.95, 1.08, p);
    squashY = 1.02;
    headTilt = -0.52;
    rightHandTarget = { x: 76, y: -288 };
    leftHandTarget = { x: -66, y: -68 };
    leftFootTarget = { x: -18, y: 16 };
    rightFootTarget = { x: 22, y: -28 };
    windAngle = Math.PI;
    windStrength = 1.3;
    auraIntensity = 1.0;
  }

  return {
    x,
    y,
    scale,
    bodyRotation,
    squashY,
    torsoLean,
    headTilt,
    facing: 1,
    viewAngle: 'three_quarter',
    expression: t < 2.2 ? 'determination' : 'courage',
    gazeX,
    gazeY,
    blink,
    leftHandTarget,
    rightHandTarget,
    leftFootTarget,
    rightFootTarget,
    tailBaseAngle,
    windAngle,
    windStrength,
    auraIntensity,
    rimLightAngle: -0.4,
    style,
    t,
  };
}
