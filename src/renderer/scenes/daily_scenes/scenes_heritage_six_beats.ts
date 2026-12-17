/**
 * scenes_heritage_six_beats.ts - Six Distinct Narrative Scenes for Konark Heritage
 * 100% Vector Canvas 2D Code. Zero Bitmaps. Zero AI Frames.
 *
 * Implements the six canonical story beats with distinct camera compositions,
 * architectural elevations, active historical construction, and craftsmanship macros.
 */

import { SceneSpec } from '../../scene_registry';
import { drawKonarkTemple } from '../../environments/daily_environments/konark_sun_temple';
import { drawKonarkWheel } from '../../props/daily_props/konark_wheel';
import { renderSculptorPremium } from '../../characters/premium/sculptor_premium';
import { easeInOutCubic, easeOutCubic, lerp, clamp } from '../../math';

// ============================================================================
// SCENE 1: MONUMENTAL SUNRISE ESTABLISHING VIEW OF THE CHARIOT TEMPLE
// Beat 1: ओडिशा के कोणार्क में एक ऐसा मंदिर है, जिसकी कल्पना सूर्य देव के विशाल रथ के रूप में की गई थी।
// (0.0s - 6.64s, Frames 0-199)
// Camera: Grand Panoramic Dawn Horizon, Bay of Bengal coastal skies
// ============================================================================
export function renderKonarkScene1_TempleSunrise(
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
  // Panoramic camera slow upward tilt revealing the full monumental scale
  const camTiltY = lerp(40, -20, progress);
  ctx.translate(0, camTiltY);

  drawKonarkTemple(ctx, width, height, localTime);

  // Distant grand silhouette of the full chariot temple elevation
  drawFullChariotTempleSilhouette(ctx, width * 0.5, height * 0.65, 1.15, localTime);

  ctx.restore();
}

// ============================================================================
// SCENE 2: HISTORICAL 13TH-CENTURY CONSTRUCTION WORKSHOP
// Beat 2: तेरहवीं शताब्दी में राजा नरसिंहदेव प्रथम के शासनकाल में इसका निर्माण हुआ।
// (6.64s - 11.92s, Frames 199-358)
// Camera: Active Stonemasons' Yard, Scaffolding, Transporting Blocks
// ============================================================================
export function renderKonarkScene2_ConstructionWorkshop(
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
  ctx.translate(width * 0.5, height * 0.64);
  ctx.scale(1.1, 1.1);
  ctx.translate(-width * 0.5, -height * 0.64);

  drawKonarkTemple(ctx, width, height, localTime);

  const groundY = 1460;

  // Wooden scaffolding and stone lifting ropes on temple plinth (framed cleanly at periphery)
  drawWoodenScaffolding(ctx, 160, groundY);
  drawWoodenScaffolding(ctx, 920, groundY);

  // Sthapatis / stone carvers at work
  drawArtisanSilhouette(ctx, 280, groundY, 0.85, 'hauling', localTime);
  drawArtisanSilhouette(ctx, 860, groundY, 0.90, 'chiseling', localTime + 0.4);

  // Chief Sthapati inspecting work with measuring cord
  const walkProg = easeOutCubic(clamp(progress / 0.7, 0, 1));
  const sculptorX = lerp(980, 580, walkProg);
  renderSculptorPremium(ctx, {
    x: sculptorX,
    y: groundY,
    scale: 1.0,
    pose: 'walking',
    walkProgress: progress * 2.2,
    headPan: -0.25,
    headTilt: 0.02,
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: -0.4,
    gazeY: 0.1,
    breath: Math.sin(localTime * 2.0) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// SCENE 3: MACRO ARCHITECTURAL STUDY — 16-SPOKE SUNDIAL CHARIOT WHEEL
// Beat 3: मंदिर के चौबीस अलंकृत पत्थर के पहिए आज भी अपनी अद्भुत नक्काशी के लिए प्रसिद्ध हैं।
// (11.92s - 18.24s, Frames 358-547)
// Camera: Extreme Macro Architectural Elevation, Carved Medallions & Axle Hub
// ============================================================================
export function renderKonarkScene3_WheelMacro(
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
  // Macro close-up on the wheel: fills 85% of frame
  const camZoom = lerp(1.25, 1.45, progress);
  ctx.translate(width * 0.5, height * 0.55);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-width * 0.5, -height * 0.55);

  drawKonarkTemple(ctx, width, height, localTime);

  // Majestic Konark Chariot Wheel rendered with maximum detail
  drawKonarkWheel(ctx, width * 0.5, height * 0.58, 480, 0.75);

  // Golden sunlight angle demonstrating shadow time measurement
  const shadowAngle = lerp(0.35, 0.65, progress);
  drawSundialShadowRay(ctx, width * 0.5, height * 0.58, 480, shadowAngle);

  ctx.restore();
}

// ============================================================================
// SCENE 4: STONE CHISELING & FINE CRAFTSMANSHIP MACRO
// Beat 4: सोचिए, इतने बड़े पत्थरों पर कितनी बारीकी से आकृतियाँ बनाई गई होंगी!
// (18.24s - 23.2s, Frames 547-696)
// Camera: Dynamic Craftsmanship Close-up, Chisel & Mallet Strikes
// ============================================================================
export function renderKonarkScene4_ChiselCraftsmanship(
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
  // Dynamic, dramatic medium closeup of the master artisan at work
  ctx.translate(width * 0.54, height * 0.54);
  ctx.scale(1.45, 1.45);
  ctx.translate(-width * 0.54, -height * 0.54);

  drawKonarkTemple(ctx, width, height, localTime);

  const groundY = 1460;

  // Intricate carved wheel rim being worked on in foreground closeup
  drawKonarkWheel(ctx, 320, height * 0.62, 400, 0.65);

  // Rhythmic compound strikes: Strike 1 -> Quick Strike 2 -> Inspection Pause
  const compoundFrame = localFrame % 45;
  let strikeCycle = 0.0;
  if (compoundFrame < 18) {
    strikeCycle = compoundFrame / 18;
  } else if (compoundFrame < 32) {
    strikeCycle = (compoundFrame - 18) / 14;
  } else {
    strikeCycle = 0.12;
  }

  const isInspecting = compoundFrame >= 32;

  renderSculptorPremium(ctx, {
    x: 690,
    y: groundY - 20,
    scale: 1.24,
    pose: isInspecting ? 'inspecting' : 'chiseling',
    strikeProgress: strikeCycle,
    headPan: isInspecting ? -0.28 : -0.16,
    headTilt: isInspecting ? 0.05 : -0.05,
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: -0.5,
    gazeY: 0.45,
    breath: Math.sin(localTime * 2.2) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  // Micro stone chips flying during strike
  if (compoundFrame === 10 || compoundFrame === 25) {
    drawStoneSparksAndChips(ctx, 490, groundY - 150);
  }

  ctx.restore();
}

// ============================================================================
// SCENE 5: SCULPTURAL MASTERPIECE REVEAL — THE COLOSSAL CHARIOT WAR HORSES
// Beat 5: यह केवल पूजा का स्थान नहीं, उस युग की शिल्पकला और स्थापत्य का असाधारण प्रमाण है।
// (23.2s - 29.44s, Frames 696-883)
// Camera: Dramatic Architectural Low-Angle Elevation of the Monumental Rearing War Horses
// Visualizing the pinnacle of 13th-century Kalinga sculpture and architectural genius
// ============================================================================
export function renderKonarkScene5_JagamohanaReveal(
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
  // Dramatic low-angle architectural camera tracking
  const camShiftX = lerp(-30, 20, progress);
  const camZoom = lerp(1.15, 1.25, progress);
  ctx.translate(width * 0.5, height * 0.60);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-width * 0.5 + camShiftX, -height * 0.60);

  drawKonarkTemple(ctx, width, height, localTime);

  // Majestic Sculpted Stone War Horse Elevation of Konark Temple Plinth
  drawKonarkSculptedWarHorses(ctx, width * 0.5, height * 0.64, 1.15, localTime);

  ctx.restore();
}

// ============================================================================
// SCENE 6: CLOSING HERITAGE REFLECTION — ETERNAL LEGACY IN STONE
// Beat 6: कोणार्क हमें बताता है कि भारतीय विरासत की कहानियाँ पत्थरों पर भी लिखी गई हैं।
// (29.44s - 34.96s, Frames 883-1049)
// Camera: Reverent Sunset Reflection, Artisan Looking Up at Completed Monument
// ============================================================================
export function renderKonarkScene6_HeritageReflection(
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

  // Sunset amber dusk atmosphere over temple plinth
  drawKonarkTemple(ctx, width, height, localTime);

  // Warm golden-amber sunset wash
  const sunsetGrad = ctx.createLinearGradient(0, 0, 0, height);
  sunsetGrad.addColorStop(0, 'rgba(180, 70, 30, 0.28)');
  sunsetGrad.addColorStop(0.5, 'rgba(230, 140, 50, 0.2)');
  sunsetGrad.addColorStop(1, 'rgba(30, 15, 10, 0.45)');
  ctx.fillStyle = sunsetGrad;
  ctx.fillRect(0, 0, width, height);

  const groundY = 1460;

  // Completed chariot wheel standing eternal in sunset glow
  drawKonarkWheel(ctx, 380, height * 0.65, 360, 0.55);

  // Master artisan standing in deep reverent reflection, hands in namaskara / gratitude
  const tReverence = easeOutCubic(clamp(progress / 0.5, 0, 1));
  renderSculptorPremium(ctx, {
    x: 820,
    y: groundY,
    scale: 1.02,
    pose: 'reverence',
    headPan: lerp(-0.2, 0.05, tReverence),
    headTilt: lerp(-0.04, -0.15, tReverence), // Looking up at the eternal shikhara
    blink: (localFrame > 40 && localFrame % 150 >= 148) ? 0.8 : 0.0,
    gazeX: 0.1,
    gazeY: -0.3,
    breath: Math.sin(localTime * 2.0) * 0.5 + 0.5,
    showFloorShadow: true,
  });

  ctx.restore();
}

// ============================================================================
// ARCHITECTURAL & WORKSHOP HELPER PRIMITIVES
// ============================================================================

function drawFullChariotTempleSilhouette(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, time: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#1C120C'; // Sandstone silhouette against dawn

  // Plinth base
  ctx.fillRect(-350, 80, 700, 70);

  // Lower tier Jagamohana structure
  ctx.beginPath();
  ctx.moveTo(-280, 80);
  ctx.lineTo(-240, -100);
  ctx.lineTo(240, -100);
  ctx.lineTo(280, 80);
  ctx.closePath();
  ctx.fill();

  // Tiered pyramidal roof (Pidhadeula)
  for (let tier = 0; tier < 7; tier++) {
    const y0 = -100 - tier * 40;
    const w0 = 240 - tier * 28;
    ctx.fillRect(-w0, y0 - 32, w0 * 2, 32);
  }

  // Kalasha and Amalaka crest
  ctx.beginPath();
  ctx.arc(0, -400, 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawWoodenScaffolding(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = '#5A3825';
  ctx.lineWidth = 6;

  // Vertical timber poles
  ctx.beginPath();
  ctx.moveTo(-35, 0);
  ctx.lineTo(-35, -340);
  ctx.moveTo(35, 0);
  ctx.lineTo(35, -340);
  ctx.stroke();

  // Horizontal ledgers
  ctx.lineWidth = 4;
  for (let ly = -60; ly >= -320; ly -= 65) {
    ctx.beginPath();
    ctx.moveTo(-50, ly);
    ctx.lineTo(50, ly);
    ctx.stroke();
  }

  // Cross braces
  ctx.strokeStyle = '#3D2214';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-35, -60);
  ctx.lineTo(35, -190);
  ctx.moveTo(35, -60);
  ctx.lineTo(-35, -190);
  ctx.stroke();

  ctx.restore();
}

function drawArtisanSilhouette(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, action: 'hauling' | 'chiseling', time: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#2A1B12';

  // Torso
  ctx.beginPath();
  ctx.ellipse(0, -70, 24, 50, action === 'hauling' ? 0.25 : -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.beginPath();
  ctx.arc(action === 'hauling' ? 12 : -8, -145, 18, 0, Math.PI * 2);
  ctx.fill();

  // Arm gestures
  ctx.strokeStyle = '#2A1B12';
  ctx.lineWidth = 8;
  ctx.beginPath();
  if (action === 'hauling') {
    ctx.moveTo(-10, -95);
    ctx.lineTo(35, -105);
    ctx.lineTo(55, -85);
  } else {
    ctx.moveTo(5, -95);
    ctx.lineTo(-35, -115 + Math.sin(time * 5) * 8);
  }
  ctx.stroke();

  ctx.restore();
}

function drawSundialShadowRay(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, shadowProgress: number): void {
  ctx.save();
  ctx.translate(cx, cy);

  // Cast shadow spoke angle
  const angle = Math.PI * 0.8 + shadowProgress * 0.4;
  ctx.strokeStyle = 'rgba(15, 8, 4, 0.65)';
  ctx.lineWidth = 14;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(angle) * (radius * 0.88), Math.sin(angle) * (radius * 0.88));
  ctx.stroke();

  ctx.restore();
}

function drawStoneSparksAndChips(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = '#FFE090';
  ctx.strokeStyle = '#FFFFFF';

  for (let i = 0; i < 6; i++) {
    const rx = Math.sin(i * 73.13) * 22.5;
    const ry = Math.sin(i * 39.29 + 1.4) * 22.5;
    ctx.beginPath();
    ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawJagamohanaDetailedElevation(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Multi-tiered Pidha deula pyramid architectural elevation
  const stoneGrad = ctx.createLinearGradient(0, -350, 0, 100);
  stoneGrad.addColorStop(0, '#5E3E2B');
  stoneGrad.addColorStop(0.5, '#7C533A');
  stoneGrad.addColorStop(1, '#4A3022');
  ctx.fillStyle = stoneGrad;

  // 12 stepped tiers of the Jagamohana roof
  for (let i = 0; i < 12; i++) {
    const w = 320 - i * 22;
    const y = 80 - i * 36;
    ctx.fillRect(-w, y - 30, w * 2, 30);

    // Stone frieze carvings along each tier edge
    ctx.strokeStyle = '#9C6F50';
    ctx.lineWidth = 2;
    ctx.strokeRect(-w, y - 30, w * 2, 30);
  }

  // Crowning Amalaka disc and Kalasha pot
  ctx.fillStyle = '#8B5D3F';
  ctx.beginPath();
  ctx.ellipse(0, -360, 48, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, -395, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the monumental sculpted Konark Chariot War Horse elevation
 * Iconic world-renowned 13th-century Kalinga stone masterpiece representing
 * the celestial steeds pulling the Sun God's cosmic chariot.
 */
function drawKonarkSculptedWarHorses(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  time: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const stoneDark = '#3B2317';
  const stoneMid = '#6E452E';
  const stoneLight = '#9E6B4A';
  const stoneHighlight = '#C99874';

  // 1. Sandstone Temple Plinth Base with Relief Frieze
  const plinthGrad = ctx.createLinearGradient(0, 100, 0, 260);
  plinthGrad.addColorStop(0, stoneLight);
  plinthGrad.addColorStop(0.5, stoneMid);
  plinthGrad.addColorStop(1, stoneDark);
  ctx.fillStyle = plinthGrad;
  ctx.fillRect(-420, 120, 840, 140);

  // Plinth molding borders
  ctx.strokeStyle = stoneHighlight;
  ctx.lineWidth = 3;
  ctx.strokeRect(-420, 120, 840, 140);
  ctx.strokeRect(-410, 135, 820, 110);

  // Carved elephant frieze along plinth
  for (let e = -3; e <= 3; e++) {
    const ex = e * 115;
    ctx.save();
    ctx.translate(ex, 190);
    ctx.fillStyle = stoneDark;
    // Elephant body
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    // Head and trunk
    ctx.beginPath();
    ctx.arc(22, -6, 12, 0, Math.PI * 2);
    ctx.moveTo(30, -4);
    ctx.bezierCurveTo(38, 4, 36, 16, 32, 22);
    ctx.lineWidth = 5;
    ctx.strokeStyle = stoneDark;
    ctx.stroke();
    // Legs
    ctx.fillRect(-18, 12, 9, 20);
    ctx.fillRect(8, 12, 9, 20);
    ctx.restore();
  }

  // 2. Colossal Rearing Konark Stone War Horse
  ctx.save();
  ctx.translate(-40, 0);

  // Horse Body & Muscular Hindquarters
  const horseGrad = ctx.createLinearGradient(-150, -220, 180, 120);
  horseGrad.addColorStop(0.0, stoneHighlight);
  horseGrad.addColorStop(0.4, stoneLight);
  horseGrad.addColorStop(0.8, stoneMid);
  horseGrad.addColorStop(1.0, stoneDark);

  ctx.fillStyle = horseGrad;
  ctx.strokeStyle = stoneDark;
  ctx.lineWidth = 2.5;

  // Massive arching chest and barrel
  ctx.beginPath();
  ctx.moveTo(-160, 120);
  ctx.bezierCurveTo(-180, 50, -170, -40, -120, -110);
  ctx.bezierCurveTo(-70, -160, 20, -180, 100, -140);
  ctx.bezierCurveTo(160, -110, 200, -50, 190, 40);
  ctx.bezierCurveTo(180, 100, 110, 120, 0, 120);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Majestic Arching Neck and Powerful Crest
  ctx.beginPath();
  ctx.moveTo(30, -160);
  ctx.bezierCurveTo(70, -240, 130, -290, 180, -270);
  ctx.bezierCurveTo(220, -250, 240, -200, 210, -150);
  ctx.bezierCurveTo(190, -120, 140, -100, 100, -140);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sculpted Noble Horse Head with Flared Nostrils & Pricked Ears
  ctx.beginPath();
  ctx.moveTo(180, -270);
  ctx.lineTo(210, -320); // Left ear
  ctx.lineTo(225, -290);
  ctx.lineTo(240, -325); // Right ear
  ctx.lineTo(250, -280);
  ctx.bezierCurveTo(280, -260, 310, -230, 315, -200); // Muzzle
  ctx.bezierCurveTo(310, -180, 275, -170, 240, -180); // Jaw
  ctx.bezierCurveTo(220, -190, 200, -230, 180, -270);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Flared stone nostril and eye socket
  ctx.fillStyle = stoneDark;
  ctx.beginPath();
  ctx.ellipse(295, -205, 7, 5, 0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(235, -240, 8, 5, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Rearing Front Legs lunging forward into the dawn sky
  // Left foreleg bent at knee
  ctx.beginPath();
  ctx.moveTo(160, -30);
  ctx.bezierCurveTo(210, -40, 260, -20, 280, 30);
  ctx.lineTo(260, 45);
  ctx.bezierCurveTo(240, 5, 200, -10, 145, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right foreleg striking high
  ctx.beginPath();
  ctx.moveTo(180, -50);
  ctx.bezierCurveTo(240, -70, 300, -40, 330, 20);
  ctx.lineTo(310, 32);
  ctx.bezierCurveTo(285, -20, 235, -45, 170, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 3. Intricate 13th-century Stone Carved Bridle, Harness & Bell Chains
  ctx.strokeStyle = '#D4AC0D'; // Weathered antique gold zari pigment
  ctx.lineWidth = 3.5;

  // Head bridle bands
  ctx.beginPath();
  ctx.moveTo(215, -285);
  ctx.lineTo(285, -210);
  ctx.moveTo(245, -270);
  ctx.lineTo(245, -180);
  ctx.stroke();

  // Harness chest strap with sculpted stone bells (Ghungroo)
  ctx.beginPath();
  ctx.moveTo(40, -150);
  ctx.bezierCurveTo(90, -80, 130, -30, 180, 40);
  ctx.stroke();

  for (let b = 0; b < 6; b++) {
    const t = b / 5;
    const bx = lerp(50, 175, t);
    const by = lerp(-140, 35, t);
    ctx.beginPath();
    ctx.arc(bx, by, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#B7950B';
    ctx.fill();
    ctx.strokeStyle = stoneDark;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Saddle blanket with carved lotus borders
  ctx.fillStyle = stoneDark;
  ctx.beginPath();
  ctx.rect(-60, -135, 120, 95);
  ctx.fill();
  ctx.strokeStyle = '#D4AC0D';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-60, -135, 120, 95);

  // 4. Royal Warrior Attendant standing in stone relief alongside steed
  ctx.save();
  ctx.translate(-70, 20);
  ctx.fillStyle = stoneMid;
  ctx.strokeStyle = stoneDark;
  ctx.lineWidth = 2.0;

  // Warrior Torso & Armor
  ctx.beginPath();
  ctx.moveTo(-25, 0);
  ctx.lineTo(-35, 95);
  ctx.lineTo(25, 95);
  ctx.lineTo(20, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warrior Head with helmet/turban
  ctx.beginPath();
  ctx.arc(-2, -26, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Circular stone shield held forward
  ctx.beginPath();
  ctx.arc(28, 40, 34, 0, Math.PI * 2);
  ctx.fillStyle = stoneLight;
  ctx.fill();
  ctx.strokeStyle = stoneDark;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Shield boss emblem (Sun motif)
  ctx.beginPath();
  ctx.arc(28, 40, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#D4AC0D';
  ctx.fill();
  ctx.stroke();

  ctx.restore(); // Warrior
  ctx.restore(); // Horse

  // 5. Sunbeams & Dawn Glow striking the carved sandstone
  const sunRake = ctx.createLinearGradient(-300, -350, 300, 200);
  sunRake.addColorStop(0.0, 'rgba(255, 220, 140, 0.35)');
  sunRake.addColorStop(0.5, 'rgba(255, 180, 80, 0.15)');
  sunRake.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sunRake;
  ctx.fillRect(-450, -360, 900, 620);

  ctx.restore();
}
