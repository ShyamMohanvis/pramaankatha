/**
 * krishna_poses_test.ts - Five Required Static Code-Rendered Poses for Shri Krishna
 * 1. Neutral standing pose
 * 2. Three-quarter pose (Tribhanga stance)
 * 3. Welcoming open-arm pose
 * 4. Gentle smiling close-up
 * 5. Turned-head pose
 *
 * 100% Executable TypeScript Canvas Vector Code. Zero external bitmaps.
 */

import { KrishnaRigParams, renderKrishna } from '../characters/krishna_code/character';

/**
 * Draws the atmospheric palace interior background purely in code
 */
export function drawPalaceAtmosphere(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920
): void {
  // 1. Deep celestial night background (#06040A to #191320)
  const bgGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height);
  bgGrad.addColorStop(0.0, '#06040A');
  bgGrad.addColorStop(0.35, '#0C0B18');
  bgGrad.addColorStop(0.7, '#121626');
  bgGrad.addColorStop(1.0, '#191320');

  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Palace floor ground plane
  const floorY = 1450;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, height);
  floorGrad.addColorStop(0.0, '#151322');
  floorGrad.addColorStop(0.3, '#100D1C');
  floorGrad.addColorStop(1.0, '#090712');

  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, width, height - floorY);

  // Floor horizon line & subtle marble reflection sheen
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(width, floorY);
  ctx.strokeStyle = 'rgba(216, 175, 80, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 3. Classical Indian arched pillars in background (pure vector silhouettes)
  const drawPillar = (px: number, pw: number) => {
    const pGrad = ctx.createLinearGradient(px - pw * 0.5, 0, px + pw * 0.5, 0);
    pGrad.addColorStop(0.0, '#0C0A18');
    pGrad.addColorStop(0.4, '#1C1932');
    pGrad.addColorStop(0.7, '#25213F');
    pGrad.addColorStop(1.0, '#0F0C1E');

    ctx.fillStyle = pGrad;
    ctx.fillRect(px - pw * 0.5, 0, pw, floorY);

    ctx.beginPath();
    ctx.rect(px - pw * 0.6, 180, pw * 1.2, 22);
    ctx.fillStyle = '#4A3B18';
    ctx.fill();
    ctx.strokeStyle = 'rgba(216, 175, 80, 0.35)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  };

  drawPillar(110, 68);
  drawPillar(970, 68);

  // 4. Subtle celestial golden beam of divine light from above
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(width * 0.5 - 60, 0);
  ctx.lineTo(width * 0.5 + 60, 0);
  ctx.lineTo(width * 0.5 + 320, floorY + 100);
  ctx.lineTo(width * 0.5 - 320, floorY + 100);
  ctx.closePath();

  const beamGrad = ctx.createLinearGradient(0, 0, 0, floorY);
  beamGrad.addColorStop(0.0, 'rgba(255, 235, 170, 0.08)');
  beamGrad.addColorStop(0.6, 'rgba(255, 215, 120, 0.04)');
  beamGrad.addColorStop(1.0, 'rgba(255, 200, 80, 0.0)');
  ctx.fillStyle = beamGrad;
  ctx.fill();
  ctx.restore();
}

/**
 * Configurations for the 5 required poses
 */
export const KRISHNA_5_POSES: { id: string; title: string; params: KrishnaRigParams }[] = [
  {
    id: 'pose_1_neutral',
    title: 'Pose 1: Neutral Standing Pose',
    params: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.0,
      headTilt: 0.0,
      smile: 0.28,
      blink: 0.0,
      gazeX: 0.0,
      gazeY: 0.0,
      browRaise: 0.0,
      torsoLean: 0.0,
      breath: 0.5,
      weightShift: 0.0,
      leftArm: {
        shoulderAngle: 0.12,
        elbowAngle: 0.22,
        wristAngle: -0.05,
        mudra: 'relaxed',
      },
      rightArm: {
        shoulderAngle: -0.12,
        elbowAngle: -0.22,
        wristAngle: 0.05,
        mudra: 'relaxed',
      },
      sashSway: 0.0,
      hairSway: 0.0,
      featherSway: 0.0,
      closeUp: false,
      auraIntensity: 0.35,
    },
  },
  {
    id: 'pose_2_three_quarter',
    title: 'Pose 2: Three-Quarter Pose (Tribhanga Stance)',
    params: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.36,
      headTilt: 0.07,
      smile: 0.38,
      blink: 0.0,
      gazeX: 0.22,
      gazeY: -0.04,
      browRaise: 0.12,
      torsoLean: -0.04,
      breath: 0.55,
      weightShift: 0.42, // Tribhanga posture hip counter-shift
      leftArm: {
        shoulderAngle: 0.15,
        elbowAngle: 0.28,
        wristAngle: -0.05,
        mudra: 'relaxed',
      },
      rightArm: {
        shoulderAngle: -0.55,
        elbowAngle: -0.75,
        wristAngle: -0.15,
        mudra: 'welcoming',
      },
      sashSway: 0.06,
      hairSway: 0.04,
      featherSway: 0.08,
      closeUp: false,
      auraIntensity: 0.4,
    },
  },
  {
    id: 'pose_3_welcoming',
    title: 'Pose 3: Welcoming Open-Arm Pose',
    params: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.12,
      headTilt: -0.03,
      smile: 0.72,
      blink: 0.0,
      gazeX: 0.08,
      gazeY: 0.0,
      browRaise: 0.3,
      torsoLean: 0.0,
      breath: 0.8,
      weightShift: 0.08,
      leftArm: {
        shoulderAngle: 1.35,  // Sweeping wide open outwards to the left!
        elbowAngle: 0.42,
        wristAngle: 0.1,
        mudra: 'welcoming',
      },
      rightArm: {
        shoulderAngle: -1.35, // Sweeping wide open outwards to the right!
        elbowAngle: -0.42,
        wristAngle: -0.1,
        mudra: 'welcoming',
      },
      sashSway: 0.1,
      hairSway: 0.06,
      featherSway: 0.12,
      closeUp: false,
      auraIntensity: 0.48,
    },
  },
  {
    id: 'pose_4_closeup',
    title: 'Pose 4: Gentle Smiling Close-Up',
    params: {
      x: 540,
      y: 1560,
      scale: 1.95, // Exquisite chest-up portrait framing
      headPan: 0.14,
      headTilt: 0.05,
      smile: 0.76, // Radiant divine smile
      blink: 0.0,
      gazeX: 0.06,
      gazeY: -0.04,
      browRaise: 0.35,
      torsoLean: 0.0,
      breath: 0.6,
      weightShift: 0.0,
      closeUp: true,
      auraIntensity: 0.55,
    },
  },
  {
    id: 'pose_5_turned_head',
    title: 'Pose 5: Turned-Head Pose',
    params: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: -0.52, // Turned towards arriving guest
      headTilt: 0.05,
      smile: 0.48,
      blink: 0.0,
      gazeX: -0.38,
      gazeY: 0.02,
      browRaise: 0.32,
      torsoLean: 0.03,
      breath: 0.62,
      weightShift: -0.35,
      leftArm: {
        shoulderAngle: 0.65, // Reaching out towards guest on the left
        elbowAngle: 0.35,
        wristAngle: 0.1,
        mudra: 'open_reach',
      },
      rightArm: {
        shoulderAngle: -0.12,
        elbowAngle: -0.22,
        mudra: 'relaxed',
      },
      sashSway: -0.08,
      hairSway: -0.06,
      featherSway: -0.1,
      closeUp: false,
      auraIntensity: 0.42,
    },
  },
];

/**
 * Renders a specific pose onto a canvas
 */
export function renderKrishnaPoseScene(
  ctx: CanvasRenderingContext2D,
  poseIndex: number,
  width: number = 1080,
  height: number = 1920
): void {
  const pose = KRISHNA_5_POSES[poseIndex % KRISHNA_5_POSES.length];

  drawPalaceAtmosphere(ctx, width, height);
  renderKrishna(ctx, pose.params);

  // Editorial label card
  ctx.save();
  ctx.fillStyle = 'rgba(7, 5, 12, 0.75)';
  ctx.fillRect(40, height - 110, width - 80, 70);
  ctx.strokeStyle = 'rgba(216, 175, 80, 0.4)';
  ctx.lineWidth = 1.0;
  ctx.strokeRect(40, height - 110, width - 80, 70);

  ctx.fillStyle = '#F8D86B';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(pose.title, width * 0.5, height - 75);
  ctx.restore();
}
