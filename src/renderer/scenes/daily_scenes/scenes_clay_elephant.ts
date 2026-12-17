/**
 * scenes_clay_elephant.ts - Code-Rendered Scenes for Reel 08: The Little Clay Elephant
 * 100% Canvas2D procedural vector geometry. Zero external bitmaps or AI video.
 *
 * Implements strict, frame-accurate story beat animations across all 7 beats:
 * Beat 1: Accident (Trunk breaks & falls, Tara shocked)
 * Beat 2: Disappointment (Tara slumps, sets elephant aside)
 * Beat 3: Guidance (Grandfather approaches, examines clay, comforts Tara)
 * Beat 4: Continuous Macro Repair (Scoring, slip application, alignment, seam smoothing)
 * Beat 5: Time & Firing (Drying, safe kiln baking, folk brushwork painting)
 * Beat 6: Pride (Tara holding repaired elephant with crooked trunk, beaming smile)
 * Beat 7: Ending Moral (Display on wooden shelf, warm sunlight, payoff end card)
 */

import { SceneSpec } from '../../scene_registry';
import { drawPotteryWorkshop } from '../../environments/daily_environments/pottery_workshop';
import { drawTara } from '../../characters/daily_characters/tara';
import { drawPotterGrandfather } from '../../characters/daily_characters/potter_grandfather';
import { drawClayElephant } from '../../props/daily_props/clay_elephant';
import { drawCinematicVignette, drawAtmosphericParticles } from '../../illustration/lighting';

const WORKSHOP_GROUND_Y = 1780;
const TARA_SCALE = 1.72;
const GRANDFATHER_SCALE = 1.72;

/**
 * Draws the heavy rustic wooden workbench across the foreground
 * Layered in front of the seated characters, with turntable and tools!
 */
function drawForegroundWorkbench(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  ctx.save();
  const tableY = 1200;
  const tableH = height - tableY;

  // Heavy rustic wooden tabletop
  const tableGrad = ctx.createLinearGradient(0, tableY, 0, tableY + 55);
  tableGrad.addColorStop(0.0, '#795548');
  tableGrad.addColorStop(0.25, '#5D4037');
  tableGrad.addColorStop(0.75, '#4E3420');
  tableGrad.addColorStop(1.0, '#3E2723');

  ctx.fillStyle = tableGrad;
  ctx.fillRect(0, tableY, width, 55);
  ctx.strokeStyle = '#27160C';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(0, tableY, width, 55);

  // Table apron extending to floor
  ctx.fillStyle = '#3E2723';
  ctx.fillRect(0, tableY + 55, width, tableH - 55);

  // Turntable resting securely on workbench surface
  ctx.fillStyle = '#4E3420';
  ctx.beginPath();
  ctx.ellipse(width * 0.54, tableY + 16, 175, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#27160C';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Terracotta water / slip dish (left side)
  ctx.fillStyle = '#BA4A00';
  ctx.beginPath();
  ctx.ellipse(width * 0.18, tableY + 12, 38, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5E2605';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = 'rgba(174, 214, 241, 0.75)';
  ctx.beginPath();
  ctx.ellipse(width * 0.18, tableY + 12, 30, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wooden sculpting rib tool (right side)
  ctx.fillStyle = '#D4AC0D';
  ctx.beginPath();
  ctx.ellipse(width * 0.84, tableY + 14, 26, 9, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7D6608';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

/**
 * BEAT 1: Accident (Frames 0 to 144)
 * Tara presses soft clay trunk; it bends then snaps; trunk falls to table; Tara recoils in shock.
 */
export function renderClayElephantScene1_Accident(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  // 1. Background workshop (walls, window, sunbeam, shelves)
  drawPotteryWorkshop(ctx, {
    width,
    height,
    mode: 'shelves',
    dustMoteSeed: localTimeSeconds,
  });

  const breakPoint = 0.52;
  const isBroken = progress >= breakPoint;
  const breakLocalP = isBroken ? Math.min(1.0, (progress - breakPoint) / 0.28) : 0.0;

  // 2. Tara seated behind the workbench
  drawTara(ctx, {
    x: width * 0.35,
    y: WORKSHOP_GROUND_Y,
    scale: TARA_SCALE,
    posture: 'seated',
    shock: isBroken ? Math.min(1.0, breakLocalP * 1.5) : 0.0,
    concentration: !isBroken ? 0.75 : 0.0,
    rightHandAction: isBroken ? 'withdraw_shock' : 'press_clay',
    leftHandAction: 'rest',
    lookAtX: 0.3,
    lookAtY: 0.35,
    breath: localTimeSeconds * 0.5,
  });

  // 3. Foreground Workbench in front of Tara
  drawForegroundWorkbench(ctx, width, height);

  // 4. Clay Elephant resting directly on turntable surface
  drawClayElephant(ctx, {
    x: width * 0.54,
    y: 1214,
    scale: 1.55,
    state: isBroken ? 'soft_broken' : 'soft_intact',
    trunkDetachProgress: breakLocalP,
  });
  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'workshop_dust');
  drawCinematicVignette(ctx, width, height, 0.42);
}

/**
 * BEAT 2: Disappointment (Frames 144 to 288)
 * Tara slumps back, sets broken elephant aside, looks down with sad expression.
 */
export function renderClayElephantScene2_Disappointment(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawPotteryWorkshop(ctx, {
    width,
    height,
    mode: 'shelves',
    dustMoteSeed: localTimeSeconds + 10,
  });

  // Tara sad & discouraged
  drawTara(ctx, {
    x: width * 0.35,
    y: WORKSHOP_GROUND_Y,
    scale: TARA_SCALE,
    posture: 'seated',
    sadness: Math.min(1.0, 0.5 + progress * 0.5),
    rightHandAction: 'rest',
    leftHandAction: 'rest',
    lookAtX: 0.3,
    lookAtY: 0.45,
    breath: localTimeSeconds * 0.35,
  });

  // Foreground Workbench
  drawForegroundWorkbench(ctx, width, height);

  // Elephant set aside to the right corner of table
  const elephantX = width * 0.62 + Math.min(1.0, progress * 1.5) * 20;
  drawClayElephant(ctx, {
    x: elephantX,
    y: 1214,
    scale: 1.45,
    state: 'soft_broken',
    trunkDetachProgress: 1.0,
  });
  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'workshop_dust');
  drawCinematicVignette(ctx, width, height, 0.42);
}

/**
 * BEAT 3: Guidance (Frames 288 to 432)
 * Grandfather approaches, examines broken clay, places reassuring hand on Tara.
 */
export function renderClayElephantScene3_Guidance(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawPotteryWorkshop(ctx, {
    width,
    height,
    mode: 'shelves',
    dustMoteSeed: localTimeSeconds + 20,
  });

  // Tara seated on left
  drawTara(ctx, {
    x: width * 0.32,
    y: WORKSHOP_GROUND_Y,
    scale: TARA_SCALE,
    posture: 'seated',
    sadness: Math.max(0.0, 0.6 - progress * 0.4),
    smile: Math.min(0.5, progress * 0.6),
    rightHandAction: 'rest',
    leftHandAction: 'rest',
    lookAtX: 0.5,
    lookAtY: -0.2,
    breath: localTimeSeconds * 0.4,
  });

  // Grandfather standing on right leaning gently forward
  drawPotterGrandfather(ctx, {
    x: width * 0.72,
    y: WORKSHOP_GROUND_Y,
    scale: GRANDFATHER_SCALE,
    action: 'comfort_and_guide',
    lookAtX: -0.5,
    lookAtY: 0.25,
    breath: localTimeSeconds * 0.45,
  });

  // Foreground Workbench
  drawForegroundWorkbench(ctx, width, height);

  // Clay Elephant on workbench turntable between them
  drawClayElephant(ctx, {
    x: width * 0.52,
    y: 1214,
    scale: 1.45,
    state: 'soft_broken',
    trunkDetachProgress: 0.9,
  });
  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'workshop_dust');
  drawCinematicVignette(ctx, width, height, 0.42);
}

/**
 * BEAT 4: Continuous Macro Repair (Frames 432 to 648)
 * Close-up on Tara's focused face and hands: scoring, applying slip, reattaching trunk with golden love.
 */
export function renderClayElephantScene4_Repair(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawPotteryWorkshop(ctx, {
    width,
    height,
    mode: 'shelves',
    dustMoteSeed: localTimeSeconds + 30,
  });

  let repairState: any = 'scored';
  if (progress > 0.65) repairState = 'reattached_wet';
  else if (progress > 0.35) repairState = 'slip_applied';

  // Tara intimate artisan close-up
  drawTara(ctx, {
    x: width * 0.5,
    y: WORKSHOP_GROUND_Y + 220,
    scale: 1.45,
    posture: 'close_portrait',
    concentration: 0.95,
    smile: progress > 0.7 ? 0.4 : 0.0,
    rightHandAction: progress > 0.5 ? 'smooth_seam' : 'press_clay',
    leftHandAction: 'support_repair',
    lookAtX: 0.0,
    lookAtY: 0.35,
    breath: localTimeSeconds * 0.35,
  });

  // Elephant macro focus
  drawClayElephant(ctx, {
    x: width * 0.5,
    y: WORKSHOP_GROUND_Y - 120,
    scale: 1.7,
    state: repairState,
    repairBlendProgress: Math.min(1.0, progress * 1.3),
  });

  // Educational Subtitle Card
  ctx.save();
  const subY = height * 0.76;
  ctx.fillStyle = 'rgba(46, 20, 10, 0.88)';
  ctx.roundRect(width * 0.12, subY, width * 0.76, 75, 12);
  ctx.fill();
  ctx.strokeStyle = '#D4AC0D';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 24px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('मिट्टी से मिट्टी जोड़ो (Applying Clay Slip)', width * 0.5, subY + 46);
  ctx.restore();
  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'workshop_dust');
  drawCinematicVignette(ctx, width, height, 0.42);
}

/**
 * BEAT 5: Time and Firing (Frames 648 to 792)
 * The clay dries, enters the warm kiln, and emerges warm terracotta.
 */
export function renderClayElephantScene5_TimeAndFiring(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawPotteryWorkshop(ctx, {
    width,
    height,
    mode: 'shelves',
    kilnGlowIntensity: Math.sin(progress * Math.PI) * 0.85,
  });

  const state = progress > 0.5 ? 'fired' : 'dried';
  drawClayElephant(ctx, {
    x: width * 0.5,
    y: height * 0.55,
    scale: 2.2,
    state,
    trunkCrookedAngle: 0.18,
    repairBlendProgress: 1.0,
  });
  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'workshop_dust');
  drawCinematicVignette(ctx, width, height, 0.42);
}

/**
 * BEAT 6: Pride (Frames 792 to 936)
 * Tara standing proudly holding the repaired elephant with golden Kintsugi seams, beaming with joy!
 */
export function renderClayElephantScene6_Pride(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawPotteryWorkshop(ctx, {
    width,
    height,
    mode: 'shelves',
    dustMoteSeed: localTimeSeconds + 40,
  });

  // Grandfather standing proudly beside Tara on right
  drawPotterGrandfather(ctx, {
    x: width * 0.72,
    y: 2240,
    scale: 1.55,
    action: 'proud_smile',
    smile: 0.85,
    lookAtX: -0.4,
    lookAtY: 0.1,
    breath: localTimeSeconds * 0.4,
  });

  // Tara standing proudly in center (Heroic waist-up portrait)
  drawTara(ctx, {
    x: width * 0.36,
    y: 2240,
    scale: 1.50,
    posture: 'standing',
    smile: 0.95,
    rightHandAction: 'present_elephant',
    leftHandAction: 'hold_elephant',
    lookAtX: 0.0,
    lookAtY: 0.0,
    breath: localTimeSeconds * 0.45,
  });

  // Painted elephant proudly held forward with golden lacquer seam
  drawClayElephant(ctx, {
    x: width * 0.50,
    y: 1350,
    scale: 1.85,
    state: 'painted',
    trunkCrookedAngle: 0.18,
    repairBlendProgress: 1.0,
  });
  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'workshop_dust');
  drawCinematicVignette(ctx, width, height, 0.42);
}

/**
 * BEAT 7: Ending Moral (Frames 936 to 1080)
 * Final display on wooden shelf; warm afternoon light; pay-off moral card.
 */
export function renderClayElephantScene7_Moral(
  ctx: CanvasRenderingContext2D,
  localTimeSeconds: number,
  localFrame: number,
  totalSceneFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = Math.min(1.0, Math.max(0.0, localFrame / totalSceneFrames));

  drawPotteryWorkshop(ctx, {
    width,
    height,
    mode: 'shelves',
    dustMoteSeed: localTimeSeconds + 50,
  });

  // Finished elephant displayed prominently on wooden shelf
  drawClayElephant(ctx, {
    x: width * 0.5,
    y: height * 0.52,
    scale: 2.4,
    state: 'painted',
    trunkCrookedAngle: 0.18,
    repairBlendProgress: 1.0,
  });

  // Moral Card
  const cardAlpha = Math.min(1.0, Math.max(0.0, (progress - 0.35) / 0.4));
  if (cardAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = cardAlpha;

    const cardY = height * 0.74;
    const cardGrad = ctx.createLinearGradient(0, cardY, 0, cardY + 140);
    cardGrad.addColorStop(0, 'rgba(42, 22, 10, 0.94)');
    cardGrad.addColorStop(1, 'rgba(25, 12, 5, 0.98)');

    ctx.fillStyle = cardGrad;
    ctx.roundRect(width * 0.08, cardY, width * 0.84, 140, 16);
    ctx.fill();
    ctx.strokeStyle = '#E67E22';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 36px "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('टूटी चीजें सबसे खास होती हैं', width * 0.5, cardY + 65);

    ctx.fillStyle = '#F8C471';
    ctx.font = '500 22px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('कारीगरी की सच्ची सुंदरता', width * 0.5, cardY + 105);

    ctx.restore();
  }
  drawAtmosphericParticles(ctx, width, height, 18, localTimeSeconds, 'workshop_dust');
  drawCinematicVignette(ctx, width, height, 0.42);
}
