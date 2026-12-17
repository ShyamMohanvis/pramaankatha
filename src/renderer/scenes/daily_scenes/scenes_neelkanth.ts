/**
 * scenes_neelkanth.ts - Code-Rendered Scenes for Reel 05: Mahadev Neelkanth
 * 100% Canvas2D procedural vector geometry. Zero external bitmaps or AI video.
 *
 * Implements strict, frame-accurate story beat animations across all 7 beats:
 * Beat 1: Ocean Churning (Mandara & Vasuki churning, toxic fumes emerge)
 * Beat 2: Poison Terror (Devas & Asuras recoil in fear, sky darkens)
 * Beat 3: The Appeal (Kailash vista, supplication, Shiva opens compassionate eyes)
 * Beat 4: Shiva Decision (Shiva cups halahala in palm with solemn resolve)
 * Beat 5: Drinking & Blue Mark (Sips poison, throat color morphs 0.0 -> 1.0 sapphire mark)
 * Beat 6: Relief & Renown (Creation relieved, Shiva abhaya blessing, blue throat permanent)
 * Beat 7: Closing Reflection (Dignified Kailash portrait, moral card)
 */

import { SceneSpec } from '../../scene_registry';
import { drawOceanChurning, drawKailashEnvironment } from '../../environments/daily_environments/ocean_churning_and_kailash';
import { drawShivaNeelkanth } from '../../characters/daily_characters/shiva_neelkanth';
import { drawChurningExtras } from '../../characters/daily_characters/churning_extras';
import { drawMandaraVasuki, drawHalahalaPoison } from '../../props/daily_props/samudra_manthan_props';
import { drawCinematicVignette, drawAtmosphericParticles } from '../../illustration/lighting';

// Heroic waist-up / Padmasana staging parameters
const KAILASH_GROUND_Y = 1880;
const SHIVA_HERO_SCALE = 2.30;

/**
 * BEAT 1: Ocean Churning (Frames 0 to 145)
 * Samudra Manthan in motion; pulling gestures, moving snake coils, toxic fumes start rising.
 */
export function renderNeelkanthScene1_OceanChurning(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  const poisonFumes = progress > 0.6 ? (progress - 0.6) / 0.4 : 0.0;
  drawOceanChurning(ctx, {
    width,
    height,
    churnSpeed: 1.2,
    poisonDarkness: poisonFumes * 0.4,
    timeSeed: localTimeSeconds,
  });

  // Mount Mandara & Vasuki in center
  drawMandaraVasuki(ctx, {
    x: width * 0.5,
    y: height * 0.68,
    scale: 1.8,
    churnAngle: Math.sin(localTimeSeconds * 4) * 0.4,
    churnTension: 0.8,
  });

  // Asuras on left
  drawChurningExtras(ctx, {
    x: width * 0.2,
    y: height * 0.68,
    scale: 1.5,
    side: 'asuras',
    pullTension: 0.8,
    recoilFear: poisonFumes * 0.4,
    timeSeed: localTimeSeconds,
  });

  // Devas on right
  drawChurningExtras(ctx, {
    x: width * 0.8,
    y: height * 0.68,
    scale: 1.5,
    side: 'devas',
    pullTension: 0.8,
    recoilFear: poisonFumes * 0.4,
    timeSeed: localTimeSeconds,
  });

  // Rising dark poison vapor in waves
  if (poisonFumes > 0.1) {
    drawHalahalaPoison(ctx, {
      x: width * 0.5,
      y: height * 0.65,
      scale: 1.5 + poisonFumes,
      smokeIntensity: poisonFumes,
      timeSeed: localTimeSeconds,
    });
  }

  drawAtmosphericParticles(ctx, width, height, 16, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 2: Poison Terror (Frames 145 to 295)
 * Halahala boils over; differentiated devas & asuras recoil, protect faces; sky turns dark violet.
 */
export function renderNeelkanthScene2_PoisonTerror(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawOceanChurning(ctx, {
    width,
    height,
    churnSpeed: 0.4,
    poisonDarkness: Math.min(1.0, 0.4 + progress * 0.6),
    timeSeed: localTimeSeconds + 10,
  });

  // Central bubbling toxic mass
  drawHalahalaPoison(ctx, {
    x: width * 0.5,
    y: height * 0.62,
    scale: 2.5 + Math.sin(localTimeSeconds * 3) * 0.2,
    smokeIntensity: 1.0,
    timeSeed: localTimeSeconds,
  });

  // Asuras recoiling in terror on left
  drawChurningExtras(ctx, {
    x: width * 0.18,
    y: height * 0.70,
    scale: 1.6,
    side: 'asuras',
    recoilFear: Math.min(1.0, 0.5 + progress * 0.5),
    timeSeed: localTimeSeconds,
  });

  // Devas recoiling in terror on right
  drawChurningExtras(ctx, {
    x: width * 0.82,
    y: height * 0.70,
    scale: 1.6,
    side: 'devas',
    recoilFear: Math.min(1.0, 0.5 + progress * 0.5),
    timeSeed: localTimeSeconds,
  });

  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.48);
}

/**
 * BEAT 3: The Appeal (Frames 295 to 445)
 * Shift to Mount Kailash. Devas reach Kailash, Shiva redirects gaze and listens with deep serenity.
 */
export function renderNeelkanthScene3_TheAppeal(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawKailashEnvironment(ctx, { width, height, timeSeed: localTimeSeconds + 20 });

  // Mahadev Shiva listening on Kailash with deep divine presence
  drawShivaNeelkanth(ctx, {
    x: width * 0.5,
    y: KAILASH_GROUND_Y,
    scale: SHIVA_HERO_SCALE,
    action: 'listen_appeal',
    blink: 0.15,
    poisonMarkIntensity: 0.0,
    breath: localTimeSeconds * 0.4,
  });

  // Celestial supplication prayer motes rising from the cosmos
  ctx.save();
  for (let m = 0; m < 14; m++) {
    const mx = width * 0.15 + (m * 42) + Math.sin(localTimeSeconds * 2 + m) * 20;
    const my = KAILASH_GROUND_Y - 50 - ((localTimeSeconds * 40 + m * 35) % 260);
    const mAlpha = Math.sin((my / KAILASH_GROUND_Y) * Math.PI) * 0.65;
    ctx.fillStyle = `rgba(244, 208, 63, ${mAlpha})`;
    ctx.beginPath();
    ctx.arc(mx, my, 4 + (m % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 4: Shiva Decision (Frames 445 to 600)
 * Shiva cups the dark Halahala poison in his palm for the protection of all beings.
 */
export function renderNeelkanthScene4_ShivaDecision(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  // Dramatic starry Kailash twilight mountain environment
  drawKailashEnvironment(ctx, { width, height, timeSeed: localTimeSeconds + 30 });

  // Cinematic medium-to-closeup framing as mandated in the production brief:
  // "palm rotates beneath controlled fluid volume; fingers cup poison and hold it; medium-to-close-up shot"
  // Places Shiva's majestic crowned head in upper third and cupped incandescent poison in golden mid-frame
  const CLOSEUP_GROUND_Y = 2080;
  const CLOSEUP_SCALE = 2.85;

  drawShivaNeelkanth(ctx, {
    x: width * 0.5,
    y: CLOSEUP_GROUND_Y,
    scale: CLOSEUP_SCALE,
    action: 'cup_poison',
    headTilt: 0.06, // Gentle compassionate downward tilt towards cupped poison
    poisonMarkIntensity: 0.0,
    breath: localTimeSeconds * 0.35,
  });

  // Dynamic atmospheric particles catching cyan and cosmic starlight
  drawAtmosphericParticles(ctx, width, height, 32, localTimeSeconds, 'cosmic_stars');
  // Chiaroscuro vignette focusing attention onto the divine sacrifice
  drawCinematicVignette(ctx, width, height, 0.48);
}

/**
 * BEAT 5: Drinking & Blue Mark (Frames 600 to 765)
 * CLIMAX: Shiva sips poison; continuous throat morph 0.0 -> 1.0 turning neck deep sapphire blue!
 */
export function renderNeelkanthScene5_DrinkingAndBlueMark(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawKailashEnvironment(ctx, { width, height, timeSeed: localTimeSeconds + 40 });

  // Morph throat mark: ramps up after frame 50%
  const isDrinking = progress < 0.45;
  const markIntensity = Math.min(1.0, Math.max(0.0, (progress - 0.25) / 0.55));

  drawShivaNeelkanth(ctx, {
    x: width * 0.5,
    y: KAILASH_GROUND_Y,
    scale: SHIVA_HERO_SCALE,
    action: isDrinking ? 'drink_poison' : 'meditate',
    headTilt: isDrinking ? -0.08 : 0.0,
    poisonMarkIntensity: markIntensity,
    breath: localTimeSeconds * 0.35,
  });

  // Divine sapphire throat aura flash
  if (progress > 0.4 && progress < 0.75) {
    const flashAlpha = Math.sin((progress - 0.4) / 0.35 * Math.PI) * 0.35;
    ctx.save();
    ctx.fillStyle = `rgba(41, 128, 185, ${flashAlpha})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  drawAtmosphericParticles(ctx, width, height, 26, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 6: Relief & Renown (Frames 765 to 895)
 * Universal relief; turbulence settles; Shiva serene with permanent Neelkanth mark and Abhaya blessing.
 */
export function renderNeelkanthScene6_ReliefAndRenown(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawKailashEnvironment(ctx, { width, height, timeSeed: localTimeSeconds + 50 });

  // Shiva in peaceful meditative blessing posture, neck blue mark permanently vivid
  drawShivaNeelkanth(ctx, {
    x: width * 0.5,
    y: KAILASH_GROUND_Y,
    scale: SHIVA_HERO_SCALE,
    action: 'abhaya_blessing',
    poisonMarkIntensity: 1.0,
    breath: localTimeSeconds * 0.4,
  });

  drawAtmosphericParticles(ctx, width, height, 22, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.45);
}

/**
 * BEAT 7: Closing Reflection (Frames 895 to 1020)
 * Shiva medium close-up against textured Kailash; blue neck visible; end card payoff.
 */
export function renderNeelkanthScene7_ClosingReflection(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawKailashEnvironment(ctx, { width, height, timeSeed: localTimeSeconds + 60 });

  // Dignified hero close-up portrait of Mahadev Neelkanth
  drawShivaNeelkanth(ctx, {
    x: width * 0.5,
    y: KAILASH_GROUND_Y,
    scale: SHIVA_HERO_SCALE,
    action: 'meditate',
    poisonMarkIntensity: 1.0,
    breath: localTimeSeconds * 0.35,
  });

  // End Moral Card
  const cardAlpha = Math.min(1.0, Math.max(0.0, (progress - 0.4) / 0.35));
  if (cardAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = cardAlpha;

    const cardY = height * 0.74;
    const cardGrad = ctx.createLinearGradient(0, cardY, 0, cardY + 140);
    cardGrad.addColorStop(0, 'rgba(8, 22, 38, 0.95)');
    cardGrad.addColorStop(1, 'rgba(4, 11, 20, 0.98)');

    ctx.fillStyle = cardGrad;
    ctx.roundRect(width * 0.08, cardY, width * 0.84, 140, 16);
    ctx.fill();
    ctx.strokeStyle = '#3498DB';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 36px "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('त्याग और रक्षा', width * 0.5, cardY + 68);

    ctx.fillStyle = '#AED6F1';
    ctx.font = '500 22px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('संसार की रक्षा के लिए विष पीने वाले नीलकंठ', width * 0.5, cardY + 108);

    ctx.restore();
  }

  drawAtmosphericParticles(ctx, width, height, 20, localTimeSeconds, 'cosmic_stars');
  drawCinematicVignette(ctx, width, height, 0.48);
}
