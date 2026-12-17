/**
 * scenes_kaal_bhairav.ts - Voice-Synced High-Craft Animation Scenes for Reel 12: Kaal Bhairav Avatara
 * 100% deterministic TypeScript Canvas2D procedural geometry. Zero bitmaps, zero Blender, zero AI images.
 */

import { SceneSpec } from '../../scene_registry';
import { clamp, easeOutCubic, easeOutQuad, interpolate, smootherstep } from '../../math';
import {
  drawMountMeruSummit,
  drawSacredYajnaKund,
  drawPranavaJyotiPillar,
  drawBhruMadhyaPortal,
  drawTrilokaJourneySky,
  drawKashiKapalamocanaGhat,
} from '../../environments/daily_environments/kaal_bhairav_env';
import {
  drawBrahmaWithFifthHead,
  drawKaalBhairava,
  drawBrahmahatyaShadow,
  drawKapalaProp,
  drawVedicRishiSeated,
  drawSacredShvan,
} from '../../characters/daily_characters/kaal_bhairav_characters';
import {
  drawAtmosphericParticles,
  drawCinematicVignette,
  drawGroundContactShadow,
} from '../../illustration/lighting';

/**
 * Deterministic periodic natural eye-blink pulse (stays 0 most of the time, crisp ~0.2s blink every ~2.7s).
 */
function naturalBlinkPulse(localTimeSeconds: number, period: number = 2.7, offset: number = 1.1): number {
  const phase = (localTimeSeconds + offset) % period;
  if (phase < 0.09) return easeOutCubic(phase / 0.09);
  if (phase < 0.19) return 1 - easeOutCubic((phase - 0.09) / 0.1);
  return 0;
}

function drawSafeBeatBadge(
  ctx: CanvasRenderingContext2D,
  text: string,
  accentColor: string = '#F5C451',
  localFrame: number = 15
): void {
  const enter = easeOutCubic(clamp(localFrame / 10, 0, 1));
  ctx.save();
  ctx.globalAlpha = 0.25 + enter * 0.75;
  ctx.font = '700 32px "Nirmala UI", "Georgia", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const y = 310 + (1 - enter) * -14;
  const cx = 540;

  ctx.shadowColor = 'rgba(0, 0, 0, 0.94)';
  ctx.shadowBlur = 14;
  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(5, 8, 16, 0.95)';
  ctx.strokeText(text, cx, y);

  ctx.fillStyle = accentColor;
  ctx.fillText(text, cx, y);
  ctx.restore();
}

/**
 * BEAT 01: Paradox Hook — Push-in on Mount Meru's proud 5th crown as Shiva's third-eye spark crackles above.
 */
export function renderBhairavScene1_Hook(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  _scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = clamp(localFrame / Math.max(1, totalSceneFrames - 1), 0, 1);
  const easedCam = smootherstep(progress);
  const camScale = interpolate(1.0, 1.12, easedCam);
  const camFocusY = interpolate(height * 0.48, height * 0.37, easedCam);

  ctx.save();
  ctx.translate(width * 0.5, height * 0.48);
  ctx.scale(camScale, camScale);
  ctx.translate(-width * 0.5, -camFocusY);

  drawMountMeruSummit(ctx, {
    width,
    height,
    timeSeed: localTimeSeconds,
    tension: 0.5 + easedCam * 0.35,
    parallaxX: Math.sin(progress * Math.PI) * 14,
  });

  drawGroundContactShadow(ctx, width * 0.5, height * 0.72, 220, 42, 0.6);

  drawBrahmaWithFifthHead(ctx, {
    x: width * 0.5,
    y: height * 0.73,
    scale: 1.40,
    wrathLevel: 0.65 + easedCam * 0.25,
    hasFifthHead: true,
    fifthHeadDissolve: 0.0,
    headPan: Math.sin(progress * Math.PI) * 0.14,
    headTilt: -0.04 + easedCam * 0.06,
    gazeX: 0.15,
    gazeY: -0.08,
    blink: naturalBlinkPulse(localTimeSeconds, 2.8, 1.3),
    breath: localTimeSeconds * 0.55,
    clothSway: Math.sin(localTimeSeconds * 2.4) * 0.5,
    rightArmLift: easedCam * 0.28,
  });

  // Ominous sapphire Third-Eye spark pulsing and sending a warning tendril toward the 5th head
  const sparkY = height * 0.25;
  const sparkR = 32 + Math.sin(localTimeSeconds * 8) * 9;
  const sparkG = ctx.createRadialGradient(width * 0.5, sparkY, 4, width * 0.5, sparkY, sparkR * 3);
  sparkG.addColorStop(0.0, 'rgba(224, 242, 254, 0.96)');
  sparkG.addColorStop(0.45, 'rgba(56, 189, 248, 0.58)');
  sparkG.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sparkG;
  ctx.beginPath();
  ctx.arc(width * 0.5, sparkY, sparkR * 3, 0, Math.PI * 2);
  ctx.fill();

  if (progress > 0.35) {
    ctx.save();
    ctx.strokeStyle = `rgba(186, 230, 253, ${0.4 + Math.sin(localTimeSeconds * 18) * 0.35})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(width * 0.5, sparkY + 12);
    ctx.lineTo(width * 0.5 + Math.sin(localTimeSeconds * 22) * 16, sparkY + 62);
    ctx.lineTo(width * 0.5 - Math.cos(localTimeSeconds * 19) * 10, sparkY + 112);
    ctx.stroke();
    ctx.restore();
  }

  drawAtmosphericParticles(ctx, width, height, 30, localTimeSeconds, 'embers');
  ctx.restore();

  drawCinematicVignette(ctx, width, height, 0.46);
  drawSafeBeatBadge(ctx, 'ब्रह्मा का पाँचवाँ सिर — शिव पुराण', '#FCD34D', localFrame);
}

/**
 * BEAT 02: Mount Meru Supreme Truth Dispute — Sages debate around blazing Yajna Kund below assertive Brahma.
 */
export function renderBhairavScene2_MeruDispute(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  _scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = clamp(localFrame / Math.max(1, totalSceneFrames - 1), 0, 1);
  const camPan = Math.sin(progress * Math.PI) * 20;
  const camZoom = interpolate(0.98, 1.05, smootherstep(progress));

  ctx.save();
  ctx.translate(width * 0.5, height * 0.55);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-width * 0.5 + camPan, -height * 0.55);

  drawMountMeruSummit(ctx, {
    width,
    height,
    timeSeed: localTimeSeconds + 3,
    tension: 0.3 + progress * 0.38,
    parallaxX: camPan * 0.6,
  });

  drawGroundContactShadow(ctx, width * 0.5, height * 0.665, 200, 36, 0.56);
  drawBrahmaWithFifthHead(ctx, {
    x: width * 0.5,
    y: height * 0.665,
    scale: 1.15,
    wrathLevel: 0.4 + progress * 0.48,
    hasFifthHead: true,
    headPan: Math.sin(localTimeSeconds * 1.4) * 0.22,
    headTilt: Math.sin(localTimeSeconds * 1.8) * 0.04,
    blink: naturalBlinkPulse(localTimeSeconds, 2.9, 0.7),
    breath: localTimeSeconds * 0.45,
    clothSway: Math.sin(localTimeSeconds * 2.1) * 0.6,
    rightArmLift: 0.15 + Math.sin(localTimeSeconds * 2.6) * 0.15,
  });

  // Foreground Meru Council: Anatomical Rishis debating earnestly flanking blazing Havan Kund (cleanly above subtitle top Y=1540!)
  const altarY = height * 0.778;
  drawSacredYajnaKund(ctx, width * 0.5, altarY + 8, 1.08, localTimeSeconds);
  drawVedicRishiSeated(ctx, {
    x: width * 0.25,
    y: altarY + 10,
    scale: 0.96,
    facingRight: true,
    gesturePhase: localTimeSeconds * 3.8,
    robeColor: '#C2410C',
  });
  drawVedicRishiSeated(ctx, {
    x: width * 0.75,
    y: altarY + 10,
    scale: 0.96,
    facingRight: false,
    gesturePhase: localTimeSeconds * 3.8 + 1.4,
    robeColor: '#B45309',
  });

  drawAtmosphericParticles(ctx, width, height, 26, localTimeSeconds, 'gold_motes');
  ctx.restore();

  drawCinematicVignette(ctx, width, height, 0.44);
  drawSafeBeatBadge(ctx, 'मेरु पर्वत • परम सत्य का संवाद', '#F5C451', localFrame);
}

/**
 * BEAT 03: Four Vedas & Pranava Om Testify Shiva Supremacy while Brahma Persists in Hubris.
 */
export function renderBhairavScene3_VedasOm(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  _scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = clamp(localFrame / Math.max(1, totalSceneFrames - 1), 0, 1);
  const turnAway = smootherstep(clamp((progress - 0.35) / 0.5, 0, 1));
  const camZoom = interpolate(1.0, 1.07, easeOutQuad(progress));

  ctx.save();
  ctx.translate(width * 0.5, height * 0.5);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-width * 0.5, -height * 0.5);

  drawPranavaJyotiPillar(ctx, {
    width,
    height,
    timeSeed: localTimeSeconds,
    omPulse: 0.45 + Math.sin(localTimeSeconds * 4.2) * 0.35,
    testimonyProgress: progress,
  });

  drawGroundContactShadow(ctx, width * 0.70, height * 0.75, 175, 34, 0.58);
  drawBrahmaWithFifthHead(ctx, {
    x: width * 0.70,
    y: height * 0.74,
    scale: 1.12,
    wrathLevel: 0.62 + turnAway * 0.38,
    hasFifthHead: true,
    headPan: interpolate(-0.18, 0.42, turnAway), // Turns stubbornly away from Om's light!
    headTilt: interpolate(0.0, -0.06, turnAway),
    gazeX: 0.35,
    blink: naturalBlinkPulse(localTimeSeconds, 2.5, 0.4),
    breath: localTimeSeconds * 0.5,
    clothSway: Math.sin(localTimeSeconds * 2.5) * 0.7,
    rightArmLift: turnAway * 0.35,
  });

  drawAtmosphericParticles(ctx, width, height, 34, localTimeSeconds, 'cosmic_stars');
  ctx.restore();

  drawCinematicVignette(ctx, width, height, 0.44);
  drawSafeBeatBadge(ctx, 'चारों वेद व ओंकार का साक्ष्य', '#7DD3FC', localFrame);
}

/**
 * BEAT 04: Kaal Bhairav Emerges from Shiva's Third-Eye Bhru-Madhya Portal & Severs 5th Crown.
 */
export function renderBhairavScene4_ManifestationStrike(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  _scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = clamp(localFrame / Math.max(1, totalSceneFrames - 1), 0, 1);
  // Sync strike peak right around ~18.45s (2.15s into 6.26s shot -> progress ~ 0.34..0.52)
  const emergeP = easeOutCubic(clamp(progress / 0.32, 0, 1));
  const strikeP = easeOutCubic(clamp((progress - 0.24) / 0.28, 0, 1));
  const dissolveP = smootherstep(clamp((progress - 0.44) / 0.44, 0, 1));
  const strikeFlash = progress >= 0.36 && progress <= 0.60 ? 1 - Math.abs(progress - 0.46) / 0.14 : 0;

  const shakeAmt =
    progress > 0.36 && progress < 0.56 ? Math.sin(localFrame * 2.4) * (10 * (1 - (progress - 0.36) / 0.2)) : 0;

  ctx.save();
  ctx.translate(shakeAmt, shakeAmt * 0.45);

  drawBhruMadhyaPortal(ctx, {
    width,
    height,
    timeSeed: localTimeSeconds,
    emergeProgress: emergeP,
    strikeFlash: clamp(strikeFlash, 0, 1),
  });

  // Humbled Brahma cleanly inside left safe frame
  drawGroundContactShadow(ctx, width * 0.24, height * 0.77, 145, 30, 0.56);
  drawBrahmaWithFifthHead(ctx, {
    x: width * 0.24,
    y: height * 0.76,
    scale: 0.94,
    wrathLevel: 0.9 - dissolveP * 0.88,
    hasFifthHead: true,
    fifthHeadDissolve: dissolveP,
    humbleLevel: dissolveP,
    headPan: interpolate(-0.1, 0.22, dissolveP),
    gazeX: 0.3,
    blink: dissolveP > 0.3 && dissolveP < 0.55 ? 0.6 : naturalBlinkPulse(localTimeSeconds, 3.0, 0.2),
    breath: localTimeSeconds * 0.45,
    clothSway: Math.sin(localTimeSeconds * 3.5) * 0.8,
  });

  // Blazing sapphire Kaal Bhairav bursting forward out of Shiva's Third Eye portal
  const heroScale = interpolate(0.84, 1.15, emergeP);
  const heroX = interpolate(width * 0.74, width * 0.685, emergeP);
  drawGroundContactShadow(ctx, heroX, height * 0.78, 175 * (heroScale / 1.15), 36, 0.65);
  drawKaalBhairava(ctx, {
    x: heroX,
    y: height * 0.78,
    scale: heroScale,
    action: 'manifest_strike',
    strikeProgress: strikeP,
    nailGlow: progress > 0.24 && progress < 0.75 ? Math.sin(((progress - 0.24) / 0.51) * Math.PI) : 0,
    headPan: -0.24,
    headTilt: -0.04,
    gazeX: -0.35,
    hairSway: Math.sin(localTimeSeconds * 4.5) * 0.14,
    clothSway: Math.sin(localTimeSeconds * 4.2) * 0.8,
    breath: localTimeSeconds * 0.65,
  });

  // Luminous sapphire fingernail crescent slash springing straight from Bhairava's raised thumbnail to Brahma's 5th crown
  if (strikeP > 0.14 && dissolveP < 0.92) {
    ctx.save();
    ctx.strokeStyle = '#E0F2FE';
    ctx.shadowColor = '#38BDF8';
    ctx.shadowBlur = 26;
    ctx.lineWidth = 8.5 * (1 - dissolveP * 0.78);
    ctx.beginPath();
    ctx.moveTo(width * 0.35, height * 0.48);
    ctx.quadraticCurveTo(width * 0.29, height * 0.39, width * 0.24, height * 0.43);
    ctx.stroke();
    ctx.restore();
  }

  drawAtmosphericParticles(ctx, width, height, 40, localTimeSeconds, 'embers');
  ctx.restore();

  drawCinematicVignette(ctx, width, height, 0.5);
  drawSafeBeatBadge(ctx, 'भृकुटी से काल भैरव प्राकट्य', '#7DD3FC', localFrame);
}

/**
 * BEAT 05: Kapala Vrata — Striding Through Three Worlds with Adhered Kapala & Pursuing Brahmahatya.
 */
export function renderBhairavScene5_KapalaWandering(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  _scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = clamp(localFrame / Math.max(1, totalSceneFrames - 1), 0, 1);
  drawTrilokaJourneySky(ctx, {
    width,
    height,
    timeSeed: localTimeSeconds,
    scrollOffset: localTimeSeconds * 1.25,
  });

  // Hooded Brahmahatya shadow surging behind Kaal Bhairav
  drawBrahmahatyaShadow(ctx, width * 0.25, height * 0.56, localTimeSeconds, 0.0);

  const walkCycle = localTimeSeconds * 4.2;
  const heroX = width * 0.58 + Math.sin(progress * Math.PI) * 26;
  drawGroundContactShadow(ctx, heroX, height * 0.77, 172, 34, 0.68);
  drawKaalBhairava(ctx, {
    x: heroX,
    y: height * 0.77,
    scale: 1.18,
    action: 'kapala_wandering',
    walkPhase: walkCycle,
    kapalaReleased: false,
    kapalaAdhered: true,
    headPan: -0.14 + Math.sin(localTimeSeconds * 1.6) * 0.08,
    headTilt: 0.03,
    gazeX: -0.2,
    blink: naturalBlinkPulse(localTimeSeconds, 3.1, 0.9),
    hairSway: Math.sin(walkCycle * 0.5 + 0.6) * 0.14,
    clothSway: Math.sin(walkCycle + 0.3) * 0.9,
    breath: localTimeSeconds * 0.6,
  });

  drawAtmosphericParticles(ctx, width, height, 34, localTimeSeconds, 'embers');
  drawCinematicVignette(ctx, width, height, 0.52);
  drawSafeBeatBadge(ctx, 'कपाल व्रत • तीनों लोकों में विचरण', '#FCA5A5', localFrame);
}

/**
 * BEAT 06: Kashi Threshold Liberation — Brahmahatya Shatters at Golden Boundary & Kapala Drops at 30.6s.
 */
export function renderBhairavScene6_KashiLiberation(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  _scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = clamp(localFrame / Math.max(1, totalSceneFrames - 1), 0, 1);
  // 30.6s kapala drop event sits cleanly at ~0.27 into the 6.73s Beat 06
  const releaseP = easeOutQuad(clamp((progress - 0.18) / 0.42, 0, 1));
  const stepIntoKashi = smootherstep(clamp(progress / 0.28, 0, 1));

  drawKashiKapalamocanaGhat(ctx, {
    width,
    height,
    timeSeed: localTimeSeconds,
    liberationProgress: progress,
    showThresholdGate: true,
    showHangingBells: true,
  });

  // Brahmahatya collides with Kashi threshold barrier & scatters into harmless gold motes
  drawBrahmahatyaShadow(ctx, width * 0.17, height * 0.55, localTimeSeconds, Math.min(1, progress * 1.65));

  const heroX = interpolate(width * 0.46, width * 0.55, stepIntoKashi);
  drawGroundContactShadow(ctx, heroX, height * 0.76, 165, 32, 0.6);
  drawKaalBhairava(ctx, {
    x: heroX,
    y: height * 0.76,
    scale: 1.18,
    action: 'kashi_release',
    kapalaReleased: true,
    headPan: interpolate(-0.18, 0.04, stepIntoKashi),
    headTilt: -0.02,
    blink: naturalBlinkPulse(localTimeSeconds, 2.7, 0.5),
    hairSway: Math.sin(localTimeSeconds * 2.2) * 0.08,
    clothSway: Math.sin(localTimeSeconds * 2.4) * 0.55,
    breath: localTimeSeconds * 0.4,
  });

  // Unbound Kapala descends gracefully from opened left palm into glowing Kapalamochana Ganga ripples
  const startKapalaX = heroX - width * 0.20;
  const startKapalaY = height * 0.58;
  const targetKapalaY = height * 0.75;
  const kapY = startKapalaY + (targetKapalaY - startKapalaY) * releaseP;
  ctx.save();
  ctx.translate(startKapalaX, kapY);
  ctx.rotate(releaseP * 0.18);
  drawKapalaProp(ctx, 1.15, false, localTimeSeconds);
  if (releaseP > 0.55) {
    const rip = (releaseP - 0.55) / 0.45;
    ctx.strokeStyle = `rgba(254, 240, 138, ${(1 - rip) * 0.9})`;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(0, 16, 32 + rip * 145, 11 + rip * 44, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  drawAtmosphericParticles(ctx, width, height, 36, localTimeSeconds, 'gold_motes');
  drawCinematicVignette(ctx, width, height, 0.42);
  drawSafeBeatBadge(ctx, 'कपालमोचन तीर्थ • काशी के कोतवाल', '#FDE047', localFrame);
}

/**
 * BEAT 07: Kashi Kotwal Hero Portrait & Philosophical Moral — Bhasma-Radiant Bhairava beside Sacred Shvan.
 */
export function renderBhairavScene7_KotwalMoral(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  _scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = clamp(localFrame / Math.max(1, totalSceneFrames - 1), 0, 1);
  const settleZoom = interpolate(1.0, 1.055, smootherstep(progress));

  ctx.save();
  ctx.translate(width * 0.5, height * 0.5);
  ctx.scale(settleZoom, settleZoom);
  ctx.translate(-width * 0.5, -height * 0.5);

  drawKashiKapalamocanaGhat(ctx, {
    width,
    height,
    timeSeed: localTimeSeconds + 12,
    liberationProgress: 1.0,
    showThresholdGate: false,
    showHangingBells: true,
  });

  // Faithful Black Dog Vahana (Shvan) alert beside Bhairava on Kashi steps (completely above subtitle top Y=1540!)
  drawSacredShvan(ctx, {
    x: width * 0.25,
    y: height * 0.768,
    scale: 1.05,
    timeSeed: localTimeSeconds,
    lookUp: 0.28,
  });

  // Heroic Bhasma-Ash Kashi Kotwal grounded cleanly on ghat steps ABOVE subtitle pill (zero leg overlap!)
  drawGroundContactShadow(ctx, width * 0.54, height * 0.775, 175, 34, 0.62);
  drawKaalBhairava(ctx, {
    x: width * 0.54,
    y: height * 0.775,
    scale: 1.24,
    action: 'kashi_kotwal',
    headPan: Math.sin(progress * Math.PI) * 0.08,
    headTilt: Math.sin(localTimeSeconds * 0.9) * 0.03,
    gazeX: 0.0,
    gazeY: 0.02,
    blink: naturalBlinkPulse(localTimeSeconds, 2.9, 0.6),
    hairSway: Math.sin(localTimeSeconds * 1.8) * 0.06,
    clothSway: Math.sin(localTimeSeconds * 2.0) * 0.45,
    breath: localTimeSeconds * 0.35,
  });

  drawAtmosphericParticles(ctx, width, height, 38, localTimeSeconds, 'gold_motes');
  ctx.restore();

  drawCinematicVignette(ctx, width, height, 0.42);
  drawSafeBeatBadge(ctx, 'अहंकार शून्य = सत्य का द्वार', '#FEF08A', localFrame);
}
