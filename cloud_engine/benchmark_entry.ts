/**
 * cloud_engine/benchmark_entry.ts
 * 48-Second (6-Scene, 1440-Frame @ 30 FPS) PramaanKatha Production Benchmark
 * Story: Jambavan Awakens Hanuman's Forgotten Strength (Valmiki Ramayana, Kishkindha Kanda 66-67)
 * 100% Pure TypeScript Canvas 2D — Zero modifications to locked src/renderer/ or assets/characters/.
 */

import {
  HanumanPremiumParams,
  renderHanumanPremium,
} from '../src/renderer/characters/premium/hanuman_premium';
import {
  JambavanPremiumParams,
  renderJambavanPremium,
} from '../src/renderer/characters/premium/jambavan_premium';
import { drawPremiumKishkindhaSeashore } from '../src/renderer/environments/premium_kishkindha_seashore';
import {
  createDivineMotes,
  drawDivineMotes,
  drawCinematicVignette,
} from '../src/renderer/cinematography';
import {
  drawSubtitleOverlay,
  INSTAGRAM_REELS_PROFILE,
} from '../src/renderer/subtitles';
import { SubtitleCue } from '../src/renderer/types';

declare global {
  interface Window {
    renderEpisodeFrame: (globalFrame: number, fps?: number) => void;
    renderSceneFrame: (sceneIdx: number, localFrame: number, fps?: number) => void;
    verifyCodeOnlyRenderer: () => {
      drawImageCount: number;
      imgTagCount: number;
      externalFetchCount: number;
      passed: boolean;
    };
    __drawImageCalls?: number;
    __externalFetches?: number;
  }
}

// Strict code-only runtime instrumentation
let drawImageCalls = 0;
let externalFetches = 0;
if (typeof CanvasRenderingContext2D !== 'undefined') {
  const origDrawImage = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (...args: any[]) {
    drawImageCalls++;
    return origDrawImage.apply(this, args as any);
  };
}
if (typeof window !== 'undefined' && typeof window.fetch === 'function') {
  const origFetch = window.fetch.bind(window);
  window.fetch = function (...args: any[]) {
    externalFetches++;
    return origFetch(...(args as [RequestInfo, RequestInit?]));
  };
}

const MOTES = createDivineMotes(70);

const SUBTITLE_CUES: SubtitleCue[] = [
  { start_sec: 0.3, end_sec: 7.7, text: 'सौ योजन का समुद्र... और एक मौन योद्धा।' },
  { start_sec: 8.3, end_sec: 15.7, text: 'जाम्बवान बोले — हे महावीर, तुम क्यों चुप हो?' },
  { start_sec: 16.3, end_sec: 23.7, text: 'तुमने ही बचपन में सूर्य की ओर छलांग लगाई थी।' },
  { start_sec: 24.3, end_sec: 31.7, text: 'शक्ति कभी कम नहीं हुई — बस स्मृति सोई थी।' },
  { start_sec: 32.3, end_sec: 39.7, text: 'अपना सत्य याद आते ही पवनपुत्र जाग उठे।' },
  { start_sec: 40.3, end_sec: 47.7, text: 'भीतर की शक्ति जगाने के लिए कमेंट करें: KATHA' },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function computeEpisodeState(timeSec: number) {
  const t = Math.max(0, Math.min(48.0, timeSec));
  const breath = Math.sin(t * 2.1) * 0.5 + 0.5;
  const wind = Math.sin(t * 2.6) * 0.08;
  const groundY = 1460;

  let cameraScale = 1.0;
  let cameraPanX = 0;
  let cameraPanY = 0;
  let solarGlow = 0.25;

  const hanuman: HanumanPremiumParams = {
    x: 380,
    y: groundY,
    scale: 0.98,
    powerStance: 0.0,
    breathPhase: breath,
    windSway: wind,
    headPan: 0.22,
    headTilt: 0.08,
    blink: Math.sin(t * 1.3) > 0.94 ? 0.85 : 0.1,
    gazeX: -0.25,
    gazeY: 0.4,
    browRaise: -0.05,
    determination: 0.0,
    auraIntensity: 0.12,
    tailCurl: 0.35,
    leftArmShoulder: 0.45,
    leftArmElbow: 0.95,
    leftMudra: 'thoughtful_chin_touch',
    rightArmShoulder: -0.15,
    rightArmElbow: 0.35,
    rightMudra: 'relaxed',
  };

  const jambavan: JambavanPremiumParams = {
    x: 910,
    y: groundY,
    scale: 0.96,
    walkPhase: 0.0,
    breathPhase: breath,
    windSway: wind,
    speechOpen: 0.0,
    headPan: -0.35,
    headTilt: 0.04,
    leftArmShoulder: 0.25,
    leftArmElbow: 0.45,
    leftMudra: 'relaxed',
    staffAngle: 0.05,
  };

  if (t < 8.0) {
    // Scene 1: Wide establishing at Mahendragiri, Hanuman in quiet doubt
    const p = easeInOutCubic(t / 8.0);
    cameraScale = lerp(1.0, 1.06, p);
    cameraPanX = lerp(-20, 0, p);
    jambavan.x = lerp(960, 860, p);
    jambavan.walkPhase = p * 2.5;
  } else if (t < 16.0) {
    // Scene 2: Jambavan walks in and begins elder counsel
    const p = easeInOutCubic((t - 8.0) / 8.0);
    cameraScale = lerp(1.06, 1.12, p);
    cameraPanX = lerp(35, 10, p);
    jambavan.x = lerp(860, 725, p);
    jambavan.walkPhase = p < 0.5 ? p * 5.0 : 0.0;
    jambavan.speechOpen = Math.abs(Math.sin(t * 7.5)) * 0.65;
    jambavan.leftMudra = 'chin_mudra';
    jambavan.leftArmShoulder = lerp(0.25, -0.35, p);
    jambavan.leftArmElbow = lerp(0.45, 0.75, p);
    hanuman.headPan = lerp(0.22, 0.42, p);
    hanuman.gazeX = lerp(-0.25, 0.45, p);
    hanuman.gazeY = lerp(0.4, 0.05, p);
  } else if (t < 24.0) {
    // Scene 3: Childhood leap memory — warm solar glow rises behind
    const p = easeInOutCubic((t - 16.0) / 8.0);
    cameraScale = lerp(1.12, 1.18, p);
    cameraPanX = lerp(10, -25, p);
    cameraPanY = lerp(0, -35, p);
    solarGlow = lerp(0.25, 0.85, p);
    jambavan.x = 725;
    jambavan.speechOpen = Math.abs(Math.sin(t * 8.0)) * 0.7;
    jambavan.leftMudra = 'abhaya';
    jambavan.leftArmShoulder = -0.45;
    jambavan.leftArmElbow = 0.65;
    hanuman.headPan = 0.4;
    hanuman.headTilt = lerp(0.05, -0.1, p);
    hanuman.browRaise = lerp(-0.05, 0.25, p);
    hanuman.auraIntensity = lerp(0.15, 0.42, p);
  } else if (t < 32.0) {
    // Scene 4: Turning point — curse breaks, stillness before rising
    const p = easeInOutCubic((t - 24.0) / 8.0);
    cameraScale = lerp(1.18, 1.24, p);
    cameraPanX = lerp(-25, -55, p);
    cameraPanY = lerp(-35, -20, p);
    solarGlow = lerp(0.85, 0.75, p);
    jambavan.x = 725;
    jambavan.leftMudra = 'relaxed';
    hanuman.headPan = lerp(0.4, 0.12, p);
    hanuman.headTilt = lerp(-0.1, 0.0, p);
    hanuman.gazeX = lerp(0.45, 0.05, p);
    hanuman.browRaise = 0.28;
    hanuman.determination = lerp(0.1, 0.65, p);
    hanuman.auraIntensity = lerp(0.42, 0.68, p);
    hanuman.leftMudra = p > 0.5 ? 'resolute_fist' : 'thoughtful_chin_touch';
    hanuman.leftArmShoulder = lerp(0.45, -0.25, p);
    hanuman.leftArmElbow = lerp(0.95, 0.45, p);
  } else if (t < 40.0) {
    // Scene 5: Hanuman rises into monumental power stance
    const p = easeInOutCubic((t - 32.0) / 8.0);
    cameraScale = lerp(1.24, 1.08, p);
    cameraPanX = lerp(-55, -15, p);
    cameraPanY = lerp(-20, -45, p);
    solarGlow = lerp(0.75, 0.95, p);
    jambavan.x = lerp(725, 765, p);
    hanuman.x = lerp(380, 440, p);
    hanuman.powerStance = p;
    hanuman.scale = lerp(0.98, 1.06, p);
    hanuman.determination = lerp(0.65, 1.0, p);
    hanuman.auraIntensity = lerp(0.68, 1.0, p);
    hanuman.tailCurl = lerp(0.35, 0.95, p);
    hanuman.leftMudra = 'resolute_fist';
    hanuman.rightMudra = 'resolute_fist';
    hanuman.leftArmShoulder = lerp(-0.25, -0.65, p);
    hanuman.rightArmShoulder = lerp(-0.15, 0.35, p);
  } else {
    // Scene 6: Heroic leap readiness & CTA silhouette halo
    const p = easeInOutCubic((t - 40.0) / 8.0);
    cameraScale = lerp(1.08, 1.0, p);
    cameraPanX = lerp(-15, 0, p);
    cameraPanY = lerp(-45, 0, p);
    solarGlow = 1.0;
    jambavan.x = 765;
    hanuman.x = 440;
    hanuman.powerStance = 1.0;
    hanuman.scale = 1.06;
    hanuman.determination = 1.0;
    hanuman.auraIntensity = 1.0;
    hanuman.tailCurl = 0.95 + Math.sin(t * 4.0) * 0.05;
    hanuman.leftMudra = 'resolute_fist';
    hanuman.rightMudra = 'resolute_fist';
    hanuman.leftArmShoulder = -0.65;
    hanuman.rightArmShoulder = 0.35;
  }

  return { hanuman, jambavan, cameraScale, cameraPanX, cameraPanY, solarGlow, t };
}

function drawSolarHalo(ctx: CanvasRenderingContext2D, w: number, h: number, intensity: number) {
  if (intensity <= 0.05) return;
  ctx.save();
  const cx = w * 0.44;
  const cy = h * 0.42;
  const r = 420 + intensity * 180;
  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, r);
  grad.addColorStop(0, `rgba(255, 224, 130, ${0.42 * intensity})`);
  grad.addColorStop(0.45, `rgba(255, 160, 48, ${0.22 * intensity})`);
  grad.addColorStop(1, 'rgba(255, 140, 20, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function renderAtTime(timeSec: number) {
  const canvas = document.getElementById('previewCanvas') as HTMLCanvasElement | null;
  if (!canvas) throw new Error('Missing #previewCanvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Missing 2D context');

  const W = 1080;
  const H = 1920;
  const st = computeEpisodeState(timeSec);

  ctx.save();
  ctx.clearRect(0, 0, W, H);

  // Camera transform
  ctx.translate(W * 0.5 + st.cameraPanX, H * 0.5 + st.cameraPanY);
  ctx.scale(st.cameraScale, st.cameraScale);
  ctx.translate(-W * 0.5, -H * 0.5);

  // 1. Layered Kishkindha seashore background
  drawPremiumKishkindhaSeashore(ctx, W, H, st.t);

  // 2. Motivated solar/awakening halo
  drawSolarHalo(ctx, W, H, st.solarGlow);

  // 3. Characters (Hanuman + Jambavan)
  renderJambavanPremium(ctx, st.jambavan);
  renderHanumanPremium(ctx, st.hanuman);

  // 4. Floating divine motes
  drawDivineMotes(ctx, MOTES, W, H, st.t);

  ctx.restore();

  // 5. Screen-space vignette & mobile-safe Devanagari subtitles
  drawCinematicVignette(ctx, W, H, 0.52);
  drawSubtitleOverlay(ctx, W, H, SUBTITLE_CUES, st.t, INSTAGRAM_REELS_PROFILE);
}

window.renderEpisodeFrame = (globalFrame: number, fps: number = 30) => {
  renderAtTime(globalFrame / fps);
};

window.renderSceneFrame = (sceneIdx: number, localFrame: number, fps: number = 30) => {
  const sceneStartSec = sceneIdx * 8.0;
  renderAtTime(sceneStartSec + localFrame / fps);
};

window.verifyCodeOnlyRenderer = () => {
  const imgTagCount = document.querySelectorAll('img, image, video').length;
  return {
    drawImageCount: drawImageCalls,
    imgTagCount,
    externalFetchCount: externalFetches,
    passed: drawImageCalls === 0 && imgTagCount === 0 && externalFetches === 0,
  };
};
