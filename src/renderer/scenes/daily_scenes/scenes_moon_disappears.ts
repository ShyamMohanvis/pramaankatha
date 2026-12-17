/**
 * scenes_moon_disappears.ts - Code-Rendered Scenes for Reel 07: What If the Moon Disappeared?
 * 100% Vector Canvas2D procedural geometry. Zero external bitmaps or AI video.
 *
 * Implements all 7 factual scientific story beats:
 * Beat 1: Moon Vanishes (Clean disappearance without explosion; lighting dims synchronously)
 * Beat 2: Oceans Keep Moving (Coastal waves continue; tides modified but not stopped)
 * Beat 3: Solar Gravitation (Earth-Sun tidal bulge remains active after Moon is gone)
 * Beat 4: Darker Nights (Moonlit vs Moonless lighting comparison, stars remain)
 * Beat 5: No Moon Eclipses (Orbital shadow cones, no lunar eclipse and no solar eclipse shadow)
 * Beat 6: Long-term Axis (23.5° axial tilt stability over millions of years)
 * Beat 7: Planet Balance (Cosmic balance payoff card)
 */

import { SceneSpec } from '../../scene_registry';
import { drawCinematicVignette, drawAtmosphericParticles } from '../../illustration/lighting';
import { drawNightCoast, drawDeepSpace } from '../../environments/daily_environments/space_and_coast';
import {
  drawEarthSphere,
  drawMoonSphere,
  drawTideDiagram,
} from '../../props/daily_props/celestial_models';

/**
 * BEAT 1: Moon Vanishes (Frames 0 to 96)
 * Moon in night sky over coast, cleanly fades without explosion. Observer watches.
 */
export function renderMoonScene1_MoonVanishes(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  const vanishProgress = Math.min(1.0, Math.max(0.0, (progress - 0.45) / 0.35));
  const moonIntensity = 1.0 - vanishProgress;

  drawNightCoast(ctx, {
    width,
    height,
    moonlightActive: moonIntensity > 0.05,
    moonlightIntensity: moonIntensity,
    timeSeed: localTimeSeconds,
  });

  // Luminous Moon in sky
  drawMoonSphere(ctx, {
    x: width * 0.72,
    y: height * 0.24,
    radius: 95,
    vanishProgress,
  });

  // Sophisticated Coastal Stargazer & Refractor Telescope Silhouette
  ctx.save();
  const ox = width * 0.26;
  const oy = height * 0.82;
  ctx.fillStyle = '#05080E';
  ctx.strokeStyle = '#05080E';

  // 1. Wooden Tripod Legs
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(ox + 75, oy - 130);
  ctx.lineTo(ox + 35, oy + 10);
  ctx.moveTo(ox + 75, oy - 130);
  ctx.lineTo(ox + 75, oy + 10);
  ctx.moveTo(ox + 75, oy - 130);
  ctx.lineTo(ox + 115, oy + 10);
  ctx.stroke();

  // 2. Brass Telescope Tube angled upward towards Moon
  ctx.save();
  ctx.translate(ox + 75, oy - 132);
  ctx.rotate(-0.52);
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.lineTo(80, 0);
  ctx.stroke();
  // Lens shade
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(55, 0);
  ctx.lineTo(85, 0);
  ctx.stroke();
  // Eyepiece
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.lineTo(-65, 0);
  ctx.stroke();
  ctx.restore();

  // 3. Stargazer Silhouette beside telescope
  ctx.beginPath();
  ctx.moveTo(ox - 10, oy - 145);
  ctx.bezierCurveTo(ox + 10, oy - 148, ox + 32, oy - 145, ox + 42, oy - 135);
  ctx.bezierCurveTo(ox + 46, oy - 95, ox + 38, oy - 55, ox + 45, oy);
  ctx.lineTo(ox - 18, oy);
  ctx.bezierCurveTo(ox - 12, oy - 55, ox - 18, oy - 95, ox - 10, oy - 145);
  ctx.closePath();
  ctx.fill();

  // Head with warm winter beanie tilted up in awe
  ctx.beginPath();
  ctx.arc(ox + 16, oy - 165, 17, 0, Math.PI * 2);
  ctx.fill();

  // Arm resting gently on telescope altitude mount
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(ox + 20, oy - 128);
  ctx.lineTo(ox + 50, oy - 124);
  ctx.lineTo(ox + 68, oy - 134);
  ctx.stroke();
  ctx.restore();
  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 2: Oceans Keep Moving (Frames 96 to 254)
 * Coastline with animated waves; scientific clarification that oceans keep flowing.
 */
export function renderMoonScene2_OceansKeepMoving(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  // Pure cinematic visual: rolling nocturnal ocean waves under dark starry coast
  // (Zero duplicate text overlay - narration handled exclusively by official bottom subtitle)
  drawNightCoast(ctx, {
    width,
    height,
    moonlightActive: false,
    moonlightIntensity: 0.0,
    timeSeed: localTimeSeconds + 5,
  });

  drawAtmosphericParticles(ctx, width, height, 24, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 3: Solar Gravitation (Frames 254 to 389)
 * NOAA/NASA Earth-Sun-Moon tidal force diagram.
 */
export function renderMoonScene3_SolarGravitation(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawDeepSpace(ctx, { width, height, showSunGlowLeft: true, timeSeed: localTimeSeconds });

  // Draw Sun on Left
  const sunX = width * 0.08;
  const sunY = height * 0.45;
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 110);
  sunGrad.addColorStop(0, '#FFF9C4');
  sunGrad.addColorStop(0.3, '#F39C12');
  sunGrad.addColorStop(0.8, '#D35400');
  sunGrad.addColorStop(1.0, 'rgba(211, 84, 0, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 110, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 24px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('सूर्य (Sun)', sunX + 25, sunY + 140);

  // Tidal Diagram in center
  const hasMoon = progress < 0.45;
  drawTideDiagram(ctx, {
    x: width * 0.54,
    y: height * 0.45,
    width: width * 0.76,
    hasMoon,
    timeSeed: localTimeSeconds,
  });

  // Clean technical indicator
  ctx.save();
  const badgeY = height * 0.12;
  ctx.fillStyle = 'rgba(14, 28, 48, 0.85)';
  ctx.roundRect(width * 0.18, badgeY, width * 0.64, 48, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(52, 152, 219, 0.6)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#EBF5FB';
  ctx.font = '600 20px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('सौर ज्वारीय प्रभाव (Solar Tidal Bulge)', width * 0.5, badgeY + 31);
  ctx.restore();
  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 4: Darker Nights (Frames 389 to 509)
 * Before / After Moonlight comparison.
 */
export function renderMoonScene4_DarkerNights(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const showDarker = progress > 0.4;

  drawNightCoast(ctx, {
    width,
    height,
    moonlightActive: !showDarker,
    moonlightIntensity: showDarker ? 0.0 : 1.0,
    timeSeed: localTimeSeconds,
  });

  if (!showDarker) {
    drawMoonSphere(ctx, {
      x: width * 0.75,
      y: height * 0.22,
      radius: 85,
      vanishProgress: 0.0,
    });
  }

  // Pure cinematic visual: moonlit to starlit coast without duplicate narrative text banner
  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 5: No Moon Eclipses (Frames 509 to 658)
 */
export function renderMoonScene5_NoMoonEclipses(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawDeepSpace(ctx, { width, height, showSunGlowLeft: false, timeSeed: localTimeSeconds });

  // Top Technical Badge
  ctx.save();
  const topBadgeY = height * 0.12;
  ctx.fillStyle = 'rgba(14, 28, 48, 0.85)';
  ctx.roundRect(width * 0.24, topBadgeY, width * 0.52, 46, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(93, 173, 226, 0.5)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#EBF5FB';
  ctx.font = '600 20px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ग्रहण ज्यामिति (Eclipse Geometry)', width * 0.5, topBadgeY + 30);
  ctx.restore();

  // Diagram Box 1: चंद्र ग्रहण (Lunar Eclipse Geometry)
  const b1Y = height * 0.22;
  ctx.fillStyle = 'rgba(12, 22, 40, 0.92)';
  ctx.roundRect(width * 0.08, b1Y, width * 0.84, 210, 16);
  ctx.fill();
  ctx.strokeStyle = '#5DADE2';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.fillStyle = '#F4D03F';
  ctx.font = '700 22px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('चंद्र ग्रहण (Lunar Eclipse) — No Target', width * 0.5, b1Y + 38);

  // Visual schematic inside Box 1
  ctx.fillStyle = '#3498DB';
  ctx.beginPath();
  ctx.arc(width * 0.32, b1Y + 125, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 16px sans-serif';
  ctx.fillText('Earth', width * 0.32, b1Y + 130);

  // Earth shadow cone into space
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.beginPath();
  ctx.moveTo(width * 0.32, b1Y + 89);
  ctx.lineTo(width * 0.85, b1Y + 105);
  ctx.lineTo(width * 0.85, b1Y + 145);
  ctx.lineTo(width * 0.32, b1Y + 161);
  ctx.closePath();
  ctx.fill();

  // Missing moon red dotted circle
  ctx.strokeStyle = '#E74C3C';
  ctx.lineWidth = 2.0;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(width * 0.72, b1Y + 125, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#E74C3C';
  ctx.font = '700 16px sans-serif';
  ctx.fillText('No Moon', width * 0.72, b1Y + 170);

  // Diagram Box 2: सूर्य ग्रहण (Solar Eclipse Geometry)
  const b2Y = height * 0.50;
  ctx.fillStyle = 'rgba(12, 22, 40, 0.92)';
  ctx.roundRect(width * 0.08, b2Y, width * 0.84, 210, 16);
  ctx.fill();
  ctx.strokeStyle = '#E67E22';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.fillStyle = '#F39C12';
  ctx.font = '700 22px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('सूर्य ग्रहण (Solar Eclipse) — Unblocked Rays', width * 0.5, b2Y + 38);

  // Visual schematic inside Box 2: Sun on left, Earth on right, unblocked sunlight rays
  const sunMiniX = width * 0.24;
  const sunMiniY = b2Y + 125;
  const sGrad = ctx.createRadialGradient(sunMiniX, sunMiniY, 10, sunMiniX, sunMiniY, 35);
  sGrad.addColorStop(0, '#FFF9C4');
  sGrad.addColorStop(1, '#F39C12');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.arc(sunMiniX, sunMiniY, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1A1A1A';
  ctx.font = '700 14px sans-serif';
  ctx.fillText('Sun', sunMiniX, sunMiniY + 5);

  // Direct golden sunlight rays to Earth
  ctx.strokeStyle = 'rgba(243, 156, 18, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sunMiniX + 32, sunMiniY - 14);
  ctx.lineTo(width * 0.74 - 30, sunMiniY - 14);
  ctx.moveTo(sunMiniX + 32, sunMiniY);
  ctx.lineTo(width * 0.74 - 30, sunMiniY);
  ctx.moveTo(sunMiniX + 32, sunMiniY + 14);
  ctx.lineTo(width * 0.74 - 30, sunMiniY + 14);
  ctx.stroke();

  // Mini Earth
  ctx.fillStyle = '#3498DB';
  ctx.beginPath();
  ctx.arc(width * 0.74, sunMiniY, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 14px sans-serif';
  ctx.fillText('Earth', width * 0.74, sunMiniY + 5);

  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 6: Long-term Axis (Frames 658 to 802)
 */
export function renderMoonScene6_LongTermAxis(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawDeepSpace(ctx, { width, height, showSunGlowLeft: true, timeSeed: localTimeSeconds });

  // Top Technical Badge
  ctx.save();
  const badgeY = height * 0.12;
  ctx.fillStyle = 'rgba(14, 28, 48, 0.85)';
  ctx.roundRect(width * 0.18, badgeY, width * 0.64, 46, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(46, 204, 113, 0.5)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#EBF5FB';
  ctx.font = '600 20px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('23.5° अक्षीय स्थिरता (Axial Stability)', width * 0.5, badgeY + 30);
  ctx.restore();

  // Rotating Earth Sphere with 23.5° axial line centered prominently
  drawEarthSphere(ctx, {
    x: width * 0.5,
    y: height * 0.50,
    radius: 250,
    rotAngle: localTimeSeconds * 0.8,
    tiltAngle: 0.41,
    showAxisLine: true,
    sunlightFromLeft: true,
  });

  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 7: Planet Balance (Frames 802 to 955)
 */
export function renderMoonScene7_PlanetBalance(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawDeepSpace(ctx, { width, height, showSunGlowLeft: true, timeSeed: localTimeSeconds });

  // Earth on Left/Center
  drawEarthSphere(ctx, {
    x: width * 0.40,
    y: height * 0.44,
    radius: 200,
    rotAngle: localTimeSeconds * 0.5,
    tiltAngle: 0.41,
    showAxisLine: false,
    sunlightFromLeft: true,
  });

  // Moon on Right
  drawMoonSphere(ctx, {
    x: width * 0.78,
    y: height * 0.38,
    radius: 68,
    vanishProgress: 0.0,
  });

  // Gentle dashed orbital arc connecting them
  ctx.strokeStyle = 'rgba(93, 173, 226, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.arc(width * 0.40, height * 0.44, width * 0.40, -0.6, 0.2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Elegant Series Branding Badge at top (Zero collision with bottom subtitle)
  const badgeAlpha = Math.min(1.0, Math.max(0.0, (progress - 0.3) / 0.3));
  if (badgeAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = badgeAlpha;
    const badgeY = height * 0.12;
    ctx.fillStyle = 'rgba(8, 20, 40, 0.85)';
    ctx.roundRect(width * 0.16, badgeY, width * 0.68, 50, 14);
    ctx.fill();
    ctx.strokeStyle = '#F1C40F';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#F1C40F';
    ctx.font = '700 22px "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('प्रमाण कथा • Pramaan Katha Science', width * 0.5, badgeY + 33);
    ctx.restore();
  }

  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}
