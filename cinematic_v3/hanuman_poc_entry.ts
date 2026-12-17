/**
 * cinematic_v3/hanuman_poc_entry.ts
 * Phase 1 Visual Proof of Concept: 12-Second Hanuman Ocean Leap & Flight (360 frames @ 30 FPS)
 * Also renders 3 Competing Visual Directions & Hanuman V3 Model/Expression/Pose Sheets.
 */

import { HanumanExpression, renderHanumanV3, VisualStyleMode } from './characters/hanuman_v3';
import { computeHanumanFlightPose } from './rig/hanuman_flight';
import {
  drawLayeredCloudsV3,
  drawMahendragiriCliffV3,
  drawPerspectiveOceanV3,
  drawSkyAndSunV3,
  drawWindSpeedStreaksV3,
} from './environments/ocean_v3';
import { computeFlightCameraV3 } from './camera/camera_v3';
import { createDivineMotes, drawDivineMotes, drawCinematicVignette } from '../src/renderer/cinematography';

declare global {
  interface Window {
    renderSceneFrame: (sceneIdx: number, localFrame: number, fps?: number) => void;
    renderEpisodeScene: (episodeId: string, sceneIdx: number, localFrame: number, fps?: number) => void;
    renderStyleSample: (style: VisualStyleMode, timeSec: number) => void;
    renderCharacterSheet: (sheetType: 'poses' | 'expressions') => void;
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

const MOTES = createDivineMotes(55);

const CAPTIONS: Array<{ start: number; end: number; text: string }> = [
  { start: 0.2, end: 2.0, text: 'महेंद्र पर्वत पर मौन संकल्प...' },
  { start: 2.1, end: 4.0, text: 'और धरती को चीरती हुई छलांग!' },
  { start: 4.1, end: 7.0, text: 'सौ योजन के सागर पर पवनपुत्र का वेग' },
  { start: 7.1, end: 10.0, text: 'न कोई संशय, न कोई भय — केवल श्रीराम काज।' },
  { start: 10.1, end: 11.9, text: 'कमेंट करें: KATHA' },
];

function drawCinematicCaptionV3(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const active = CAPTIONS.find((c) => t >= c.start && t <= c.end);
  if (!active) return;

  ctx.save();
  ctx.font = '700 48px "Noto Sans Devanagari", "Nirmala UI", "DejaVu Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const cx = w * 0.5;
  const cy = 1585; // Mobile safe-zone lower third

  ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 4;
  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(8, 6, 14, 0.95)';
  ctx.strokeText(active.text, cx, cy, 880);

  ctx.fillStyle = '#FFF8E1';
  ctx.fillText(active.text, cx, cy, 880);
  ctx.restore();
}

const SCENE_OFFSETS = [0.0, 2.0, 4.0, 7.0, 10.0];

function renderFrameAt(t: number, style: VisualStyleMode = 'cel_shaded', withCaption: boolean = true) {
  const canvas = document.getElementById('previewCanvas') as HTMLCanvasElement | null;
  if (!canvas) throw new Error('Missing #previewCanvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Missing 2D context');

  const W = 1080;
  const H = 1920;
  ctx.clearRect(0, 0, W, H);

  const cam = computeFlightCameraV3(t);
  const pose = computeHanumanFlightPose(t, style);

  ctx.save();
  ctx.translate(W * 0.5 + cam.shakeX, H * 0.5 + cam.shakeY);
  ctx.scale(cam.scale, cam.scale);
  ctx.translate(-cam.targetX, -cam.targetY);

  // 1. Sky, Sun & Atmospheric Scattering
  drawSkyAndSunV3(ctx, W, H, t, style);
  // 2. Far Cumulus Clouds
  drawLayeredCloudsV3(ctx, W, H, t, 'far');
  // 3. Perspective Ocean with Waves & Foam
  drawPerspectiveOceanV3(ctx, W, H, t);
  // 4. Mahendragiri Cliff & Takeoff Shockwave
  drawMahendragiriCliffV3(ctx, W, H, t);
  // 5. Hanuman V3 Character Rig
  renderHanumanV3(ctx, pose);
  // 6. Near Speed Clouds, Wind Streaks & Motes
  drawLayeredCloudsV3(ctx, W, H, t, 'near');
  drawWindSpeedStreaksV3(ctx, W, H, t);
  drawDivineMotes(ctx, MOTES, W, H, t);

  ctx.restore();

  drawCinematicVignette(ctx, W, H, 0.45);
  if (withCaption) {
    drawCinematicCaptionV3(ctx, W, H, t);
  }
}

window.renderSceneFrame = (sceneIdx: number, localFrame: number, fps: number = 30) => {
  const start = SCENE_OFFSETS[sceneIdx] ?? 0.0;
  renderFrameAt(start + localFrame / fps, 'cel_shaded', true);
};

window.renderEpisodeScene = (_epId: string, sceneIdx: number, localFrame: number, fps: number = 30) => {
  const start = SCENE_OFFSETS[sceneIdx] ?? 0.0;
  renderFrameAt(start + localFrame / fps, 'cel_shaded', true);
};

window.renderStyleSample = (style: VisualStyleMode, timeSec: number) => {
  renderFrameAt(timeSec, style, false);
};

window.renderCharacterSheet = (sheetType: 'poses' | 'expressions') => {
  const canvas = document.getElementById('previewCanvas') as HTMLCanvasElement | null;
  if (!canvas) throw new Error('Missing #previewCanvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Missing 2D context');

  const W = 1080;
  const H = 1920;
  ctx.fillStyle = '#14111D';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#FFE082';
  ctx.font = '700 36px "DejaVu Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    sheetType === 'poses' ? 'HANUMAN V3 — KEY POSE SHEET' : 'HANUMAN V3 — 11 EXPRESSION SHEET',
    W * 0.5,
    70
  );

  if (sheetType === 'poses') {
    const times = [0.5, 2.7, 3.3, 5.5, 8.5, 11.2];
    const labels = ['Preparation', 'Coiled Crouch', 'Takeoff Stretch', 'Forward Flight', 'Banking Arc', 'Heroic Wide'];
    times.forEach((t, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = col * 540 + 270;
      const cy = row * 580 + 430;
      const p = computeHanumanFlightPose(t, 'cel_shaded');
      renderHanumanV3(ctx, { ...p, x: cx, y: cy, scale: 1.05 });
      ctx.fillStyle = '#FFF8E1';
      ctx.font = '600 24px "DejaVu Sans", Arial, sans-serif';
      ctx.fillText(labels[i], cx, row * 580 + 620);
    });
  } else {
    const exps: HanumanExpression[] = [
      'neutral', 'joy', 'sorrow', 'courage', 'anger', 'fear',
      'surprise', 'determination', 'compassion', 'devotion', 'exhaustion',
    ];
    exps.forEach((exp, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const cx = col * 340 + 200;
      const cy = row * 410 + 440;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(col * 340 + 45, row * 410 + 130, 310, 360, 16);
      ctx.clip();
      const p = computeHanumanFlightPose(1.0, 'cel_shaded');
      renderHanumanV3(ctx, { ...p, x: cx, y: cy + 165, scale: 1.45, expression: exp });
      ctx.restore();
      ctx.fillStyle = '#FFF8E1';
      ctx.font = '600 22px "DejaVu Sans", Arial, sans-serif';
      ctx.fillText(exp.toUpperCase(), cx, row * 410 + 520);
    });
  }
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
