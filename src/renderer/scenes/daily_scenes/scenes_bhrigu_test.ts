/**
 * scenes_bhrigu_test.ts - Procedural Vector Scene Renderers for Reel 09: The Test of Bhrigu (Trimurti Pariksha)
 * 100% Canvas2D procedural geometry. Zero external bitmaps, zero drawImage, zero AI video.
 *
 * Implements strict, frame-accurate story beat animations across all 10 beats:
 * Beat 1 (bhrigu_01): Hook - Bhrigu kicks Vishnu's chest; Vishnu rises, holds foot with gentle concern.
 * Beat 2 (bhrigu_02): Saraswati Yajna - Sages debate Trimurti supremacy; Maharishi Bhrigu is chosen.
 * Beat 3 (bhrigu_03): Brahmaloka - Bhrigu tests Brahma; omits pranama; Brahma suppresses rage.
 * Beat 4 (bhrigu_04): Kailash - Shiva welcomes brother Bhrigu with joyful open arms.
 * Beat 5 (bhrigu_05): Kailash - Bhrigu insults Shiva; Shiva raises Trishul in fury; Parvati pacifies him.
 * Beat 6 (bhrigu_06): Vaikuntha - Vishnu resting on Lakshmi's lap; Bhrigu kicks Vishnu's chest!
 * Beat 7 (bhrigu_07): Vaikuntha - Lakshmi shocked; Vishnu rises, bows, holds Bhrigu's foot asking pardon.
 * Beat 8 (bhrigu_08): Vaikuntha - "Did my hard chest hurt your tender foot?"; Bhrigu weeps in repentance.
 * Beat 9 (bhrigu_09): Saraswati Yajna - Bhrigu reports back; sages accept Vishnu supreme in pure Sattva.
 * Beat 10 (bhrigu_10): Cosmic Moral & CTA - True greatness is forgiveness & patience over anger.
 *
 * CRITICAL RULE: Zero in-canvas subtitle rendering to prevent duplicate captions.
 */

import { SceneSpec } from '../../scene_registry';
import {
  drawBhriguSage,
  drawVishnuVaikuntha,
  drawLakshmiDevi,
  drawBrahmaDeva,
  drawShivaKailash,
  drawParvatiDevi,
  drawSagesAssembly,
} from '../../characters/daily_characters/bhrigu_characters';
import {
  drawVaikunthaRealm,
  drawBrahmalokaRealm,
  drawKailashRealm,
  drawSaraswatiBanks,
} from '../../environments/daily_environments/bhrigu_environments';
import {
  drawCinematicVignette,
  drawAtmosphericParticles,
} from '../../illustration/lighting';

// ===========================================================================
// SCENE 01: THE PROVOCATIVE KICK HOOK
// ===========================================================================

export function renderBhriguScene1_Hook(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;

  // 1. Vaikuntha Cosmic Environment
  drawVaikunthaRealm(ctx, {
    width,
    height,
    time,
    sheshaGlow: 1.0,
    milkOceanMotion: progress * 2.0,
  });

  // Camera Pan & Zoom: Starts tight on the explosive kick, pans to reveal Vishnu's gentle reaction
  ctx.save();
  const camZoom = 1.05 + Math.sin(progress * Math.PI) * 0.05;
  const camPanX = (progress < 0.45 ? 60 : 0);
  ctx.translate(width * 0.5 + camPanX, height * 0.5);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-width * 0.5, -height * 0.5);

  if (progress < 0.45) {
    // Phase 1: Bhrigu kicking Lord Vishnu's chest; Lakshmi beside Vishnu gasping
    const kickP = Math.min(1.0, progress / 0.35);

    // Lakshmi in shock beside Vishnu
    drawLakshmiDevi(ctx, {
      x: width * 0.82,
      y: height * 0.70,
      scale: 1.18,
      action: 'astonished_shock',
      shock: 1.0,
      lookAtX: -0.8,
      lookAtY: 0.1,
    });

    // Reclining Vishnu on Sheshanaga
    drawVishnuVaikuntha(ctx, {
      x: width * 0.65,
      y: height * 0.73,
      scale: 1.25,
      action: 'recline_shesha',
      smile: 0.4,
      blink: 0,
      breath: time * 0.5,
    });

    // Bhrigu thrusting foot forward from the left
    drawBhriguSage(ctx, {
      x: width * 0.26 + kickP * 30,
      y: height * 0.74,
      scale: 1.25,
      action: 'kick_chest',
      kickProgress: kickP,
      lookAtX: 1.0,
      lookAtY: -0.2,
      breath: time * 0.5,
    });
  } else {
    // Phase 2: Lord Vishnu rises, kneeling before Bhrigu, holding his foot with pure tenderness
    const holdP = Math.min(1.0, (progress - 0.45) / 0.4);

    // Lakshmi watching in divine awe
    drawLakshmiDevi(ctx, {
      x: width * 0.84,
      y: height * 0.70,
      scale: 1.18,
      action: 'witness_mercy',
      shock: 0.3,
      lookAtX: -0.7,
      lookAtY: 0,
    });

    // Vishnu gently holding Bhrigu's foot
    drawVishnuVaikuntha(ctx, {
      x: width * 0.64,
      y: height * 0.74,
      scale: 1.25,
      action: 'hold_tender_foot',
      footHoldIntensity: holdP,
      smile: 0.7,
      lookAtX: -0.4,
      lookAtY: 0.3,
      breath: time * 0.5,
    });

    // Bhrigu stunned, beginning to soften in amazement
    drawBhriguSage(ctx, {
      x: width * 0.30,
      y: height * 0.74,
      scale: 1.25,
      action: 'shock_remorse',
      weepIntensity: holdP * 0.6,
      lookAtX: 0.6,
      lookAtY: 0.4,
      breath: time * 0.5,
    });
  }

  ctx.restore();

  // Cinematic Lighting & Vignette
  drawAtmosphericParticles(ctx, width, height, time, 25);
  drawCinematicVignette(ctx, width, height, 0.4);
}

// ===========================================================================
// SCENE 02: SARASWATI RIVER YAJNA & SAGES' DEBATE
// ===========================================================================

export function renderBhriguScene2_SaraswatiDebate(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;

  // 1. Saraswati Riverbanks Environment
  drawSaraswatiBanks(ctx, {
    width,
    height,
    time,
  });

  // 2. Sacred Yajna Kunda with blazing holy fire and seated elder sages
  drawSagesAssembly(ctx, {
    x: width * 0.5,
    y: height * 0.72,
    scale: 1.25,
    time,
  });

  // 3. Maharishi Bhrigu standing proudly before the sacrificial fire, chosen by the sages
  ctx.save();
  const bhriguX = width * 0.5;
  const bhriguY = height * 0.73;

  drawBhriguSage(ctx, {
    x: bhriguX,
    y: bhriguY,
    scale: 1.38,
    action: 'address_sages',
    defianceLevel: 0.4,
    lookAtX: Math.sin(time * 0.8) * 0.5,
    lookAtY: -0.1,
    breath: time * 0.5,
  });
  ctx.restore();

  drawAtmosphericParticles(ctx, width, height, time, 30);
  drawCinematicVignette(ctx, width, height, 0.38);
}

// ===========================================================================
// SCENE 03: BRAHMALOKA TRIAL - SUPPRESSED WRATH
// ===========================================================================

export function renderBhriguScene3_BrahmaWrath(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;
  const wrathLevel = Math.min(1.0, Math.max(0.0, 0.4 + progress * 0.6));

  // 1. Brahmaloka Sacred Solar Mandala Realm
  drawBrahmalokaRealm(ctx, {
    width,
    height,
    time,
    wrathHeat: wrathLevel,
  });

  // 2. Lord Brahma seated on Lotus Dais with flaring crown aura
  drawBrahmaDeva(ctx, {
    x: width * 0.65,
    y: height * 0.68,
    scale: 1.35,
    breath: time * 0.6,
  });

  // 3. Bhrigu entering proudly without bowing or chanting hymns
  const bhriguX = width * 0.28 + progress * 25;
  drawBhriguSage(ctx, {
    x: bhriguX,
    y: height * 0.74,
    scale: 1.35,
    action: 'stand_defiant',
    defianceLevel: 0.8,
    lookAtX: 0.8,
    lookAtY: -0.2,
    breath: time * 0.5,
  });

  drawAtmosphericParticles(ctx, width, height, time, 25);
  drawCinematicVignette(ctx, width, height, 0.42);
}

// ===========================================================================
// SCENE 04: KAILASH - BROTHERLY WELCOME
// ===========================================================================

export function renderBhriguScene4_KailashWelcome(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;

  // 1. Mount Kailash Himalayan Serenity
  drawKailashRealm(ctx, {
    width,
    height,
    time,
    furyStorm: 0,
  });

  // 2. Lord Shiva stepping forward with beaming radiant smile and open arms
  const shivaX = width * 0.62 - progress * 20;
  drawShivaKailash(ctx, {
    x: shivaX,
    y: height * 0.72,
    scale: 1.35,
    action: 'welcome_embrace',
    wrathIntensity: 0,
    lookAtX: -0.6,
    lookAtY: 0,
    breath: time * 0.5,
  });

  // 3. Mata Parvati standing peacefully beside the snowy ledge
  drawParvatiDevi(ctx, {
    x: width * 0.82,
    y: height * 0.71,
    scale: 1.25,
  });

  // 4. Bhrigu arriving on the icy crag
  const bhriguX = width * 0.28 + progress * 30;
  drawBhriguSage(ctx, {
    x: bhriguX,
    y: height * 0.74,
    scale: 1.35,
    action: 'walk_proud',
    defianceLevel: 0.5,
    lookAtX: 0.7,
    lookAtY: -0.1,
    breath: time * 0.5,
  });

  drawAtmosphericParticles(ctx, width, height, time, 30);
  drawCinematicVignette(ctx, width, height, 0.4);
}

// ===========================================================================
// SCENE 05: KAILASH - TRISHUL FURY & PARVATI PACIFICATION
// ===========================================================================

export function renderBhriguScene5_ShivaTrishulFury(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;
  const isPacifying = progress > 0.65;
  const rawFury = isPacifying
    ? Math.max(0.0, (1.0 - (progress - 0.65) / 0.35)) * 0.9
    : Math.min(1.0, progress * 1.5);
  const furyLevel = Math.max(0.0, Math.min(1.0, rawFury));

  // 1. Mount Kailash with stormy crimson skies if furious
  drawKailashRealm(ctx, {
    width,
    height,
    time,
    furyStorm: furyLevel,
  });

  // 2. Lord Shiva raising flaming Trishul, then lowering as Parvati touches his arm
  drawShivaKailash(ctx, {
    x: width * 0.60,
    y: height * 0.72,
    scale: 1.38,
    action: (isPacifying ? 'pacified' : 'trishul_wrath'),
    wrathIntensity: furyLevel,
    lookAtX: -0.7,
    lookAtY: 0.1,
    breath: time * 0.6,
  });

  // 3. Mata Parvati stepping between and touching Shiva's arm gently
  drawParvatiDevi(ctx, {
    x: width * 0.74 - (isPacifying ? 35 : 0),
    y: height * 0.72,
    scale: 1.28,
  });

  // 4. Bhrigu retreating slightly, startled by the blazing Trishul
  const bhriguX = width * 0.25 - (1.0 - furyLevel) * 20;
  drawBhriguSage(ctx, {
    x: bhriguX,
    y: height * 0.74,
    scale: 1.35,
    action: 'stand_defiant',
    defianceLevel: 0.6,
    lookAtX: 0.8,
    lookAtY: -0.3,
    breath: time * 0.5,
  });

  drawAtmosphericParticles(ctx, width, height, time, 35);
  drawCinematicVignette(ctx, width, height, 0.45);
}

// ===========================================================================
// SCENE 06: VAIKUNTHA - THE AUDACIOUS CHEST KICK
// ===========================================================================

export function renderBhriguScene6_VaikunthaKick(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;
  const kickT = Math.min(1.0, Math.max(0.0, progress / 0.7));

  // 1. Celestial Vaikuntha Realm
  drawVaikunthaRealm(ctx, {
    width,
    height,
    time,
    sheshaGlow: 1.0,
    milkOceanMotion: progress * 1.5,
  });

  // Dynamic Camera tracking the impact
  ctx.save();
  const screenShake = (progress > 0.6 && progress < 0.85 ? Math.sin(time * 50) * 5 : 0);
  ctx.translate(screenShake, screenShake);

  // 2. Mata Lakshmi seated gracefully on Sheshanaga beside the Lord
  drawLakshmiDevi(ctx, {
    x: width * 0.82,
    y: height * 0.70,
    scale: 1.18,
    action: (progress > 0.6 ? 'astonished_shock' : 'loving_consort'),
    shock: (progress > 0.6 ? 1.0 : 0.0),
    lookAtX: -0.8,
    lookAtY: 0.1,
  });

  // 3. Lord Vishnu resting peacefully on Sheshanaga
  drawVishnuVaikuntha(ctx, {
    x: width * 0.65,
    y: height * 0.73,
    scale: 1.25,
    action: 'recline_shesha',
    smile: 0.5,
    breath: time * 0.4,
  });

  // 4. Bhrigu marching in from left and launching his foot straight into Vishnu's chest!
  const bhriguX = width * 0.26 + kickT * 40;
  drawBhriguSage(ctx, {
    x: bhriguX,
    y: height * 0.74,
    scale: 1.25,
    action: 'kick_chest',
    kickProgress: kickT,
    lookAtX: 1.0,
    lookAtY: -0.2,
  });

  ctx.restore();

  drawAtmosphericParticles(ctx, width, height, time, 25);
  drawCinematicVignette(ctx, width, height, 0.4);
}

// ===========================================================================
// SCENE 07: VAIKUNTHA - VISHNU RISES & ASKS FORGIVENESS
// ===========================================================================

export function renderBhriguScene7_VishnuForgiveness(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;
  const riseP = Math.min(1.0, Math.max(0.0, progress * 1.3));

  // 1. Celestial Vaikuntha Realm
  drawVaikunthaRealm(ctx, {
    width,
    height,
    time,
    sheshaGlow: 1.0,
  });

  // 2. Lakshmi in disbelief watching her Lord rise and bow before the sage
  drawLakshmiDevi(ctx, {
    x: width * 0.84,
    y: height * 0.70,
    scale: 1.18,
    action: 'astonished_shock',
    shock: 0.8,
    lookAtX: -0.7,
    lookAtY: 0,
  });

  // 3. Lord Vishnu rising up gracefully, bowing his crowned head, and holding Bhrigu's foot
  drawVishnuVaikuntha(ctx, {
    x: width * 0.64,
    y: height * 0.74,
    scale: 1.25,
    action: 'hold_tender_foot',
    footHoldIntensity: riseP,
    smile: 0.75,
    lookAtX: -0.5,
    lookAtY: 0.3,
    breath: time * 0.5,
  });

  // 4. Bhrigu frozen in complete bewilderment as the Lord gently takes his foot
  drawBhriguSage(ctx, {
    x: width * 0.30,
    y: height * 0.74,
    scale: 1.25,
    action: 'shock_remorse',
    weepIntensity: 0.4 * progress,
    lookAtX: 0.7,
    lookAtY: 0.3,
  });

  drawAtmosphericParticles(ctx, width, height, time, 25);
  drawCinematicVignette(ctx, width, height, 0.4);
}

// ===========================================================================
// SCENE 08: VAIKUNTHA - "DID MY HARD CHEST HURT YOUR TENDER FOOT?"
// ===========================================================================

export function renderBhriguScene8_TenderFootRepentance(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;
  const weepLevel = Math.min(1.0, Math.max(0.0, 0.5 + progress * 0.5));

  // 1. Celestial Vaikuntha Realm bathed in pure divine golden light
  drawVaikunthaRealm(ctx, {
    width,
    height,
    time,
    sheshaGlow: 1.0,
  });

  // Golden Sattva Radiance washing over the entire scene
  const sattvaGrad = ctx.createRadialGradient(width * 0.5, height * 0.5, 50, width * 0.5, height * 0.5, width * 0.7);
  sattvaGrad.addColorStop(0.0, 'rgba(255, 245, 180, 0.35)');
  sattvaGrad.addColorStop(0.7, 'rgba(255, 215, 0, 0.15)');
  sattvaGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = sattvaGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Mata Lakshmi witnessing the supreme compassion of her Lord
  drawLakshmiDevi(ctx, {
    x: width * 0.84,
    y: height * 0.70,
    scale: 1.18,
    action: 'witness_mercy',
    shock: 0.2,
    lookAtX: -0.7,
    lookAtY: 0,
  });

  // 3. Lord Vishnu holding Bhrigu's foot with boundless love and healing touch
  drawVishnuVaikuntha(ctx, {
    x: width * 0.64,
    y: height * 0.74,
    scale: 1.25,
    action: 'hold_tender_foot',
    footHoldIntensity: 1.0,
    smile: 0.8,
    lookAtX: -0.4,
    lookAtY: 0.3,
    breath: time * 0.4,
    auraIntensity: 1.2,
  });

  // 4. Maharishi Bhrigu weeping profusely in overwhelming repentance and surrender
  drawBhriguSage(ctx, {
    x: width * 0.30,
    y: height * 0.74,
    scale: 1.25,
    action: 'weep_repentance',
    weepIntensity: weepLevel,
    lookAtX: 0.6,
    lookAtY: 0.5,
    breath: time * 0.6,
  });

  drawAtmosphericParticles(ctx, width, height, time, 30);
  drawCinematicVignette(ctx, width, height, 0.42);
}

// ===========================================================================
// SCENE 09: SARASWATI YAJNA - SAGES ACCEPT VISHNU SUPREME
// ===========================================================================

export function renderBhriguScene9_SagesDeclaration(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;

  // 1. Saraswati Riverbanks Environment with warm triumphant dawn light
  drawSaraswatiBanks(ctx, {
    width,
    height,
    time,
  });

  // 2. Yajna Kunda with glowing sacred Agni
  drawSagesAssembly(ctx, {
    x: width * 0.5,
    y: height * 0.72,
    scale: 1.25,
    time,
  });

  // 3. Maharishi Bhrigu standing before the sages, arms outstretched, narrating the supreme Sattva of Vishnu
  drawBhriguSage(ctx, {
    x: width * 0.5,
    y: height * 0.73,
    scale: 1.38,
    action: 'address_sages',
    defianceLevel: 0,
    lookAtX: Math.sin(time * 0.6) * 0.4,
    lookAtY: -0.1,
    breath: time * 0.5,
  });

  drawAtmosphericParticles(ctx, width, height, time, 25);
  drawCinematicVignette(ctx, width, height, 0.38);
}

// ===========================================================================
// SCENE 10: COSMIC MORAL & CTA - FORGIVENESS OVER ANGER
// ===========================================================================

export function renderBhriguScene10_Moral(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number = 1080,
  height: number = 1920
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));
  const time = localTimeSeconds;

  // 1. Cosmic Golden Sky representing Universal Dharma
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0.0, '#0D1B2A');
  skyGrad.addColorStop(0.3, '#1B263B');
  skyGrad.addColorStop(0.6, '#415A77');
  skyGrad.addColorStop(0.85, '#B7950B');
  skyGrad.addColorStop(1.0, '#F1C40F');

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Concentric Dharma Chakra radiating golden energy
  const chakraX = width * 0.5;
  const chakraY = height * 0.38;
  const chakraR = 210 + Math.sin(time * 2) * 15;

  ctx.save();
  ctx.translate(chakraX, chakraY);
  ctx.rotate(time * 0.15);

  const wheelG = ctx.createRadialGradient(0, 0, 30, 0, 0, chakraR);
  wheelG.addColorStop(0.0, 'rgba(255, 245, 180, 0.85)');
  wheelG.addColorStop(0.5, 'rgba(255, 215, 0, 0.35)');
  wheelG.addColorStop(1.0, 'rgba(255, 180, 0, 0.0)');
  ctx.fillStyle = wheelG;
  ctx.beginPath();
  ctx.arc(0, 0, chakraR, 0, Math.PI * 2);
  ctx.fill();

  // Dharma Chakra Spoke lines
  ctx.strokeStyle = 'rgba(255, 245, 180, 0.5)';
  ctx.lineWidth = 2.0;
  for (let sp = 0; sp < 12; sp++) {
    const angle = (sp / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle) * (chakraR * 0.85), Math.sin(angle) * (chakraR * 0.85));
    ctx.stroke();
  }
  ctx.restore();

  // 2. Lord Vishnu in divine Sattva blessing posture
  drawVishnuVaikuntha(ctx, {
    x: width * 0.5,
    y: height * 0.74,
    scale: 1.42,
    action: 'blessing_serene',
    smile: 0.7,
    breath: time * 0.5,
    auraIntensity: 1.25,
  });

  drawAtmosphericParticles(ctx, width, height, time, 35);
  drawCinematicVignette(ctx, width, height, 0.4);
}
