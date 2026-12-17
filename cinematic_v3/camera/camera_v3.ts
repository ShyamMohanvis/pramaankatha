/**
 * cinematic_v3/camera/camera_v3.ts
 * Virtual Cinematic Camera Director for 1080x1920 Vertical Framing.
 */

import { easeInOutCubic, lerp } from '../rig/skeletal_v3';

export interface CameraState {
  scale: number;
  targetX: number;
  targetY: number;
  shakeX: number;
  shakeY: number;
}

export function computeFlightCameraV3(t: number): CameraState {
  // 0-2s: Close-up on Hanuman face/shoulders (y ~ 1150)
  // 2-4s: Medium pull-out for crouch & explosive takeoff shockwave
  // 4-7s: Dynamic tracking over ocean
  // 7-10s: Sweeping arc tracking flight
  // 10-12s: Heroic wide reveal showing immense ocean & sun horizon
  let scale = 1.0;
  let targetX = 540;
  let targetY = 960;
  let shakeX = 0;
  let shakeY = 0;

  if (t < 2.0) {
    const p = easeInOutCubic(t / 2.0);
    scale = lerp(1.38, 1.24, p);
    targetX = 530;
    targetY = lerp(1120, 1180, p);
  } else if (t < 3.0) {
    const p = easeInOutCubic((t - 2.0) / 1.0);
    scale = lerp(1.24, 1.12, p);
    targetX = 530;
    targetY = lerp(1180, 1260, p);
  } else if (t < 4.0) {
    const p = easeInOutCubic((t - 3.0) / 1.0);
    scale = lerp(1.12, 1.04, p);
    targetX = lerp(530, 540, p);
    targetY = lerp(1260, 980, p);
    // Motivated takeoff impact shake (3.0s - 3.55s)
    if (t < 3.55) {
      const decay = 1 - (t - 3.0) / 0.55;
      shakeX = Math.sin(t * 75) * 14 * decay;
      shakeY = Math.cos(t * 62) * 18 * decay;
    }
  } else if (t < 7.0) {
    const p = easeInOutCubic((t - 4.0) / 3.0);
    scale = lerp(1.04, 1.12, p);
    targetX = lerp(540, 560, p);
    targetY = lerp(980, 910, p);
  } else if (t < 10.0) {
    // 7-10s: Dynamic Close/Medium-Close Tracking Shot on Hanuman banking
    const p = easeInOutCubic((t - 7.0) / 3.0);
    scale = lerp(1.38, 1.48, Math.sin(p * Math.PI));
    targetX = lerp(560, 540, p);
    targetY = lerp(820, 770, p);
  } else {
    const p = easeInOutCubic((t - 10.0) / 2.0);
    scale = lerp(1.38, 0.92, p);
    targetX = 540;
    targetY = lerp(770, 880, p);
  }

  return { scale, targetX, targetY, shakeX, shakeY };
}
