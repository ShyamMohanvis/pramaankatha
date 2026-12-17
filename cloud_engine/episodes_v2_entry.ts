/**
 * cloud_engine/episodes_v2_entry.ts
 * Multi-Episode Pure TypeScript Canvas 2D Engine (V2):
 * 1. pk_jatayu_48s (Karuna / Veera)
 * 2. pk_hanuman_ocean_48s (Veera / Adbhuta)
 * 3. pk_dhruva_48s (Shanta / Adbhuta)
 */

import { renderHanumanPremium, HanumanPremiumParams } from '../src/renderer/characters/premium/hanuman_premium';
import { drawPremiumKishkindhaSeashore } from '../src/renderer/environments/premium_kishkindha_seashore';
import { createDivineMotes, drawDivineMotes, drawCinematicVignette } from '../src/renderer/cinematography';
import { drawSubtitleOverlay, INSTAGRAM_REELS_PROFILE } from '../src/renderer/subtitles';
import { SubtitleCue } from '../src/renderer/types';
import { getNavarasaProfile, Navarasa } from './navarasa_director';
import {
  drawCosmicStarfield,
  drawPoleStarBeacon,
  drawSacredMandalaHalo,
  drawForestSilhouetteLayer,
  drawRainAndLightning,
  drawRisingEmbers,
  drawFlyingJatayuSilhouette,
  drawPushpakaChariotSilhouette,
  drawDynamicArrowTrail,
} from './motion_library';

declare global {
  interface Window {
    renderEpisodeScene: (episodeId: string, sceneIdx: number, localFrame: number, fps?: number) => void;
    renderSceneFrame: (sceneIdx: number, localFrame: number, fps?: number) => void;
    verifyCodeOnlyRenderer: () => {
      drawImageCount: number;
      imgTagCount: number;
      externalFetchCount: number;
      passed: boolean;
    };
  }
}

let drawImageCalls = 0;
let externalFetches = 0;
if (typeof CanvasRenderingContext2D !== 'undefined') {
  const orig = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (...args: any[]) {
    drawImageCalls++;
    return orig.apply(this, args as any);
  };
}
if (typeof window !== 'undefined' && typeof window.fetch === 'function') {
  const origF = window.fetch.bind(window);
  window.fetch = function (...args: any[]) {
    externalFetches++;
    return origF(...(args as [RequestInfo, RequestInit?]));
  };
}

const MOTES = createDivineMotes(75);
const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

function drawSkyGradient(ctx: CanvasRenderingContext2D, w: number, h: number, top: string, bottom: string) {
  const g = ctx.createLinearGradient(0, 0, 0, h * 0.78);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// ---------------- EPISODE 1: JATAYU (48s) ----------------
const JATAYU_CUES: SubtitleCue[] = [
  { start_sec: 0.3, end_sec: 7.7, text: 'दंडक वन के आकाश में एक करुण पुकार गूंजी।' },
  { start_sec: 8.3, end_sec: 15.7, text: 'वृद्ध जटायु ने रावण का पुष्पक विमान रोक लिया।' },
  { start_sec: 16.3, end_sec: 23.7, text: 'अस्त्र नहीं थे, फिर भी धर्म के लिए पंख फैला दिए।' },
  { start_sec: 24.3, end_sec: 31.7, text: 'पंख कट गए, पर अंतिम सांस तक प्रतीक्षा की।' },
  { start_sec: 32.3, end_sec: 39.7, text: 'श्रीराम के हाथों में जटायु को पिता जैसा सम्मान मिला।' },
  { start_sec: 40.3, end_sec: 47.7, text: 'धर्म के लिए खड़े होने की यह कथा — कमेंट करें: KATHA' },
];

function renderJatayu(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  const rasa: Navarasa = t < 8 ? 'Karuna' : t < 24 ? 'Veera' : t < 32 ? 'Bhayanaka' : 'Karuna';
  const prof = getNavarasaProfile(rasa);
  drawSkyGradient(ctx, W, H, prof.palette.skyTop, prof.palette.skyBottom);
  drawForestSilhouetteLayer(ctx, W, H, t, t * 18, '#131D24');
  drawForestSilhouetteLayer(ctx, W, H, t, t * 34, '#0B1116');

  if (t < 8) {
    drawPushpakaChariotSilhouette(ctx, lerp(220, 760, t / 8), 540, 1.0, t);
  } else if (t < 24) {
    const p = (t - 8) / 16;
    drawPushpakaChariotSilhouette(ctx, lerp(720, 560, p), 520, 1.1, t);
    drawFlyingJatayuSilhouette(ctx, lerp(260, 520, p), lerp(880, 560, p), 1.15, t, 1.0, false);
    drawDynamicArrowTrail(ctx, 560, 520, 420, 610, (t % 2.0) / 2.0);
  } else if (t < 32) {
    const p = (t - 24) / 8;
    drawRainAndLightning(ctx, W, H, t, 0.75);
    drawFlyingJatayuSilhouette(ctx, 540, lerp(580, 1180, p), 1.1, t, 0.3, true);
  } else {
    const p = (t - 32) / 16;
    drawSacredMandalaHalo(ctx, 540, 760, 260, t, lerp(0.15, 0.55, p));
    drawFlyingJatayuSilhouette(ctx, 540, 1180, 1.0, t, 0.05, true);
  }
  drawDivineMotes(ctx, MOTES, W, H, t);
  drawCinematicVignette(ctx, W, H, 0.55);
  drawSubtitleOverlay(ctx, W, H, JATAYU_CUES, t, INSTAGRAM_REELS_PROFILE);
}

// ---------------- EPISODE 2: HANUMAN OCEAN CROSSING (48s) ----------------
const HANUMAN_OCEAN_CUES: SubtitleCue[] = [
  { start_sec: 0.3, end_sec: 7.7, text: 'महेंद्र पर्वत से पवनपुत्र ने सौ योजन की छलांग लगाई।' },
  { start_sec: 8.3, end_sec: 15.7, text: 'समुद्र से मैनाक पर्वत उठे — पर हनुमान रुके नहीं।' },
  { start_sec: 16.3, end_sec: 23.7, text: 'राह में सुरसा ने विशाल रूप धरकर रास्ता रोका।' },
  { start_sec: 24.3, end_sec: 31.7, text: 'बल नहीं, विनम्रता और बुद्धि से सुरसा को जीता।' },
  { start_sec: 32.3, end_sec: 39.7, text: 'सिंहिका की छाया को भेदकर लंका की ओर बढ़े।' },
  { start_sec: 40.3, end_sec: 47.7, text: 'सच्चा संकल्प हर बाधा पार करता है — कमेंट करें: KATHA' },
];

function renderHanumanOcean(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  ctx.save();
  const zoom = t < 8 ? lerp(1.0, 1.15, t / 8) : t < 32 ? 1.1 : lerp(1.1, 1.0, (t - 32) / 16);
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(zoom, zoom);
  ctx.translate(-W * 0.5, -H * 0.5);

  drawPremiumKishkindhaSeashore(ctx, W, H, t);

  if (t >= 16 && t < 32) {
    drawRisingEmbers(ctx, W, H, t, 35);
  }
  const hParams: HanumanPremiumParams = {
    x: t < 8 ? 480 : lerp(480, 540, (t - 8) / 40),
    y: t < 8 ? lerp(1440, 1180, Math.max(0, (t - 4) / 4)) : 1120 + Math.sin(t * 2.4) * 35,
    scale: t >= 24 && t < 32 ? 0.55 : 0.96, // Surasa size-shrinking wit
    powerStance: 1.0,
    breathPhase: Math.sin(t * 2.5) * 0.5 + 0.5,
    windSway: Math.sin(t * 3.5) * 0.14,
    headPan: 0.15,
    headTilt: -0.08,
    blink: 0.05,
    gazeX: 0.2,
    gazeY: -0.1,
    browRaise: 0.2,
    determination: 1.0,
    auraIntensity: 0.95,
    tailCurl: 0.92,
    leftArmShoulder: -0.65,
    leftArmElbow: 0.4,
    leftMudra: 'resolute_fist',
    rightArmShoulder: 0.45,
    rightArmElbow: 0.35,
    rightMudra: 'resolute_fist',
  };
  renderHanumanPremium(ctx, hParams);
  drawDivineMotes(ctx, MOTES, W, H, t);
  ctx.restore();

  drawCinematicVignette(ctx, W, H, 0.5);
  drawSubtitleOverlay(ctx, W, H, HANUMAN_OCEAN_CUES, t, INSTAGRAM_REELS_PROFILE);
}

// ---------------- EPISODE 3: DHRUVA TAPASYA (48s) ----------------
const DHRUVA_CUES: SubtitleCue[] = [
  { start_sec: 0.3, end_sec: 7.7, text: 'पांच वर्ष के बालक ध्रुव को पिता की गोद से उतार दिया गया।' },
  { start_sec: 8.3, end_sec: 15.7, text: 'माता सुनीति ने कहा — सबसे ऊंचा स्थान केवल हरि दे सकते हैं।' },
  { start_sec: 16.3, end_sec: 23.7, text: 'नारद मुनि से मंत्र लेकर ध्रुव मधुवन की ओर चल पड़े।' },
  { start_sec: 24.3, end_sec: 31.7, text: 'गहन रात्रि और तारों के बीच अडिग तपस्या शुरू हुई।' },
  { start_sec: 32.3, end_sec: 39.7, text: 'उस निश्चल भक्ति के आगे स्वयं श्रीहरि प्रकट हुए।' },
  { start_sec: 40.3, end_sec: 47.7, text: 'ध्रुव तारा आज भी अडिग संकल्प का प्रतीक है — कमेंट: KATHA' },
];

function renderDhruva(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  const rasa: Navarasa = t < 16 ? 'Karuna' : t < 32 ? 'Shanta' : 'Adbhuta';
  const prof = getNavarasaProfile(rasa);
  drawSkyGradient(ctx, W, H, prof.palette.skyTop, prof.palette.skyBottom);
  drawCosmicStarfield(ctx, W, H, t, 110);

  const starIntensity = t < 24 ? 0.25 : lerp(0.25, 1.0, (t - 24) / 24);
  drawPoleStarBeacon(ctx, W * 0.5, 360, t, starIntensity);

  if (t >= 24) {
    drawSacredMandalaHalo(ctx, W * 0.5, 1020, 220, t, lerp(0.1, 0.85, (t - 24) / 24));
  }

  drawForestSilhouetteLayer(ctx, W, H, t, t * 6, '#091224');

  // Seated meditative silhouette of young Dhruva
  ctx.save();
  ctx.translate(W * 0.5, 1260);
  ctx.fillStyle = '#0B0F19';
  ctx.strokeStyle = t >= 32 ? '#FFE082' : '#90CAF9';
  ctx.lineWidth = 2.5;
  // Cross-legged base
  ctx.beginPath();
  ctx.ellipse(0, 45, 78, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Torso
  ctx.beginPath();
  ctx.moveTo(-42, 40);
  ctx.quadraticCurveTo(-30, -55, 0, -62);
  ctx.quadraticCurveTo(30, -55, 42, 40);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Head
  ctx.beginPath();
  ctx.arc(0, -96, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  drawDivineMotes(ctx, MOTES, W, H, t);
  drawCinematicVignette(ctx, W, H, 0.52);
  drawSubtitleOverlay(ctx, W, H, DHRUVA_CUES, t, INSTAGRAM_REELS_PROFILE);
}

function dispatchRender(episodeId: string, timeSec: number) {
  const canvas = document.getElementById('previewCanvas') as HTMLCanvasElement | null;
  if (!canvas) throw new Error('Missing #previewCanvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Missing 2D context');
  const W = 1080;
  const H = 1920;
  ctx.clearRect(0, 0, W, H);

  if (episodeId.includes('jatayu')) {
    renderJatayu(ctx, W, H, timeSec);
  } else if (episodeId.includes('dhruva')) {
    renderDhruva(ctx, W, H, timeSec);
  } else {
    renderHanumanOcean(ctx, W, H, timeSec);
  }
}

window.renderEpisodeScene = (episodeId: string, sceneIdx: number, localFrame: number, fps: number = 30) => {
  dispatchRender(episodeId, sceneIdx * 8.0 + localFrame / fps);
};

window.renderSceneFrame = (sceneIdx: number, localFrame: number, fps: number = 30) => {
  dispatchRender('pk_hanuman_ocean_48s', sceneIdx * 8.0 + localFrame / fps);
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
