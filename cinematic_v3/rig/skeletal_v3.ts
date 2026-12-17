/**
 * cinematic_v3/rig/skeletal_v3.ts
 * Hierarchical 2D Skeletal Animation, Two-Bone IK, 12 Principles & Secondary Physics.
 */

export interface Vec2 {
  x: number;
  y: number;
}

export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

export function easeInOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function easeOutQuint(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 5);
}

export function easeInBack(t: number): number {
  const c = clamp(t, 0, 1);
  const c1 = 1.70158;
  return (c1 + 1) * c * c * c - c1 * c * c;
}

/**
 * Volume-preserving Squash & Stretch helper (Principle #1).
 * Given vertical stretch sy (>1 stretch, <1 squash), returns { sx, sy }.
 */
export function squashStretch(sy: number): { sx: number; sy: number } {
  const safeSy = clamp(sy, 0.65, 1.45);
  return { sx: 1 / Math.sqrt(safeSy), sy: safeSy };
}

/**
 * Analytical Two-Bone Inverse Kinematics with strict limb-length preservation.
 * bendDir = +1 or -1 controls elbow/knee hinge direction.
 */
export function solveTwoBoneIK(
  root: Vec2,
  target: Vec2,
  l1: number,
  l2: number,
  bendDir: 1 | -1 = 1
): { mid: Vec2; end: Vec2; angle1: number; angle2: number } {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const rawDist = Math.hypot(dx, dy);
  const minDist = Math.abs(l1 - l2) + 0.5;
  const maxDist = l1 + l2 - 0.5;
  const d = clamp(rawDist, minDist, maxDist);

  const baseAngle = Math.atan2(dy, dx);
  const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
  const angleOffset = Math.acos(cosA) * bendDir;
  const angle1 = baseAngle + angleOffset;

  const mid: Vec2 = {
    x: root.x + Math.cos(angle1) * l1,
    y: root.y + Math.sin(angle1) * l1,
  };
  const end: Vec2 = {
    x: root.x + Math.cos(baseAngle) * d,
    y: root.y + Math.sin(baseAngle) * d,
  };
  const angle2 = Math.atan2(end.y - mid.y, end.x - mid.x);
  return { mid, end, angle1, angle2 };
}

/**
 * Multi-segment inertial chain for tail, sash, and hair follow-through (Principle #5).
 */
export function solveInertialChain(
  anchor: Vec2,
  segLengths: number[],
  baseAngle: number,
  windAngle: number,
  t: number,
  phaseLag: number = 0.55,
  waveAmp: number = 0.22
): Vec2[] {
  const pts: Vec2[] = [{ x: anchor.x, y: anchor.y }];
  let curX = anchor.x;
  let curY = anchor.y;
  let angle = baseAngle;

  for (let i = 0; i < segLengths.length; i++) {
    const frac = (i + 1) / segLengths.length;
    const wave = Math.sin(t * 7.5 - i * phaseLag) * waveAmp * frac;
    angle = lerp(angle, windAngle, 0.22 + frac * 0.25) + wave;
    curX += Math.cos(angle) * segLengths[i];
    curY += Math.sin(angle) * segLengths[i];
    pts.push({ x: curX, y: curY });
  }
  return pts;
}
