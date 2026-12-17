/**
 * scenes_upanishad_six_beats.ts - Six Distinct Narrative Scenes for Upanishad
 * 100% Vector Canvas 2D Code. Zero Bitmaps. Zero AI Frames.
 *
 * Implements the six canonical story beats with distinct camera compositions,
 * macro tabletop views, physical experiment steps, and spiritual enlightenment.
 */

import { SceneSpec } from '../../scene_registry';
import { drawVedicHermitage } from '../../environments/daily_environments/vedic_hermitage';
import {
  renderUddalakaPremium,
  renderShvetaketuPremium,
} from '../../characters/premium/upanishad_characters_premium';
import { easeInOutCubic, easeOutCubic, lerp, clamp } from '../../math';

// ============================================================================
// SCENE 1: UDDALAKA TEACHES SHVETAKETU IN THE HERMITAGE
// Beat 1: छांदोग्य उपनिषद में ऋषि उद्दालक ने अपने पुत्र श्वेतकेतु को एक अनोखा प्रयोग कराया।
// (0.0s - 6.24s, Frames 0-187)
// Camera: Wide ashram exterior, peaceful morning
// ============================================================================
export function renderUpanishadScene1_AshramTeaching(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;
  const breath = Math.sin(localTime * 2.2) * 0.5 + 0.5;

  ctx.save();
  // Wide establishing camera
  ctx.translate(width * 0.5, height * 0.65);
  ctx.scale(1.05, 1.05);
  ctx.translate(-width * 0.5, -height * 0.65);

  drawVedicHermitage(ctx, width, height);

  const groundY = 1450;
  const tTeach = 0.5 + Math.sin(localTime * 3.5) * 0.35;
  const tSpeech = Math.abs(Math.sin(localTime * 8.0)) * 0.7 * (progress < 0.88 ? 1 : 0);

  // Sage Uddalaka speaking gently
  renderUddalakaPremium(ctx, {
    x: 340,
    y: groundY,
    scale: 0.96,
    headPan: 0.25,
    headTilt: 0.02,
    teachingGesture: tTeach,
    breath: breath,
    showFloorShadow: true,
  });

  // Young Shvetaketu listening attentively
  renderShvetaketuPremium(ctx, {
    x: 750,
    y: groundY,
    scale: 0.94,
    headPan: -0.22,
    headTilt: -0.02,
    sipAction: 0.0,
    wonder: 0.2,
    breath: breath,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 2: SALT IS VISIBLY PLACED INTO WATER (MACRO TABLETOP FOCUS)
// Beat 2: उन्होंने कहा, यह नमक पानी में डाल दो। (6.24s - 8.96s, Frames 187-269)
// Camera: Macro Tabletop Close-up, Salt Crystal visibly falling and splashing into bowl!
// ============================================================================
export function renderUpanishadScene2_SaltInWater(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;

  ctx.save();
  // Macro Tabletop Close-up on the earthen water bowl
  drawMacroTabletopBackground(ctx, width, height);

  const bowlX = width * 0.5;
  const bowlY = height * 0.62;

  // Salt chunk dropping animation:
  // 0.0 - 0.4: Salt held above bowl in youth's fingers
  // 0.4 - 0.5: Drops into water
  // 0.5 - 1.0: Splashes, sinks to bottom with concentric ripples
  const dropProg = clamp((progress - 0.35) / 0.25, 0, 1);
  const saltY = dropProg < 1.0 ? lerp(bowlY - 220, bowlY + 40, dropProg) : bowlY + 40;
  const isSubmerged = dropProg >= 0.85;

  // Draw Clay Water Bowl
  drawEarthenWaterBowl(ctx, bowlX, bowlY, 260, 140, true, localTime, progress > 0.5);

  // Draw Falling / Submerged Salt Rock
  drawSaltCrystal(ctx, bowlX + 15, saltY, isSubmerged ? 0.7 : 1.0, isSubmerged);

  // Dropping hand above
  if (dropProg < 0.6) {
    drawHandDroppingSalt(ctx, bowlX + 20, saltY - 80, dropProg);
  }

  ctx.restore();
}

// ============================================================================
// SCENE 3: THE FOLLOWING MORNING — SHVETAKETU FINDS NO VISIBLE SALT
// Beat 3: अगले दिन नमक दिखाई नहीं दिया। (8.96s - 11.2s, Frames 269-336)
// Camera: Dawn Lighting, Shvetaketu peering into clear dissolved water in wonder
// ============================================================================
export function renderUpanishadScene3_MorningDissolved(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;

  ctx.save();
  // Dawn ashram lighting (cool morning blue to warm sunrise amber)
  drawVedicHermitage(ctx, width, height);

  const groundY = 1450;
  const peerProg = easeInOutCubic(clamp(progress / 0.6, 0, 1));

  // Shvetaketu leaning close to bowl, peering into crystal clear water
  renderShvetaketuPremium(ctx, {
    x: 640,
    y: groundY,
    scale: 1.02,
    headPan: -0.35,
    headTilt: lerp(-0.04, 0.14, peerProg), // Leaning forward inspecting
    sipAction: 0.15,
    wonder: lerp(0.3, 0.95, peerProg), // Wonder and curiosity
    gazeX: -0.4,
    gazeY: 0.65, // Looking directly down into the water bowl
    breath: Math.sin(localTime * 2.0) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  // Earthen bowl on floor in foreground - water completely transparent (salt dissolved!)
  drawEarthenWaterBowl(ctx, 420, groundY + 10, 160, 90, false, localTime, false);

  ctx.restore();
}

// ============================================================================
// SCENE 4: SHVETAKETU TASTES WATER FROM THE TOP (TASTING CLOSE-UP)
// Beat 4: ऋषि ने पूछा, ऊपर का पानी चखो। स्वाद कैसा है? श्वेतकेतु बोला, नमकीन।
// (11.2s - 17.52s, Frames 336-526)
// Camera: Interactive Medium Close-up, Sip and Realization
// ============================================================================
export function renderUpanishadScene4_TopTasting(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;

  ctx.save();
  ctx.translate(width * 0.5, height * 0.56);
  ctx.scale(1.35, 1.35);
  ctx.translate(-width * 0.5, -height * 0.56);

  drawVedicHermitage(ctx, width, height);

  // 0.0 - 0.4: Brings bowl to mouth, takes sip
  // 0.4 - 0.8: Lowers bowl, eyes widen in surprise ("Salty!")
  // 0.8 - 1.0: Speaks response to father
  const sipProg = easeInOutCubic(clamp(progress / 0.45, 0, 1));
  const tSpeak = progress > 0.5 ? Math.abs(Math.sin(localTime * 8.0)) * 0.7 : 0.0;
  const breath = Math.sin(localTime * 2.2) * 0.5 + 0.5;

  // Sage Uddalaka watching encouragingly on the left
  renderUddalakaPremium(ctx, {
    x: 280,
    y: 1420,
    scale: 1.04,
    headPan: 0.32,
    headTilt: 0.03,
    teachingGesture: 0.85,
    smile: 0.45,
    breath: breath,
    showFloorShadow: true,
  });

  // Young Shvetaketu raising the bowl, tasting, and responding
  renderShvetaketuPremium(ctx, {
    x: 720,
    y: 1420,
    scale: 1.04,
    headPan: -0.28,
    headTilt: lerp(0.10, -0.04, sipProg),
    sipAction: lerp(0.95, 0.35, sipProg), // Dynamic sip action
    wonder: 0.85,
    breath: breath,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 5: MIDDLE & BOTTOM WATER EXAMINED
// Beat 5: बीच और नीचे का पानी भी नमकीन था। (17.52s - 20.4s, Frames 526-612)
// Camera: Cutaway Macro Tasting & Affirmation (Intimate Center-Staged Two-Shot)
// ============================================================================
export function renderUpanishadScene5_BottomTasting(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;

  ctx.save();
  ctx.translate(width * 0.5, height * 0.60);
  ctx.scale(1.20, 1.20);
  ctx.translate(-width * 0.5, -height * 0.60);

  drawVedicHermitage(ctx, width, height);

  const groundY = 1450;
  const nodProg = Math.sin(progress * 12) * 0.06;

  // Uddalaka smiling knowingly, leaning in close with Chin Mudra
  renderUddalakaPremium(ctx, {
    x: 310,
    y: groundY,
    scale: 1.05,
    headPan: 0.32,
    headTilt: 0.04,
    teachingGesture: 0.75,
    smile: 0.4,
    breath: Math.sin(localTime * 2.0) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  // Shvetaketu holding bowl in foreground center, nodding in firm realization
  renderShvetaketuPremium(ctx, {
    x: 660,
    y: groundY,
    scale: 1.02,
    headPan: -0.30,
    headTilt: -0.02 + nodProg,
    sipAction: 0.25,
    wonder: 0.75,
    breath: Math.sin(localTime * 2.2) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 6: UDDALAKA REVEALS THE PHILOSOPHICAL LESSON — TAT TVAM ASI
// Beat 6: तब पिता ने समझाया, जो आँखों से नहीं दिखता, वह भी उपस्थित हो सकता है...
// (20.4s - 35.6s, Frames 612-1068)
// Camera: Spiritual Enlightenment Climax, Luminous Divine Cosmic Aura
// ============================================================================
export function renderUpanishadScene6_TatTvamAsi(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;

  ctx.save();

  // 1. Vedic hermitage with divine golden spiritual light
  drawVedicHermitage(ctx, width, height);

  // Radiant cosmic golden mandala radiating from the sacred center
  const auraR = 80 + progress * 650;
  const auraGrad = ctx.createRadialGradient(480, 820, 40, 480, 820, 850);
  auraGrad.addColorStop(0, 'rgba(255, 235, 170, 0.45)');
  auraGrad.addColorStop(0.35, 'rgba(255, 210, 110, 0.25)');
  auraGrad.addColorStop(0.70, 'rgba(230, 140, 40, 0.12)');
  auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = auraGrad;
  ctx.fillRect(0, 0, width, height);

  // Sacred concentric golden light rings
  ctx.save();
  for (let r = 1; r <= 4; r++) {
    const ringRadius = 60 + r * 75 + Math.sin(localTime * 2.5 + r) * 12;
    ctx.beginPath();
    ctx.arc(480, 820, ringRadius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 225, 130, ${0.35 / r})`;
    ctx.lineWidth = 2.0;
    ctx.stroke();
  }
  ctx.restore();

  const groundY = 1450;
  const tTeach = 0.5 + Math.sin(localTime * 2.5) * 0.3;

  // Sage Uddalaka delivering the sacred teaching in the center
  renderUddalakaPremium(ctx, {
    x: 480,
    y: groundY,
    scale: 1.10,
    headPan: 0.15,
    headTilt: -0.02,
    teachingGesture: tTeach,
    smile: 0.5,
    breath: Math.sin(localTime * 2.0) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  // Shvetaketu standing on the right with hands in respectful Namaskara, looking up in awe
  renderShvetaketuPremium(ctx, {
    x: 820,
    y: groundY,
    scale: 1.0,
    headPan: -0.32,
    headTilt: -0.06,
    sipAction: 0.0,
    wonder: 0.65,
    breath: Math.sin(localTime * 2.2) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  // Floating sparkling golden prana particles
  ctx.save();
  for (let p = 0; p < 28; p++) {
    const pSpeed = 1.0 + (p % 4) * 0.4;
    const px = ((p * 38 + localTime * 50 * pSpeed) % (width + 80)) - 40;
    const py = ((p * 75 - localTime * 90 * pSpeed) % (height * 0.8)) + height * 0.15;
    const pAlpha = 0.4 + 0.35 * Math.sin(localTime * 3.0 + p);

    ctx.beginPath();
    ctx.arc(px, py, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 240, 160, ${pAlpha})`;
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}

// ============================================================================
// HELPER DRAWING PRIMITIVES FOR MACRO TABLETOP EXPERIMENT
// ============================================================================

function drawMacroTabletopBackground(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  // Rustic wooden ashram table texture
  const woodGrad = ctx.createLinearGradient(0, 0, 0, height);
  woodGrad.addColorStop(0, '#3A2012');
  woodGrad.addColorStop(0.5, '#4E2B18');
  woodGrad.addColorStop(1, '#26140A');
  ctx.fillStyle = woodGrad;
  ctx.fillRect(0, 0, width, height);

  // Wood grain strokes
  ctx.strokeStyle = 'rgba(20, 10, 5, 0.25)';
  ctx.lineWidth = 3;
  for (let y = 120; y < height; y += 80) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(width * 0.3, y + 15, width * 0.7, y - 10, width, y + 8);
    ctx.stroke();
  }
}

function drawEarthenWaterBowl(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  isMacro: boolean,
  time: number,
  hasRipples: boolean
): void {
  ctx.save();
  ctx.translate(x, y);

  // Bowl drop shadow
  ctx.beginPath();
  ctx.ellipse(0, ry * 0.85, rx * 1.05, ry * 0.45, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.fill();

  // Terracotta clay body
  const clayGrad = ctx.createLinearGradient(0, -ry, 0, ry);
  clayGrad.addColorStop(0, '#B3542B');
  clayGrad.addColorStop(0.5, '#8C3D1B');
  clayGrad.addColorStop(1, '#5E2710');

  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = clayGrad;
  ctx.fill();

  // Inner water surface
  const waterGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, rx * 0.85);
  waterGrad.addColorStop(0, '#589DA6');
  waterGrad.addColorStop(0.7, '#3A6B72');
  waterGrad.addColorStop(1, '#25474D');

  ctx.beginPath();
  ctx.ellipse(0, 0, rx * 0.86, ry * 0.82, 0, 0, Math.PI * 2);
  ctx.fillStyle = waterGrad;
  ctx.fill();

  // Water ripples
  if (hasRipples) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = isMacro ? 3 : 1.5;
    for (let r = 1; r <= 3; r++) {
      const rippleR = ((time * 70 + r * 35) % (rx * 0.8));
      ctx.beginPath();
      ctx.ellipse(0, 0, rippleR, rippleR * (ry / rx), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Terracotta Rim highlight
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.lineWidth = isMacro ? 8 : 4;
  ctx.strokeStyle = '#D97341';
  ctx.stroke();

  ctx.restore();
}

function drawSaltCrystal(ctx: CanvasRenderingContext2D, x: number, y: number, alpha: number, submerged: boolean): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;

  ctx.fillStyle = submerged ? 'rgba(240, 248, 255, 0.75)' : '#FFFFFF';
  ctx.strokeStyle = '#D0E0E8';
  ctx.lineWidth = 2.5;

  // Crystalline rock salt polygon
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.lineTo(28, -12);
  ctx.lineTo(22, 26);
  ctx.lineTo(-18, 30);
  ctx.lineTo(-30, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crystal facets
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.lineTo(5, 4);
  ctx.lineTo(28, -12);
  ctx.moveTo(5, 4);
  ctx.lineTo(22, 26);
  ctx.moveTo(5, 4);
  ctx.lineTo(-18, 30);
  ctx.stroke();

  ctx.restore();
}

function drawHandDroppingSalt(ctx: CanvasRenderingContext2D, x: number, y: number, progress: number): void {
  ctx.save();
  ctx.translate(x, y);

  // Youthful fingers releasing
  ctx.fillStyle = '#C68856';
  ctx.strokeStyle = '#8F542A';
  ctx.lineWidth = 2;

  // Thumb
  ctx.beginPath();
  ctx.ellipse(-15, 0, 10, 22, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Index finger
  ctx.beginPath();
  ctx.ellipse(10, 0, 10, 26, 0.2 + progress * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}
