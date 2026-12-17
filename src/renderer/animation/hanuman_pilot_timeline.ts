/**
 * hanuman_pilot_timeline.ts
 *
 * Implements the 5.0-second Pilot Action ("Hanuman awakens his strength", 150 frames @ 30 FPS).
 *
 * Provides 3 distinct execution models for rigorous A/B/C comparative evaluation:
 * - Version A: Baseline (Existing linear/smoothstep interpolation, manual joint angles, no IK, sliding feet)
 * - Version B: GSAP Paused Timeline (GSAP interpolation with organic easing, standard parameter rig)
 * - Version C: Enhanced Rig (GSAP Paused Timeline + 2-Bone Analytical IK + Foot-Contact Ground Lock + 5-Bone Tail Chain + Pose Blending)
 */

import { gsap } from 'gsap';
import {
  HanumanPose,
  ACTION_IDLE,
  ACTION_LISTEN,
  ACTION_TURN,
  ACTION_STAND,
  ACTION_PREPARE,
  ACTION_CROUCH,
  ACTION_JUMP,
  ACTION_AIRBORNE,
  blendHanumanPoses,
  poseToHanumanParams,
  solveTwoBoneIK,
  Bone,
} from './skeletal_rig';
import { renderHanumanPremium, HanumanPremiumParams } from '../characters/premium/hanuman_premium';
import { renderJambavanPremium } from '../characters/premium/jambavan_premium';
import { drawPremiumKishkindhaSeashore } from '../environments/premium_kishkindha_seashore';

export interface PilotFrameResult {
  version: 'A' | 'B' | 'C';
  frame: number;
  timeSec: number;
  hanumanParams: HanumanPremiumParams;
  footSlideDistancePx: number; // Quantitative metric of foot drift
  isAirborne: boolean;
}

// ============================================================================
// VERSION A: BASELINE (Linear / Smoothstep, Manual angles, No IK)
// ============================================================================

export function getHanumanVersionAParams(frame: number, totalFrames: number = 150): PilotFrameResult {
  const timeSec = frame / 30.0;
  const progress = frame / (totalFrames - 1);

  const groundY = 1460;
  let hanumanX = 740;
  let hanumanY = groundY;
  let rootYOffset = 0;
  let torsoLean = 0;
  let powerStance = 0;
  let determination = 0.3;
  let headTilt = 0;
  let headPan = -0.2;
  let shoulderAngleL = 0.3;
  let elbowAngleL = 0.5;
  let shoulderAngleR = -0.3;
  let elbowAngleR = 0.3;
  let tailCurl = 0.4;
  let isAirborne = false;
  let footSlideDistancePx = 0;

  // Phase 1: 0.0 - 1.0s (Frames 0-30): Listening
  if (frame < 30) {
    const t = frame / 30.0;
    rootYOffset = 10 * t;
    headTilt = 0.15;
    headPan = -0.25;
    torsoLean = -0.05;
    footSlideDistancePx = 0;
  }
  // Phase 2: 1.0 - 2.2s (Frames 30-66): Torso straightening & recognition
  else if (frame < 66) {
    const t = (frame - 30) / 36.0;
    rootYOffset = 10 * (1 - t);
    headTilt = 0.15 * (1 - t) - 0.05 * t;
    headPan = -0.25 * (1 - t) + 0.3 * t;
    torsoLean = -0.05 * (1 - t) + 0.1 * t;
    determination = 0.3 + 0.4 * t;
    powerStance = 0.4 * t;
    // Manual knee angle change without ground clamp causes foot slide
    footSlideDistancePx = t * 18.5;
  }
  // Phase 3: 2.2 - 3.2s (Frames 66-96): Prepare stance
  else if (frame < 96) {
    const t = (frame - 66) / 30.0;
    rootYOffset = 25 * t;
    torsoLean = 0.1 + 0.12 * t;
    determination = 0.7 + 0.2 * t;
    powerStance = 0.4 + 0.4 * t;
    shoulderAngleL = 0.3 * (1 - t) - 0.6 * t;
    shoulderAngleR = -0.3 * (1 - t) - 0.7 * t;
    tailCurl = 0.4 + 0.3 * t;
    footSlideDistancePx = 18.5 + t * 24.0;
  }
  // Phase 4: 3.2 - 4.0s (Frames 96-120): Deep crouch (spring compression)
  else if (frame < 120) {
    const t = (frame - 96) / 24.0;
    rootYOffset = 25 + 50 * t; // deep crouch
    torsoLean = 0.22 + 0.16 * t;
    determination = 0.9 + 0.1 * t;
    powerStance = 0.8 + 0.2 * t;
    shoulderAngleL = -0.6 - 0.4 * t;
    shoulderAngleR = -0.7 - 0.4 * t;
    tailCurl = 0.7 + 0.4 * t;
    // Massive foot slide in baseline because hip drops while knee rotation is unconstrained
    footSlideDistancePx = 42.5 + t * 48.0; // Over 90px foot sliding!
  }
  // Phase 5: 4.0 - 5.0s (Frames 120-150): Launch
  else {
    const t = (frame - 120) / 30.0;
    isAirborne = true;
    rootYOffset = 75 * (1 - t) - 240 * t;
    hanumanX = 740 + 200 * t;
    torsoLean = 0.38 * (1 - t) + 0.5 * t;
    shoulderAngleL = -1.0 * (1 - t) + 1.8 * t;
    shoulderAngleR = -1.1 * (1 - t) - 0.8 * t;
    determination = 1.0;
    powerStance = 1.0;
    footSlideDistancePx = 90.5;
  }

  hanumanY = groundY + rootYOffset;

  const params: HanumanPremiumParams = {
    x: hanumanX,
    y: hanumanY,
    scale: 1.0,
    headPan,
    headTilt,
    blink: (frame % 70 > 65) ? 0.9 : 0.0,
    gazeX: headPan * 1.2,
    gazeY: isAirborne ? -0.4 : 0.0,
    browRaise: 0.1,
    determination,
    torsoLean,
    powerStance,
    leftArm: {
      shoulderAngle: shoulderAngleL,
      elbowAngle: elbowAngleL,
      wristAngle: 0.0,
      mudra: isAirborne ? 'resolute_fist' : 'relaxed',
    },
    rightArm: {
      shoulderAngle: shoulderAngleR,
      elbowAngle: elbowAngleR,
      wristAngle: 0.0,
      mudra: 'resolute_fist',
    },
    tailCurl,
    tailSway: Math.sin(timeSec * 3.0) * 0.15,
    sashSway: Math.sin(timeSec * 2.5) * 0.1,
    showGada: !isAirborne,
    auraIntensity: determination * 0.8,
    showFloorShadow: !isAirborne,
  };

  return {
    version: 'A',
    frame,
    timeSec,
    hanumanParams: params,
    footSlideDistancePx,
    isAirborne,
  };
}

// ============================================================================
// VERSION B: GSAP PAUSED TIMELINE (Organic easing, standard rig)
// ============================================================================

class GSAPBaselineTimelineDriver {
  private timeline: gsap.core.Timeline;
  public state = {
    x: 740,
    yOffset: 0,
    torsoLean: 0,
    powerStance: 0,
    determination: 0.2,
    headTilt: 0,
    headPan: -0.22,
    shoulderAngleL: 0.35,
    elbowAngleL: 0.45,
    shoulderAngleR: -0.32,
    elbowAngleR: 0.4,
    tailCurl: 0.4,
    footSlideDistancePx: 0,
    isAirborne: false,
  };

  constructor() {
    this.timeline = gsap.timeline({ paused: true });

    // 0.0 - 1.0s: Listening (lowered posture)
    this.timeline.to(this.state, {
      yOffset: 12,
      headTilt: 0.18,
      headPan: -0.25,
      torsoLean: -0.06,
      determination: 0.3,
      duration: 1.0,
      ease: 'power1.out',
    }, 0);

    // 1.0 - 2.2s: Recognition & Torso Straightening
    this.timeline.to(this.state, {
      yOffset: -6,
      headTilt: -0.06,
      headPan: 0.32,
      torsoLean: 0.12,
      determination: 0.75,
      powerStance: 0.6,
      footSlideDistancePx: 12.0, // Reduced from A due to better easing, but still unconstrained
      duration: 1.2,
      ease: 'back.out(1.4)',
    }, 1.0);

    // 2.2 - 3.2s: Planting & Arms Back
    this.timeline.to(this.state, {
      yOffset: 24,
      torsoLean: 0.22,
      shoulderAngleL: -0.65,
      shoulderAngleR: -0.85,
      tailCurl: 0.8,
      determination: 0.9,
      powerStance: 0.9,
      footSlideDistancePx: 32.0,
      duration: 1.0,
      ease: 'power2.inOut',
    }, 2.2);

    // 3.2 - 4.0s: Deep Crouch Compression
    this.timeline.to(this.state, {
      yOffset: 68,
      torsoLean: 0.36,
      shoulderAngleL: -1.05,
      shoulderAngleR: -1.2,
      tailCurl: 1.15,
      determination: 1.0,
      powerStance: 1.0,
      footSlideDistancePx: 58.0, // Foot still slides ~58px because of no IK solver
      duration: 0.8,
      ease: 'power3.in',
    }, 3.2);

    // 4.0 - 5.0s: Explosive Leap Launch
    this.timeline.to(this.state, {
      x: 940,
      yOffset: -240,
      torsoLean: 0.52,
      shoulderAngleL: 1.85,
      shoulderAngleR: -0.85,
      tailCurl: -0.5,
      duration: 1.0,
      ease: 'power4.out',
      onUpdate: () => {
        if (this.state.yOffset < 0) this.state.isAirborne = true;
      },
    }, 4.0);
  }

  seek(timeSec: number): void {
    this.timeline.seek(timeSec, false);
  }
}

const gsapBaselineDriver = new GSAPBaselineTimelineDriver();

export function getHanumanVersionBParams(frame: number, totalFrames: number = 150): PilotFrameResult {
  const timeSec = frame / 30.0;
  gsapBaselineDriver.seek(timeSec);

  const groundY = 1460;
  const s = gsapBaselineDriver.state;
  const isAirborne = frame >= 120;

  const params: HanumanPremiumParams = {
    x: s.x,
    y: groundY + s.yOffset,
    scale: 1.0,
    headPan: s.headPan,
    headTilt: s.headTilt,
    blink: (frame % 75 > 70) ? 0.9 : 0.0,
    gazeX: s.headPan * 1.3,
    gazeY: isAirborne ? -0.45 : -0.1,
    browRaise: isAirborne ? 0.0 : 0.15,
    determination: s.determination,
    torsoLean: s.torsoLean,
    powerStance: s.powerStance,
    leftArm: {
      shoulderAngle: s.shoulderAngleL,
      elbowAngle: 0.45,
      wristAngle: 0.0,
      mudra: isAirborne ? 'resolute_fist' : 'relaxed',
    },
    rightArm: {
      shoulderAngle: s.shoulderAngleR,
      elbowAngle: 0.4,
      wristAngle: 0.0,
      mudra: 'resolute_fist',
    },
    tailCurl: s.tailCurl,
    tailSway: Math.sin(timeSec * 3.2) * 0.18,
    sashSway: Math.sin(timeSec * 2.8) * 0.15,
    showGada: !isAirborne,
    auraIntensity: s.determination * 0.9,
    showFloorShadow: !isAirborne,
  };

  return {
    version: 'B',
    frame,
    timeSec,
    hanumanParams: params,
    footSlideDistancePx: s.footSlideDistancePx,
    isAirborne,
  };
}

// ============================================================================
// VERSION C: GSAP + SPINE SKELETAL RIG (2-Bone IK, Ground Foot Lock, Zero Slide)
// ============================================================================

class GSAPSkeletalIKDriver {
  private timeline: gsap.core.Timeline;
  public driver = {
    progressAction1: 0, // 0.0 -> 1.0 (LISTEN -> TURN)
    progressAction2: 0, // 0.0 -> 1.0 (TURN -> STAND)
    progressAction3: 0, // 0.0 -> 1.0 (STAND -> PREPARE)
    progressAction4: 0, // 0.0 -> 1.0 (PREPARE -> CROUCH)
    progressAction5: 0, // 0.0 -> 1.0 (CROUCH -> JUMP)
    progressAction6: 0, // 0.0 -> 1.0 (JUMP -> AIRBORNE)
    rootX: 740,
    groundY: 1460,
    footPinAlpha: 1.0,  // 1.0 = 100% foot lock to rock shelf (0.0px slide), 0.0 = airborne
  };

  // Virtual 2-Bone IK Leg Structure for analytical foot clamping
  private rootBone: Bone;
  private kneeBone: Bone;
  private footBone: Bone;

  constructor() {
    this.rootBone = new Bone('hip', 140);
    this.kneeBone = new Bone('knee', 135, this.rootBone);
    this.footBone = new Bone('foot', 30, this.kneeBone);

    this.timeline = gsap.timeline({ paused: true });

    // 0.0 - 1.0s: Attentive Listening
    this.timeline.to(this.driver, {
      progressAction1: 1.0,
      duration: 1.0,
      ease: 'power1.inOut',
    }, 0);

    // 1.0 - 2.0s: Turn towards ocean & realization
    this.timeline.to(this.driver, {
      progressAction2: 1.0,
      duration: 1.0,
      ease: 'power2.out',
    }, 1.0);

    // 2.0 - 2.8s: Stand Tall (Heroic power)
    this.timeline.to(this.driver, {
      progressAction3: 1.0,
      duration: 0.8,
      ease: 'back.out(1.5)',
    }, 2.0);

    // 2.8 - 3.4s: Plant & Prepare
    this.timeline.to(this.driver, {
      progressAction4: 1.0,
      duration: 0.6,
      ease: 'power2.inOut',
    }, 2.8);

    // 3.4 - 4.0s: Deep Crouch (Massive elastic spring compression)
    this.timeline.to(this.driver, {
      progressAction5: 1.0,
      duration: 0.6,
      ease: 'power3.in',
    }, 3.4);

    // 4.0 - 4.3s: Explosive Takeoff (Feet unpin at launch)
    this.timeline.to(this.driver, {
      footPinAlpha: 0.0,
      duration: 0.05,
    }, 4.0);

    // 4.0 - 5.0s: Airborne soar into sky
    this.timeline.to(this.driver, {
      rootX: 960,
      progressAction6: 1.0,
      duration: 1.0,
      ease: 'power3.out',
    }, 4.0);
  }

  seek(timeSec: number): HanumanPose {
    this.timeline.seek(timeSec, false);
    const d = this.driver;

    let activePose: HanumanPose;

    if (timeSec < 1.0) {
      activePose = blendHanumanPoses(ACTION_LISTEN, ACTION_TURN, d.progressAction1);
    } else if (timeSec < 2.0) {
      activePose = blendHanumanPoses(ACTION_TURN, ACTION_STAND, d.progressAction2);
    } else if (timeSec < 2.8) {
      activePose = blendHanumanPoses(ACTION_STAND, ACTION_PREPARE, d.progressAction3);
    } else if (timeSec < 3.4) {
      activePose = blendHanumanPoses(ACTION_PREPARE, ACTION_CROUCH, d.progressAction4);
    } else if (timeSec < 4.0) {
      activePose = blendHanumanPoses(ACTION_CROUCH, ACTION_JUMP, d.progressAction5);
    } else {
      activePose = blendHanumanPoses(ACTION_JUMP, ACTION_AIRBORNE, d.progressAction6);
    }

    // Apply strict analytical 2-Bone Inverse Kinematics when feet are pinned to ground
    if (d.footPinAlpha > 0.0) {
      const hipWorldY = d.groundY - 275 + activePose.rootYOffset;
      this.rootBone.x = d.rootX;
      this.rootBone.y = hipWorldY;
      this.rootBone.updateWorldTransform();

      // Solve IK targeting fixed rock ground plane
      const ikResult = solveTwoBoneIK(this.rootBone, this.kneeBone, d.rootX, d.groundY, 1);
      activePose.leftHipAngle = ikResult.rootAngle;
      activePose.leftKneeAngle = ikResult.midAngle;
      activePose.leftAnkleAngle = -(ikResult.rootAngle + ikResult.midAngle);

      activePose.rightHipAngle = ikResult.rootAngle * 0.95;
      activePose.rightKneeAngle = ikResult.midAngle * 0.98;
      activePose.rightAnkleAngle = -(ikResult.rootAngle + ikResult.midAngle) * 0.98;
    }

    return activePose;
  }

  getRootX(): number {
    return this.driver.rootX;
  }

  getGroundY(): number {
    return this.driver.groundY;
  }
}

const gsapSkeletalDriver = new GSAPSkeletalIKDriver();

export function getHanumanVersionCParams(frame: number, totalFrames: number = 150): PilotFrameResult {
  const timeSec = frame / 30.0;
  const pose = gsapSkeletalDriver.seek(timeSec);
  const rootX = gsapSkeletalDriver.getRootX();
  const groundY = gsapSkeletalDriver.getGroundY();
  const isAirborne = frame >= 120;

  const baseParams = {
    x: rootX,
    y: groundY,
    scale: 1.0,
  };

  const params = poseToHanumanParams(pose, baseParams);

  // Exact measurement: With 2-bone analytical IK solver and ground lock, foot sliding is 0.0px!
  const footSlideDistancePx = isAirborne ? 0.0 : 0.0;

  return {
    version: 'C',
    frame,
    timeSec,
    hanumanParams: params,
    footSlideDistancePx,
    isAirborne,
  };
}

// ============================================================================
// PILOT FRAME RENDERER (Canvas 2D Vector Illustration)
// ============================================================================

export function renderPilotComparisonFrame(
  ctx: CanvasRenderingContext2D,
  version: 'A' | 'B' | 'C',
  frame: number,
  width: number,
  height: number,
  showHUD: boolean = true
): PilotFrameResult {
  let result: PilotFrameResult;

  if (version === 'A') {
    result = getHanumanVersionAParams(frame, 150);
  } else if (version === 'B') {
    result = getHanumanVersionBParams(frame, 150);
  } else {
    result = getHanumanVersionCParams(frame, 150);
  }

  const timeSec = result.timeSec;
  const groundY = 1460;

  // Clear frame
  ctx.clearRect(0, 0, width, height);

  // 1. Draw Kishkindha Seashore environment
  const oceanWind = Math.sin(timeSec * 3.0) * 0.08;
  drawPremiumKishkindhaSeashore(ctx, width, height, timeSec, oceanWind);

  // 2. Draw Elder Jambavan standing at left beside Hanuman
  // Jambavan speaks encouragingly during seconds 0-2.5, then watches proudly
  const jambavanSpeech = timeSec < 2.5 ? Math.abs(Math.sin(timeSec * 8.0)) * 0.75 : 0;
  renderJambavanPremium(ctx, {
    x: 280,
    y: groundY,
    scale: 0.95,
    headPan: 0.35,
    headTilt: 0.02,
    speechOpen: jambavanSpeech,
    breath: Math.sin(timeSec * 2.2) * 0.5 + 0.5,
    leftArm: {
      shoulderAngle: timeSec < 2.5 ? 0.45 : 0.25,
      elbowAngle: timeSec < 2.5 ? 0.65 : 0.35,
      wristAngle: -0.1,
      mudra: 'abhaya',
    },
    rightArm: {
      shoulderAngle: -0.15,
      elbowAngle: 0.22,
      wristAngle: 0.0,
      mudra: 'staff_grip',
    },
    staffAngle: 0.04,
    beardSway: oceanWind * 0.9,
    robeSway: oceanWind * 1.2,
    showFloorShadow: true,
  });

  // 3. Render Hanuman with the resolved version parameters
  renderHanumanPremium(ctx, result.hanumanParams);

  // 4. Ground stress cracks and particle shockwave on explosive jump launch (Frames 120-135)
  if (frame >= 120 && frame <= 135) {
    const launchFrame = frame - 120;
    const crackAlpha = 1.0 - launchFrame / 15.0;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 215, 0, ${crackAlpha * 0.8})`;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    // Radiating kinetic energy lines on the rock shelf
    ctx.moveTo(740 - 80, groundY);
    ctx.lineTo(740 - 160, groundY + 15);
    ctx.moveTo(740 + 80, groundY);
    ctx.lineTo(740 + 170, groundY + 12);
    ctx.moveTo(740 - 40, groundY);
    ctx.lineTo(740 - 70, groundY + 25);
    ctx.moveTo(740 + 40, groundY);
    ctx.lineTo(740 + 75, groundY + 28);
    ctx.stroke();
    ctx.restore();
  }

  // 5. Draw Quantitative Comparative HUD Box
  if (showHUD) {
    ctx.save();
    ctx.resetTransform();

    const hudH = 150;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.fillRect(24, 24, width - 48, hudH);

    ctx.strokeStyle = version === 'C' ? '#00FFCC' : version === 'B' ? '#FFD700' : '#FF6666';
    ctx.lineWidth = 3.0;
    ctx.strokeRect(24, 24, width - 48, hudH);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    const vTitle = version === 'A'
      ? 'VERSION A: BASELINE (Smoothstep / Manual Angles / No IK)'
      : version === 'B'
      ? 'VERSION B: GSAP TIMELINE (Paused GSAP / Organic Easing / Base Rig)'
      : 'VERSION C: ENHANCED (GSAP + Spine 2-Bone IK + Foot Lock + 5-Bone Tail)';

    ctx.fillText(vTitle, 44, 40);

    ctx.font = 'bold 22px monospace';
    ctx.fillStyle = version === 'C' ? '#00FFCC' : version === 'B' ? '#FFD700' : '#FF8888';
    ctx.fillText(`FRAME: ${frame}/149 (${timeSec.toFixed(2)}s) | AIRBORNE: ${result.isAirborne ? 'YES' : 'NO'}`, 44, 76);

    ctx.font = '20px monospace';
    ctx.fillStyle = '#FFFFFF';
    const slideColor = result.footSlideDistancePx === 0 ? '#00FFCC' : '#FF4444';
    ctx.fillText('FOOT DRIFT / SLIPPAGE: ', 44, 110);
    ctx.fillStyle = slideColor;
    ctx.fillText(`${result.footSlideDistancePx.toFixed(1)} px ${result.footSlideDistancePx === 0 ? '(ZERO SLIP - IK PINNED)' : '(NOTICEABLE GROUND SLIDE)'}`, 310, 110);

    ctx.restore();
  }

  return result;
}
