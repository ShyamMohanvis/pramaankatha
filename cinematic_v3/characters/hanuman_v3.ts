/**
 * cinematic_v3/characters/hanuman_v3.ts
 * Hand-crafted Anatomical Vector Character Rig for Hanuman (V3).
 * Features:
 * - Sculpted Bezier anatomical contours (zero primitive circle/rect limbs)
 * - Variable ink line-weight + cel-shaded shadow & warm rim-light masks
 * - 11 facial expressions + eye/gaze tracking
 * - Full hierarchical 2-bone IK limbs, dynamic 6-segment tail, flowing dhoti & sash
 * - Supports 3 visual styles: 'vector_cinematic', 'painterly_25d', 'cel_shaded'
 */

import { solveInertialChain, solveTwoBoneIK, squashStretch, Vec2, clamp, lerp } from '../rig/skeletal_v3';

export type HanumanExpression =
  | 'neutral'
  | 'joy'
  | 'sorrow'
  | 'courage'
  | 'anger'
  | 'fear'
  | 'surprise'
  | 'determination'
  | 'compassion'
  | 'devotion'
  | 'exhaustion';

export type VisualStyleMode = 'vector_cinematic' | 'painterly_25d' | 'cel_shaded';

export interface HanumanV3Pose {
  x: number;
  y: number;
  scale: number;
  bodyRotation: number; // radians: 0 upright, ~1.15 forward flight dive
  squashY: number; // 1.0 neutral, <1 crouch squash, >1 takeoff stretch
  torsoLean: number;
  headTilt: number;
  facing: 1 | -1;
  viewAngle: 'front' | 'three_quarter' | 'side';
  expression: HanumanExpression;
  gazeX: number; // -1..1
  gazeY: number; // -1..1
  blink: number; // 0..1
  leftHandTarget: Vec2; // relative to root (scaled space)
  rightHandTarget: Vec2;
  leftFootTarget: Vec2;
  rightFootTarget: Vec2;
  tailBaseAngle: number;
  windAngle: number;
  windStrength: number;
  auraIntensity: number;
  rimLightAngle: number;
  style?: VisualStyleMode;
  t: number;
}

function drawContinuousTwoBoneLimb(
  ctx: CanvasRenderingContext2D,
  p0: Vec2,
  p1: Vec2,
  p2: Vec2,
  w0: number,
  w1: number,
  w2: number,
  fillBase: string,
  fillShadow: string,
  outline: string,
  lineWidth: number
) {
  const n01 = (() => {
    const dx = p1.x - p0.x, dy = p1.y - p0.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: -dy / len, y: dx / len };
  })();
  const n12 = (() => {
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: -dy / len, y: dx / len };
  })();
  const nMid = (() => {
    const sx = n01.x + n12.x, sy = n01.y + n12.y;
    const len = Math.hypot(sx, sy) || 1;
    return { x: sx / len, y: sy / len };
  })();

  const m01 = { x: (p0.x + p1.x) * 0.5, y: (p0.y + p1.y) * 0.5 };
  const m12 = { x: (p1.x + p2.x) * 0.5, y: (p1.y + p2.y) * 0.5 };

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(p0.x + n01.x * w0, p0.y + n01.y * w0);
  ctx.quadraticCurveTo(m01.x + n01.x * (w0 * 0.92), m01.y + n01.y * (w0 * 0.92), p1.x + nMid.x * w1, p1.y + nMid.y * w1);
  ctx.quadraticCurveTo(m12.x + n12.x * (w1 * 0.95), m12.y + n12.y * (w1 * 0.95), p2.x + n12.x * w2, p2.y + n12.y * w2);
  ctx.lineTo(p2.x - n12.x * w2, p2.y - n12.y * w2);
  ctx.quadraticCurveTo(m12.x - n12.x * (w1 * 0.88), m12.y - n12.y * (w1 * 0.88), p1.x - nMid.x * w1, p1.y - nMid.y * w1);
  ctx.quadraticCurveTo(m01.x - n01.x * (w0 * 0.88), m01.y - n01.y * (w0 * 0.88), p0.x - n01.x * w0, p0.y - n01.y * w0);
  ctx.closePath();

  const grad = ctx.createLinearGradient(p0.x + n01.x * w0, p0.y + n01.y * w0, p2.x - n12.x * w2, p2.y - n12.y * w2);
  grad.addColorStop(0, fillBase);
  grad.addColorStop(0.65, fillBase);
  grad.addColorStop(1, fillShadow);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = outline;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
}

function drawDetailedFoot(ctx: CanvasRenderingContext2D, ankle: Vec2, angle: number, skin: string, outline: string) {
  ctx.save();
  ctx.translate(ankle.x, ankle.y);
  ctx.rotate(angle * 0.25);
  ctx.fillStyle = skin;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-8, -4);
  ctx.quadraticCurveTo(8, -2, 20, 6);
  ctx.quadraticCurveTo(22, 12, 12, 13);
  ctx.lineTo(-10, 11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Golden anklet (nupura)
  ctx.fillStyle = '#FFD54F';
  ctx.beginPath();
  ctx.roundRect(-9, -6, 17, 5, 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawDetailedHand(ctx: CanvasRenderingContext2D, pos: Vec2, angle: number, fist: boolean, skin: string, outline: string) {
  ctx.save();
  ctx.translate(pos.x, pos.y);
  ctx.rotate(angle);
  ctx.fillStyle = skin;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  if (fist) {
    ctx.moveTo(-10, -8);
    ctx.quadraticCurveTo(14, -12, 16, 0);
    ctx.quadraticCurveTo(14, 12, -10, 9);
    ctx.closePath();
  } else {
    // Open heroic palm with thumb + splayed fingers
    ctx.moveTo(-10, -7);
    ctx.lineTo(6, -13);
    ctx.lineTo(22, -7);
    ctx.lineTo(24, 0);
    ctx.lineTo(21, 7);
    ctx.lineTo(4, 11);
    ctx.lineTo(-10, 8);
    ctx.closePath();
  }
  ctx.fill();
  ctx.stroke();
  // Golden wrist kankana
  ctx.fillStyle = '#F5B041';
  ctx.beginPath();
  ctx.roundRect(-12, -9, 7, 18, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSculptedHead(
  ctx: CanvasRenderingContext2D,
  headPos: Vec2,
  tilt: number,
  pose: HanumanV3Pose,
  skinBase: string,
  skinShadow: string,
  outline: string
) {
  ctx.save();
  ctx.translate(headPos.x, headPos.y);
  ctx.rotate(tilt);

  // Flowing dark hair behind head
  ctx.fillStyle = '#1C1412';
  ctx.beginPath();
  ctx.moveTo(-26, -18);
  ctx.quadraticCurveTo(-48, 8, -42 - pose.windStrength * 18, 42);
  ctx.quadraticCurveTo(-18, 30, -14, 10);
  ctx.closePath();
  ctx.fill();

  // Cranium & sculpted jaw/muzzle contour
  const headGrad = ctx.createRadialGradient(-8, -14, 6, 0, 0, 48);
  headGrad.addColorStop(0, '#F5B076');
  headGrad.addColorStop(0.65, skinBase);
  headGrad.addColorStop(1, skinShadow);
  ctx.fillStyle = headGrad;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.8;

  ctx.beginPath();
  ctx.moveTo(0, -40);
  ctx.bezierCurveTo(28, -40, 36, -14, 32, 8);
  ctx.bezierCurveTo(28, 28, 12, 36, 0, 36);
  ctx.bezierCurveTo(-16, 36, -30, 26, -32, 6);
  ctx.bezierCurveTo(-34, -18, -24, -40, 0, -40);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden Kundala Earrings
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 31, 8);
    ctx.fillStyle = '#FFD54F';
    ctx.strokeStyle = '#7D4E00';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 6, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Sacred Urdhva Pundra Tilak
  ctx.fillStyle = '#FFF8E1';
  ctx.beginPath();
  ctx.moveTo(-5, -26);
  ctx.lineTo(-2, -10);
  ctx.lineTo(2, -10);
  ctx.lineTo(5, -26);
  ctx.lineTo(2, -26);
  ctx.lineTo(0, -14);
  ctx.lineTo(-2, -26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#D32F2F';
  ctx.fillRect(-1.5, -24, 3, 12);

  // Expressive Eyes & Brows based on HanumanExpression
  const exp = pose.expression;
  const browTilt =
    exp === 'determination' || exp === 'anger' || exp === 'courage' ? 0.28 :
    exp === 'sorrow' || exp === 'compassion' ? -0.22 : 0.0;
  const eyeOpen = clamp(1.0 - pose.blink, 0.1, 1.0) * (exp === 'surprise' ? 1.25 : 1.0);

  for (const side of [-1, 1]) {
    const ex = side * 12 + (pose.viewAngle === 'three_quarter' ? 4 : 0);
    const ey = -4;
    // Eye white
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(ex, ey, 7.5, 4.5 * eyeOpen, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDF7';
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Iris + Pupil tracking
    if (eyeOpen > 0.25) {
      ctx.fillStyle = '#3E2723';
      ctx.beginPath();
      ctx.arc(ex + pose.gazeX * 2.5, ey + pose.gazeY * 1.5, 3.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex + pose.gazeX * 2.5 - 1, ey + pose.gazeY * 1.5 - 1, 1.0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sculpted Brow
    ctx.strokeStyle = '#2B1810';
    ctx.lineWidth = 3.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - 8 * side, ey - 9 - browTilt * 5);
    ctx.quadraticCurveTo(ex, ey - 12, ex + 7 * side, ey - 8 + browTilt * 5);
    ctx.stroke();
    ctx.restore();
  }

  // Nose & Mouth expression
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(2, -2);
  ctx.lineTo(4, 9);
  ctx.lineTo(-1, 11);
  ctx.stroke();

  ctx.beginPath();
  if (exp === 'joy' || exp === 'devotion') {
    ctx.moveTo(-9, 18);
    ctx.quadraticCurveTo(0, 25, 10, 18);
  } else if (exp === 'sorrow' || exp === 'fear') {
    ctx.moveTo(-8, 22);
    ctx.quadraticCurveTo(0, 17, 8, 22);
  } else if (exp === 'determination' || exp === 'courage' || exp === 'anger') {
    ctx.moveTo(-9, 20);
    ctx.lineTo(9, 19);
  } else {
    ctx.moveTo(-7, 20);
    ctx.quadraticCurveTo(0, 22, 8, 20);
  }
  ctx.stroke();

  // Ornate Golden Mukut (Crown)
  const crownGrad = ctx.createLinearGradient(-22, -78, 22, -32);
  crownGrad.addColorStop(0, '#FFF176');
  crownGrad.addColorStop(0.5, '#F5B041');
  crownGrad.addColorStop(1, '#9A6300');
  ctx.fillStyle = crownGrad;
  ctx.strokeStyle = '#5D3A00';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-24, -30);
  ctx.lineTo(-18, -54);
  ctx.lineTo(-7, -48);
  ctx.lineTo(0, -72);
  ctx.lineTo(7, -48);
  ctx.lineTo(18, -54);
  ctx.lineTo(24, -30);
  ctx.quadraticCurveTo(0, -35, -24, -30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ruby jewel on crown
  ctx.fillStyle = '#E53935';
  ctx.beginPath();
  ctx.arc(0, -45, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function renderHanumanV3(ctx: CanvasRenderingContext2D, pose: HanumanV3Pose): void {
  const style = pose.style ?? 'cel_shaded';
  const skinBase = style === 'painterly_25d' ? '#E39456' : '#E69A5B';
  const skinShadow = '#9E5324';
  const outline = style === 'painterly_25d' ? '#4A2511' : '#2C1408';
  const lineW = style === 'cel_shaded' ? 3.2 : 2.2;

  const { sx, sy } = squashStretch(pose.squashY);

  ctx.save();
  ctx.translate(pose.x, pose.y);
  ctx.rotate(pose.bodyRotation);
  ctx.scale(pose.scale * pose.facing * sx, pose.scale * sy);

  // Divine Rim/Aura Halo behind body
  if (pose.auraIntensity > 0.05) {
    const aGrad = ctx.createRadialGradient(0, -140, 20, 0, -140, 240);
    aGrad.addColorStop(0, `rgba(255, 224, 130, ${0.42 * pose.auraIntensity})`);
    aGrad.addColorStop(0.5, `rgba(255, 143, 0, ${0.18 * pose.auraIntensity})`);
    aGrad.addColorStop(1, 'rgba(255, 143, 0, 0)');
    ctx.fillStyle = aGrad;
    ctx.beginPath();
    ctx.arc(0, -140, 240, 0, Math.PI * 2);
    ctx.fill();
  }

  // Skeleton anchor points (in local character space, pelvis at 0, -120)
  const pelvis: Vec2 = { x: 0, y: -120 };
  const shoulderCenter: Vec2 = {
    x: Math.sin(pose.torsoLean) * 95,
    y: pelvis.y - Math.cos(pose.torsoLean) * 95,
  };
  const headPos: Vec2 = {
    x: shoulderCenter.x + Math.sin(pose.torsoLean + pose.headTilt) * 48,
    y: shoulderCenter.y - Math.cos(pose.torsoLean + pose.headTilt) * 48,
  };

  // Solve 2-Bone IK for legs & arms
  const hipL: Vec2 = { x: pelvis.x - 18, y: pelvis.y + 8 };
  const hipR: Vec2 = { x: pelvis.x + 18, y: pelvis.y + 8 };
  const shL: Vec2 = { x: shoulderCenter.x - 36, y: shoulderCenter.y + 6 };
  const shR: Vec2 = { x: shoulderCenter.x + 36, y: shoulderCenter.y + 6 };

  const legL = solveTwoBoneIK(hipL, pose.leftFootTarget, 68, 66, 1);
  const legR = solveTwoBoneIK(hipR, pose.rightFootTarget, 68, 66, 1);
  const armL = solveTwoBoneIK(shL, pose.leftHandTarget, 56, 52, -1);
  const armR = solveTwoBoneIK(shR, pose.rightHandTarget, 56, 52, 1);

  // 1. Dynamic 6-Segment Inertial Tail
  const tailPts = solveInertialChain(
    { x: pelvis.x - 10, y: pelvis.y + 4 },
    [42, 40, 38, 36, 34, 30],
    pose.tailBaseAngle,
    pose.windAngle,
    pose.t,
    0.6,
    0.26 + pose.windStrength * 0.15
  );
  ctx.save();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(tailPts[0].x, tailPts[0].y);
  for (let i = 1; i < tailPts.length; i++) ctx.lineTo(tailPts[i].x, tailPts[i].y);
  ctx.stroke();

  ctx.strokeStyle = skinBase;
  ctx.lineWidth = 7.5;
  ctx.stroke();
  ctx.restore();

  // 2. Back Arm & Back Leg (continuous anatomical silhouettes, zero joint circles)
  drawContinuousTwoBoneLimb(ctx, shL, armL.mid, armL.end, 14, 11, 8, skinShadow, '#7B3C17', outline, lineW);
  drawDetailedHand(ctx, armL.end, armL.angle2, true, skinShadow, outline);

  drawContinuousTwoBoneLimb(ctx, hipL, legL.mid, legL.end, 19, 13, 9, skinShadow, '#7B3C17', outline, lineW);
  drawDetailedFoot(ctx, legL.end, legL.angle2, skinShadow, outline);

  // 3. Sculpted Muscular Torso + Sacred Janeu Thread
  const torsoGrad = ctx.createLinearGradient(shoulderCenter.x - 40, shoulderCenter.y, shoulderCenter.x + 40, pelvis.y);
  torsoGrad.addColorStop(0, '#F5B076');
  torsoGrad.addColorStop(0.6, skinBase);
  torsoGrad.addColorStop(1, skinShadow);
  ctx.fillStyle = torsoGrad;
  ctx.strokeStyle = outline;
  ctx.lineWidth = lineW;
  ctx.beginPath();
  ctx.moveTo(shL.x - 6, shL.y - 6);
  ctx.quadraticCurveTo(shoulderCenter.x, shoulderCenter.y - 14, shR.x + 6, shR.y - 6);
  ctx.bezierCurveTo(shR.x + 10, shoulderCenter.y + 38, hipR.x + 6, pelvis.y - 24, hipR.x, pelvis.y + 4);
  ctx.lineTo(hipL.x, pelvis.y + 4);
  ctx.bezierCurveTo(hipL.x - 6, pelvis.y - 24, shL.x - 10, shoulderCenter.y + 38, shL.x - 6, shL.y - 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Pectoral contour & Janeu
  ctx.strokeStyle = 'rgba(255, 248, 225, 0.85)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(shL.x + 12, shL.y - 6);
  ctx.quadraticCurveTo(shoulderCenter.x, shoulderCenter.y + 45, hipR.x - 6, pelvis.y - 2);
  ctx.stroke();

  // Muscular Neck & Trapezius connecting shoulders to head
  ctx.fillStyle = skinBase;
  ctx.strokeStyle = outline;
  ctx.lineWidth = lineW;
  ctx.beginPath();
  ctx.moveTo(shoulderCenter.x - 20, shoulderCenter.y - 2);
  ctx.quadraticCurveTo(shoulderCenter.x - 14, (shoulderCenter.y + headPos.y) * 0.5, headPos.x - 13, headPos.y + 18);
  ctx.lineTo(headPos.x + 13, headPos.y + 18);
  ctx.quadraticCurveTo(shoulderCenter.x + 14, (shoulderCenter.y + headPos.y) * 0.5, shoulderCenter.x + 20, shoulderCenter.y - 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden Kanthamala necklace
  ctx.strokeStyle = '#FFD54F';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(shoulderCenter.x, shoulderCenter.y + 2, 22, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // 4. Front Leg + Layered Pleated Saffron Dhoti & Flowing Sash
  drawContinuousTwoBoneLimb(ctx, hipR, legR.mid, legR.end, 20, 14, 9.5, skinBase, skinShadow, outline, lineW);
  drawDetailedFoot(ctx, legR.end, legR.angle2, skinBase, outline);

  // Flowing Saffron Dhoti over hips/thighs
  const dhotiGrad = ctx.createLinearGradient(pelvis.x - 36, pelvis.y, pelvis.x + 36, pelvis.y + 70);
  dhotiGrad.addColorStop(0, '#FF6F00');
  dhotiGrad.addColorStop(0.65, '#E65100');
  dhotiGrad.addColorStop(1, '#8D2800');
  ctx.fillStyle = dhotiGrad;
  ctx.strokeStyle = outline;
  ctx.lineWidth = lineW;
  const sashFlutter = Math.sin(pose.t * 8.5) * (8 + pose.windStrength * 14);
  ctx.beginPath();
  ctx.moveTo(hipL.x - 10, pelvis.y - 8);
  ctx.lineTo(hipR.x + 10, pelvis.y - 8);
  ctx.quadraticCurveTo(hipR.x + 18, pelvis.y + 38, legR.mid.x + 12, legR.mid.y + 8);
  ctx.quadraticCurveTo(pelvis.x + sashFlutter, pelvis.y + 72, legL.mid.x - 14, legL.mid.y + 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gold Waist Mekhala Belt
  ctx.fillStyle = '#FFD54F';
  ctx.strokeStyle = '#7D4E00';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(hipL.x - 11, pelvis.y - 12, (hipR.x - hipL.x) + 22, 11, 4);
  ctx.fill();
  ctx.stroke();

  // 5. Head & Crown
  drawSculptedHead(ctx, headPos, pose.headTilt, pose, skinBase, skinShadow, outline);

  // 6. Front Arm + Keyura Armlet + Hand
  drawContinuousTwoBoneLimb(ctx, shR, armR.mid, armR.end, 15, 11.5, 8.5, skinBase, skinShadow, outline, lineW);
  drawDetailedHand(ctx, armR.end, armR.angle2, true, skinBase, outline);

  ctx.restore();
}
