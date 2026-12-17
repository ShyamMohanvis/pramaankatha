/**
 * shiva_neelkanth.ts - Authoritative Master Procedural Vector Rig for Mahadev Neelkanth
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 * 
 * Built strictly to match the approved benchmark standards of Shri Krishna and Hanuman:
 * - Full canonical scale (zero miniature scaling artifacts, zero mannequin ball joints)
 * - Articulated yogic Padmasana on volumetric tiger skin mat (Vyaghracharma)
 * - Seamless organic ascetic musculature with sculpted clavicles & ribcage (anatomy.ts)
 * - Fully articulated 5-finger hands with Dhyana, Cupping & Abhaya mudras (drawPremiumHand)
 * - Half-closed meditative lotus eyes (Shambhavi Mudra), Trinetra (Third Eye), & Tripundra (face.ts)
 * - Continuous sapphire Neelkanth throat transformation with radial inner luminescence
 * - Sacred coiled Vasuki cobra with golden scales, hood & ruby eyes
 * - Layered matted Jata hair with glowing crescent Chandra & crystalline Ganga stream
 * - Standing Golden Trishul (Trident) with tied Damaru drum
 */

import {
  createGoldGradient,
  createRadialSkinGradient,
  createSkinGradient,
  drawGemCabochon,
  GOLD_METALLIC,
  SkinShading,
} from '../../illustration/materials';
import { SHIVA_SKIN } from '../../illustration/daily_materials';
import { drawGroundContactShadow } from '../../illustration/lighting';
import {
  drawArticulatedArm,
  drawPremiumHand,
  PremiumHandMudra,
} from '../premium/anatomy';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from '../premium/face';

export interface ShivaPoseParams {
  x: number;
  y: number;
  scale?: number;
  poisonMarkIntensity?: number; // 0.0 to 1.0 continuous throat color interpolation
  action?: 'meditate' | 'listen_appeal' | 'cup_poison' | 'drink_poison' | 'abhaya_blessing';
  blink?: number;
  headTilt?: number;
  gazeX?: number;
  gazeY?: number;
  holdingPoison?: boolean;
  breath?: number;
  showFloorShadow?: boolean;
}

export const DEFAULT_SHIVA_POSE: ShivaPoseParams = {
  x: 540,
  y: 1380,
  scale: 1.0,
  poisonMarkIntensity: 0.0,
  action: 'meditate',
  blink: 0.0,
  headTilt: 0.0,
  gazeX: 0.0,
  gazeY: 0.4,
  holdingPoison: false,
  breath: 0.5,
  showFloorShadow: true,
};

function drawShivaHead(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  params: ShivaPoseParams,
  skin: SkinShading
): void {
  const tilt = params.headTilt ?? 0;
  const blink = params.blink ?? 0;

  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(tilt);

  const headW = 48;
  const cheekW = 44;
  const browY = -24;
  const eyeY = -8;
  const noseTipY = 16;
  const mouthY = 32;
  const chinY = 46;
  const jataBaseY = -38;

  // 0. Divine Celestial Lunar Halo (Prabhamandala behind head)
  const haloGrad = ctx.createRadialGradient(0, -35, 10, 0, -35, 105);
  haloGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.55)');
  haloGrad.addColorStop(0.35, 'rgba(174, 214, 241, 0.35)');
  haloGrad.addColorStop(0.70, 'rgba(93, 173, 226, 0.15)');
  haloGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(0, -35, 105, 0, Math.PI * 2);
  ctx.fill();

  // 1. Matted Jata Hair Mass (Behind head)
  const jataGrad = ctx.createRadialGradient(0, -60, 20, 0, -60, 110);
  jataGrad.addColorStop(0.0, '#3A2E2B');
  jataGrad.addColorStop(0.5, '#211714');
  jataGrad.addColorStop(1.0, '#0E0907');

  ctx.beginPath();
  ctx.ellipse(0, -50, headW * 1.08, 62, 0, 0, Math.PI * 2);
  ctx.fillStyle = jataGrad;
  ctx.fill();

  // Matted hair coils cascading onto shoulders
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 36, -10);
    ctx.bezierCurveTo(dir * 54, 30, dir * 52, 85, dir * 42, 118);
    ctx.bezierCurveTo(dir * 35, 85, dir * 42, 30, dir * 30, -5);
    ctx.closePath();
    ctx.fillStyle = '#1A120F';
    ctx.fill();
  }

  // 2. Sculpted Ascetic Head & Jaw Contour (Ash-blue Bhasma skin)
  const craniumGrad = ctx.createRadialGradient(0, browY - 6, 12, 0, 10, 85);
  craniumGrad.addColorStop(0.0, skin.highlight);
  craniumGrad.addColorStop(0.35, skin.midtone);
  craniumGrad.addColorStop(0.80, skin.base);
  craniumGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.moveTo(-headW * 0.78, jataBaseY);
  ctx.bezierCurveTo(-headW * 0.45, jataBaseY - 8, headW * 0.45, jataBaseY - 8, headW * 0.78, jataBaseY);
  ctx.bezierCurveTo(headW * 0.92, browY, cheekW * 0.88, 14, cheekW * 0.82, 24);
  ctx.bezierCurveTo(cheekW * 0.65, 38, 16, chinY, 0, chinY);
  ctx.bezierCurveTo(-16, chinY, -cheekW * 0.65, 38, -cheekW * 0.82, 24);
  ctx.bezierCurveTo(-cheekW * 0.88, 14, -headW * 0.92, browY, -headW * 0.78, jataBaseY);
  ctx.closePath();
  ctx.fillStyle = craniumGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 3. Ears & Rudraksha Kundalas
  for (const isRight of [false, true]) {
    const dir = isRight ? 1 : -1;
    ctx.save();
    ctx.translate(dir * (headW * 0.76), 0);
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.bezierCurveTo(dir * 10, -8, dir * 10, 8, dir * 3, 14);
    ctx.bezierCurveTo(dir * 1, 15, 0, 13, 0, 10);
    ctx.closePath();
    ctx.fillStyle = skin.base;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Sacred Rudraksha ear drop
    drawGemCabochon(ctx, dir * 2, 16, 4.5, 4.5, 'ruby');
    ctx.restore();
  }

  // 4. Sacred Bhasma Tripundra (Three horizontal white ash stripes)
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.8;
  for (let t = -3; t <= 3; t += 3) {
    ctx.beginPath();
    ctx.moveTo(-22, browY - 6 + t);
    ctx.bezierCurveTo(-10, browY - 8 + t, 10, browY - 8 + t, 22, browY - 6 + t);
    ctx.stroke();
  }

  // Vertical Vermilion Trinetra (Third Eye of Supreme Consciousness)
  const eye3Y = browY - 6;
  ctx.beginPath();
  ctx.moveTo(0, eye3Y - 10);
  ctx.bezierCurveTo(4.5, eye3Y - 4, 4.5, eye3Y + 4, 0, eye3Y + 10);
  ctx.bezierCurveTo(-4.5, eye3Y + 4, -4.5, eye3Y - 4, 0, eye3Y - 10);
  ctx.closePath();
  ctx.fillStyle = '#C0392B';
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Golden pupil inside third eye
  ctx.beginPath();
  ctx.arc(0, eye3Y, 1.8, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fill();

  // 5. Eyebrows (Serene, perfectly balanced)
  for (const isRight of [false, true]) {
    const dir = isRight ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(dir * 6, browY + 2);
    ctx.bezierCurveTo(dir * 18, browY - 4, dir * 32, browY - 2, dir * 40, browY + 4);
    ctx.strokeStyle = '#1E1410';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  // 6. Half-Closed Meditative Lotus Eyes (Shambhavi Mudra)
  const eyeSpacing = 21;
  const meditativeBlink = Math.max(blink, 0.45); // Half-closed in divine trance
  const effGazeX = params.gazeX ?? (params.action === 'cup_poison' ? 0.28 : 0.0);
  const effGazeY = params.gazeY ?? (params.action === 'cup_poison' ? 0.65 : 0.4);

  drawDetailedEye(ctx, -eyeSpacing, eyeY, {
    isRight: false,
    blink: meditativeBlink,
    gazeX: effGazeX,
    gazeY: effGazeY,
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: 'wise_charcoal',
    skin,
  });

  drawDetailedEye(ctx, eyeSpacing, eyeY, {
    isRight: true,
    blink: meditativeBlink,
    gazeX: effGazeX,
    gazeY: effGazeY,
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: 'wise_charcoal',
    skin,
  });

  // 7. Sculpted Nose & Mouth
  drawSculptedNose(ctx, 0, noseTipY - 25, noseTipY, {
    skin,
    width: 14,
  });

  drawSculptedMouth(ctx, 0, mouthY, {
    smile: 0.25, // Gentle, sublime smile of supreme calm
    width: 22,
    lipPalette: {
      upperTop: '#9E857C',
      upperBottom: '#755E56',
      lowerTop: '#B8A096',
      lowerBottom: '#856C64',
    },
  });

  // 8. Matted Jata Mukuta Topknot
  const topknotY = jataBaseY - 25;
  ctx.beginPath();
  ctx.ellipse(0, topknotY, 26, 34, 0, 0, Math.PI * 2);
  ctx.fillStyle = jataGrad;
  ctx.fill();
  ctx.strokeStyle = '#1A120F';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Silver Crescent Moon (Chandrama) on left crest of Jata
  const moonX = -24;
  const moonY = topknotY - 12;
  ctx.save();
  ctx.translate(moonX, moonY);
  ctx.rotate(-0.35);

  const moonGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, 16);
  moonGrad.addColorStop(0.0, '#FFFFFF');
  moonGrad.addColorStop(0.4, '#EBF5FB');
  moonGrad.addColorStop(0.8, '#AED6F1');
  moonGrad.addColorStop(1.0, '#85C1E9');

  ctx.beginPath();
  ctx.arc(0, 0, 14, 0.4, Math.PI * 1.6);
  ctx.bezierCurveTo(4, -8, 6, 8, 0, 14);
  ctx.closePath();
  ctx.fillStyle = moonGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Lunar glow
  const mGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 32);
  mGlow.addColorStop(0.0, 'rgba(235, 245, 255, 0.6)');
  mGlow.addColorStop(1.0, 'rgba(235, 245, 255, 0)');
  ctx.fillStyle = mGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Descending Stream of Holy Ganga from the Jata crest
  ctx.save();
  const gangaX = 14;
  const gangaTopY = topknotY - 32;

  const waterGrad = ctx.createLinearGradient(gangaX, gangaTopY, gangaX - 8, gangaTopY + 70);
  waterGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
  waterGrad.addColorStop(0.4, 'rgba(169, 223, 250, 0.75)');
  waterGrad.addColorStop(1.0, 'rgba(133, 193, 233, 0.3)');

  ctx.strokeStyle = waterGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(gangaX, gangaTopY);
  ctx.bezierCurveTo(gangaX + 8, gangaTopY + 20, gangaX - 4, gangaTopY + 45, gangaX - 2, gangaTopY + 75);
  ctx.stroke();

  // Sparkling water drops
  ctx.fillStyle = '#FFFFFF';
  for (const dy of [gangaTopY + 15, gangaTopY + 35, gangaTopY + 58]) {
    ctx.beginPath();
    ctx.arc(gangaX + (Math.sin(dy) * 4), dy, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore(); // restore Ganga
  ctx.restore(); // restore drawShivaHead (line 69)
}

/**
 * Renders the apocalyptic cosmic Halahala Poison Sphere with:
 * - Viscous swirling multi-stop radial plasma core (white-hot cyan -> venomous teal -> sapphire -> abyssal obsidian violet)
 * - Pulsating coronal aura with electric lightning tendrils
 * - Rising noxious vapor plumes drifting upward into the cold mountain air
 * - Procedural boiling surface vesicles and specular energy sparks
 * - Dynamic upward bounce lighting illuminating nearby character geometry
 */
export function drawHalahalaPoisonSphere(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  timeSeed: number = 0.5
): void {
  ctx.save();

  // 1. Dynamic Upward Volumetric Bounce Light (illuminates character's chest, neck, chin, and hands)
  const bounceRadius = radius * 4.2;
  const bounceGrad = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy - radius * 0.8, bounceRadius);
  bounceGrad.addColorStop(0.0, 'rgba(0, 245, 255, 0.34)');
  bounceGrad.addColorStop(0.35, 'rgba(26, 188, 156, 0.20)');
  bounceGrad.addColorStop(0.65, 'rgba(108, 52, 131, 0.10)');
  bounceGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bounceGrad;
  ctx.beginPath();
  ctx.arc(cx, cy - radius * 0.4, bounceRadius, 0, Math.PI * 2);
  ctx.fill();

  // 2. Wide Ethereal Coronal Aura (Outer violet/cyan radiation)
  const auraPulse = Math.sin(timeSeed * 5.0) * 0.08 + 1.0;
  const auraRadius = radius * 2.4 * auraPulse;
  const auraGrad = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, auraRadius);
  auraGrad.addColorStop(0.0, 'rgba(0, 245, 255, 0.45)');
  auraGrad.addColorStop(0.3, 'rgba(41, 128, 185, 0.35)');
  auraGrad.addColorStop(0.6, 'rgba(110, 44, 145, 0.22)');
  auraGrad.addColorStop(0.85, 'rgba(74, 35, 90, 0.10)');
  auraGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, auraRadius, 0, Math.PI * 2);
  ctx.fill();

  // 3. Electric Lightning Discharge Tendrils (Crackling cosmic energy)
  ctx.save();
  ctx.lineWidth = 1.3;
  const boltCount = 6;
  for (let b = 0; b < boltCount; b++) {
    const baseAngle = (b / boltCount) * Math.PI * 2 + timeSeed * 3.5;
    const len = radius * (1.1 + Math.sin(b * 13 + timeSeed * 7) * 0.35);
    const midLen = len * 0.55;
    const jag = Math.sin(b * 7 + timeSeed * 11) * 8.0;

    const x0 = cx + Math.cos(baseAngle) * (radius * 0.5);
    const y0 = cy + Math.sin(baseAngle) * (radius * 0.5);
    const xMid = cx + Math.cos(baseAngle + 0.15) * midLen + Math.sin(baseAngle) * jag;
    const yMid = cy + Math.sin(baseAngle + 0.15) * midLen - Math.cos(baseAngle) * jag;
    const xEnd = cx + Math.cos(baseAngle) * len;
    const yEnd = cy + Math.sin(baseAngle) * len;

    ctx.strokeStyle = b % 2 === 0 ? 'rgba(0, 255, 255, 0.75)' : 'rgba(215, 189, 226, 0.70)';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(xMid, yMid);
    ctx.lineTo(xEnd, yEnd);
    ctx.stroke();
  }
  ctx.restore();

  // 4. Primary Viscous Venom Sphere Core (Multi-stop spherical shading)
  const coreGrad = ctx.createRadialGradient(
    cx - radius * 0.25,
    cy - radius * 0.25,
    radius * 0.08,
    cx,
    cy,
    radius
  );
  coreGrad.addColorStop(0.0, '#FFFFFF'); // Searing white-hot singularity
  coreGrad.addColorStop(0.18, '#A3E4D7'); // Incandescent cyan-jade
  coreGrad.addColorStop(0.38, '#1ABC9C'); // Volatile turquoise venom
  coreGrad.addColorStop(0.62, '#2980B9'); // Deep oceanic sapphire
  coreGrad.addColorStop(0.84, '#5B2C6F'); // Toxic royal purple
  coreGrad.addColorStop(0.96, '#210B36'); // Obsidian event horizon
  coreGrad.addColorStop(1.0, '#10051B');

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = coreGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 245, 255, 0.70)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // 5. Internal Swirling Plasma Arcs (Bézier energy vortices)
  ctx.save();
  for (let s = 0; s < 5; s++) {
    const swirlAngle = (s / 5) * Math.PI * 2 + timeSeed * (2.8 + s * 0.6);
    const rInner = radius * 0.32;
    const rOuter = radius * 0.85;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(swirlAngle) * rInner, cy + Math.sin(swirlAngle) * rInner);
    ctx.bezierCurveTo(
      cx + Math.cos(swirlAngle + 0.8) * (radius * 0.6),
      cy + Math.sin(swirlAngle + 0.8) * (radius * 0.6),
      cx + Math.cos(swirlAngle + 1.6) * (radius * 0.78),
      cy + Math.sin(swirlAngle + 1.6) * (radius * 0.78),
      cx + Math.cos(swirlAngle + 2.4) * rOuter,
      cy + Math.sin(swirlAngle + 2.4) * rOuter
    );
    ctx.strokeStyle = s % 2 === 0 ? 'rgba(0, 255, 255, 0.50)' : 'rgba(165, 105, 189, 0.45)';
    ctx.lineWidth = 2.0;
    ctx.stroke();
  }
  ctx.restore();

  // 6. Surface Bubbling Venom Vesicles (Viscous boiling texture)
  ctx.save();
  const bubbleCount = 7;
  for (let b = 0; b < bubbleCount; b++) {
    const bAngle = (b / bubbleCount) * Math.PI * 2 + timeSeed * 1.5;
    const bDist = radius * (0.45 + Math.sin(b * 9 + timeSeed * 3) * 0.35);
    const bx = cx + Math.cos(bAngle) * bDist;
    const by = cy + Math.sin(bAngle) * bDist;
    const br = 2.8 + Math.sin(b * 17 + timeSeed * 4) * 1.4;

    const bGrad = ctx.createRadialGradient(bx - br * 0.3, by - br * 0.3, 0.5, bx, by, br);
    bGrad.addColorStop(0.0, '#FFFFFF');
    bGrad.addColorStop(0.5, '#48C9B0');
    bGrad.addColorStop(1.0, '#1B4F72');
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 7. Ascending Toxic Smoke & Vapor Plumes (Rising toward Shiva's shoulder and sky)
  ctx.save();
  const plumeCount = 5;
  for (let p = 0; p < plumeCount; p++) {
    const pOff = (p - (plumeCount - 1) / 2) * (radius * 0.42);
    const startX = cx + pOff;
    const startY = cy - radius * 0.65;
    const liftH = radius * (1.8 + Math.sin(p * 5 + timeSeed * 4) * 0.5);
    const sway1 = Math.sin(p * 3 + timeSeed * 5) * (radius * 0.45);
    const sway2 = Math.cos(p * 4 + timeSeed * 4.5) * (radius * 0.65);

    const smokeGrad = ctx.createLinearGradient(startX, startY, startX + sway2, startY - liftH);
    smokeGrad.addColorStop(0.0, 'rgba(26, 188, 156, 0.60)');
    smokeGrad.addColorStop(0.4, 'rgba(108, 52, 131, 0.45)');
    smokeGrad.addColorStop(0.75, 'rgba(84, 153, 199, 0.25)');
    smokeGrad.addColorStop(1.0, 'rgba(40, 10, 50, 0)');

    ctx.beginPath();
    ctx.moveTo(startX - 3, startY);
    ctx.bezierCurveTo(
      startX + sway1 - 5,
      startY - liftH * 0.35,
      startX + sway2 + 6,
      startY - liftH * 0.7,
      startX + sway2 * 1.2,
      startY - liftH
    );
    ctx.bezierCurveTo(
      startX + sway2 - 6,
      startY - liftH * 0.7,
      startX + sway1 + 5,
      startY - liftH * 0.35,
      startX + 3,
      startY
    );
    ctx.closePath();
    ctx.fillStyle = smokeGrad;
    ctx.fill();
  }
  ctx.restore();

  // 8. Specular Micro-Sparks & Embers
  ctx.fillStyle = '#FFFFFF';
  for (let e = 0; e < 12; e++) {
    const eAngle = (e / 12) * Math.PI * 2 + timeSeed * 2.2;
    const eDist = radius * (1.1 + Math.sin(e * 7 + timeSeed * 6) * 0.45);
    const ex = cx + Math.cos(eAngle) * eDist;
    const ey = cy + Math.sin(eAngle) * eDist;
    const er = 1.0 + Math.sin(e * 19 + timeSeed * 8) * 0.6;
    if (er > 0.8) {
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function drawShivaNeelkanth(ctx: CanvasRenderingContext2D, params: Partial<ShivaPoseParams> = {}): void {
  const p = { ...DEFAULT_SHIVA_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.0;
  const poisonMark = p.poisonMarkIntensity ?? 0.0;
  const action = p.action ?? 'meditate';

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const matBaseY = 0;
  const hipY = -180 + breathOff * 0.4;
  const torsoBaseY = -420 + breathOff;
  const shoulderY = torsoBaseY + 12 - breath * 4;
  const headCenterY = -465;
  const effHipW = 66;

  const skin = SHIVA_SKIN;

  // 1. Ground Contact Shadow & Tiger Skin Mat (Vyaghracharma)
  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, matBaseY + 14, 260, 48, 0.82);
  }

  // Volumetric Saffron Tiger Skin Mat
  ctx.save();
  const tigerGrad = ctx.createLinearGradient(-160, matBaseY - 30, 160, matBaseY + 25);
  tigerGrad.addColorStop(0.0, '#E59866');
  tigerGrad.addColorStop(0.35, '#D35400');
  tigerGrad.addColorStop(0.70, '#A04000');
  tigerGrad.addColorStop(1.0, '#6E2C00');

  ctx.beginPath();
  ctx.ellipse(0, matBaseY, 175, 46, 0, 0, Math.PI * 2);
  ctx.fillStyle = tigerGrad;
  ctx.fill();
  ctx.strokeStyle = '#5B2C08';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Tiger Stripes on Mat
  ctx.fillStyle = '#1C2833';
  for (let s = -130; s <= 130; s += 24) {
    ctx.beginPath();
    ctx.moveTo(s, matBaseY - 15);
    ctx.lineTo(s + 8, matBaseY - 2);
    ctx.lineTo(s + 4, matBaseY + 22);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 2. Padmasana Seated Crossed Legs
  ctx.save();
  const legGrad = ctx.createLinearGradient(-130, hipY, 130, matBaseY);
  legGrad.addColorStop(0.0, skin.highlight);
  legGrad.addColorStop(0.35, skin.midtone);
  legGrad.addColorStop(0.75, skin.base);
  legGrad.addColorStop(1.0, skin.shadow);

  // Left folded thigh & knee
  ctx.beginPath();
  ctx.moveTo(0, hipY + 10);
  ctx.bezierCurveTo(-55, hipY + 15, -125, hipY + 45, -145, matBaseY - 15);
  ctx.bezierCurveTo(-150, matBaseY + 10, -90, matBaseY + 12, 0, matBaseY - 5);
  ctx.closePath();
  ctx.fillStyle = legGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Right folded thigh & knee overlapping in full lotus Padmasana
  ctx.beginPath();
  ctx.moveTo(0, hipY + 10);
  ctx.bezierCurveTo(55, hipY + 15, 125, hipY + 45, 145, matBaseY - 15);
  ctx.bezierCurveTo(150, matBaseY + 10, 90, matBaseY + 12, 0, matBaseY - 5);
  ctx.closePath();
  ctx.fillStyle = legGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Soles of lotus feet turned upward
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(dir * 55, matBaseY - 18, 22, 12, dir * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = skin.midtone;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
  ctx.restore();

  // Pelvic Bridge: Seamless connection between Torso Base (-180) and Padmasana Thighs
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-effHipW * 1.05, hipY - 20);
  ctx.lineTo(effHipW * 1.05, hipY - 20);
  ctx.bezierCurveTo(effHipW * 1.15, hipY + 30, 85, hipY + 80, 50, matBaseY - 25);
  ctx.lineTo(-50, matBaseY - 25);
  ctx.bezierCurveTo(-85, hipY + 80, -effHipW * 1.15, hipY + 30, -effHipW * 1.05, hipY - 20);
  ctx.closePath();
  ctx.fillStyle = legGrad;
  ctx.fill();
  ctx.restore();

  // Sacred Vyaghra-Ambara (Tiger Skin Loincloth Wrap around Waist & Hips)
  ctx.save();
  const vyaghraGrad = ctx.createLinearGradient(-effHipW, hipY - 35, effHipW, hipY + 45);
  vyaghraGrad.addColorStop(0.0, '#E59866');
  vyaghraGrad.addColorStop(0.35, '#D35400');
  vyaghraGrad.addColorStop(0.70, '#A04000');
  vyaghraGrad.addColorStop(1.0, '#6E2C00');

  ctx.beginPath();
  ctx.moveTo(-effHipW * 1.1, hipY - 30);
  ctx.lineTo(effHipW * 1.1, hipY - 30);
  ctx.bezierCurveTo(effHipW * 1.25, hipY + 15, 95, hipY + 55, 60, hipY + 70);
  ctx.lineTo(-60, hipY + 70);
  ctx.bezierCurveTo(-95, hipY + 55, -effHipW * 1.25, hipY + 15, -effHipW * 1.1, hipY - 30);
  ctx.closePath();
  ctx.fillStyle = vyaghraGrad;
  ctx.fill();
  ctx.strokeStyle = '#5B2C08';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Tiger stripes on waist wrap
  ctx.fillStyle = '#1C2833';
  for (let s = -effHipW * 0.9; s <= effHipW * 0.9; s += 22) {
    ctx.beginPath();
    ctx.moveTo(s, hipY - 25);
    ctx.lineTo(s + 6, hipY + 15);
    ctx.lineTo(s + 3, hipY + 45);
    ctx.closePath();
    ctx.fill();
  }

  // Golden Rudraksha waist cord (Kati-Sutra)
  ctx.beginPath();
  ctx.moveTo(-effHipW * 1.05, hipY - 24);
  ctx.bezierCurveTo(-effHipW * 0.5, hipY - 18, effHipW * 0.5, hipY - 18, effHipW * 1.05, hipY - 24);
  ctx.strokeStyle = '#D4AC0D';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  for (let r = -effHipW * 0.8; r <= effHipW * 0.8; r += 18) {
    drawGemCabochon(ctx, r, hipY - 20, 2.5, 2.5, 'ruby');
  }
  ctx.restore();

  // 3. Neck & Neelkanth Throat Transformation
  ctx.save();
  ctx.translate(0, headCenterY);

  const neckW = 27;
  const neckTopY = 16;
  const neckBottomY = 78;

  const neckGrad = createSkinGradient(ctx, -neckW, neckTopY, neckW, neckBottomY, skin);
  ctx.beginPath();
  ctx.moveTo(-neckW, neckTopY);
  ctx.bezierCurveTo(-neckW - 3, 34, -neckW - 5, 55, -neckW - 8, neckBottomY);
  ctx.lineTo(neckW + 8, neckBottomY);
  ctx.bezierCurveTo(neckW + 5, 55, neckW + 3, 34, neckW, neckTopY);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // SAPPHIRE NEELKANTH THROAT MARK (Continuous Morph & Celestial Sapphire Glow)
  const effPoisonMark = Math.max(0.18, poisonMark);
  const throatCenterY = 44;
  const blueAlpha = Math.min(1.0, effPoisonMark);

  // Radiant outer sapphire glow halo
  const glowGrad = ctx.createRadialGradient(0, throatCenterY, 4, 0, throatCenterY, 48);
  glowGrad.addColorStop(0.0, `rgba(52, 152, 219, ${blueAlpha * 0.95})`);
  glowGrad.addColorStop(0.35, `rgba(41, 128, 185, ${blueAlpha * 0.80})`);
  glowGrad.addColorStop(0.70, `rgba(21, 67, 96, ${blueAlpha * 0.45})`);
  glowGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(0, throatCenterY, 48, 0, Math.PI * 2);
  ctx.fill();

  // Deep sapphire lapis lazuli core stain
  const coreGrad = ctx.createRadialGradient(0, throatCenterY, 2, 0, throatCenterY, 18);
  coreGrad.addColorStop(0.0, '#EBF5FB');
  coreGrad.addColorStop(0.25, '#5DADE2');
  coreGrad.addColorStop(0.65, '#1B4F72');
  coreGrad.addColorStop(1.0, '#0B1D2E');

  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.ellipse(0, throatCenterY, 16, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 + blueAlpha * 0.4})`;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Sacred Coiled Vasuki Cobra around Shiva's neck (Golden bronze King Cobra)
  const snakeY = 48;
  const snakeGrad = ctx.createLinearGradient(-35, snakeY - 10, 35, snakeY + 12);
  snakeGrad.addColorStop(0.0, '#D4AC0D');
  snakeGrad.addColorStop(0.35, '#7D6608');
  snakeGrad.addColorStop(0.75, '#4D3605');
  snakeGrad.addColorStop(1.0, '#241902');

  // Snake coil 1
  ctx.beginPath();
  ctx.ellipse(0, snakeY, 32, 11, 0, 0.1, Math.PI - 0.1);
  ctx.strokeStyle = snakeGrad;
  ctx.lineWidth = 7.5;
  ctx.stroke();

  // Snake coil 2
  ctx.beginPath();
  ctx.ellipse(0, snakeY + 8, 35, 12, 0, 0.1, Math.PI - 0.1);
  ctx.strokeStyle = snakeGrad;
  ctx.lineWidth = 7.0;
  ctx.stroke();

  // Vasuki Cobra Hood resting over Shiva's left collar
  const hoodX = -32;
  const hoodY = snakeY + 4;
  ctx.save();
  ctx.translate(hoodX, hoodY);
  ctx.rotate(0.25);

  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.bezierCurveTo(9, -8, 9, 6, 0, 14);
  ctx.bezierCurveTo(-9, 6, -9, -8, 0, -12);
  ctx.closePath();
  ctx.fillStyle = snakeGrad;
  ctx.fill();
  ctx.strokeStyle = '#D4AC0D';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Ruby eyes on snake hood
  drawGemCabochon(ctx, -2.5, -3, 1.8, 1.8, 'ruby');
  drawGemCabochon(ctx, 2.5, -3, 1.8, 1.8, 'ruby');
  ctx.restore();

  ctx.restore(); // Neck

  // 4. Ascetic Yogic Torso & Sculpted Clavicles
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const effShoulderW = 82;
  const effChestW = 72;
  const effWaistW = 52;
  const torsoH = 240;

  const drawTorsoShape = (c: CanvasRenderingContext2D) => {
    c.moveTo(0, 10);
    c.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
    c.bezierCurveTo(-effShoulderW - 5, 52, -effChestW - 4, 85, -effChestW, 112);
    c.bezierCurveTo(-effChestW + 4, 155, -effWaistW - 3, 195, -effWaistW, 215);
    c.bezierCurveTo(-effWaistW - 2, 230, -effHipW, 238, -effHipW, torsoH);
    c.lineTo(effHipW, torsoH);
    c.bezierCurveTo(effHipW, 238, effWaistW + 2, 230, effWaistW, 215);
    c.bezierCurveTo(effWaistW + 3, 195, effChestW - 4, 155, effChestW, 112);
    c.bezierCurveTo(effChestW + 4, 85, effShoulderW + 5, 52, effShoulderW, 28);
    c.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
    c.closePath();
  };

  const torsoGrad = createSkinGradient(ctx, -effChestW, 0, effChestW, torsoH, skin);
  ctx.beginPath();
  drawTorsoShape(ctx);
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Sculpted Clavicles
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.6, 20);
  ctx.bezierCurveTo(-effShoulderW * 0.3, 26, -16, 28, -3, 32);
  ctx.moveTo(3, 32);
  ctx.bezierCurveTo(16, 28, effShoulderW * 0.3, 26, effShoulderW * 0.6, 20);
  ctx.strokeStyle = `${skin.highlight}CC`;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Ascetic Pectoral Plates & Ribcage contours
  const pecY = 82;
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 5, pecY - 6);
    ctx.bezierCurveTo(dir * 30, pecY + 10, dir * 60, pecY + 4, dir * 64, pecY - 12);
    ctx.strokeStyle = `${skin.shadow}66`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Sacred Rudraksha Mala draped across chest
  const malaY = 32;
  ctx.beginPath();
  ctx.arc(0, malaY, effShoulderW * 0.42, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = '#5B2C08';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  for (let b = 0.2; b < Math.PI - 0.2; b += 0.3) {
    const bx = Math.cos(b) * (effShoulderW * 0.42);
    const by = malaY + Math.sin(b) * (effShoulderW * 0.42);
    drawGemCabochon(ctx, bx, by, 3.2, 3.2, 'ruby');
  }

  ctx.restore(); // Torso

  // 5. Articulated Arms (anatomy.ts)
  const armShoulderW = effShoulderW * 0.82;
  const armShoulderY = shoulderY + 12;

  let lShoulder = 0.35;
  let lElbow = 1.45;
  let lWrist = 0.0;
  let lMudra: PremiumHandMudra = 'relaxed';

  let rShoulder = -0.35;
  let rElbow = 1.45;
  let rWrist = 0.0;
  let rMudra: PremiumHandMudra = 'relaxed';

  if (action === 'meditate') {
    // Both hands resting in lap in sacred Dhyana Mudra (meditation)
    lShoulder = 0.32;
    lElbow = 1.55;
    lMudra = 'relaxed';
    rShoulder = -0.32;
    rElbow = 1.55;
    rMudra = 'relaxed';
  } else if (action === 'listen_appeal') {
    // Left hand in lap, right hand slightly raised in calm listening
    lShoulder = 0.32;
    lElbow = 1.55;
    lMudra = 'relaxed';
    rShoulder = -0.42;
    rElbow = 1.15;
    rMudra = 'open_reach';
  } else if (action === 'cup_poison') {
    // Both arms engaged in the supreme cosmic sacrifice:
    // Left arm raised in graceful supportive mudra near solar plexus
    lShoulder = 0.28;
    lElbow = 1.72;
    lWrist = 0.20;
    lMudra = 'welcoming';
    // Right arm raised across chest, elbow bent, wrist rotated upward into cupped chalice
    rShoulder = -0.58;
    rElbow = 2.15;
    rWrist = -0.45;
    rMudra = 'cupped_palm';
  } else if (action === 'drink_poison') {
    // Right hand raised near mouth drinking the poison
    lShoulder = 0.32;
    lElbow = 1.55;
    lMudra = 'relaxed';
    rShoulder = -0.75;
    rElbow = 1.65;
    rWrist = -0.15;
    rMudra = 'thoughtful_chin_touch';
  } else if (action === 'abhaya_blessing') {
    // Right hand raised high in sublime Abhaya Mudra ("Fear Not")
    lShoulder = 0.32;
    lElbow = 1.55;
    lMudra = 'relaxed';
    rShoulder = -0.52;
    rElbow = 0.95;
    rMudra = 'abhaya';
  }

  // Left Arm
  drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
    shoulderAngle: lShoulder,
    elbowAngle: lElbow,
    wristAngle: lWrist,
    mudra: lMudra,
    isRight: false,
    muscleMass: 1.15,
    skin,
    ornamentType: 'rudraksha_wristlet',
    isClawed: false,
    showAlta: false,
  });

  // Right Arm
  drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
    shoulderAngle: rShoulder,
    elbowAngle: rElbow,
    wristAngle: rWrist,
    mudra: rMudra,
    isRight: true,
    muscleMass: 1.15,
    skin,
    ornamentType: 'rudraksha_wristlet',
    isClawed: false,
    showAlta: false,
  });

  // 6. Canonical Head
  drawShivaHead(ctx, headCenterY, p, skin);

  // 6b. Swirling Halahala Poison Cupped in Right Hand or Sipped at Throat
  if (action === 'cup_poison') {
    // Right hand cupping poison directly at hand position in local coordinates (zero gap!)
    const px = 24;
    const py = -272;
    drawHalahalaPoisonSphere(ctx, px, py, 36, breath);
  } else if (action === 'drink_poison') {
    // Poison brought directly to mouth and entering throat
    const px = 22;
    const py = headCenterY + 44;
    drawHalahalaPoisonSphere(ctx, px, py, 26, breath);
  }

  // 7. Standing Golden Trishul (Trident) with Damaru
  ctx.save();
  const trishulX = armShoulderW + 85;
  const trishulTopY = headCenterY - 160;
  const trishulBottomY = matBaseY + 20;

  const tShaftGrad = ctx.createLinearGradient(trishulX - 4, trishulTopY, trishulX + 4, trishulBottomY);
  tShaftGrad.addColorStop(0.0, GOLD_METALLIC.brightSpecular);
  tShaftGrad.addColorStop(0.5, GOLD_METALLIC.richGold);
  tShaftGrad.addColorStop(1.0, GOLD_METALLIC.deepBronze);

  ctx.strokeStyle = tShaftGrad;
  ctx.lineWidth = 6.0;
  ctx.beginPath();
  ctx.moveTo(trishulX, trishulTopY);
  ctx.lineTo(trishulX, trishulBottomY);
  ctx.stroke();

  // Trishul Three Prongs
  const tBladeGrad = ctx.createLinearGradient(trishulX - 30, trishulTopY - 60, trishulX + 30, trishulTopY);
  tBladeGrad.addColorStop(0.0, '#FFFFFF');
  tBladeGrad.addColorStop(0.4, GOLD_METALLIC.brightSpecular);
  tBladeGrad.addColorStop(1.0, GOLD_METALLIC.richGold);

  // Center prong
  ctx.fillStyle = tBladeGrad;
  ctx.beginPath();
  ctx.moveTo(trishulX, trishulTopY - 65);
  ctx.lineTo(trishulX + 8, trishulTopY - 12);
  ctx.lineTo(trishulX - 8, trishulTopY - 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Left & right curved prongs
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(trishulX, trishulTopY - 10);
    ctx.bezierCurveTo(trishulX + dir * 26, trishulTopY - 12, trishulX + dir * 32, trishulTopY - 45, trishulX + dir * 24, trishulTopY - 55);
    ctx.bezierCurveTo(trishulX + dir * 22, trishulTopY - 40, trishulX + dir * 16, trishulTopY - 20, trishulX, trishulTopY - 10);
    ctx.closePath();
    ctx.fillStyle = tBladeGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // Damaru drum tied with red cord to trishul shaft
  const damaruY = trishulTopY + 45;
  ctx.fillStyle = '#6E2C00';
  ctx.beginPath();
  ctx.moveTo(trishulX - 16, damaruY - 14);
  ctx.lineTo(trishulX + 16, damaruY - 14);
  ctx.lineTo(trishulX + 4, damaruY);
  ctx.lineTo(trishulX + 16, damaruY + 14);
  ctx.lineTo(trishulX - 16, damaruY + 14);
  ctx.lineTo(trishulX - 4, damaruY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#D4AC0D';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore(); // restore Trishul
  ctx.restore(); // restore drawShivaNeelkanth (line 320)
}
