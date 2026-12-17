/**
 * scenes_mahabharata_six_beats.ts - Six Distinct Multi-Character Narrative Scenes for Mahabharata
 * 100% Vector Canvas 2D Code. Zero Bitmaps. Zero AI Frames.
 * 
 * Implements the six canonical story beats with dynamic multi-character staging:
 * - King Yudhishthira (wise king, Dharmanandana)
 * - Prince Nakula (handsome young prince in royal golden silk)
 * - Mighty Bhima (muscular heroic warrior with golden Gada mace)
 * - Noble Arjuna (peerless archer with celestial Gandiva bow)
 * - Sahadeva (scholarly younger twin)
 * - Towering Celestial Yaksha (Lord Dharma in radiant crowned deity form)
 */

import { SceneSpec } from '../../scene_registry';
import { drawDwaitaForestLake } from '../../environments/daily_environments/dwaita_forest_lake';
import { renderYudhishthiraPremium } from '../../characters/premium/yudhishthira_premium';
import { drawYaksha } from '../../characters/daily_characters/yaksha';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from '../../characters/premium/face';
import { easeInOutCubic, easeOutCubic, lerp, clamp } from '../../math';
import { drawGroundContactShadow } from '../../illustration/lighting';
import { drawTaperedStroke } from '../../illustration/paths';
import { GOLD_METALLIC } from '../../illustration/materials';

// ============================================================================
// SCENE 1: THE FOUR PANDAVAS SCOUTING FOR WATER IN DWAITA FOREST
// Beat 1: महाभारत में यक्ष ने युधिष्ठिर से एक अनोखा प्रश्न किया। (0.0s - 4.32s, Frames 0-130)
// Camera: Wide Panoramic Lake View — Bhima, Arjuna, Nakula, and Yudhishthira all present!
// ============================================================================
export function renderMahabharataScene1_LakeEstablishing(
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
  // Wide panoramic camera slow tracking across lake waters
  const camPanX = lerp(-20, 20, progress);
  ctx.translate(camPanX, 0);

  drawDwaitaForestLake(ctx, width + 50, height, localTime);

  // Eerie tranquil rippling lake surface; mysterious divine glow on water
  const glowPulse = 0.5 + 0.3 * Math.sin(localTime * 2.0);
  ctx.save();
  const grad = ctx.createRadialGradient(width * 0.5, height * 0.68, 40, width * 0.5, height * 0.68, 400);
  grad.addColorStop(0, `rgba(100, 240, 220, ${0.25 * glowPulse})`);
  grad.addColorStop(1, 'rgba(10, 40, 35, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, height * 0.5, width, height * 0.5);
  ctx.restore();

  const groundY = 1460;

  // 1. Mighty Bhima (far left, scale 1.05) standing tall holding his golden mace
  drawHeroicPandavaBrother(ctx, 130, groundY - 325, 1.04, 'bhima', localTime, 'holding_mace');

  // 2. Noble Arjuna (mid-left, scale 0.98) standing alert holding the Gandiva bow
  drawHeroicPandavaBrother(ctx, 290, groundY - 325, 0.98, 'arjuna', localTime + 0.2, 'holding_bow');

  // 3. Scholarly Sahadeva (standing attentively beside elders)
  drawHeroicPandavaBrother(ctx, 430, groundY - 325, 0.94, 'sahadeva', localTime + 0.4, 'namaskar');

  // 4. King Yudhishthira (center, scale 1.04) gesturing with royal care
  renderYudhishthiraPremium(ctx, {
    x: 600,
    y: groundY,
    scale: 1.04,
    headPan: 0.18,
    headTilt: 0.02,
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: 0.3,
    gazeY: 0.1,
    browRaise: 0.15,
    breath: breath,
    leftArm: {
      shoulderAngle: 0.22,
      elbowAngle: 0.55,
      wristAngle: -0.1,
      mudra: 'welcoming',
    },
    rightArm: {
      shoulderAngle: -0.32,
      elbowAngle: 0.65,
      wristAngle: 0.1,
      mudra: 'open_reach',
    },
    showFloorShadow: true,
  });

  // 5. Young Prince Nakula (right, scale 0.96) eagerly moving toward the water with golden pitcher
  const nakulaWalk = progress * 1.6;
  const nakulaX = lerp(780, 850, progress);
  drawHeroicPandavaBrother(ctx, nakulaX, groundY - 325, 0.96, 'nakula', localTime, 'carrying_pot', nakulaWalk);

  ctx.restore();
}

// ============================================================================
// SCENE 2: YUDHISHTHIRA DISCOVERS HIS MOTIONLESS BROTHERS
// Beat 2: उनके चारों भाई सरोवर के पास निश्चेष्ट पड़े थे। (4.32s - 7.92s, Frames 130-238)
// Camera: Dramatic Ground-Level Emotional Two-Shot — Yudhishthira cradling Nakula
// ============================================================================
export function renderMahabharataScene2_FallenBrothers(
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
  // Cinematic medium shot pushed into the shoreline
  ctx.translate(width * 0.5, height * 0.68);
  ctx.scale(1.18, 1.18);
  ctx.translate(-width * 0.5, -height * 0.68);

  drawDwaitaForestLake(ctx, width, height, localTime);

  const groundY = 1460;

  // Background: Mighty Bhima & Arjuna resting peacefully in distance under ancient trees
  drawRecliningPandava(ctx, 160, groundY - 60, 0.65, 'bhima');
  drawRecliningPandava(ctx, 310, groundY - 45, 0.60, 'arjuna');

  // Foreground: Prince Nakula resting peacefully along the water's edge
  drawRecliningPandava(ctx, 420, groundY + 20, 1.0, 'nakula');

  // Yudhishthira kneeling right beside Nakula in profound brotherly sorrow
  const griefProg = easeInOutCubic(clamp(progress / 0.7, 0, 1));
  renderYudhishthiraPremium(ctx, {
    x: 740,
    y: groundY + 15,
    scale: 1.06,
    headPan: -0.35,
    headTilt: lerp(0.08, 0.24, griefProg),
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: -0.55,
    gazeY: 0.65,
    browRaise: -0.32,
    breath: breath,
    speechGesture: 0.0,
    leftArm: {
      shoulderAngle: 0.45,
      elbowAngle: 0.88,
      wristAngle: -0.15,
      mudra: 'thoughtful_chin_touch',
    },
    rightArm: {
      shoulderAngle: -0.38,
      elbowAngle: 0.75,
      wristAngle: 0.15,
      mudra: 'open_reach', // Hand gently hovering over brother's shoulder
    },
    shawlSway: Math.sin(localTime * 2.0) * 0.05,
    sashSway: Math.sin(localTime * 2.0) * 0.05,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 3: THE RADIANT YAKSHA PRESENTS THE TRIAL & QUESTION
// Beat 3: यक्ष ने कहा, एक भाई का जीवन चुनो। सबको लगा, युधिष्ठिर भीम या अर्जुन को चुनेंगे।
// (7.92s - 15.28s, Frames 238-458)
// Camera: Dramatic Confrontation Two-Shot — Towering Luminous Yaksha & Resolute King
// ============================================================================
export function renderMahabharataScene3_YakshaTrial(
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
  ctx.translate(width * 0.5, height * 0.62);
  ctx.scale(1.12, 1.12);
  ctx.translate(-width * 0.5, -height * 0.62);

  drawDwaitaForestLake(ctx, width, height, localTime);

  const groundY = 1460;

  // Luminous water glow beneath the celestial deity
  const glowGrad = ctx.createRadialGradient(820, 1050, 30, 820, 1050, 320);
  glowGrad.addColorStop(0, 'rgba(163, 228, 215, 0.45)');
  glowGrad.addColorStop(0.5, 'rgba(46, 204, 113, 0.18)');
  glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(400, 700, 680, 700);

  // Towering Celestial Yaksha (Lord Dharma) hovering majestically on the right
  const yakshaHoverY = 1200 + Math.sin(localTime * 2.0) * 16;
  const yakshaPulse = 0.90 + Math.sin(localTime * 3.5) * 0.22;

  drawYaksha(ctx, {
    x: 820,
    y: yakshaHoverY,
    scale: 1.45,
    glowProgress: yakshaPulse,
    pulseTime: localTime,
  });

  // Background: Mighty Bhima & Noble Arjuna standing in heroic warrior apparitions
  // (Directly visualizing: "Everyone thought Yudhishthira would choose Bhima or Arjuna")
  ctx.save();
  ctx.globalAlpha = 0.88;
  drawHeroicPandavaBrother(ctx, 120, groundY - 325, 1.0, 'bhima', localTime, 'holding_mace');
  drawHeroicPandavaBrother(ctx, 220, groundY - 325, 0.96, 'arjuna', localTime + 0.3, 'holding_bow');
  ctx.restore();

  // Reclining Nakula & Sahadeva visible in mid-ground along shore
  drawRecliningPandava(ctx, 420, groundY + 20, 0.95, 'nakula');
  drawRecliningPandava(ctx, 520, groundY + 30, 0.90, 'sahadeva');

  // King Yudhishthira standing tall and resolute in the center-left, facing the deity
  const tTrial = easeInOutCubic(clamp(progress / 0.4, 0, 1));
  renderYudhishthiraPremium(ctx, {
    x: 340,
    y: groundY,
    scale: 1.10,
    headPan: 0.35,
    headTilt: -0.04,
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: 0.45,
    gazeY: -0.20, // Looking directly at the celestial deity
    browRaise: lerp(0.0, 0.22, tTrial),
    breath: breath,
    leftArm: {
      shoulderAngle: 0.28,
      elbowAngle: 0.75,
      wristAngle: -0.15,
      mudra: 'thoughtful_chin_touch', // Deep philosophical contemplation
    },
    rightArm: {
      shoulderAngle: -0.32,
      elbowAngle: 0.65,
      wristAngle: 0.1,
      mudra: 'abhaya',
    },
    shawlSway: Math.sin(localTime * 2.2) * 0.08,
    sashSway: Math.sin(localTime * 2.2) * 0.08,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 4: YUDHISHTHIRA SURPRISES THE YAKSHA BY CHOOSING NAKULA
// Beat 4: लेकिन उन्होंने कहा, नकुल। क्यों? (15.28s - 18.16s, Frames 458-545)
// Camera: Focused Dramatic Close-up — Yudhishthira chooses Nakula with hand on heart
// Dynamic two-shot: Yudhishthira kneeling beside Nakula, declaring choice to Yaksha
// ============================================================================
export function renderMahabharataScene4_NakulaChosen(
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
  // Tight dramatic cinematic focus on the principled choice
  ctx.translate(width * 0.5, height * 0.58);
  ctx.scale(1.35, 1.35);
  ctx.translate(-width * 0.5, -height * 0.58);

  drawDwaitaForestLake(ctx, width, height, localTime);

  // Focus vignette
  const vig = ctx.createRadialGradient(width * 0.5, height * 0.5, 250, width * 0.5, height * 0.5, 800);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(5, 20, 15, 0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  const groundY = 1460;

  // Luminous Yaksha watching in astonishment on the left
  drawYaksha(ctx, {
    x: 260,
    y: 1140 + Math.sin(localTime * 2.2) * 12,
    scale: 1.40,
    glowProgress: 1.0,
    pulseTime: localTime,
  });

  // Nakula resting peacefully in foreground under divine golden spotlight
  ctx.save();
  const spotlightGrad = ctx.createRadialGradient(520, groundY - 10, 20, 520, groundY - 10, 280);
  spotlightGrad.addColorStop(0, 'rgba(255, 235, 160, 0.42)');
  spotlightGrad.addColorStop(1, 'rgba(255, 235, 160, 0)');
  ctx.fillStyle = spotlightGrad;
  ctx.beginPath();
  ctx.arc(520, groundY - 10, 280, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawRecliningPandava(ctx, 460, groundY + 15, 1.25, 'nakula');

  // Yudhishthira kneeling beside Nakula on the right, pointing lovingly to Nakula
  const tDeclare = easeInOutCubic(clamp(progress / 0.5, 0, 1));
  renderYudhishthiraPremium(ctx, {
    x: 680,
    y: groundY - 5,
    scale: 1.22,
    headPan: -0.32, // Looking toward Yaksha on the left
    headTilt: 0.06,
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: -0.45,
    gazeY: -0.15, // Looking up at Yaksha declaring "Nakula"
    browRaise: 0.18,
    breath: breath,
    speechGesture: Math.abs(Math.sin(localTime * 7.0)) * 0.6,
    leftArm: {
      shoulderAngle: lerp(0.25, 0.45, tDeclare),
      elbowAngle: lerp(0.5, 0.95, tDeclare),
      wristAngle: -0.15,
      mudra: 'thoughtful_chin_touch', // Hand over heart
    },
    rightArm: {
      shoulderAngle: lerp(-0.2, -0.45, tDeclare),
      elbowAngle: lerp(0.3, 0.70, tDeclare),
      wristAngle: 0.15,
      mudra: 'open_reach', // Pointing down to beloved Nakula
    },
    shawlSway: Math.sin(localTime * 2.2) * 0.06,
    sashSway: Math.sin(localTime * 2.2) * 0.06,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 5: TWO MOTHERS' JUSTICE — BALANCED DHARMIC EXPLANATION
// Beat 5: युधिष्ठिर बोले, माता कुंती का एक पुत्र मैं जीवित हूँ... (18.16s - 25.28s, Frames 545-758)
// Camera: Balanced Dharmic Staging, Celestial Scales of Dharma & Yaksha Listening
// Centered royal composition with radiant golden symmetry
// ============================================================================
export function renderMahabharataScene5_TwoMothersJustice(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;
  const breath = Math.sin(localTime * 2.4) * 0.5 + 0.5;

  ctx.save();
  ctx.translate(width * 0.5, height * 0.64);
  ctx.scale(1.10, 1.10);
  ctx.translate(-width * 0.5, -height * 0.64);

  drawDwaitaForestLake(ctx, width, height, localTime);

  const groundY = 1460;

  // Luminous Yaksha listening in divine reverence on the right
  drawYaksha(ctx, {
    x: 820,
    y: 1180 + Math.sin(localTime * 2.2) * 14,
    scale: 1.45,
    glowProgress: 1.0,
    pulseTime: localTime,
  });

  // Nakula resting on the shoreline in front under golden aura
  drawRecliningPandava(ctx, 360, groundY + 16, 1.0, 'nakula');

  // Celestial Glowing Scales of Dharma (symbolizing Kunti & Madri in perfect balance)
  drawDharmaScales(ctx, width * 0.5, 480, 1.10, localTime);

  // Dynamic acting: Left hand honoring Kunti, Right hand honoring Madri / Nakula
  const tKunti = easeInOutCubic(clamp(progress / 0.45, 0, 1));
  const tMadri = easeInOutCubic(clamp((progress - 0.35) / 0.5, 0, 1));
  const speechPhoneme = Math.abs(Math.sin(localTime * 8.0)) * 0.75 * (progress < 0.92 ? 1 : 0);

  renderYudhishthiraPremium(ctx, {
    x: 500, // Centered Dharmic Majesty
    y: groundY,
    scale: 1.12,
    headPan: lerp(0.0, 0.22, tMadri),
    headTilt: 0.02,
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: lerp(0.0, 0.35, tMadri),
    gazeY: 0.05,
    browRaise: 0.15,
    breath: breath,
    speechGesture: speechPhoneme,
    leftArm: {
      shoulderAngle: lerp(0.2, 0.42, tKunti),
      elbowAngle: lerp(0.4, 0.92, tKunti),
      wristAngle: -0.15,
      mudra: 'thoughtful_chin_touch', // Honoring Mother Kunti
    },
    rightArm: {
      shoulderAngle: lerp(-0.15, -0.48, tMadri),
      elbowAngle: lerp(0.3, 0.72, tMadri),
      wristAngle: 0.15,
      mudra: tMadri > 0.4 ? 'open_reach' : 'relaxed', // Honoring Mother Madri
    },
    shawlSway: Math.sin(localTime * 2.4) * 0.08,
    sashSway: Math.sin(localTime * 2.4) * 0.08,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 6: THE BROTHERS RECOVER AND REUNITE — ALL FIVE PANDAVAS RESTORED!
// Beat 6: यक्ष उनके न्याय से प्रसन्न हुआ और सभी भाइयों को जीवन मिला...
// (25.28s - 35.04s, Frames 758-1051)
// Camera: Joyous Warm Golden Canopy — ALL FIVE BROTHERS STANDING RESTORED!
// Multi-character Epic Group: Bhima, Arjuna, Yudhishthira, Nakula, and Sahadeva!
// ============================================================================
export function renderMahabharataScene6_BrothersRevived(
  ctx: CanvasRenderingContext2D,
  localTime: number,
  localFrame: number,
  totalFrames: number,
  scene: SceneSpec,
  width: number,
  height: number
): void {
  const progress = totalFrames > 1 ? localFrame / (totalFrames - 1) : 0;
  const breath = Math.sin(localTime * 2.4) * 0.5 + 0.5;

  ctx.save();

  // 1. Forest lake bathed in radiant divine golden sunlight
  drawDwaitaForestLake(ctx, width, height, localTime);

  // Golden divine blessing wash from the heavens
  const sunGrad = ctx.createRadialGradient(width * 0.5, 260, 50, width * 0.5, 260, 950);
  sunGrad.addColorStop(0, 'rgba(255, 235, 170, 0.45)');
  sunGrad.addColorStop(0.6, 'rgba(255, 205, 110, 0.22)');
  sunGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, width, height);

  const groundY = 1460;
  const restoreProg = easeOutCubic(clamp(progress / 0.5, 0, 1));

  // 2. Mighty Bhima (left, scale 1.05) standing tall, golden mace held high in celebration!
  drawHeroicPandavaBrother(ctx, 140, groundY - 325, 1.04, 'bhima', localTime, 'celebrating');

  // 3. Noble Arjuna (mid-left, scale 1.0) standing proud with Gandiva bow
  drawHeroicPandavaBrother(ctx, 310, groundY - 325, 0.98, 'arjuna', localTime + 0.3, 'holding_bow');

  // 4. King Yudhishthira in center smiling with relief, arms outstretched in blessing & welcoming!
  renderYudhishthiraPremium(ctx, {
    x: 520,
    y: groundY,
    scale: 1.05,
    headPan: 0.0,
    headTilt: -0.02,
    smile: lerp(0.2, 0.75, restoreProg),
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: 0.0,
    gazeY: 0.0,
    browRaise: 0.22,
    breath: breath,
    leftArm: {
      shoulderAngle: lerp(0.35, 0.22, restoreProg),
      elbowAngle: lerp(0.7, 0.38, restoreProg),
      wristAngle: -0.05,
      mudra: 'abhaya',
    },
    rightArm: {
      shoulderAngle: lerp(-0.35, -0.22, restoreProg),
      elbowAngle: lerp(0.6, 0.38, restoreProg),
      wristAngle: 0.05,
      mudra: 'welcoming',
    },
    shawlSway: Math.sin(localTime * 2.0) * 0.08,
    sashSway: Math.sin(localTime * 2.0) * 0.08,
    showFloorShadow: true,
  });

  // 5. Revived Prince Nakula (right) standing close to Yudhishthira in heartfelt gratitude
  drawHeroicPandavaBrother(ctx, 720, groundY - 325, 0.96, 'nakula', localTime + 0.5, 'embracing');

  // 6. Younger Twin Sahadeva (far right) standing with folded hands in reverence
  drawHeroicPandavaBrother(ctx, 890, groundY - 325, 0.94, 'sahadeva', localTime + 0.8, 'namaskar');

  // Falling celestial golden lotus petals showering down
  ctx.save();
  const petalCount = 24;
  for (let p = 0; p < petalCount; p++) {
    const pSpeed = 1.2 + (p % 5) * 0.3;
    const px = ((p * 45 + localTime * 60 * pSpeed) % (width + 100)) - 50;
    const py = ((p * 85 + localTime * 110 * pSpeed) % (height * 0.85)) + 100;
    const pRot = (p + localTime * 2.0) * 0.5;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(pRot);
    ctx.fillStyle = (p % 2 === 0) ? 'rgba(255, 215, 0, 0.75)' : 'rgba(255, 182, 193, 0.65)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  ctx.restore();
}

// ============================================================================
// AUTHORITATIVE MULTI-CHARACTER PANDAVA HEROIC ILLUSTRATION RIGS
// Proportions match Shri Krishna benchmark: height ~820-880px, 1:7.5 scale.
// Zero 200px dwarf figures!
// ============================================================================

export type PandavaRole = 'bhima' | 'arjuna' | 'nakula' | 'sahadeva';

/**
 * Renders a full heroic Pandava brother matching Krishna's 1:7.5 anatomical proportion
 */
export function drawHeroicPandavaBrother(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  role: PandavaRole,
  time: number,
  pose: 'holding_mace' | 'holding_bow' | 'carrying_pot' | 'celebrating' | 'embracing' | 'namaskar',
  walkProgress: number = 0.0
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const breath = Math.sin(time * 2.2) * 0.5 + 0.5;
  const walkBob = Math.sin(walkProgress * Math.PI * 2) * 5;

  // Coordinate landmarks matching Krishna rig
  const headCenterY = -480 + walkBob;
  const torsoBaseY = -395 + walkBob;
  const hipY = -145;
  const ankleY = 325;

  // Contact Shadow
  drawGroundContactShadow(ctx, 0, ankleY + 22, 110, 24, 0.45);

  // Palettes per Pandava
  let skinToneHighlight = '#FDEBD0';
  let skinToneBase = '#D35400';
  let dhotiTop = '#F4D03F';
  let dhotiBottom = '#7D6608';
  let sashColor = '#C0392B';
  let shoulderW = 96;

  if (role === 'bhima') {
    skinToneHighlight = '#FAD7A0';
    skinToneBase = '#BA4A00'; // Sun-bronzed mighty warrior
    dhotiTop = '#F5B041';
    dhotiBottom = '#78281F'; // Royal saffron & crimson
    sashColor = '#922B21';
    shoulderW = 108; // Muscular broad chest
  } else if (role === 'arjuna') {
    skinToneHighlight = '#FCF3CF';
    skinToneBase = '#CA6F1E'; // Noble golden olive
    dhotiTop = '#FFFFFF';
    dhotiBottom = '#7B7D7D'; // Pure white silk
    sashColor = '#27AE60'; // Emerald green archer sash
    shoulderW = 98;
  } else if (role === 'nakula') {
    skinToneHighlight = '#FEF9E7';
    skinToneBase = '#DC7633'; // Radiant handsome prince
    dhotiTop = '#F4D03F';
    dhotiBottom = '#B7950B'; // Golden silk
    sashColor = '#C0392B'; // Saffron crimson
    shoulderW = 90;
  } else {
    // Sahadeva
    skinToneHighlight = '#FDEBD0';
    skinToneBase = '#D35400';
    dhotiTop = '#E59866';
    dhotiBottom = '#6E2C00';
    sashColor = '#F39C12';
    shoulderW = 88;
  }

  // 1. Lower Limbs emerging below dhoti cuffs
  const drawPandavaFoot = (fx: number, fy: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(fx, fy);
    const dir = isRight ? 1 : -1;
    const footW = 52;
    const footH = 22;

    const footGrad = ctx.createLinearGradient(0, 0, 0, footH);
    footGrad.addColorStop(0.0, skinToneHighlight);
    footGrad.addColorStop(1.0, skinToneBase);

    ctx.beginPath();
    ctx.moveTo(-12 * dir, -4);
    ctx.bezierCurveTo(-18 * dir, 6, -15 * dir, footH, -4 * dir, footH);
    ctx.lineTo(footW * dir - 10 * dir, footH);
    ctx.bezierCurveTo(footW * dir, footH, footW * dir + 4 * dir, footH - 4, footW * dir, footH - 8);
    ctx.bezierCurveTo(footW * dir - 4 * dir, footH - 14, footW * dir - 18 * dir, -2, 4 * dir, -4);
    ctx.closePath();
    ctx.fillStyle = footGrad;
    ctx.fill();
    ctx.strokeStyle = '#381B05';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Golden Anklet (Nupura)
    ctx.beginPath();
    ctx.rect(-14 * dir, -8, 22 * dir, 5);
    ctx.fillStyle = '#F1C40F';
    ctx.fill();
    ctx.strokeStyle = '#B7950B';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
  };

  drawPandavaFoot(-36, ankleY, false);
  drawPandavaFoot(36, ankleY, true);

  // 2. Royal Pleated Silk Dhoti
  ctx.save();
  ctx.translate(0, hipY);

  const hipW = 74;
  const dhotiH = 460;

  const drawLegDhoti = (isRight: boolean) => {
    ctx.save();
    const dir = isRight ? 1 : -1;
    const legGrad = ctx.createLinearGradient(dir * 10, 0, dir * (hipW + 10), dhotiH);
    legGrad.addColorStop(0.0, dhotiTop);
    legGrad.addColorStop(1.0, dhotiBottom);

    ctx.beginPath();
    ctx.moveTo(0, 30);
    ctx.bezierCurveTo(dir * (hipW + 8), 50, dir * (hipW + 4), 180, dir * (hipW - 10), 320);
    ctx.bezierCurveTo(dir * (hipW - 14), 410, dir * 48, dhotiH - 10, dir * 34, dhotiH);
    ctx.bezierCurveTo(dir * 18, dhotiH - 12, dir * 6, 250, 0, 30);
    ctx.closePath();
    ctx.fillStyle = legGrad;
    ctx.fill();
    ctx.strokeStyle = '#511E02';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Silk Creases
    for (let f = 1; f <= 3; f++) {
      const fy = 60 + f * 70;
      ctx.beginPath();
      ctx.moveTo(dir * 8, fy - 20);
      ctx.quadraticCurveTo(dir * (hipW * 0.5), fy + 15, dir * (hipW - 8), fy - 5);
      ctx.strokeStyle = 'rgba(255, 235, 170, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Gold zari cuff
    ctx.beginPath();
    ctx.rect(dir * 16, dhotiH - 10, dir * 18, 10);
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
  };

  drawLegDhoti(false);
  drawLegDhoti(true);

  // Central cascading pleats
  for (let i = 0; i < 5; i++) {
    const px = (i - 2) * 8.0;
    const pyStart = 15;
    const pyEnd = dhotiH - 30 + i * 4;
    const pleatGrad = ctx.createLinearGradient(px, pyStart, px, pyEnd);
    pleatGrad.addColorStop(0.0, dhotiTop);
    pleatGrad.addColorStop(1.0, dhotiBottom);

    ctx.beginPath();
    ctx.moveTo(px - 10, pyStart);
    ctx.bezierCurveTo(px - 14, pyStart + 120, px - 12, pyEnd - 40, px - 10, pyEnd);
    ctx.lineTo(px + 10, pyEnd);
    ctx.bezierCurveTo(px + 12, pyEnd - 40, px + 14, pyStart + 120, px + 10, pyStart);
    ctx.closePath();
    ctx.fillStyle = pleatGrad;
    ctx.fill();
    ctx.strokeStyle = '#511E02';
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  // Royal Golden Belt (Kamarbandh)
  ctx.beginPath();
  ctx.rect(-hipW * 1.05, -6, hipW * 2.1, 15);
  ctx.fillStyle = '#F1C40F';
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore(); // Dhoti

  // 3. Heroic Muscular Torso
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const chestW = shoulderW * 0.86 + breath * 3;
  const waistW = 58;
  const torsoH = 250;

  const torsoGrad = ctx.createLinearGradient(0, 0, 0, torsoH);
  torsoGrad.addColorStop(0.0, skinToneHighlight);
  torsoGrad.addColorStop(0.6, skinToneBase);
  torsoGrad.addColorStop(1.0, '#5D2E0B');

  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.bezierCurveTo(-30, 12, -shoulderW * 0.65, 4, -shoulderW, 10);
  ctx.bezierCurveTo(-shoulderW - 12, 20, -shoulderW - 10, 50, -chestW - 4, 75);
  ctx.bezierCurveTo(-chestW + 2, 115, -waistW - 6, 165, -waistW, 205);
  ctx.bezierCurveTo(-waistW - 4, 225, -hipW - 2, 240, -hipW, torsoH);
  ctx.lineTo(hipW, torsoH);
  ctx.bezierCurveTo(hipW + 2, 240, waistW + 4, 225, waistW, 205);
  ctx.bezierCurveTo(waistW + 6, 165, chestW - 2, 115, chestW + 4, 75);
  ctx.bezierCurveTo(shoulderW + 10, 50, shoulderW + 12, 20, shoulderW, 10);
  ctx.bezierCurveTo(shoulderW * 0.65, 4, 30, 12, 0, 12);
  ctx.closePath();
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Clavicles & Pectorals
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.7, 18);
  ctx.bezierCurveTo(-35, 25, -12, 28, 0, 30);
  ctx.bezierCurveTo(12, 28, 35, 25, shoulderW * 0.7, 18);
  ctx.strokeStyle = `${skinToneHighlight}DD`;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Royal Golden Sash across chest (Uttariya)
  ctx.beginPath();
  ctx.moveTo(-shoulderW * 0.75, 12);
  ctx.quadraticCurveTo(0, 100, waistW * 0.75, torsoH - 10);
  ctx.strokeStyle = sashColor;
  ctx.lineWidth = 14.0;
  ctx.stroke();
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Golden Necklace (Kantha)
  ctx.beginPath();
  ctx.arc(0, 20, 36, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.restore(); // Torso

  // 4. Smooth Neck
  ctx.save();
  ctx.translate(0, headCenterY);

  const neckW = 24;
  const neckGrad = ctx.createLinearGradient(0, 20, 0, 96);
  neckGrad.addColorStop(0.0, skinToneHighlight);
  neckGrad.addColorStop(1.0, skinToneBase);

  ctx.beginPath();
  ctx.moveTo(-neckW, 16);
  ctx.bezierCurveTo(-neckW - 3, 45, -neckW - 8, 75, -neckW - 12, 96);
  ctx.lineTo(neckW + 12, 96);
  ctx.bezierCurveTo(neckW + 8, 75, neckW + 3, 45, neckW, 16);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 5. Heroic Head & Royal Mukuta
  const headW = 54;
  const browY = -28;
  const chinY = 46;

  // I. Back Hair Volume (Dense dark hair volume behind cranium & royal crown)
  const hairGrad = ctx.createRadialGradient(0, -32, 12, 0, -32, 60);
  hairGrad.addColorStop(0.0, '#271408');
  hairGrad.addColorStop(0.5, '#150A04');
  hairGrad.addColorStop(1.0, '#090401');

  ctx.beginPath();
  ctx.ellipse(0, -30, headW * 0.95, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairGrad;
  ctx.fill();

  // Cascading shoulder locks on both sides
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * (headW * 0.75), 14);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 14, 25, dir * 18, 55, dir * 6, 75);
    ctx.bezierCurveTo(dir * 2, 78, 0, 72, -dir * 2, 65);
    ctx.bezierCurveTo(dir * 6, 45, dir * 4, 20, 0, 0);
    ctx.closePath();
    ctx.fillStyle = '#120803';
    ctx.fill();
    ctx.restore();
  }

  // II. Face Contour
  const faceGrad = ctx.createRadialGradient(0, -4, 10, 0, 10, 75);
  faceGrad.addColorStop(0.0, skinToneHighlight);
  faceGrad.addColorStop(0.7, skinToneBase);
  faceGrad.addColorStop(1.0, '#6E2C00');

  ctx.beginPath();
  ctx.moveTo(-headW * 0.8, browY - 26);
  ctx.bezierCurveTo(-headW * 0.5, browY - 38, headW * 0.5, browY - 38, headW * 0.8, browY - 26);
  ctx.bezierCurveTo(headW + 4, browY - 5, headW * 0.9, 10, headW * 0.88, 26);
  ctx.bezierCurveTo(headW * 0.7, 42, 20, chinY, 0, chinY);
  ctx.bezierCurveTo(-20, chinY, -headW * 0.7, 42, -headW * 0.88, 26);
  ctx.bezierCurveTo(-headW * 0.9, 10, -headW - 4, browY - 5, -headW * 0.8, browY - 26);
  ctx.closePath();
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Temple curls framing face
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * (headW * 0.82), browY - 8);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 4, 14, dir * 2, 28, -dir * 5, 38);
    ctx.strokeStyle = '#180C04';
    ctx.lineWidth = 2.0;
    ctx.stroke();
    ctx.restore();
  }

  // Eyebrows
  drawTaperedStroke(ctx, { x: -32, y: browY + 1 }, { x: -20, y: browY - 5 }, { x: -10, y: browY - 4 }, { x: -3, y: browY }, 1.2, 2.8, '#211206');
  drawTaperedStroke(ctx, { x: 3, y: browY }, { x: 10, y: browY - 4 }, { x: 20, y: browY - 5 }, { x: 32, y: browY + 1 }, 2.8, 1.2, '#211206');

  // Classical Kamal Nayan Lotus Eyes (Krishna benchmark: width 17, height 10.0)
  drawDetailedEye(ctx, -18, -12, {
    isRight: false,
    eyeWidth: 17,
    eyeHeight: 10.0,
    eyeColor: 'lotus_brown',
  });
  drawDetailedEye(ctx, 18, -12, {
    isRight: true,
    eyeWidth: 17,
    eyeHeight: 10.0,
    eyeColor: 'lotus_brown',
  });

  // Sculpted Classical Aquiline Nose
  drawSculptedNose(ctx, 0, browY + 6, 14, {
    pan: 0,
    skin: {
      highlight: skinToneHighlight,
      midtone: skinToneHighlight,
      base: skinToneBase,
      shadow: '#935116',
      deepShadow: '#5D2E0B',
      inkOutline: '#381B05',
    },
    width: 14,
  });

  // Sculpted Expressive Lips
  drawSculptedMouth(ctx, 0, 32, {
    smile: pose === 'celebrating' ? 0.45 : (pose === 'embracing' ? 0.35 : 0.2),
    width: 16,
    pan: 0,
    lipPalette: {
      upperTop: '#BA4A00',
      upperBottom: '#78281F',
      lowerTop: '#E59866',
      lowerBottom: '#935116',
    },
  });

  // Royal Golden Tiered Mukuta Crown (Classical Epic Indian Crown)
  const crownH = role === 'bhima' ? 76 : (role === 'arjuna' ? 72 : 62);
  const crownGrad = ctx.createLinearGradient(0, browY - 14 - crownH, 0, browY - 14);
  crownGrad.addColorStop(0.0, '#FFF59D');
  crownGrad.addColorStop(0.4, '#F1C40F');
  crownGrad.addColorStop(0.8, '#D4AC0D');
  crownGrad.addColorStop(1.0, '#9A7D0A');

  ctx.beginPath();
  ctx.moveTo(-headW * 0.88, browY - 14);
  ctx.bezierCurveTo(-headW * 0.95, browY - 36, -headW * 0.55, browY - 48, -headW * 0.45, browY - 42);
  ctx.lineTo(0, browY - 14 - crownH); // Majestic central peak
  ctx.lineTo(headW * 0.45, browY - 42);
  ctx.bezierCurveTo(headW * 0.55, browY - 48, headW * 0.95, browY - 36, headW * 0.88, browY - 14);
  ctx.quadraticCurveTo(0, browY - 18, -headW * 0.88, browY - 14);
  ctx.closePath();
  ctx.fillStyle = crownGrad;
  ctx.fill();
  ctx.strokeStyle = '#7D6608';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Tiered filigree band
  ctx.beginPath();
  ctx.moveTo(-headW * 0.84, browY - 22);
  ctx.quadraticCurveTo(0, browY - 26, headW * 0.84, browY - 22);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Royal Gem Cabochon at crown center
  ctx.beginPath();
  ctx.arc(0, browY - 38, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = role === 'arjuna' ? '#27AE60' : (role === 'bhima' ? '#C0392B' : '#3498DB');
  ctx.fill();
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  // Specular gleam on gem
  ctx.beginPath();
  ctx.arc(-1.5, browY - 39.5, 1.5, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  ctx.restore(); // Head

  // 6. Arms & Props per Role and Pose
  const armShoulderW = shoulderW;
  const armShoulderY = torsoBaseY + 12;

  if (role === 'bhima') {
    // Bhima holding his iconic golden Gada mace over shoulder
    drawHeroicArm(ctx, -armShoulderW, armShoulderY, 0.45, 0.85, skinToneBase);
    drawHeroicArm(ctx, armShoulderW, armShoulderY, -0.65, 0.95, skinToneBase);

    // Kaumodaki Golden Mace
    ctx.save();
    ctx.translate(armShoulderW + 25, armShoulderY - 40);
    ctx.rotate(0.35);
    // Shaft
    ctx.fillStyle = '#B7950B';
    ctx.fillRect(-6, -180, 12, 280);
    // Fluted Mace Head
    const maceGrad = ctx.createLinearGradient(-35, -240, 35, -180);
    maceGrad.addColorStop(0.0, '#FFF59D');
    maceGrad.addColorStop(0.5, '#F1C40F');
    maceGrad.addColorStop(1.0, '#B7950B');
    ctx.beginPath();
    ctx.ellipse(0, -210, 36, 48, 0, 0, Math.PI * 2);
    ctx.fillStyle = maceGrad;
    ctx.fill();
    ctx.strokeStyle = '#7D6608';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Ruby finial
    ctx.beginPath();
    ctx.arc(0, -260, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#C0392B';
    ctx.fill();
    ctx.restore();
  } else if (role === 'arjuna') {
    // Arjuna holding Gandiva bow
    drawHeroicArm(ctx, -armShoulderW, armShoulderY, 0.25, 0.45, skinToneBase);
    drawHeroicArm(ctx, armShoulderW, armShoulderY, -0.25, 0.45, skinToneBase);

    // Gandiva Bow
    ctx.save();
    ctx.translate(-armShoulderW - 20, armShoulderY);
    ctx.beginPath();
    ctx.moveTo(15, -220);
    ctx.bezierCurveTo(-55, -80, -55, 120, 15, 240);
    ctx.strokeStyle = '#D4AC0D';
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.strokeStyle = '#7D6608';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // Bowstring
    ctx.beginPath();
    ctx.moveTo(15, -220);
    ctx.lineTo(15, 240);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  } else if (role === 'nakula') {
    if (pose === 'carrying_pot') {
      // Holding golden water pitcher in both hands
      drawHeroicArm(ctx, -armShoulderW, armShoulderY, 0.35, 0.75, skinToneBase);
      drawHeroicArm(ctx, armShoulderW, armShoulderY, -0.35, 0.75, skinToneBase);

      // Golden Kamandalu (Water Pitcher)
      ctx.save();
      ctx.translate(0, armShoulderY + 120);
      const potGrad = ctx.createLinearGradient(-25, 0, 25, 50);
      potGrad.addColorStop(0.0, '#F9E79F');
      potGrad.addColorStop(0.5, '#F39C12');
      potGrad.addColorStop(1.0, '#B7950B');
      ctx.beginPath();
      ctx.ellipse(0, 25, 24, 28, 0, 0, Math.PI * 2);
      ctx.fillStyle = potGrad;
      ctx.fill();
      ctx.strokeStyle = '#7D6608';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Handle
      ctx.beginPath();
      ctx.arc(0, 0, 16, Math.PI, 0);
      ctx.strokeStyle = '#F39C12';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.restore();
    } else {
      // Embracing Yudhishthira
      drawHeroicArm(ctx, -armShoulderW, armShoulderY, 0.55, 0.75, skinToneBase);
      drawHeroicArm(ctx, armShoulderW, armShoulderY, -0.25, 0.45, skinToneBase);
    }
  } else {
    // Sahadeva: Namaskar
    drawHeroicArm(ctx, -armShoulderW, armShoulderY, 0.35, 0.85, skinToneBase);
    drawHeroicArm(ctx, armShoulderW, armShoulderY, -0.35, 0.85, skinToneBase);
  }

  ctx.restore();
}

/**
 * Clean articulated heroic arm helper
 */
function drawHeroicArm(
  ctx: CanvasRenderingContext2D,
  shoulderX: number,
  shoulderY: number,
  shoulderAngle: number,
  elbowAngle: number,
  skinColor: string
): void {
  ctx.save();
  ctx.translate(shoulderX, shoulderY);
  ctx.rotate(shoulderAngle);

  const upperLen = 160;
  const upperR = 20;

  // Upper arm
  ctx.beginPath();
  ctx.arc(0, 0, upperR, Math.PI, 0);
  ctx.bezierCurveTo(upperR * 1.1, upperLen * 0.4, upperR * 1.05, upperLen * 0.8, upperR * 0.8, upperLen);
  ctx.arc(0, upperLen, upperR * 0.8, 0, Math.PI);
  ctx.bezierCurveTo(-upperR * 1.05, upperLen * 0.8, -upperR * 1.1, upperLen * 0.4, -upperR, 0);
  ctx.closePath();
  ctx.fillStyle = skinColor;
  ctx.fill();

  // Natural muscular stroke (no circular cuts!)
  ctx.beginPath();
  ctx.moveTo(upperR, 0);
  ctx.bezierCurveTo(upperR * 1.1, upperLen * 0.4, upperR * 1.05, upperLen * 0.8, upperR * 0.8, upperLen);
  ctx.moveTo(-upperR, 0);
  ctx.bezierCurveTo(-upperR * 1.1, upperLen * 0.4, -upperR * 1.05, upperLen * 0.8, -upperR * 0.8, upperLen);
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Forearm
  ctx.translate(0, upperLen);
  ctx.rotate(elbowAngle);

  const foreLen = 145;
  const wristR = 15;

  ctx.beginPath();
  ctx.arc(0, 0, upperR * 0.78, Math.PI, 0);
  ctx.bezierCurveTo(wristR * 1.25, foreLen * 0.4, wristR * 1.15, foreLen * 0.8, wristR, foreLen);
  ctx.lineTo(-wristR, foreLen);
  ctx.bezierCurveTo(-wristR * 1.15, foreLen * 0.8, -upperR * 0.95, foreLen * 0.4, -upperR * 0.78, 0);
  ctx.closePath();
  ctx.fillStyle = skinColor;
  ctx.fill();

  // Outer & inner edge stroke only
  ctx.beginPath();
  ctx.moveTo(upperR * 0.78, 0);
  ctx.bezierCurveTo(wristR * 1.25, foreLen * 0.4, wristR * 1.15, foreLen * 0.8, wristR, foreLen);
  ctx.moveTo(-upperR * 0.78, 0);
  ctx.bezierCurveTo(-upperR * 0.95, foreLen * 0.4, -wristR * 1.15, foreLen * 0.8, -wristR, foreLen);
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle elbow crease
  ctx.beginPath();
  ctx.arc(0, 2, upperR * 0.5, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = 'rgba(56, 27, 5, 0.25)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Golden Bangle
  ctx.beginPath();
  ctx.rect(-wristR * 1.05, foreLen - 12, wristR * 2.1, 10);
  ctx.fillStyle = '#F1C40F';
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Articulated 5-finger Heroic Hand (Zero simple mittens!)
  const palmW = 20;
  const palmH = 24;
  ctx.save();
  ctx.translate(0, foreLen);

  // Palm
  ctx.beginPath();
  ctx.ellipse(0, palmH * 0.42, palmW * 0.55, palmH * 0.45, 0, 0, Math.PI * 2);
  ctx.fillStyle = skinColor;
  ctx.fill();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 4 Articulated Fingers
  for (let f = 0; f < 4; f++) {
    const fx = -6 + f * 4.0;
    const fLen = 20 - Math.abs(f - 1.5) * 3;
    ctx.beginPath();
    ctx.moveTo(fx, 6);
    ctx.lineTo(fx + 1, 6 + fLen);
    ctx.strokeStyle = skinColor;
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.strokeStyle = '#381B05';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Thumb
  ctx.beginPath();
  ctx.moveTo(-6, 6);
  ctx.lineTo(-12, 16);
  ctx.strokeStyle = skinColor;
  ctx.lineWidth = 3.8;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  ctx.restore();

  ctx.restore();
}

/**
 * Reclining Pandava brother lying gracefully on the mossy lakeside
 * Full princely scale (~600px long), anatomically sculpted resting prince!
 */
export function drawRecliningPandava(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  role: PandavaRole
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Soft moss contact shadow
  ctx.fillStyle = 'rgba(10, 25, 15, 0.65)';
  ctx.beginPath();
  ctx.ellipse(140, 20, 240, 45, 0, 0, Math.PI * 2);
  ctx.fill();

  let skinBase = '#D35400';
  let skinHighlight = '#FDEBD0';
  let dhotiColor = '#F4D03F';
  let dhotiDark = '#7D6608';
  if (role === 'bhima') {
    skinBase = '#BA4A00';
    skinHighlight = '#FAD7A0';
    dhotiColor = '#F5B041';
    dhotiDark = '#78281F';
  } else if (role === 'arjuna') {
    skinBase = '#CA6F1E';
    skinHighlight = '#FCF3CF';
    dhotiColor = '#FDFEFE';
    dhotiDark = '#7B7D7D';
  } else {
    skinBase = '#DC7633';
    skinHighlight = '#FEF9E7';
    dhotiColor = '#F4D03F';
    dhotiDark = '#B7950B';
  }

  // 1. Legs in pleated silk dhoti extending along the grassy bank
  ctx.save();
  const dhotiGrad = ctx.createLinearGradient(120, -30, 340, 20);
  dhotiGrad.addColorStop(0.0, dhotiColor);
  dhotiGrad.addColorStop(0.5, dhotiDark);
  dhotiGrad.addColorStop(1.0, '#3E1800');
  ctx.fillStyle = dhotiGrad;
  ctx.beginPath();
  ctx.moveTo(120, -25);
  ctx.bezierCurveTo(180, -35, 260, -25, 330, -5);
  ctx.bezierCurveTo(345, 8, 335, 20, 315, 22);
  ctx.bezierCurveTo(240, 24, 160, 20, 110, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#511E02';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Silk pleat folds along reclining legs
  for (let f = 0; f < 4; f++) {
    const fx = 160 + f * 42;
    ctx.beginPath();
    ctx.moveTo(fx, -22);
    ctx.quadraticCurveTo(fx + 15, -2, fx + 5, 18);
    ctx.strokeStyle = 'rgba(255, 235, 170, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Feet with golden anklet
  ctx.beginPath();
  ctx.ellipse(335, 5, 22, 10, 0.2, 0, Math.PI * 2);
  ctx.fillStyle = skinBase;
  ctx.fill();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();
  ctx.restore();

  // 2. Sculpted Reclining Torso
  const torsoGrad = ctx.createLinearGradient(0, -45, 150, 15);
  torsoGrad.addColorStop(0.0, skinHighlight);
  torsoGrad.addColorStop(0.65, skinBase);
  torsoGrad.addColorStop(1.0, '#5D2E0B');
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.moveTo(35, -42);
  ctx.bezierCurveTo(80, -48, 120, -38, 140, -18);
  ctx.bezierCurveTo(145, 10, 110, 18, 60, 15);
  ctx.bezierCurveTo(25, 12, 10, -5, 18, -32);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Golden Kantha & Janeu across chest
  ctx.beginPath();
  ctx.arc(45, -25, 26, 0.3, Math.PI - 0.2);
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // 3. Relaxed Arm resting gently across grass
  ctx.beginPath();
  ctx.moveTo(65, -15);
  ctx.bezierCurveTo(75, 5, 80, 22, 95, 25);
  ctx.strokeStyle = skinBase;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Golden wristlet
  ctx.beginPath();
  ctx.rect(86, 18, 8, 10);
  ctx.fillStyle = '#F1C40F';
  ctx.fill();

  // Relaxed hand fingers touching the moss
  ctx.beginPath();
  ctx.ellipse(98, 26, 10, 6, 0.1, 0, Math.PI * 2);
  ctx.fillStyle = skinBase;
  ctx.fill();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 4. Noble Head resting peacefully on the moss bank
  const headGrad = ctx.createRadialGradient(-5, -34, 10, -5, -34, 45);
  headGrad.addColorStop(0.0, skinHighlight);
  headGrad.addColorStop(0.7, skinBase);
  headGrad.addColorStop(1.0, '#5D2E0B');
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(-5, -34, 34, 26, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Peaceful closed lotus eye (Kamal Nayan curve)
  ctx.beginPath();
  ctx.moveTo(-16, -34);
  ctx.bezierCurveTo(-10, -30, 0, -30, 6, -35);
  ctx.strokeStyle = '#211206';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Gentle curved eyebrow
  ctx.beginPath();
  ctx.moveTo(-18, -42);
  ctx.bezierCurveTo(-10, -45, 0, -44, 8, -40);
  ctx.strokeStyle = '#381B05';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Sculpted resting nose profile
  ctx.beginPath();
  ctx.moveTo(-3, -40);
  ctx.lineTo(-7, -26);
  ctx.bezierCurveTo(-11, -23, -5, -23, -3, -26);
  ctx.strokeStyle = '#6E2C00';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Serene lips with peaceful expression
  ctx.beginPath();
  ctx.moveTo(-8, -20);
  ctx.quadraticCurveTo(-3, -17, 3, -21);
  ctx.strokeStyle = '#922B21';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // 5. Royal Golden Diadem Crown tilted gracefully beside head in moss
  ctx.save();
  ctx.translate(-42, -38);
  ctx.rotate(-0.35);
  const crownGrad = ctx.createLinearGradient(0, -35, 0, 0);
  crownGrad.addColorStop(0.0, '#FFF59D');
  crownGrad.addColorStop(0.5, '#F1C40F');
  crownGrad.addColorStop(1.0, '#B7950B');
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.lineTo(-24, -22);
  ctx.lineTo(-10, -28);
  ctx.lineTo(0, -42); // Golden peak
  ctx.lineTo(10, -28);
  ctx.lineTo(24, -22);
  ctx.lineTo(20, 0);
  ctx.closePath();
  ctx.fillStyle = crownGrad;
  ctx.fill();
  ctx.strokeStyle = '#7D6608';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  // Central Ruby
  ctx.beginPath();
  ctx.arc(0, -20, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#C0392B';
  ctx.fill();
  ctx.restore();

  // 6. Fallen Kamandalu or weapon beside him
  if (role === 'bhima') {
    // Golden Mace lying on moss
    ctx.fillStyle = '#B7950B';
    ctx.fillRect(80, 8, 140, 12);
    ctx.beginPath();
    ctx.ellipse(225, 14, 28, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#F1C40F';
    ctx.fill();
    ctx.strokeStyle = '#7D6608';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  } else if (role === 'arjuna') {
    // Gandiva bow resting
    ctx.beginPath();
    ctx.arc(140, 15, 75, 0.4, Math.PI * 0.9);
    ctx.strokeStyle = '#D4AC0D';
    ctx.lineWidth = 6;
    ctx.stroke();
  } else {
    // Spilled golden water pitcher
    ctx.beginPath();
    ctx.ellipse(55, 16, 20, 14, 0.35, 0, Math.PI * 2);
    const potGrad = ctx.createLinearGradient(40, 0, 75, 30);
    potGrad.addColorStop(0.0, '#F9E79F');
    potGrad.addColorStop(0.5, '#F39C12');
    potGrad.addColorStop(1.0, '#B7950B');
    ctx.fillStyle = potGrad;
    ctx.fill();
    ctx.strokeStyle = '#7D6608';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Spilled crystal water rippling onto the mossy shore
    ctx.beginPath();
    ctx.ellipse(85, 20, 35, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(174, 214, 241, 0.70)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Celestial Scales of Dharma (Tuladhara)
 */
function drawDharmaScales(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  time: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const tilt = Math.sin(time * 1.5) * 0.04;

  // Luminous celestial aura
  const scaleGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 140);
  scaleGrad.addColorStop(0, 'rgba(255, 235, 160, 0.35)');
  scaleGrad.addColorStop(0.7, 'rgba(255, 215, 0, 0.12)');
  scaleGrad.addColorStop(1, 'rgba(255, 235, 160, 0)');
  ctx.fillStyle = scaleGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 140, 0, Math.PI * 2);
  ctx.fill();

  // Central Vertical Golden Pillar
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, -60);
  ctx.lineTo(0, 60);
  ctx.stroke();

  // Lotus Finial on Top
  ctx.beginPath();
  ctx.arc(0, -65, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#F39C12';
  ctx.fill();

  // Balanced Horizontal Crossbeam
  ctx.save();
  ctx.rotate(tilt);

  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.moveTo(-110, -35);
  ctx.lineTo(110, -35);
  ctx.stroke();

  // Left Pan (Mother Kunti's side)
  ctx.save();
  ctx.translate(-110, -35);
  ctx.strokeStyle = 'rgba(255, 235, 170, 0.85)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-24, 60);
  ctx.moveTo(0, 0);
  ctx.lineTo(24, 60);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 65, 28, 0, Math.PI);
  ctx.fillStyle = '#F39C12';
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  // Right Pan (Mother Madri's side)
  ctx.save();
  ctx.translate(110, -35);
  ctx.strokeStyle = 'rgba(255, 235, 170, 0.85)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-24, 60);
  ctx.moveTo(0, 0);
  ctx.lineTo(24, 60);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 65, 28, 0, Math.PI);
  ctx.fillStyle = '#F39C12';
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // Crossbeam
  ctx.restore(); // Scales
}
