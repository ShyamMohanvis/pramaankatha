/**
 * supporting_poses_test.ts - Canonical Code-Rendered Poses for Sudama and Susheela
 * 100% Executable TypeScript Canvas Vector Code. Zero external bitmaps.
 */

import { SudamaRigParams, renderSudama } from '../characters/sudama_code/character';
import { SusheelaRigParams, renderSusheela } from '../characters/susheela_code/character';
import { drawDwarkaCourt, drawRuralHome, drawTransformedPalace } from '../environments/code_environments';

export interface CharacterPoseDef {
  id: string;
  character: 'sudama' | 'susheela';
  title: string;
  environment: 'court' | 'rural_home' | 'transformed';
  sudamaParams?: SudamaRigParams;
  susheelaParams?: SusheelaRigParams;
}

export const SUPPORTING_POSES: CharacterPoseDef[] = [
  // --- SUDAMA POSES ---
  {
    id: 'sudama_pose_1_neutral',
    character: 'sudama',
    title: 'Sudama 1: Neutral Standing Stance',
    environment: 'court',
    sudamaParams: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.0,
      headTilt: 0.0,
      smile: 0.2,
      blink: 0.0,
      gazeX: 0.0,
      gazeY: 0.0,
      browRaise: 0.0,
      concern: 0.0,
      astonishment: 0.0,
      torsoLean: 0.0,
      breath: 0.5,
      leftArm: { shoulderAngle: 0.12, elbowAngle: 0.22, wristAngle: -0.05, mudra: 'relaxed' },
      rightArm: { shoulderAngle: -0.12, elbowAngle: -0.22, wristAngle: 0.05, mudra: 'relaxed' },
      holdingBundle: false,
    },
  },
  {
    id: 'sudama_pose_2_clutching_bundle',
    character: 'sudama',
    title: 'Sudama 2: Hesitant Clutching Bundle',
    environment: 'court',
    sudamaParams: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: -0.12,
      headTilt: 0.08,
      smile: 0.0,
      blink: 0.0,
      gazeX: -0.15,
      gazeY: 0.1,
      browRaise: 0.1,
      concern: 0.65,
      astonishment: 0.0,
      torsoLean: -0.04,
      breath: 0.6,
      leftArm: { shoulderAngle: -0.32, elbowAngle: -1.25, wristAngle: -0.15, mudra: 'relaxed' },
      rightArm: { shoulderAngle: 0.32, elbowAngle: 1.25, wristAngle: 0.15, mudra: 'relaxed' },
      holdingBundle: true,
      bundleOffset: { x: 0, y: -230 },
    },
  },
  {
    id: 'sudama_pose_3_looking_down_humble',
    character: 'sudama',
    title: 'Sudama 3: Humble Humility (Looking Down)',
    environment: 'rural_home',
    sudamaParams: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.0,
      headTilt: 0.25,
      smile: 0.1,
      blink: 0.2,
      gazeX: 0.0,
      gazeY: 0.5,
      browRaise: 0.0,
      concern: 0.45,
      astonishment: 0.0,
      torsoLean: 0.03,
      breath: 0.4,
      leftArm: { shoulderAngle: 0.18, elbowAngle: 0.35, wristAngle: -0.08, mudra: 'relaxed' },
      rightArm: { shoulderAngle: -0.18, elbowAngle: -0.35, wristAngle: 0.08, mudra: 'relaxed' },
      holdingBundle: false,
    },
  },
  {
    id: 'sudama_pose_4_astonishment',
    character: 'sudama',
    title: 'Sudama 4: Astonishment at Swarna Mandir',
    environment: 'transformed',
    sudamaParams: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.0,
      headTilt: -0.18,
      smile: 0.45,
      blink: 0.0,
      gazeX: 0.0,
      gazeY: -0.5,
      browRaise: 0.85,
      concern: 0.0,
      astonishment: 0.9,
      torsoLean: -0.05,
      breath: 0.8,
      leftArm: { shoulderAngle: 0.35, elbowAngle: 0.95, wristAngle: 0.2, mudra: 'open_reach' },
      rightArm: { shoulderAngle: -0.35, elbowAngle: -0.95, wristAngle: -0.2, mudra: 'open_reach' },
      holdingBundle: false,
    },
  },
  {
    id: 'sudama_pose_5_smiling_closeup',
    character: 'sudama',
    title: 'Sudama 5: Gentle Smiling Close-Up',
    environment: 'court',
    sudamaParams: {
      x: 540,
      y: 1320,
      scale: 2.1,
      headPan: 0.08,
      headTilt: -0.02,
      smile: 0.7,
      blink: 0.0,
      gazeX: 0.1,
      gazeY: -0.05,
      browRaise: 0.2,
      concern: 0.0,
      astonishment: 0.1,
      torsoLean: 0.0,
      breath: 0.5,
      closeUp: true,
    },
  },

  // --- SUSHEELA POSES ---
  {
    id: 'susheela_pose_1_neutral',
    character: 'susheela',
    title: 'Susheela 1: Serene Standing Stance',
    environment: 'rural_home',
    susheelaParams: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.0,
      headTilt: 0.0,
      smile: 0.35,
      blink: 0.0,
      gazeX: 0.0,
      gazeY: 0.0,
      browRaise: 0.0,
      concern: 0.0,
      torsoLean: 0.0,
      breath: 0.5,
      leftArm: { shoulderAngle: 0.12, elbowAngle: 0.2, wristAngle: -0.05, mudra: 'relaxed' },
      rightArm: { shoulderAngle: -0.12, elbowAngle: -0.2, wristAngle: 0.05, mudra: 'relaxed' },
      holdingBundle: false,
    },
  },
  {
    id: 'susheela_pose_2_concerned',
    character: 'susheela',
    title: 'Susheela 2: Concerned at Empty Hearth',
    environment: 'rural_home',
    susheelaParams: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.15,
      headTilt: 0.1,
      smile: 0.0,
      blink: 0.0,
      gazeX: 0.2,
      gazeY: 0.2,
      browRaise: 0.15,
      concern: 0.7,
      torsoLean: 0.04,
      breath: 0.6,
      leftArm: { shoulderAngle: -0.18, elbowAngle: -0.65, wristAngle: 0.1, mudra: 'relaxed' },
      rightArm: { shoulderAngle: 0.18, elbowAngle: 0.65, wristAngle: -0.05, mudra: 'relaxed' },
      holdingBundle: false,
    },
  },
  {
    id: 'susheela_pose_3_tying_bundle',
    character: 'susheela',
    title: 'Susheela 3: Folding & Tying the Humble Gift',
    environment: 'rural_home',
    susheelaParams: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: 0.0,
      headTilt: 0.22,
      smile: 0.15,
      blink: 0.15,
      gazeX: 0.0,
      gazeY: 0.45,
      browRaise: 0.0,
      concern: 0.3,
      torsoLean: 0.05,
      breath: 0.5,
      leftArm: { shoulderAngle: -0.35, elbowAngle: -1.2, wristAngle: -0.2, mudra: 'relaxed' },
      rightArm: { shoulderAngle: 0.35, elbowAngle: 1.2, wristAngle: 0.2, mudra: 'relaxed' },
      holdingBundle: true,
      bundleOffset: { x: 0, y: -220 },
    },
  },
  {
    id: 'susheela_pose_4_handing_bundle',
    character: 'susheela',
    title: 'Susheela 4: Handing Bundle with Blessing',
    environment: 'rural_home',
    susheelaParams: {
      x: 540,
      y: 1220,
      scale: 1.0,
      headPan: -0.1,
      headTilt: 0.05,
      smile: 0.4,
      blink: 0.0,
      gazeX: -0.18,
      gazeY: 0.0,
      browRaise: 0.15,
      concern: 0.1,
      torsoLean: -0.06,
      breath: 0.55,
      leftArm: { shoulderAngle: -0.25, elbowAngle: -0.85, wristAngle: -0.1, mudra: 'open_reach' },
      rightArm: { shoulderAngle: 0.15, elbowAngle: 0.85, wristAngle: 0.1, mudra: 'open_reach' },
      holdingBundle: true,
      bundleOffset: { x: -40, y: -240 },
    },
  },
];

export function renderSupportingPose(
  ctx: CanvasRenderingContext2D,
  poseId: string,
  width: number = 1080,
  height: number = 1920
): void {
  const pose = SUPPORTING_POSES.find((p) => p.id === poseId);
  if (!pose) {
    throw new Error(`Supporting pose not found: ${poseId}`);
  }

  // Draw background environment
  if (pose.environment === 'court') {
    drawDwarkaCourt(ctx, width, height, { hasThrone: false });
  } else if (pose.environment === 'rural_home') {
    drawRuralHome(ctx, width, height);
  } else if (pose.environment === 'transformed') {
    drawTransformedPalace(ctx, width, height);
  }

  // Render character
  if (pose.character === 'sudama' && pose.sudamaParams) {
    renderSudama(ctx, pose.sudamaParams);
  } else if (pose.character === 'susheela' && pose.susheelaParams) {
    renderSusheela(ctx, pose.susheelaParams);
  }

  // Label card at bottom
  ctx.save();
  ctx.fillStyle = 'rgba(10, 8, 16, 0.85)';
  ctx.fillRect(80, height - 120, width - 160, 60);
  ctx.strokeStyle = '#D8A027';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(80, height - 120, width - 160, 60);

  ctx.fillStyle = '#FFF5BD';
  ctx.font = 'bold 26px "Noto Sans Devanagari", "Tiro Devanagari Hindi", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(pose.title, width * 0.5, height - 90);
  ctx.restore();
}
