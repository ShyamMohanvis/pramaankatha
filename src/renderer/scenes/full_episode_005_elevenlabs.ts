/**
 * full_episode_005_elevenlabs.ts - Master Animated Film for Milestone 005A
 * Expressive Hindi Narration by ElevenLabs (Bunty - Fun Podcast Host, eleven_v4)
 * 100% Executable TypeScript Canvas Vector Code. Zero external bitmaps.
 *
 * Production ID: krishna_sudama_005_elevenlabs
 * Duration: Exactly 44.000 seconds (1,320 frames at 30 FPS)
 * Resolution: 1080 x 1920 (9:16 vertical mobile format)
 */

import { SubtitleCue } from '../types';
import { drawSubtitleOverlay, INSTAGRAM_REELS_PROFILE } from '../subtitles';
import { clamp, interpolate, smootherstep } from '../math';
import { KrishnaRigParams, renderKrishna } from '../characters/krishna_code/character';
import { SudamaRigParams, renderSudama } from '../characters/sudama_code/character';
import { SusheelaRigParams, renderSusheela } from '../characters/susheela_code/character';
import { drawClothBundle } from '../characters/sudama_code/bundle';
import {
  drawDwarkaCourt,
  drawRuralHome,
  drawTransformedPalace,
} from '../environments/code_environments';

export const TOTAL_EPISODE_FRAMES = 1320;
export const FPS = 30;

export const SCENE_BOUNDS = {
  scene_01: { startFrame: 0, endFrame: 172 },      // 0.0s -> 5.72s (5.72s, 172 frames)
  scene_02: { startFrame: 172, endFrame: 348 },    // 5.72s -> 11.59s (5.87s, 176 frames)
  scene_03: { startFrame: 348, endFrame: 473 },    // 11.59s -> 15.78s (4.19s, 125 frames)
  scene_04: { startFrame: 473, endFrame: 642 },    // 15.78s -> 21.41s (5.63s, 169 frames)
  scene_05: { startFrame: 642, endFrame: 761 },    // 21.41s -> 25.36s (3.95s, 119 frames)
  scene_06: { startFrame: 761, endFrame: 870 },    // 25.36s -> 28.99s (3.63s, 109 frames)
  scene_07: { startFrame: 870, endFrame: 1055 },   // 28.99s -> 35.18s (6.19s, 185 frames)
  scene_08: { startFrame: 1055, endFrame: 1320 },  // 35.18s -> 44.00s (8.82s, 265 frames)
};

export const ELEVENLABS_SUBTITLE_CUES: SubtitleCue[] = [
  { index: 1, scene_id: 'scene_01', start_sec: 0.25, end_sec: 2.48, duration_sec: 2.23, text: 'द्वारका के महल में एक अतिथि', lines: ['द्वारका के महल में एक अतिथि'] },
  { index: 2, scene_id: 'scene_01', start_sec: 2.37, end_sec: 5.04, duration_sec: 2.67, text: 'अपनी छोटी-सी पोटली छिपा रहा था।', lines: ['अपनी छोटी-सी पोटली छिपा रहा था।'] },
  { index: 3, scene_id: 'scene_01', start_sec: 4.93, end_sec: 5.60, duration_sec: 0.67, text: 'क्यों?', lines: ['क्यों?'] },
  { index: 4, scene_id: 'scene_02', start_sec: 5.87, end_sec: 7.94, duration_sec: 2.07, text: 'वे थे सुदामा—', lines: ['वे थे सुदामा—'] },
  { index: 5, scene_id: 'scene_02', start_sec: 7.82, end_sec: 9.85, duration_sec: 2.03, text: 'श्रीकृष्ण के बचपन के मित्र।', lines: ['श्रीकृष्ण के बचपन के मित्र।'] },
  { index: 6, scene_id: 'scene_02', start_sec: 9.72, end_sec: 11.45, duration_sec: 1.73, text: 'घर में भोजन तक की कमी थी।', lines: ['घर में भोजन तक की कमी थी।'] },
  { index: 7, scene_id: 'scene_03', start_sec: 11.74, end_sec: 12.85, duration_sec: 1.11, text: 'पत्नी ने पड़ोस से', lines: ['पत्नी ने पड़ोस से'] },
  { index: 8, scene_id: 'scene_03', start_sec: 12.75, end_sec: 14.15, duration_sec: 1.40, text: 'थोड़ा चिवड़ा जुटाकर', lines: ['थोड़ा चिवड़ा जुटाकर'] },
  { index: 9, scene_id: 'scene_03', start_sec: 14.05, end_sec: 15.65, duration_sec: 1.60, text: 'कपड़े में बाँध दिया।', lines: ['कपड़े में बाँध दिया।'] },
  { index: 10, scene_id: 'scene_04', start_sec: 15.93, end_sec: 17.80, duration_sec: 1.87, text: 'सुदामा द्वारका पहुँचे।', lines: ['सुदामा द्वारका पहुँचे।'] },
  { index: 11, scene_id: 'scene_04', start_sec: 17.70, end_sec: 19.55, duration_sec: 1.85, text: 'कृष्ण ने उन्हें देखा और', lines: ['कृष्ण ने उन्हें देखा और'] },
  { index: 12, scene_id: 'scene_04', start_sec: 19.45, end_sec: 21.30, duration_sec: 1.85, text: 'आसन छोड़कर गले लगा लिया।', lines: ['आसन छोड़कर गले लगा लिया।'] },
  { index: 13, scene_id: 'scene_05', start_sec: 21.56, end_sec: 22.80, duration_sec: 1.24, text: 'लेकिन सुदामा', lines: ['लेकिन सुदामा'] },
  { index: 14, scene_id: 'scene_05', start_sec: 22.70, end_sec: 24.15, duration_sec: 1.45, text: 'अपना उपहार देने में', lines: ['अपना उपहार देने में'] },
  { index: 15, scene_id: 'scene_05', start_sec: 24.05, end_sec: 25.25, duration_sec: 1.20, text: 'झिझक रहे थे।', lines: ['झिझक रहे थे।'] },
  { index: 16, scene_id: 'scene_06', start_sec: 25.51, end_sec: 27.20, duration_sec: 1.69, text: 'कृष्ण ने पोटली खोली और', lines: ['कृष्ण ने पोटली खोली और'] },
  { index: 17, scene_id: 'scene_06', start_sec: 27.10, end_sec: 28.85, duration_sec: 1.75, text: 'प्रेम से चिवड़ा खाया।', lines: ['प्रेम से चिवड़ा खाया।'] },
  { index: 18, scene_id: 'scene_07', start_sec: 29.14, end_sec: 31.40, duration_sec: 2.26, text: 'सुदामा ने कुछ नहीं माँगा।', lines: ['सुदामा ने कुछ नहीं माँगा।'] },
  { index: 19, scene_id: 'scene_07', start_sec: 31.30, end_sec: 32.45, duration_sec: 1.15, text: 'लौटकर देखा—', lines: ['लौटकर देखा—'] },
  { index: 20, scene_id: 'scene_07', start_sec: 32.35, end_sec: 34.10, duration_sec: 1.75, text: 'उनकी झोपड़ी की जगह', lines: ['उनकी झोपड़ी की जगह'] },
  { index: 21, scene_id: 'scene_07', start_sec: 34.00, end_sec: 35.05, duration_sec: 1.05, text: 'भव्य घर था।', lines: ['भव्य घर था।'] },
  { index: 22, scene_id: 'scene_08', start_sec: 35.33, end_sec: 37.80, duration_sec: 2.47, text: 'इस कथा में सबसे बड़ा उपहार', lines: ['इस कथा में सबसे बड़ा उपहार'] },
  { index: 23, scene_id: 'scene_08', start_sec: 37.70, end_sec: 38.90, duration_sec: 1.20, text: 'चिवड़ा नहीं,', lines: ['चिवड़ा नहीं,'] },
  { index: 24, scene_id: 'scene_08', start_sec: 38.80, end_sec: 40.60, duration_sec: 1.80, text: 'सच्चे मित्र का प्रेम था।', lines: ['सच्चे मित्र का प्रेम था।'] },
];

/**
 * Render Scene 1: The Hidden Bundle (0.00s - 5.72s, 172 frames)
 */
export function renderScene1(
  ctx: CanvasRenderingContext2D,
  frameInScene: number,
  totalFrames: number = 172,
  width: number = 1080,
  height: number = 1920
): void {
  const t = frameInScene / (totalFrames - 1);
  const camZoom = interpolate(1.0, 1.12, smootherstep(t));
  const camX = interpolate(540, 520, smootherstep(t));
  const camY = interpolate(960, 920, smootherstep(t));

  ctx.save();
  ctx.translate(width * 0.5, height * 0.5);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-camX, -camY);

  drawDwarkaCourt(ctx, width, height, { hasThrone: false });

  const sX = interpolate(480, 520, smootherstep(t));
  const sHeadPan = interpolate(-0.05, -0.18, smootherstep(t));
  const sConcern = interpolate(0.4, 0.7, smootherstep(t));

  renderSudama(ctx, {
    x: sX,
    y: 1240,
    scale: 0.98,
    headPan: sHeadPan,
    headTilt: 0.08,
    smile: 0.05,
    blink: t > 0.45 && t < 0.49 ? 0.85 : 0.0,
    gazeX: -0.25,
    gazeY: 0.15,
    browRaise: 0.1,
    concern: sConcern,
    torsoLean: -0.04,
    breath: Math.sin(frameInScene * 0.1) * 0.2 + 0.5,
    leftArm: { shoulderAngle: -0.28, elbowAngle: -1.2, wristAngle: -0.15, mudra: 'relaxed' },
    rightArm: { shoulderAngle: 0.28, elbowAngle: 1.2, wristAngle: 0.15, mudra: 'relaxed' },
    holdingBundle: true,
    bundleOffset: { x: interpolate(0, -15, smootherstep(t)), y: -230 },
  });

  ctx.restore();
}

/**
 * Render Scene 4: Krishna Recognizes His Friend & Embraces (15.78s - 21.41s, 169 frames)
 */
export function renderScene4(
  ctx: CanvasRenderingContext2D,
  frameInScene: number,
  totalFrames: number = 169,
  width: number = 1080,
  height: number = 1920
): void {
  const t = frameInScene / (totalFrames - 1);
  const camZoom = interpolate(1.0, 1.15, smootherstep(t));
  const camX = 540;
  const camY = 960;

  ctx.save();
  ctx.translate(width * 0.5, height * 0.5);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-camX, -camY);

  drawDwarkaCourt(ctx, width, height, { hasThrone: true });

  const pEmbrace = smootherstep(clamp((t - 0.35) / 0.45, 0, 1));
  const kX = interpolate(690, 580, pEmbrace);
  const sX = interpolate(370, 470, pEmbrace);

  const kArmL = interpolate(1.25, 0.45, pEmbrace);
  const kArmR = interpolate(-1.25, -0.65, pEmbrace);
  const kElbowL = interpolate(0.22, 1.35, pEmbrace);
  const kElbowR = interpolate(-0.22, -1.35, pEmbrace);

  renderSudama(ctx, {
    x: sX,
    y: 1230,
    scale: 0.96,
    headPan: interpolate(-0.1, 0.25, pEmbrace),
    headTilt: interpolate(0.1, 0.02, pEmbrace),
    smile: interpolate(0.15, 0.7, pEmbrace),
    blink: t > 0.45 && t < 0.5 ? 0.9 : 0.0,
    gazeX: 0.25,
    gazeY: -0.1,
    concern: interpolate(0.45, 0.0, pEmbrace),
    astonishment: interpolate(0.4, 0.0, pEmbrace),
    torsoLean: interpolate(0.0, 0.06, pEmbrace),
    breath: Math.sin(frameInScene * 0.1) * 0.2 + 0.5,
    leftArm: { shoulderAngle: -0.32, elbowAngle: -1.25, wristAngle: -0.1, mudra: 'relaxed' },
    rightArm: { shoulderAngle: 0.32, elbowAngle: 1.25, wristAngle: 0.1, mudra: 'relaxed' },
    holdingBundle: true,
    bundleOffset: { x: interpolate(0, -30, pEmbrace), y: -230 },
  });

  renderKrishna(ctx, {
    x: kX,
    y: 1220,
    scale: 1.0,
    headPan: interpolate(0.1, -0.22, pEmbrace),
    headTilt: interpolate(0.0, 0.04, pEmbrace),
    smile: interpolate(0.5, 0.88, pEmbrace),
    blink: t > 0.25 && t < 0.3 ? 0.9 : 0.0,
    gazeX: -0.3,
    gazeY: 0.05,
    browRaise: 0.25,
    torsoLean: interpolate(0.0, -0.06, pEmbrace),
    breath: Math.sin(frameInScene * 0.1 + 0.8) * 0.2 + 0.5,
    auraIntensity: interpolate(0.45, 0.8, pEmbrace),
    leftArm: { shoulderAngle: kArmL, elbowAngle: kElbowL, wristAngle: -0.2, mudra: 'welcoming' },
    rightArm: { shoulderAngle: kArmR, elbowAngle: kElbowR, wristAngle: 0.2, mudra: 'welcoming' },
  });

  ctx.restore();
}

/**
 * Render Scene 6: Krishna Accepts Gift & Eats Chiwda (25.36s - 28.99s, 109 frames)
 */
export function renderScene6(
  ctx: CanvasRenderingContext2D,
  frameInScene: number,
  totalFrames: number = 109,
  width: number = 1080,
  height: number = 1920
): void {
  const t = frameInScene / (totalFrames - 1);
  const camZoom = interpolate(1.15, 1.25, smootherstep(t));
  const camX = 540;
  const camY = 930;

  ctx.save();
  ctx.translate(width * 0.5, height * 0.5);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-camX, -camY);

  drawDwarkaCourt(ctx, width, height, { hasThrone: false });

  const pOpen = smootherstep(clamp(t / 0.45, 0, 1));
  const pEat = smootherstep(clamp((t - 0.45) / 0.55, 0, 1));

  const rShoulder = interpolate(0.45, -0.2, pEat);
  const rElbow = interpolate(1.2, -1.5, pEat);
  const rWrist = interpolate(0.2, -0.4, pEat);

  renderKrishna(ctx, {
    x: 540,
    y: 1180,
    scale: 1.15,
    headPan: 0.04,
    headTilt: interpolate(0.18, -0.05, pEat),
    smile: interpolate(0.4, 0.92, pEat),
    blink: t > 0.4 && t < 0.46 ? 0.9 : 0.0,
    gazeX: 0.0,
    gazeY: interpolate(0.5, -0.1, pEat),
    browRaise: interpolate(0.1, 0.45, pEat),
    torsoLean: 0.0,
    breath: Math.sin(frameInScene * 0.1) * 0.2 + 0.5,
    auraIntensity: interpolate(0.55, 0.9, pEat),
    leftArm: { shoulderAngle: -0.35, elbowAngle: -1.15, wristAngle: -0.15, mudra: 'relaxed' },
    rightArm: { shoulderAngle: rShoulder, elbowAngle: rElbow, wristAngle: rWrist, mudra: 'relaxed' },
  });

  const bundleY = interpolate(1180 - 240, 1180 - 230, pEat);
  drawClothBundle(ctx, 540, bundleY, {
    open: t > 0.2,
    openProgress: pOpen,
  });

  ctx.restore();
}

/**
 * Render complete episode frame with seamless transitions and safe subtitles
 */
export function renderEpisodeFrameElevenLabs(
  ctx: CanvasRenderingContext2D,
  frameIndex: number,
  width: number = 1080,
  height: number = 1920
): void {
  const currentTime = frameIndex / FPS;
  ctx.clearRect(0, 0, width, height);

  // SCENE 1: frames 0..172
  if (frameIndex < 172) {
    renderScene1(ctx, frameIndex, 172, width, height);
  }
  // SCENE 2: frames 172..348 (5.72s - 11.59s) — Sudama's Poverty
  else if (frameIndex < 348) {
    const t = (frameIndex - 172) / (348 - 172);
    const camZoom = interpolate(1.0, 1.14, smootherstep(t));
    const camX = 540;
    const camY = interpolate(960, 940, smootherstep(t));

    ctx.save();
    ctx.translate(width * 0.5, height * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camX, -camY);

    drawRuralHome(ctx, width, height);

    renderSudama(ctx, {
      x: 640,
      y: 1250,
      scale: 0.94,
      sitting: true,
      headPan: 0.2,
      headTilt: -0.15,
      smile: 0.0,
      blink: t > 0.35 && t < 0.39 ? 0.9 : 0.0,
      gazeX: 0.15,
      gazeY: 0.5,
      concern: 0.8,
      torsoLean: 0.05,
      breath: Math.sin(frameIndex * 0.1) * 0.2 + 0.5,
      leftArm: { shoulderAngle: -0.2, elbowAngle: -0.6, wristAngle: -0.1, mudra: 'relaxed' },
      rightArm: { shoulderAngle: 0.2, elbowAngle: 0.6, wristAngle: 0.1, mudra: 'relaxed' },
      holdingBundle: false,
    });

    renderSusheela(ctx, {
      x: 390,
      y: 1240,
      scale: 0.92,
      sitting: true,
      headPan: -0.18,
      headTilt: 0.22,
      smile: 0.15,
      blink: t > 0.65 && t < 0.69 ? 0.85 : 0.0,
      gazeX: -0.2,
      gazeY: 0.4,
      concern: 0.4,
      torsoLean: -0.03,
      breath: Math.sin(frameIndex * 0.1 + 1.0) * 0.2 + 0.5,
      leftArm: { shoulderAngle: -0.15, elbowAngle: -0.5, wristAngle: -0.05, mudra: 'relaxed' },
      rightArm: { shoulderAngle: 0.15, elbowAngle: 0.5, wristAngle: 0.05, mudra: 'relaxed' },
      holdingBundle: false,
    });

    ctx.restore();
  }
  // SCENE 3: frames 348..473 (11.59s - 15.78s) — A Wife's Small Gift
  else if (frameIndex < 473) {
    const t = (frameIndex - 348) / (473 - 348);
    const camZoom = interpolate(1.08, 1.18, smootherstep(t));
    const camX = 540;
    const camY = 960;

    ctx.save();
    ctx.translate(width * 0.5, height * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camX, -camY);

    drawRuralHome(ctx, width, height);

    const handoverProgress = smootherstep(clamp((t - 0.35) / 0.45, 0, 1));
    const susheelaHolding = handoverProgress < 0.85;
    const sudamaHolding = handoverProgress >= 0.85;

    const sushArmL = interpolate(-0.35, -0.25, handoverProgress);
    const sushArmR = interpolate(0.35, 0.15, handoverProgress);
    const sushElbowL = interpolate(-1.2, -0.85, handoverProgress);
    const sushElbowR = interpolate(1.2, 0.85, handoverProgress);

    renderSusheela(ctx, {
      x: interpolate(400, 430, handoverProgress),
      y: 1240,
      scale: 0.95,
      headPan: 0.15,
      headTilt: interpolate(0.18, 0.05, handoverProgress),
      smile: interpolate(0.2, 0.5, handoverProgress),
      blink: t > 0.4 && t < 0.44 ? 0.9 : 0.0,
      gazeX: 0.25,
      gazeY: interpolate(0.3, 0.0, handoverProgress),
      concern: interpolate(0.3, 0.05, handoverProgress),
      torsoLean: interpolate(0.04, -0.04, handoverProgress),
      breath: Math.sin(frameIndex * 0.1) * 0.2 + 0.5,
      leftArm: { shoulderAngle: sushArmL, elbowAngle: sushElbowL, wristAngle: -0.15, mudra: 'open_reach' },
      rightArm: { shoulderAngle: sushArmR, elbowAngle: sushElbowR, wristAngle: 0.15, mudra: 'open_reach' },
      holdingBundle: susheelaHolding,
      bundleOffset: { x: interpolate(0, 60, handoverProgress), y: interpolate(-220, -245, handoverProgress) },
    });

    const sudArmL = interpolate(0.12, -0.32, handoverProgress);
    const sudArmR = interpolate(-0.12, 0.32, handoverProgress);
    const sudElbowL = interpolate(0.22, -1.25, handoverProgress);
    const sudElbowR = interpolate(-0.22, 1.25, handoverProgress);

    renderSudama(ctx, {
      x: 690,
      y: 1240,
      scale: 0.96,
      headPan: -0.2,
      headTilt: interpolate(0.15, 0.08, handoverProgress),
      smile: interpolate(0.1, 0.4, handoverProgress),
      blink: t > 0.6 && t < 0.64 ? 0.85 : 0.0,
      gazeX: -0.3,
      gazeY: 0.1,
      concern: interpolate(0.4, 0.15, handoverProgress),
      breath: Math.sin(frameIndex * 0.1 + 1.2) * 0.2 + 0.5,
      leftArm: { shoulderAngle: sudArmL, elbowAngle: sudElbowL, wristAngle: -0.1, mudra: 'relaxed' },
      rightArm: { shoulderAngle: sudArmR, elbowAngle: sudElbowR, wristAngle: 0.1, mudra: 'relaxed' },
      holdingBundle: sudamaHolding,
      bundleOffset: { x: interpolate(-60, 0, handoverProgress), y: -230 },
    });

    ctx.restore();
  }
  // SCENE 4: frames 473..642 (15.78s - 21.41s) — Krishna Recognizes & Embraces
  else if (frameIndex < 642) {
    renderScene4(ctx, frameIndex - 473, 642 - 473, width, height);
  }
  // SCENE 5: frames 642..761 (21.41s - 25.36s) — Sudama's Hesitation
  else if (frameIndex < 761) {
    const t = (frameIndex - 642) / (761 - 642);
    const camZoom = interpolate(1.12, 1.2, smootherstep(t));
    const camX = 540;
    const camY = 950;

    ctx.save();
    ctx.translate(width * 0.5, height * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camX, -camY);

    drawDwarkaCourt(ctx, width, height, { hasThrone: false });

    const sPullback = smootherstep(t);
    const sArmL = interpolate(-0.32, -0.42, sPullback);
    const sArmR = interpolate(0.32, 0.42, sPullback);

    renderSudama(ctx, {
      x: 430,
      y: 1230,
      scale: 0.96,
      headPan: interpolate(0.15, -0.1, sPullback),
      headTilt: 0.12,
      smile: 0.1,
      blink: t > 0.5 && t < 0.55 ? 0.85 : 0.0,
      gazeX: -0.2,
      gazeY: 0.25,
      browRaise: 0.1,
      concern: interpolate(0.2, 0.65, sPullback),
      torsoLean: -0.05,
      breath: Math.sin(frameIndex * 0.1) * 0.2 + 0.5,
      leftArm: { shoulderAngle: sArmL, elbowAngle: -1.35, wristAngle: -0.2, mudra: 'relaxed' },
      rightArm: { shoulderAngle: sArmR, elbowAngle: 1.35, wristAngle: 0.2, mudra: 'relaxed' },
      holdingBundle: true,
      bundleOffset: { x: interpolate(0, -20, sPullback), y: -230 },
    });

    renderKrishna(ctx, {
      x: 650,
      y: 1220,
      scale: 1.0,
      headPan: -0.18,
      headTilt: -0.04,
      smile: 0.75,
      blink: t > 0.3 && t < 0.35 ? 0.9 : 0.0,
      gazeX: -0.35,
      gazeY: 0.1,
      browRaise: 0.2,
      torsoLean: -0.04,
      breath: Math.sin(frameIndex * 0.1 + 0.8) * 0.2 + 0.5,
      auraIntensity: 0.65,
      leftArm: { shoulderAngle: 0.15, elbowAngle: 0.25, wristAngle: -0.05, mudra: 'relaxed' },
      rightArm: { shoulderAngle: -0.45, elbowAngle: -0.95, wristAngle: -0.15, mudra: 'open_reach' },
    });

    ctx.restore();
  }
  // SCENE 6: frames 761..870 (25.36s - 28.99s) — Krishna Accepts Gift & Eats
  else if (frameIndex < 870) {
    renderScene6(ctx, frameIndex - 761, 870 - 761, width, height);
  }
  // SCENE 7: frames 870..1055 (28.99s - 35.18s) — The Unexpected Return
  else if (frameIndex < 1055) {
    const t = (frameIndex - 870) / (1055 - 870);
    const camZoom = interpolate(1.0, 1.12, smootherstep(t));
    const camX = interpolate(500, 540, smootherstep(t));
    const camY = interpolate(940, 960, smootherstep(t));

    ctx.save();
    ctx.translate(width * 0.5, height * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camX, -camY);

    drawTransformedPalace(ctx, width, height);

    renderSusheela(ctx, {
      x: 680,
      y: 1200,
      scale: 0.82,
      headPan: -0.15,
      headTilt: 0.05,
      smile: 0.65,
      gazeX: -0.3,
      gazeY: 0.1,
      breath: Math.sin(frameIndex * 0.1) * 0.2 + 0.5,
      leftArm: { shoulderAngle: -0.15, elbowAngle: -0.3, mudra: 'relaxed' },
      rightArm: { shoulderAngle: 0.15, elbowAngle: 0.3, mudra: 'relaxed' },
      holdingBundle: false,
    });

    const pAst = smootherstep(clamp((t - 0.2) / 0.5, 0, 1));
    const sX = interpolate(350, 460, pAst);
    const sHeadTilt = interpolate(0.05, -0.22, pAst);
    const sAstonish = interpolate(0.0, 0.95, pAst);
    const sBrow = interpolate(0.0, 0.9, pAst);

    renderSudama(ctx, {
      x: sX,
      y: 1250,
      scale: 0.98,
      headPan: interpolate(0.12, 0.0, pAst),
      headTilt: sHeadTilt,
      smile: interpolate(0.1, 0.6, pAst),
      blink: t > 0.55 && t < 0.6 ? 0.9 : 0.0,
      gazeX: 0.0,
      gazeY: interpolate(0.0, -0.6, pAst),
      browRaise: sBrow,
      concern: 0.0,
      astonishment: sAstonish,
      torsoLean: interpolate(0.04, -0.05, pAst),
      breath: Math.sin(frameIndex * 0.1) * 0.25 + 0.55,
      leftArm: {
        shoulderAngle: interpolate(0.12, 0.32, pAst),
        elbowAngle: interpolate(0.22, 0.75, pAst),
        wristAngle: 0.15,
        mudra: 'open_reach',
      },
      rightArm: {
        shoulderAngle: interpolate(-0.12, -0.32, pAst),
        elbowAngle: interpolate(-0.22, -0.75, pAst),
        wristAngle: -0.15,
        mudra: 'open_reach',
      },
      holdingBundle: false,
    });

    ctx.restore();
  }
  // SCENE 8: frames 1055..1320 (35.18s - 44.00s) — True Value of Friendship & Moral
  else {
    const t = (frameIndex - 1055) / (1320 - 1055);
    const camZoom = interpolate(1.08, 1.0, smootherstep(t));
    const camX = 540;
    const camY = 960;

    ctx.save();
    ctx.translate(width * 0.5, height * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camX, -camY);

    drawDwarkaCourt(ctx, width, height, { hasThrone: true });

    renderSudama(ctx, {
      x: 420,
      y: 1230,
      scale: 0.96,
      headPan: 0.15,
      headTilt: -0.05,
      smile: 0.65,
      blink: t > 0.35 && t < 0.4 ? 0.9 : 0.0,
      gazeX: 0.25,
      gazeY: -0.05,
      browRaise: 0.15,
      concern: 0.0,
      astonishment: 0.0,
      torsoLean: 0.02,
      breath: Math.sin(frameIndex * 0.1) * 0.2 + 0.5,
      leftArm: { shoulderAngle: -0.25, elbowAngle: -0.75, wristAngle: -0.1, mudra: 'relaxed' },
      rightArm: { shoulderAngle: 0.25, elbowAngle: 0.75, wristAngle: 0.1, mudra: 'relaxed' },
      holdingBundle: false,
    });

    renderKrishna(ctx, {
      x: 650,
      y: 1220,
      scale: 1.0,
      headPan: -0.15,
      headTilt: 0.02,
      smile: 0.85,
      blink: t > 0.6 && t < 0.65 ? 0.9 : 0.0,
      gazeX: -0.25,
      gazeY: 0.0,
      browRaise: 0.2,
      torsoLean: -0.02,
      breath: Math.sin(frameIndex * 0.1 + 0.8) * 0.2 + 0.5,
      auraIntensity: 0.75,
      leftArm: { shoulderAngle: 0.18, elbowAngle: 0.3, wristAngle: -0.05, mudra: 'welcoming' },
      rightArm: { shoulderAngle: -0.32, elbowAngle: -0.85, wristAngle: 0.15, mudra: 'abhaya' },
    });

    ctx.restore();

    // Moral End Card: "सच्ची मित्रता अनमोल है।"
    // Appears during frames 1230..1319 inside mobile-safe zone
    if (frameIndex >= 1230) {
      const cardAlpha = smootherstep(clamp((frameIndex - 1230) / 25, 0, 1));
      ctx.save();
      ctx.globalAlpha = cardAlpha;

      const cardY = 1260;
      const cardW = 680;
      const cardH = 96;
      const cardX = (width - cardW) * 0.5;

      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      ctx.fillStyle = 'rgba(12, 10, 20, 0.92)';
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 20);
      ctx.fill();

      ctx.strokeStyle = '#D8A027';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = '#FFF5BD';
      ctx.font = 'bold 36px "Segoe UI", "Noto Sans Devanagari", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('सच्ची मित्रता अनमोल है।', width * 0.5, cardY + cardH * 0.5);

      ctx.restore();
    }
  }

  // Draw Subtitles Overlay
  drawSubtitleOverlay(ctx, width, height, ELEVENLABS_SUBTITLE_CUES, currentTime, INSTAGRAM_REELS_PROFILE);
}
