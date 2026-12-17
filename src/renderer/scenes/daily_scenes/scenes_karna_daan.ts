/**
 * scenes_karna_daan.ts - Code-Rendered Scenes for Reel 06: Karna and the Kavach-Kundal
 * 100% Canvas2D procedural vector geometry. Zero external bitmaps or AI video.
 *
 * Implements strict, frame-accurate story beat animations across all 7 beats:
 * Beat 1: Impossible Request (Karna's integrated armor & earrings, thoughtful hand touch)
 * Beat 2: Disguised Visitor (Indra approaches as Brahmin, respectful two-shot)
 * Beat 3: Surya Warning (Radiant solar apparition with fatherly warning gesture)
 * Beat 4: Hard Decision (Intimate dilemma close-up, furrowed brow, quiet heroic determination)
 * Beat 5: The Donation (Symbolic non-graphic light transfer of armor/earrings to Indra)
 * Beat 6: Gift of Shakti (Indra reveal, divine lightning aura, Shakti astra handover)
 * Beat 7: Cost of Giving (Karna alone on terrace in after-donation state, reflective dignity, moral card)
 */

import { SceneSpec } from '../../scene_registry';
import { drawAncientCourtyard } from '../../environments/daily_environments/ancient_courtyard';
import { drawKarna } from '../../characters/daily_characters/karna';
import { drawIndraBrahmin } from '../../characters/daily_characters/indra_brahmin';
import { drawSuryaVision } from '../../characters/daily_characters/surya_vision';
import { drawKavachKundalProp, drawShaktiAstra } from '../../props/daily_props/karna_props';
import { drawCinematicVignette, drawAtmosphericParticles } from '../../illustration/lighting';

// Heroic waist-up / bust framing parameters (characters occupy 70%-80% of canvas height)
const HERO_GROUND_Y = 2060;
const HERO_SCALE = 2.38;
const TWO_SHOT_GROUND_Y = 2120;
const TWO_SHOT_SCALE = 2.15;

/**
 * BEAT 1: Impossible Request (Frames 0 to 142)
 * Open on body-integrated golden armor/earrings, Karna glides hand across armor, pauses; noble eyes.
 */
export function renderKarnaScene1_ImpossibleRequest(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawAncientCourtyard(ctx, { width, height, sunlightIntensity: 0.85, timeSeed: localTimeSeconds });

  drawKarna(ctx, {
    x: width * 0.5,
    y: HERO_GROUND_Y,
    scale: HERO_SCALE,
    state: 'before_donation',
    action: progress > 0.35 ? 'touch_armor' : 'idle',
    lookAtX: 0.0,
    lookAtY: 0.1,
    breath: localTimeSeconds * 0.4,
  });

  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'gold_motes');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 2: Disguised Visitor (Frames 142 to 290)
 * Indra enters in Brahmin disguise, requests armor; Karna turns and listens respectfully.
 */
export function renderKarnaScene2_DisguisedVisitor(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawAncientCourtyard(ctx, { width, height, sunlightIntensity: 0.85, timeSeed: localTimeSeconds + 10 });

  // Brahmin Indra on left
  const indraX = width * 0.30 + Math.min(1.0, progress * 1.5) * 15;
  drawIndraBrahmin(ctx, {
    x: indraX,
    y: TWO_SHOT_GROUND_Y,
    scale: TWO_SHOT_SCALE,
    divineRevealProgress: 0.0,
    action: 'approach_request',
    breath: localTimeSeconds * 0.5,
  });

  // Karna on right listening respectfully
  drawKarna(ctx, {
    x: width * 0.70,
    y: TWO_SHOT_GROUND_Y,
    scale: TWO_SHOT_SCALE,
    state: 'before_donation',
    action: 'listen_request',
    lookAtX: -0.6,
    lookAtY: 0.0,
    breath: localTimeSeconds * 0.45,
  });

  drawAtmosphericParticles(ctx, width, height, 20, localTimeSeconds, 'gold_motes');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 3: Surya Warning (Frames 290 to 435)
 * Clearly marked earlier vision of Surya Deva with raised warning hand; Karna contemplates.
 */
export function renderKarnaScene3_SuryaWarning(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawAncientCourtyard(ctx, { width, height, sunlightIntensity: 1.0, isSuryaVision: true, timeSeed: localTimeSeconds + 20 });

  // Radiant Surya in upper sky
  drawSuryaVision(ctx, {
    x: width * 0.5,
    y: height * 0.28,
    scale: 2.1,
    radiance: 0.95,
    warningGesture: 1.0,
    breath: localTimeSeconds * 0.5,
  });

  // Karna below looking up at father Surya in deep reverent contemplation
  drawKarna(ctx, {
    x: width * 0.5,
    y: HERO_GROUND_Y + 40,
    scale: 1.65,
    state: 'before_donation',
    action: 'contemplate',
    browTension: 0.5,
    lookAtX: 0.0,
    lookAtY: -0.8,
    breath: localTimeSeconds * 0.4,
  });

  drawAtmosphericParticles(ctx, width, height, 26, localTimeSeconds, 'gold_motes');
  drawCinematicVignette(ctx, width, height, 0.42);
}

/**
 * BEAT 4: Hard Decision (Frames 435 to 582)
 * Karna's eyes shift to armor, brows narrow, intentional quiet heroic close-up.
 */
export function renderKarnaScene4_HardDecision(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawAncientCourtyard(ctx, { width, height, sunlightIntensity: 0.8, timeSeed: localTimeSeconds + 30 });

  const tension = Math.min(1.0, 0.4 + progress * 0.6);
  drawKarna(ctx, {
    x: width * 0.5,
    y: HERO_GROUND_Y - 20,
    scale: 2.50, // Intimate heroic bust portrait
    state: 'before_donation',
    action: 'contemplate',
    browTension: tension,
    lookAtX: 0.0,
    lookAtY: 0.35, // Looking down at his body-integrated armor
    breath: localTimeSeconds * 0.35,
  });

  drawAtmosphericParticles(ctx, width, height, 20, localTimeSeconds, 'gold_motes');
  drawCinematicVignette(ctx, width, height, 0.48);
}

/**
 * BEAT 5: The Donation (Frames 582 to 732)
 * Symbolic non-graphic separation; divine golden light envelops transfer of armor/kundal to Indra.
 */
export function renderKarnaScene5_Donation(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawAncientCourtyard(ctx, { width, height, sunlightIntensity: 0.9, timeSeed: localTimeSeconds + 40 });

  // After 45% of scene, armor is detached
  const isDonated = progress > 0.45;
  const transferProgress = isDonated ? Math.min(1.0, (progress - 0.45) / 0.4) : 0.0;

  // Indra on left receiving donation
  drawIndraBrahmin(ctx, {
    x: width * 0.28,
    y: TWO_SHOT_GROUND_Y,
    scale: TWO_SHOT_SCALE,
    divineRevealProgress: 0.15,
    action: 'hold_donation',
    breath: localTimeSeconds * 0.4,
  });

  // Karna on right offering his armor
  drawKarna(ctx, {
    x: width * 0.72,
    y: TWO_SHOT_GROUND_Y,
    scale: TWO_SHOT_SCALE,
    state: isDonated ? 'after_donation' : 'before_donation',
    action: 'offer_donation',
    lookAtX: -0.5,
    lookAtY: 0.2,
    breath: localTimeSeconds * 0.4,
  });

  // Floating radiant Kavach & Kundal during transfer
  if (isDonated) {
    const propX = width * 0.72 - transferProgress * (width * 0.44);
    const propY = height * 0.44 - Math.sin(transferProgress * Math.PI) * 65;
    drawKavachKundalProp(ctx, {
      x: propX,
      y: propY,
      scale: 1.8,
      glowIntensity: 0.95,
    });
  }

  // Divine sacrifice radiance burst
  if (progress > 0.4 && progress < 0.7) {
    const burstAlpha = Math.sin((progress - 0.4) / 0.3 * Math.PI) * 0.45;
    ctx.save();
    ctx.fillStyle = `rgba(255, 235, 150, ${burstAlpha})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  drawAtmosphericParticles(ctx, width, height, 25, localTimeSeconds, 'gold_motes');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 6: Gift of Shakti (Frames 732 to 865)
 * Indra's disguise dissolves into King of Gods; divine lightning spear appears and is bestowed.
 */
export function renderKarnaScene6_GiftOfShakti(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawAncientCourtyard(ctx, { width, height, sunlightIntensity: 0.95, timeSeed: localTimeSeconds + 50 });

  const revealProgress = Math.min(1.0, progress * 1.3);

  // Indra on left in glorious revealed divine form bestowing Shakti Astra
  drawIndraBrahmin(ctx, {
    x: width * 0.30,
    y: TWO_SHOT_GROUND_Y,
    scale: TWO_SHOT_SCALE,
    divineRevealProgress: revealProgress,
    action: 'reveal_and_bestow',
    holdingShakti: true,
    breath: localTimeSeconds * 0.5,
  });

  // Karna on right receiving the divine weapon in after_donation state
  drawKarna(ctx, {
    x: width * 0.70,
    y: TWO_SHOT_GROUND_Y,
    scale: TWO_SHOT_SCALE,
    state: 'after_donation',
    action: progress > 0.6 ? 'receive_shakti' : 'idle',
    lookAtX: -0.5,
    lookAtY: 0.0,
    breath: localTimeSeconds * 0.4,
  });

  drawAtmosphericParticles(ctx, width, height, 24, localTimeSeconds, 'gold_motes');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 7: Cost of Giving (Frames 865 to 1006)
 * Karna alone; after-armor state remains correct; quiet heroic pullback, end card.
 */
export function renderKarnaScene7_CostOfGiving(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawAncientCourtyard(ctx, { width, height, sunlightIntensity: 0.85, timeSeed: localTimeSeconds + 60 });

  // Karna alone on the sacred terrace, bare chest with divine prana memory lines, holding Shakti
  drawKarna(ctx, {
    x: width * 0.5,
    y: HERO_GROUND_Y,
    scale: HERO_SCALE,
    state: 'after_donation',
    action: 'solemn_reflection',
    holdingShakti: true,
    lookAtX: 0.0,
    lookAtY: 0.1,
    breath: localTimeSeconds * 0.4,
  });

  // End Moral Card
  const cardAlpha = Math.min(1.0, Math.max(0.0, (progress - 0.4) / 0.35));
  if (cardAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = cardAlpha;

    const cardY = height * 0.74;
    const cardGrad = ctx.createLinearGradient(0, cardY, 0, cardY + 140);
    cardGrad.addColorStop(0, 'rgba(25, 8, 5, 0.95)');
    cardGrad.addColorStop(1, 'rgba(12, 4, 3, 0.98)');

    ctx.fillStyle = cardGrad;
    ctx.roundRect(width * 0.08, cardY, width * 0.84, 140, 16);
    ctx.fill();
    ctx.strokeStyle = '#D4AC0D';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 36px "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('दान और उसका मूल्य', width * 0.5, cardY + 68);

    ctx.fillStyle = '#F8C471';
    ctx.font = '500 22px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('दानवीर कर्ण का सबसे कठिन निर्णय', width * 0.5, cardY + 108);

    ctx.restore();
  }

  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'gold_motes');
  drawCinematicVignette(ctx, width, height, 0.48);
}
