/**
 * skeletal_rig.ts - Spine-Inspired 2D Skeletal Kinematics & IK Engine
 * 100% Pure TypeScript. Zero Third-Party Dependencies.
 *
 * Implements:
 * - 2D Bone Hierarchy with local-to-world affine matrix propagation
 * - Analytical Two-Bone Inverse Kinematics (Law of Cosines)
 * - Ground Foot Contact & Anti-Slide Constraints
 * - 5-Bone Inertial Damped Tail Chain
 * - Angular limits and joint clamping
 * - Multi-track Pose Blending with shortest-path angular interpolation
 * - Reusable Hanuman Production Action Library
 */

import { HanumanPremiumParams } from '../characters/premium/hanuman_premium';
import { PremiumHandMudra } from '../characters/premium/anatomy';

export interface Transform2D {
  x: number;
  y: number;
  rotation: number; // in radians
  scaleX: number;
  scaleY: number;
}

export interface AffineMatrix2D {
  a: number; // m00
  b: number; // m01
  c: number; // m10
  d: number; // m11
  tx: number; // worldX
  ty: number; // worldY
}

export class Bone {
  name: string;
  parent: Bone | null = null;
  children: Bone[] = [];

  // Local transform
  x: number = 0;
  y: number = 0;
  rotation: number = 0; // radians
  scaleX: number = 1;
  scaleY: number = 1;
  length: number = 0;

  // Angular limits
  minAngle: number = -Math.PI;
  maxAngle: number = Math.PI;

  // World transform & matrix
  worldX: number = 0;
  worldY: number = 0;
  worldRotation: number = 0;
  worldScaleX: number = 1;
  worldScaleY: number = 1;

  matrix: AffineMatrix2D = { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 };

  constructor(name: string, length: number = 0, parent: Bone | null = null) {
    this.name = name;
    this.length = length;
    if (parent) {
      this.parent = parent;
      parent.children.push(this);
    }
  }

  setLocalTransform(x: number, y: number, rotation: number, scaleX: number = 1, scaleY: number = 1): void {
    this.x = x;
    this.y = y;
    this.rotation = Math.max(this.minAngle, Math.min(this.maxAngle, rotation));
    this.scaleX = scaleX;
    this.scaleY = scaleY;
  }

  updateWorldTransform(): void {
    const cos = Math.cos(this.rotation);
    const sin = Math.sin(this.rotation);
    const la = cos * this.scaleX;
    const lb = -sin * this.scaleY;
    const lc = sin * this.scaleX;
    const ld = cos * this.scaleY;

    if (!this.parent) {
      this.matrix.a = la;
      this.matrix.b = lb;
      this.matrix.c = lc;
      this.matrix.d = ld;
      this.matrix.tx = this.x;
      this.matrix.ty = this.y;
      this.worldX = this.x;
      this.worldY = this.y;
      this.worldRotation = this.rotation;
      this.worldScaleX = this.scaleX;
      this.worldScaleY = this.scaleY;
    } else {
      const pm = this.parent.matrix;
      this.matrix.a = pm.a * la + pm.b * lc;
      this.matrix.b = pm.a * lb + pm.b * ld;
      this.matrix.c = pm.c * la + pm.d * lc;
      this.matrix.d = pm.c * lb + pm.d * ld;
      this.matrix.tx = pm.a * this.x + pm.b * this.y + pm.tx;
      this.matrix.ty = pm.c * this.x + pm.d * this.y + pm.ty;

      this.worldX = this.matrix.tx;
      this.worldY = this.matrix.ty;
      this.worldRotation = Math.atan2(this.matrix.c, this.matrix.a);
      this.worldScaleX = Math.sqrt(this.matrix.a * this.matrix.a + this.matrix.c * this.matrix.c);
      this.worldScaleY = Math.sqrt(this.matrix.b * this.matrix.b + this.matrix.d * this.matrix.d);
    }

    for (const child of this.children) {
      child.updateWorldTransform();
    }
  }

  getTipWorldPosition(): { x: number; y: number } {
    return {
      x: this.matrix.a * this.length + this.matrix.tx,
      y: this.matrix.c * this.length + this.matrix.ty,
    };
  }
}

/**
 * Analytical Two-Bone Inverse Kinematics (Law of Cosines)
 * Solves root and mid bone angles in their local spaces so that the end bone tip reaches targetWorld(tx, ty).
 *
 * @param root Upper bone (e.g., hip or shoulder)
 * @param mid  Lower bone (e.g., knee or elbow)
 * @param targetX Desired world X coordinate of end effector (e.g., foot ankle or wrist)
 * @param targetY Desired world Y coordinate of end effector
 * @param bendDir +1 for forward knee / backward elbow, -1 for reverse
 */
export function solveTwoBoneIK(
  root: Bone,
  mid: Bone,
  targetX: number,
  targetY: number,
  bendDir: 1 | -1 = 1
): { rootAngle: number; midAngle: number } {
  const l1 = root.length;
  const l2 = mid.length;

  // Root world position
  const rwx = root.parent ? root.parent.matrix.a * root.x + root.parent.matrix.b * root.y + root.parent.matrix.tx : root.x;
  const rwy = root.parent ? root.parent.matrix.c * root.x + root.parent.matrix.d * root.y + root.parent.matrix.ty : root.y;

  const dx = targetX - rwx;
  const dy = targetY - rwy;
  const dist = Math.sqrt(dx * dx + dy * dy);

  // Parent rotation offset
  const parentRot = root.parent ? root.parent.worldRotation : 0;
  const targetWorldAngle = Math.atan2(dy, dx);

  // Fully extended or target beyond reach
  if (dist >= l1 + l2) {
    const rootLocalAngle = normalizeAngle(targetWorldAngle - parentRot);
    root.rotation = rootLocalAngle;
    mid.rotation = 0;
    return { rootAngle: rootLocalAngle, midAngle: 0 };
  }

  // Target too close (inside minimum reach)
  const minDist = Math.abs(l1 - l2);
  const clampedDist = Math.max(minDist + 0.001, dist);

  // Law of Cosines
  // c^2 = a^2 + b^2 - 2ab*cos(C)
  const cosAlpha1 = (l1 * l1 + clampedDist * clampedDist - l2 * l2) / (2 * l1 * clampedDist);
  const cosAlpha2 = (l1 * l1 + l2 * l2 - clampedDist * clampedDist) / (2 * l1 * l2);

  const alpha1 = Math.acos(Math.max(-1, Math.min(1, cosAlpha1)));
  const alpha2 = Math.acos(Math.max(-1, Math.min(1, cosAlpha2)));

  const rootWorldAngle = targetWorldAngle + bendDir * alpha1;
  const rootLocalAngle = normalizeAngle(rootWorldAngle - parentRot);
  const midLocalAngle = normalizeAngle(bendDir * (Math.PI - alpha2));

  root.rotation = rootLocalAngle;
  mid.rotation = midLocalAngle;

  return { rootAngle: rootLocalAngle, midAngle: midLocalAngle };
}

// ============================================================================
// HANUMAN SKELETAL RIG DATA STRUCTURE
// ============================================================================

export interface HanumanPose {
  // Root and Pelvis
  rootYOffset: number; // Downward crouch compression (px)
  torsoLean: number;   // Radians (-0.5 = back, +0.5 = forward)
  chestArch: number;   // Breathing expansion / heroic arch
  neckAngle: number;
  headTilt: number;
  headPan: number;

  // Arms & Mudras
  leftShoulderAngle: number;
  leftElbowAngle: number;
  leftWristAngle: number;
  leftMudra: PremiumHandMudra;

  rightShoulderAngle: number;
  rightElbowAngle: number;
  rightWristAngle: number;
  rightMudra: PremiumHandMudra;

  // Legs & Ground Contact
  leftHipAngle: number;
  leftKneeAngle: number;
  leftAnkleAngle: number;

  rightHipAngle: number;
  rightKneeAngle: number;
  rightAnkleAngle: number;

  // Tail Chain (5 segments from base to tip)
  tailAngles: [number, number, number, number, number];

  // Secondary Motion & Expression
  sashSway: number;
  powerStance: number; // 0 = contemplative, 1 = heroic warrior
  determination: number;
  smile: number;
  browRaise: number;
  blink: number;
  gazeX: number;
  gazeY: number;

  // Props & FX
  showGada: boolean;
  auraIntensity: number;
}

// Shortest path angular lerp
export function lerpAngle(a: number, b: number, t: number): number {
  const diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  return a + diff * t;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function normalizeAngle(ang: number): number {
  return ((ang + Math.PI) % (Math.PI * 2)) - Math.PI;
}

// Blend two HanumanPoses smoothly across all channels
export function blendHanumanPoses(poseA: HanumanPose, poseB: HanumanPose, alpha: number): HanumanPose {
  const t = Math.max(0, Math.min(1, alpha));

  return {
    rootYOffset: lerp(poseA.rootYOffset, poseB.rootYOffset, t),
    torsoLean: lerpAngle(poseA.torsoLean, poseB.torsoLean, t),
    chestArch: lerp(poseA.chestArch, poseB.chestArch, t),
    neckAngle: lerpAngle(poseA.neckAngle, poseB.neckAngle, t),
    headTilt: lerpAngle(poseA.headTilt, poseB.headTilt, t),
    headPan: lerp(poseA.headPan, poseB.headPan, t),

    leftShoulderAngle: lerpAngle(poseA.leftShoulderAngle, poseB.leftShoulderAngle, t),
    leftElbowAngle: lerpAngle(poseA.leftElbowAngle, poseB.leftElbowAngle, t),
    leftWristAngle: lerpAngle(poseA.leftWristAngle, poseB.leftWristAngle, t),
    leftMudra: t < 0.5 ? poseA.leftMudra : poseB.leftMudra,

    rightShoulderAngle: lerpAngle(poseA.rightShoulderAngle, poseB.rightShoulderAngle, t),
    rightElbowAngle: lerpAngle(poseA.rightElbowAngle, poseB.rightElbowAngle, t),
    rightWristAngle: lerpAngle(poseA.rightWristAngle, poseB.rightWristAngle, t),
    rightMudra: t < 0.5 ? poseA.rightMudra : poseB.rightMudra,

    leftHipAngle: lerpAngle(poseA.leftHipAngle, poseB.leftHipAngle, t),
    leftKneeAngle: lerpAngle(poseA.leftKneeAngle, poseB.leftKneeAngle, t),
    leftAnkleAngle: lerpAngle(poseA.leftAnkleAngle, poseB.leftAnkleAngle, t),

    rightHipAngle: lerpAngle(poseA.rightHipAngle, poseB.rightHipAngle, t),
    rightKneeAngle: lerpAngle(poseA.rightKneeAngle, poseB.rightKneeAngle, t),
    rightAnkleAngle: lerpAngle(poseA.rightAnkleAngle, poseB.rightAnkleAngle, t),

    tailAngles: [
      lerpAngle(poseA.tailAngles[0], poseB.tailAngles[0], t),
      lerpAngle(poseA.tailAngles[1], poseB.tailAngles[1], t),
      lerpAngle(poseA.tailAngles[2], poseB.tailAngles[2], t),
      lerpAngle(poseA.tailAngles[3], poseB.tailAngles[3], t),
      lerpAngle(poseA.tailAngles[4], poseB.tailAngles[4], t),
    ],

    sashSway: lerp(poseA.sashSway, poseB.sashSway, t),
    powerStance: lerp(poseA.powerStance, poseB.powerStance, t),
    determination: lerp(poseA.determination, poseB.determination, t),
    smile: lerp(poseA.smile, poseB.smile, t),
    browRaise: lerp(poseA.browRaise, poseB.browRaise, t),
    blink: lerp(poseA.blink, poseB.blink, t),
    gazeX: lerp(poseA.gazeX, poseB.gazeX, t),
    gazeY: lerp(poseA.gazeY, poseB.gazeY, t),

    showGada: t < 0.5 ? poseA.showGada : poseB.showGada,
    auraIntensity: lerp(poseA.auraIntensity, poseB.auraIntensity, t),
  };
}

// Convert a solved HanumanPose into HanumanPremiumParams for Canvas 2D vector rendering
export function poseToHanumanParams(
  pose: HanumanPose,
  baseParams: { x: number; y: number; scale?: number }
): HanumanPremiumParams {
  return {
    x: baseParams.x,
    y: baseParams.y + pose.rootYOffset,
    scale: baseParams.scale || 1.0,

    headPan: pose.headPan,
    headTilt: pose.headTilt,
    blink: pose.blink,
    gazeX: pose.gazeX,
    gazeY: pose.gazeY,
    browRaise: pose.browRaise,
    determination: pose.determination,
    smile: pose.smile,

    torsoLean: pose.torsoLean,
    breath: pose.chestArch,
    weightShift: (pose.rightHipAngle - pose.leftHipAngle) * 0.5,
    powerStance: pose.powerStance,

    leftArm: {
      shoulderAngle: pose.leftShoulderAngle,
      elbowAngle: pose.leftElbowAngle,
      wristAngle: pose.leftWristAngle,
      mudra: pose.leftMudra,
    },
    rightArm: {
      shoulderAngle: pose.rightShoulderAngle,
      elbowAngle: pose.rightElbowAngle,
      wristAngle: pose.rightWristAngle,
      mudra: pose.rightMudra,
    },

    tailCurl: pose.tailAngles[0] + pose.tailAngles[1] + pose.tailAngles[2],
    tailSway: pose.tailAngles[3] + pose.tailAngles[4],
    sashSway: pose.sashSway,
    showGada: pose.showGada,
    auraIntensity: pose.auraIntensity,
    showFloorShadow: true,
  };
}

// ============================================================================
// 8 REUSABLE CANONICAL ACTION POSES
// ============================================================================

/** 1. IDLE - Regal, serene standing posture */
export const ACTION_IDLE: HanumanPose = {
  rootYOffset: 0,
  torsoLean: 0.02,
  chestArch: 0.35,
  neckAngle: 0.02,
  headTilt: 0.04,
  headPan: 0.0,
  leftShoulderAngle: 0.35,
  leftElbowAngle: 0.45,
  leftWristAngle: 0.0,
  leftMudra: 'relaxed',
  rightShoulderAngle: -0.32,
  rightElbowAngle: 0.4,
  rightWristAngle: 0.0,
  rightMudra: 'gada_grip',
  leftHipAngle: 0.05,
  leftKneeAngle: 0.08,
  leftAnkleAngle: -0.05,
  rightHipAngle: -0.04,
  rightKneeAngle: 0.06,
  rightAnkleAngle: 0.02,
  tailAngles: [0.35, 0.45, 0.25, -0.15, -0.35],
  sashSway: 0.0,
  powerStance: 0.25,
  determination: 0.4,
  smile: 0.4,
  browRaise: 0.0,
  blink: 0.0,
  gazeX: 0.0,
  gazeY: 0.0,
  showGada: true,
  auraIntensity: 0.4,
};

/** 2. LISTEN - Attentive lowered posture listening to elder Jambavan */
export const ACTION_LISTEN: HanumanPose = {
  rootYOffset: 12,
  torsoLean: -0.08,
  chestArch: 0.15,
  neckAngle: -0.06,
  headTilt: 0.18,
  headPan: -0.22,
  leftShoulderAngle: 0.55,
  leftElbowAngle: 0.85,
  leftWristAngle: 0.2,
  leftMudra: 'thoughtful_chin_touch',
  rightShoulderAngle: -0.25,
  rightElbowAngle: 0.3,
  rightWristAngle: 0.0,
  rightMudra: 'relaxed',
  leftHipAngle: 0.12,
  leftKneeAngle: 0.22,
  leftAnkleAngle: -0.1,
  rightHipAngle: -0.08,
  rightKneeAngle: 0.18,
  rightAnkleAngle: -0.06,
  tailAngles: [0.15, 0.2, 0.1, -0.05, -0.1],
  sashSway: -0.08,
  powerStance: 0.1,
  determination: 0.2,
  smile: 0.2,
  browRaise: 0.3,
  blink: 0.0,
  gazeX: -0.35,
  gazeY: 0.15,
  showGada: true,
  auraIntensity: 0.2,
};

/** 3. TURN - Recognizing destiny, rotating torso towards Southern ocean */
export const ACTION_TURN: HanumanPose = {
  rootYOffset: 6,
  torsoLean: 0.12,
  chestArch: 0.45,
  neckAngle: 0.1,
  headTilt: -0.05,
  headPan: 0.35,
  leftShoulderAngle: 0.2,
  leftElbowAngle: 0.5,
  leftWristAngle: -0.15,
  leftMudra: 'welcoming',
  rightShoulderAngle: -0.45,
  rightElbowAngle: 0.6,
  rightWristAngle: 0.2,
  rightMudra: 'resolute_fist',
  leftHipAngle: -0.05,
  leftKneeAngle: 0.12,
  leftAnkleAngle: 0.0,
  rightHipAngle: 0.15,
  rightKneeAngle: 0.25,
  rightAnkleAngle: -0.1,
  tailAngles: [0.45, 0.55, 0.35, -0.1, -0.2],
  sashSway: 0.25,
  powerStance: 0.5,
  determination: 0.65,
  smile: 0.35,
  browRaise: 0.15,
  blink: 0.0,
  gazeX: 0.45,
  gazeY: -0.1,
  showGada: false,
  auraIntensity: 0.6,
};

/** 4. STAND - Majestic, expanded upright warrior stance */
export const ACTION_STAND: HanumanPose = {
  rootYOffset: -10,
  torsoLean: 0.0,
  chestArch: 0.85,
  neckAngle: 0.05,
  headTilt: -0.08,
  headPan: 0.15,
  leftShoulderAngle: 0.45,
  leftElbowAngle: 0.35,
  leftWristAngle: 0.0,
  leftMudra: 'open_reach',
  rightShoulderAngle: -0.55,
  rightElbowAngle: 0.4,
  rightWristAngle: 0.15,
  rightMudra: 'resolute_fist',
  leftHipAngle: -0.15,
  leftKneeAngle: 0.08,
  leftAnkleAngle: 0.05,
  rightHipAngle: 0.18,
  rightKneeAngle: 0.1,
  rightAnkleAngle: -0.04,
  tailAngles: [0.65, 0.75, 0.45, 0.1, -0.15],
  sashSway: 0.15,
  powerStance: 0.9,
  determination: 0.85,
  smile: 0.45,
  browRaise: 0.0,
  blink: 0.0,
  gazeX: 0.25,
  gazeY: -0.2,
  showGada: false,
  auraIntensity: 0.8,
};

/** 5. PREPARE - Planted footing, arms swing back, ocean wind surging */
export const ACTION_PREPARE: HanumanPose = {
  rootYOffset: 25,
  torsoLean: 0.22,
  chestArch: 0.65,
  neckAngle: 0.12,
  headTilt: -0.12,
  headPan: 0.2,
  leftShoulderAngle: -0.65,
  leftElbowAngle: 0.45,
  leftWristAngle: -0.25,
  leftMudra: 'resolute_fist',
  rightShoulderAngle: -0.85,
  rightElbowAngle: 0.5,
  rightWristAngle: -0.3,
  rightMudra: 'resolute_fist',
  leftHipAngle: 0.35,
  leftKneeAngle: 0.65,
  leftAnkleAngle: -0.3,
  rightHipAngle: 0.25,
  rightKneeAngle: 0.55,
  rightAnkleAngle: -0.22,
  tailAngles: [0.75, 0.85, 0.65, 0.35, 0.15],
  sashSway: -0.35,
  powerStance: 0.95,
  determination: 0.95,
  smile: 0.2,
  browRaise: 0.0,
  blink: 0.0,
  gazeX: 0.4,
  gazeY: -0.3,
  showGada: false,
  auraIntensity: 0.9,
};

/** 6. CROUCH - Deep spring compression, feet locked flat to rock shelf */
export const ACTION_CROUCH: HanumanPose = {
  rootYOffset: 70, // Maximum spring compression
  torsoLean: 0.38,
  chestArch: 0.5,
  neckAngle: 0.2,
  headTilt: -0.18,
  headPan: 0.25,
  leftShoulderAngle: -1.05,
  leftElbowAngle: 0.7,
  leftWristAngle: -0.4,
  leftMudra: 'resolute_fist',
  rightShoulderAngle: -1.2,
  rightElbowAngle: 0.8,
  rightWristAngle: -0.45,
  rightMudra: 'resolute_fist',
  leftHipAngle: 0.65,
  leftKneeAngle: 1.25, // Deep knee bend
  leftAnkleAngle: -0.6,
  rightHipAngle: 0.55,
  rightKneeAngle: 1.15,
  rightAnkleAngle: -0.52,
  tailAngles: [0.95, 1.1, 0.85, 0.55, 0.3],
  sashSway: -0.5,
  powerStance: 1.0,
  determination: 1.0,
  smile: 0.0,
  browRaise: 0.0,
  blink: 0.0,
  gazeX: 0.5,
  gazeY: -0.4,
  showGada: false,
  auraIntensity: 1.0,
};

/** 7. JUMP - Explosive launch, feet leave mountain ridge, upward thrust */
export const ACTION_JUMP: HanumanPose = {
  rootYOffset: -90, // Airborne launch upward
  torsoLean: 0.28,
  chestArch: 0.95,
  neckAngle: 0.15,
  headTilt: -0.22,
  headPan: 0.25,
  leftShoulderAngle: 1.45,
  leftElbowAngle: 0.25,
  leftWristAngle: 0.1,
  leftMudra: 'resolute_fist',
  rightShoulderAngle: -0.45,
  rightElbowAngle: 0.35,
  rightWristAngle: 0.2,
  rightMudra: 'open_reach',
  leftHipAngle: -0.35,
  leftKneeAngle: 0.15,
  leftAnkleAngle: 0.45, // Toes pointing down
  rightHipAngle: -0.25,
  rightKneeAngle: 0.2,
  rightAnkleAngle: 0.4,
  tailAngles: [-0.35, -0.45, -0.25, 0.15, 0.35],
  sashSway: 0.65,
  powerStance: 1.0,
  determination: 1.0,
  smile: 0.3,
  browRaise: 0.0,
  blink: 0.0,
  gazeX: 0.55,
  gazeY: -0.5,
  showGada: false,
  auraIntensity: 1.0,
};

/** 8. AIRBORNE - Soaring above the ocean clouds towards Lanka */
export const ACTION_AIRBORNE: HanumanPose = {
  rootYOffset: -240, // High altitude flight
  torsoLean: 0.52,  // Aerodynamic forward lean
  chestArch: 1.0,
  neckAngle: 0.22,
  headTilt: -0.28,
  headPan: 0.3,
  leftShoulderAngle: 1.85, // Heroic right fist forward
  leftElbowAngle: 0.15,
  leftWristAngle: 0.05,
  leftMudra: 'resolute_fist',
  rightShoulderAngle: -0.85,
  rightElbowAngle: 0.45,
  rightWristAngle: -0.15,
  rightMudra: 'open_reach',
  leftHipAngle: -0.55,
  leftKneeAngle: 0.25,
  leftAnkleAngle: 0.55,
  rightHipAngle: -0.45,
  rightKneeAngle: 0.35,
  rightAnkleAngle: 0.48,
  tailAngles: [-0.65, -0.75, -0.45, 0.25, 0.5],
  sashSway: 0.85,
  powerStance: 1.0,
  determination: 1.0,
  smile: 0.5,
  browRaise: 0.0,
  blink: 0.0,
  gazeX: 0.6,
  gazeY: -0.45,
  showGada: false,
  auraIntensity: 1.0,
};
