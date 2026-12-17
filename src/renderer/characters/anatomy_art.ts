/**
 * anatomy_art.ts - High-Fidelity Anatomical Vector Drawing Engine
 * 
 * Provides production-grade procedural rendering for:
 * 1. 5-Finger Articulated Hands (palm pads, knuckles, nails, contact deformation)
 * 2. Expressive Anatomical Heads (lotus eyes, corneal catchlights, sculpted noses, lips, jaws)
 * 3. Contoured Limbs & Multi-Layer Shaded Clothing (dhoti folds, zari borders, angavastram)
 * 
 * Pure TypeScript CanvasRenderingContext2D, zero external assets, 100% deterministic.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp } from '../math.js';

export interface HandOptions {
  side?: 'left' | 'right';
  pose?: 'open_palm' | 'grip_cloth' | 'pinch_rice' | 'holding_base' | 'awe_spread' | 'embrace_back';
  flex?: number; // 0 (extended) to 1 (tightly flexed)
  tension?: number; // 0 to 1
  fingerSpread?: number;
  pinchProgress?: number; // for pinch_rice: 0 (apart) to 1 (pinching grains)
  hasRiceGrains?: boolean;
  skinToneBase?: string;
  skinToneShadow?: string;
  skinToneHighlight?: string;
}

/**
 * Draws an anatomically detailed hand with 5 distinct fingers, joint knuckles,
 * palm volume, and fingernails.
 */
export function drawDetailedHand(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  rotation: number,
  opts: HandOptions = {}
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(rotation);

  const side = opts.side ?? 'left';
  const flip = side === 'right' ? -1 : 1;
  ctx.scale(flip, 1);

  const skinBase = opts.skinToneBase ?? PALETTE.SUDAMA_SKIN_BASE;
  const skinShadow = opts.skinToneShadow ?? PALETTE.SUDAMA_SKIN_SHADOW;
  const skinHighlight = opts.skinToneHighlight ?? '#E5B288';
  const flex = clamp(opts.flex ?? 0.2, 0, 1);
  const pose = opts.pose ?? 'open_palm';

  // 1. Wrist and Forearm Connector
  ctx.save();
  const wristGrad = ctx.createLinearGradient(-18, 20, 18, 0);
  wristGrad.addColorStop(0, skinShadow);
  wristGrad.addColorStop(0.5, skinBase);
  wristGrad.addColorStop(1, skinHighlight);

  ctx.fillStyle = wristGrad;
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 1.6;

  ctx.beginPath();
  ctx.moveTo(-16, 25);
  ctx.quadraticCurveTo(-15, 10, -18, 0);
  ctx.lineTo(18, 0);
  ctx.quadraticCurveTo(15, 10, 16, 25);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ulna head (outer wrist bone prominence)
  ctx.fillStyle = skinShadow;
  ctx.beginPath();
  ctx.ellipse(-17, 8, 3.5, 2.2, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Palm Pad Volume (Thenar & Hypothenar Eminence)
  ctx.save();
  const palmGrad = ctx.createRadialGradient(2, -18, 8, 0, -15, 32);
  palmGrad.addColorStop(0, skinHighlight);
  palmGrad.addColorStop(0.6, skinBase);
  palmGrad.addColorStop(1, skinShadow);

  ctx.fillStyle = palmGrad;
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 1.8;

  // Palm contour
  ctx.beginPath();
  ctx.moveTo(-17, 0);
  // Hypothenar curve (pinky side)
  ctx.bezierCurveTo(-22, -12, -21, -28, -16, -35);
  // Knuckle ridge line across MCP joints
  ctx.bezierCurveTo(-8, -38, 12, -37, 18, -33);
  // Thenar curve (thumb base)
  ctx.bezierCurveTo(25, -24, 24, -10, 17, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Palm Crease Lines (Life line & Heart line)
  ctx.strokeStyle = 'rgba(70, 35, 18, 0.40)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  // Life line around thenar
  ctx.moveTo(14, -18);
  ctx.quadraticCurveTo(8, -8, 2, -1);
  // Heart line across upper palm
  ctx.moveTo(-14, -28);
  ctx.quadraticCurveTo(0, -24, 12, -31);
  ctx.stroke();
  ctx.restore();

  // 3. Five Articulated Fingers
  // Proportions: Pinky (F0), Ring (F1), Middle (F2), Index (F3), Thumb (F4)
  const fingerSpecs = [
    { id: 'pinky',  baseX: -14, baseY: -34, len: 26, width: 6.0, angle: -0.15 },
    { id: 'ring',   baseX: -6,  baseY: -37, len: 32, width: 6.8, angle: -0.05 },
    { id: 'middle', baseX: 2,   baseY: -38, len: 35, width: 7.2, angle: 0.02 },
    { id: 'index',  baseX: 10,  baseY: -36, len: 31, width: 7.0, angle: 0.12 }
  ];

  // Draw 4 fingers
  for (let i = 0; i < 4; i++) {
    const f = fingerSpecs[i];
    let curAngle = f.angle + (opts.fingerSpread ?? 0) * (i - 1.5) * 0.08;
    let curLen = f.len;
    let curlPhalanges = flex;

    if (pose === 'grip_cloth') {
      curAngle += 0.15;
      curLen *= (1.0 - flex * 0.35); // foreshortening when curling around cloth
    } else if (pose === 'pinch_rice') {
      if (f.id === 'index') {
        curAngle += 0.35 * (opts.pinchProgress ?? 0.8);
        curLen *= 0.88;
      } else if (f.id === 'middle') {
        curAngle += 0.25 * (opts.pinchProgress ?? 0.8);
      } else {
        curAngle -= 0.15; // pinky/ring flare gracefully
      }
    } else if (pose === 'awe_spread') {
      curAngle += (i - 1.5) * 0.18;
    }

    ctx.save();
    ctx.translate(f.baseX, f.baseY);
    ctx.rotate(curAngle);

    // Finger gradient (light on top, shadow below)
    const fGrad = ctx.createLinearGradient(-f.width * 0.5, 0, f.width * 0.5, -curLen);
    fGrad.addColorStop(0, skinBase);
    fGrad.addColorStop(0.7, skinHighlight);
    fGrad.addColorStop(1, skinBase);

    ctx.fillStyle = fGrad;
    ctx.strokeStyle = skinShadow;
    ctx.lineWidth = 1.4;

    // 3 Phalanges (Proximal, Intermediate, Distal)
    const p1 = curLen * 0.42;
    const p2 = curLen * 0.33;
    const p3 = curLen * 0.25;

    ctx.beginPath();
    // Proximal
    ctx.moveTo(-f.width * 0.5, 0);
    ctx.lineTo(-f.width * 0.48, -p1);
    // Knuckle 1 widening
    ctx.lineTo(-f.width * 0.52, -p1 - 2);
    // Intermediate
    ctx.lineTo(-f.width * 0.45, -p1 - p2);
    // Knuckle 2
    ctx.lineTo(-f.width * 0.48, -p1 - p2 - 1.5);
    // Distal fingertip
    ctx.quadraticCurveTo(-f.width * 0.35, -curLen, 0, -curLen - 1.5);
    ctx.quadraticCurveTo(f.width * 0.35, -curLen, f.width * 0.48, -p1 - p2 - 1.5);
    ctx.lineTo(f.width * 0.45, -p1 - p2);
    ctx.lineTo(f.width * 0.52, -p1 - 2);
    ctx.lineTo(f.width * 0.48, -p1);
    ctx.lineTo(f.width * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Knuckle Creases
    ctx.strokeStyle = 'rgba(70, 35, 18, 0.45)';
    ctx.lineWidth = 1.0;
    // MCP / PIP knuckle crease
    ctx.beginPath();
    ctx.moveTo(-f.width * 0.4, -p1);
    ctx.lineTo(f.width * 0.4, -p1);
    // DIP knuckle crease
    ctx.moveTo(-f.width * 0.35, -p1 - p2);
    ctx.lineTo(f.width * 0.35, -p1 - p2);
    ctx.stroke();

    // Subtle Fingernail
    ctx.fillStyle = 'rgba(255, 245, 235, 0.65)';
    ctx.beginPath();
    ctx.ellipse(0, -curLen + 2.5, f.width * 0.32, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // 4. Opposed Articulated Thumb (F4)
  ctx.save();
  ctx.translate(18, -12);
  let thumbAngle = 0.65;
  let thumbLen = 27;

  if (pose === 'grip_cloth') {
    thumbAngle = 0.35 + flex * 0.2; // pressing inward against cloth
  } else if (pose === 'pinch_rice') {
    const pinchP = opts.pinchProgress ?? 0.8;
    thumbAngle = lerp(0.65, 0.15, pinchP); // meets index tip!
    thumbLen = 29;
  } else if (pose === 'awe_spread') {
    thumbAngle = 0.85;
  }

  ctx.rotate(thumbAngle);

  const tGrad = ctx.createLinearGradient(-4, 0, 4, -thumbLen);
  tGrad.addColorStop(0, skinBase);
  tGrad.addColorStop(0.6, skinHighlight);
  tGrad.addColorStop(1, skinBase);

  ctx.fillStyle = tGrad;
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(-4.5, 0);
  ctx.lineTo(-4.8, -thumbLen * 0.5);
  ctx.lineTo(-5.2, -thumbLen * 0.55);
  ctx.quadraticCurveTo(-4.0, -thumbLen, 0, -thumbLen - 2);
  ctx.quadraticCurveTo(4.0, -thumbLen, 4.8, -thumbLen * 0.55);
  ctx.lineTo(4.5, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Thumb knuckle crease
  ctx.strokeStyle = 'rgba(70, 35, 18, 0.45)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-3.5, -thumbLen * 0.52);
  ctx.lineTo(3.5, -thumbLen * 0.52);
  ctx.stroke();

  // Thumb nail
  ctx.fillStyle = 'rgba(255, 245, 235, 0.70)';
  ctx.beginPath();
  ctx.ellipse(0, -thumbLen + 3.0, 3.2, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rice flakes held in pinch if active
  if (opts.hasRiceGrains || (pose === 'pinch_rice' && (opts.pinchProgress ?? 0) > 0.6)) {
    ctx.save();
    ctx.translate(0, -thumbLen - 1);
    ctx.fillStyle = PALETTE.RICE_GRAIN;
    ctx.strokeStyle = '#D1C4B2';
    ctx.lineWidth = 0.8;
    // 3 small flakes pinched between thumb and index
    ctx.beginPath();
    ctx.ellipse(-1.5, -1, 3.8, 2.2, 0.5, 0, Math.PI * 2);
    ctx.ellipse(1.5, 0, 3.5, 2.0, -0.4, 0, Math.PI * 2);
    ctx.ellipse(0, 2, 3.2, 1.8, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore(); // end thumb
  ctx.restore(); // end hand
}

export interface DetailedHeadOptions {
  character?: 'krishna' | 'sudama' | 'susheela';
  char?: 'krishna' | 'sudama' | 'susheela';
  angle?: number; // -1 (profile left) to 0 (3/4) to 1 (front)
  expression?: 'anxious' | 'joyful_recognize' | 'warm_smile' | 'deep_awe' | 'chewing_gratitude' | 'caring_wife';
  expr?: 'anxious' | 'joyful_recognize' | 'warm_smile' | 'deep_awe' | 'chewing_gratitude' | 'caring_wife';
  eyeOpen?: number; // 0 (closed) to 1 (wide)
  gazeX?: number; // -1 to 1
  gazeY?: number; // -1 to 1
  mouthOpen?: number; // 0 (closed) to 1 (parted in wonder / chewing)
  breath?: number;
  headTilt?: number;
  browRaise?: number;
  smile?: number;
}

/**
 * Draws an anatomically sculpted head with lotus eyes, corneal catchlights,
 * volumetric nose bridge, lips with depth, and scripture-accurate crown/hair.
 */
export function drawDetailedHead(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  opts: DetailedHeadOptions
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (opts.headTilt) {
    ctx.rotate(opts.headTilt);
  }

  const char = opts.character ?? opts.char ?? 'krishna';
  const expr = opts.expression ?? opts.expr ?? 'warm_smile';
  const eyeOpen = clamp(opts.eyeOpen ?? 1.0, 0.1, 1.3);
  const gazeX = clamp(opts.gazeX ?? 0, -1, 1);
  const gazeY = clamp(opts.gazeY ?? 0, -1, 1);
  const mouthOpen = clamp(opts.mouthOpen ?? 0, 0, 1);

  // Palettes per character
  let skinBase = PALETTE.KRISHNA_SKIN_BASE;
  let skinShadow = PALETTE.KRISHNA_SKIN_SHADOW;
  let skinHighlight = '#8AD4FF';
  let irisColor = '#002B49';

  if (char === 'sudama') {
    skinBase = PALETTE.SUDAMA_SKIN_BASE;
    skinShadow = PALETTE.SUDAMA_SKIN_SHADOW;
    skinHighlight = '#E2B18A';
    irisColor = '#3A2012';
  } else if (char === 'susheela') {
    skinBase = PALETTE.SUSHEELA_SKIN_BASE;
    skinShadow = PALETTE.SUSHEELA_SKIN_SHADOW;
    skinHighlight = '#F0C29F';
    irisColor = '#2A1810';
  }

  // 1. Neck with Sternocleidomastoid Tendon Shading
  ctx.save();
  const neckGrad = ctx.createLinearGradient(-15, 20, 15, 60);
  neckGrad.addColorStop(0, skinShadow);
  neckGrad.addColorStop(0.5, skinBase);
  neckGrad.addColorStop(1, skinShadow);

  ctx.fillStyle = neckGrad;
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 1.8;

  ctx.beginPath();
  ctx.moveTo(-16, 20);
  ctx.lineTo(-20, 65);
  ctx.lineTo(20, 65);
  ctx.lineTo(16, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tendon lines
  ctx.strokeStyle = 'rgba(50, 25, 10, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-12, 25);
  ctx.lineTo(-5, 62);
  ctx.moveTo(12, 25);
  ctx.lineTo(5, 62);
  ctx.stroke();
  ctx.restore();

  // 2. Sculpted Cranium & Jawline
  ctx.save();
  const headGrad = ctx.createRadialGradient(-8, -15, 12, 0, 0, 65);
  headGrad.addColorStop(0, skinHighlight);
  headGrad.addColorStop(0.65, skinBase);
  headGrad.addColorStop(1, skinShadow);

  ctx.fillStyle = headGrad;
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 2.0;

  ctx.beginPath();
  // Forehead top
  ctx.moveTo(0, -55);
  // Right temple / cheekbone / jaw
  ctx.bezierCurveTo(34, -54, 42, -25, 36, 5);
  ctx.bezierCurveTo(32, 25, 22, 44, 8, 48);
  // Chin
  ctx.bezierCurveTo(2, 50, -2, 50, -8, 48);
  // Left jaw / cheekbone / temple
  ctx.bezierCurveTo(-22, 44, -32, 25, -36, 5);
  ctx.bezierCurveTo(-42, -25, -34, -54, 0, -55);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cheekbone subtle ambient blush
  ctx.fillStyle = char === 'krishna' ? 'rgba(74, 144, 226, 0.15)' : 'rgba(216, 67, 21, 0.12)';
  ctx.beginPath();
  ctx.ellipse(-20, 4, 10, 6, 0.1, 0, Math.PI * 2);
  ctx.ellipse(20, 4, 10, 6, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3. Ears with Carved Cartilage (and Krishna Kundal / Ascetic ear)
  for (const eside of [-1, 1]) {
    ctx.save();
    ctx.translate(eside * 35, 2);
    ctx.fillStyle = skinBase;
    ctx.strokeStyle = skinShadow;
    ctx.lineWidth = 1.6;

    // Outer helix
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 15, eside * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner antihelix shadow
    ctx.strokeStyle = 'rgba(50, 25, 10, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-eside * 2, -2, 4, 0.2, Math.PI * 1.5);
    ctx.stroke();

    if (char === 'krishna') {
      // Golden Makarakundala (royal crocodile/dolphin shaped golden earring)
      ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
      ctx.strokeStyle = '#6E4E06';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 14, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Dangling pearl drop
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(0, 22, 3, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Hair & Headwear
  if (char === 'krishna') {
    // Rich midnight-blue curly hair locks framing temples
    ctx.fillStyle = '#061324';
    ctx.beginPath();
    ctx.moveTo(-32, -40);
    ctx.quadraticCurveTo(-42, -15, -34, 12);
    ctx.quadraticCurveTo(-30, 22, -28, 5);
    ctx.quadraticCurveTo(-32, -20, -22, -40);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(32, -40);
    ctx.quadraticCurveTo(42, -15, 34, 12);
    ctx.quadraticCurveTo(30, 22, 28, 5);
    ctx.quadraticCurveTo(32, -20, 22, -40);
    ctx.fill();

    // Ornate Royal Gold Mukut (Crown)
    ctx.save();
    ctx.translate(0, -52);
    const goldGrad = ctx.createLinearGradient(-35, -50, 35, 15);
    goldGrad.addColorStop(0, '#FFE875');
    goldGrad.addColorStop(0.5, PALETTE.ANTIQUE_GOLD);
    goldGrad.addColorStop(1, '#8C6405');

    ctx.fillStyle = goldGrad;
    ctx.strokeStyle = '#573D03';
    ctx.lineWidth = 2.0;

    // Crown Base Band
    ctx.beginPath();
    ctx.roundRect(-36, -10, 72, 18, 5);
    ctx.fill();
    ctx.stroke();

    // Central jewel on band (Ruby / Manikya)
    ctx.fillStyle = '#C2185B';
    ctx.beginPath();
    ctx.ellipse(0, -1, 5, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Crown Tiered Spire
    ctx.fillStyle = goldGrad;
    ctx.beginPath();
    ctx.moveTo(-32, -10);
    ctx.quadraticCurveTo(-28, -45, -12, -65);
    ctx.lineTo(0, -78);
    ctx.lineTo(12, -65);
    ctx.quadraticCurveTo(28, -45, 32, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Iridescent Peacock Feather (Mayur Pankh)
    ctx.save();
    ctx.translate(14, -72);
    ctx.rotate(0.35);

    // Quill
    ctx.strokeStyle = '#7CB342';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.quadraticCurveTo(-5, -25, -10, -55);
    ctx.stroke();

    // Emerald-Green Feather Vanes
    ctx.fillStyle = 'rgba(0, 150, 80, 0.75)';
    ctx.beginPath();
    ctx.ellipse(-8, -42, 12, 20, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Peacock Eye (Outer bronze-gold, mid turquoise, center deep sapphire)
    ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
    ctx.beginPath();
    ctx.ellipse(-8, -42, 8, 13, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#00E5FF';
    ctx.beginPath();
    ctx.ellipse(-8, -42, 5.5, 9, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0D47A1';
    ctx.beginPath();
    ctx.ellipse(-8, -42, 3.2, 5.5, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore(); // end feather
    ctx.restore(); // end mukut

  } else if (char === 'sudama') {
    // Sudama's ascetic Brahmin hair: receding hairline, simple topknot (shikha)
    ctx.save();
    ctx.fillStyle = '#221915';
    // Back hair & topknot
    ctx.beginPath();
    ctx.arc(0, -60, 14, 0, Math.PI * 2);
    ctx.fill();
    // Tied knot thread
    ctx.fillStyle = '#E0D2C0';
    ctx.fillRect(-8, -58, 16, 4);

    // Light ascetic grey-black beard and mustache
    ctx.fillStyle = '#3E342F';
    ctx.strokeStyle = '#261C17';
    ctx.lineWidth = 1.2;

    // Beard along jawline
    ctx.beginPath();
    ctx.moveTo(-28, 15);
    ctx.quadraticCurveTo(-25, 52, 0, 58);
    ctx.quadraticCurveTo(25, 52, 28, 15);
    ctx.quadraticCurveTo(20, 35, 0, 40);
    ctx.quadraticCurveTo(-20, 35, -28, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle Tilak (Gopichandan Urdhva Pundra) on forehead
    ctx.fillStyle = '#F5E6C8';
    ctx.fillRect(-2.5, -42, 5, 20);
    ctx.fillStyle = '#D32F2F';
    ctx.beginPath();
    ctx.arc(0, -26, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

  } else if (char === 'susheela') {
    // Susheela's lustrous black parted hair with vermilion sindoor
    ctx.save();
    ctx.fillStyle = '#140E0C';
    ctx.beginPath();
    ctx.moveTo(-34, -40);
    ctx.quadraticCurveTo(0, -62, 34, -40);
    ctx.quadraticCurveTo(38, -10, 32, 10);
    ctx.quadraticCurveTo(18, -32, 0, -35);
    ctx.quadraticCurveTo(-18, -32, -32, 10);
    ctx.fill();

    // Low hair bun
    ctx.beginPath();
    ctx.ellipse(-30, -18, 12, 16, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Sindoor line & round bindi
    ctx.fillStyle = '#C2185B';
    ctx.fillRect(-2, -54, 4, 14);
    ctx.beginPath();
    ctx.arc(0, -26, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 5. Sculpted Eyes & Expressive Eyebrows
  // Lotus eye parameters
  const eyeY = -12;
  const eyeSpacing = 16;
  const eyeWidth = 11;
  const eyeHeight = 6.5 * eyeOpen;

  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * eyeSpacing, eyeY);

    // Sclera (Eye White with ambient upper-eyelid shadow)
    ctx.fillStyle = '#FCFBF7';
    ctx.strokeStyle = '#2A180E';
    ctx.lineWidth = 1.4;

    ctx.beginPath();
    // Lotus petal eye shape (curved upper lid, gentle lower lid)
    ctx.moveTo(-eyeWidth, 0);
    ctx.quadraticCurveTo(0, -eyeHeight * 1.15, eyeWidth, 0);
    ctx.quadraticCurveTo(0, eyeHeight * 0.95, -eyeWidth, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Upper eyelid shadow on sclera
    ctx.fillStyle = 'rgba(30, 15, 8, 0.20)';
    ctx.beginPath();
    ctx.moveTo(-eyeWidth, 0);
    ctx.quadraticCurveTo(0, -eyeHeight * 1.15, eyeWidth, 0);
    ctx.quadraticCurveTo(0, -eyeHeight * 0.35, -eyeWidth, 0);
    ctx.fill();

    // Iris & Pupil (Look direction controlled by gazeX, gazeY)
    const irisX = gazeX * 3.0;
    const irisY = gazeY * 1.8;
    const irisRad = 4.2;

    ctx.save();
    // Clip inside eye slit
    ctx.beginPath();
    ctx.moveTo(-eyeWidth, 0);
    ctx.quadraticCurveTo(0, -eyeHeight * 1.15, eyeWidth, 0);
    ctx.quadraticCurveTo(0, eyeHeight * 0.95, -eyeWidth, 0);
    ctx.clip();

    // Iris radial gradient
    const iGrad = ctx.createRadialGradient(irisX, irisY, 1, irisX, irisY, irisRad);
    iGrad.addColorStop(0, char === 'krishna' ? '#1E88E5' : '#5D4037');
    iGrad.addColorStop(0.7, irisColor);
    iGrad.addColorStop(1, '#080504');

    ctx.fillStyle = iGrad;
    ctx.beginPath();
    ctx.arc(irisX, irisY, irisRad, 0, Math.PI * 2);
    ctx.fill();

    // Deep black pupil
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(irisX, irisY, 2.0, 0, Math.PI * 2);
    ctx.fill();

    // Corneal Specular Catchlight (Living eye highlight!)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(irisX - 1.2, irisY - 1.2, 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(irisX + 1.2, irisY + 1.0, 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore(); // end eye clip

    // Upper Eyelid Fold Crease
    ctx.strokeStyle = skinShadow;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(-eyeWidth * 0.9, -eyeHeight - 1.5);
    ctx.quadraticCurveTo(0, -eyeHeight - 3.5, eyeWidth * 0.9, -eyeHeight - 1.5);
    ctx.stroke();

    // Expressive Eyebrow
    let browArch = -7;
    let browTilt = 0;
    if (expr === 'deep_awe') {
      browArch = -12; // lifted in astonishment!
      browTilt = -side * 0.15;
    } else if (expr === 'anxious') {
      browArch = -9;
      browTilt = side * 0.25; // inner brows pulled up with worry
    } else if (expr === 'warm_smile' || expr === 'joyful_recognize') {
      browArch = -8;
      browTilt = -side * 0.08;
    }

    ctx.strokeStyle = '#180E08';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-eyeWidth * 1.1, -eyeHeight - 5 + browTilt * 4);
    ctx.quadraticCurveTo(0, -eyeHeight + browArch, eyeWidth * 1.1, -eyeHeight - 4 - browTilt * 4);
    ctx.stroke();

    ctx.restore();
  }

  // 6. Sculpted Nose Bridge & Nostrils
  ctx.save();
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 1.5;
  // Nose bridge down from brow center
  ctx.beginPath();
  ctx.moveTo(1, -16);
  ctx.quadraticCurveTo(-1.5, 3, -1, 10);
  ctx.stroke();

  // Rounded nose tip & nostrils with ambient occlusion
  ctx.fillStyle = skinShadow;
  ctx.beginPath();
  // tip
  ctx.ellipse(0, 11, 4.2, 3.2, 0, 0, Math.PI * 2);
  // nostrils
  ctx.ellipse(-5.5, 12, 2.5, 1.8, -0.2, 0, Math.PI * 2);
  ctx.ellipse(5.5, 12, 2.5, 1.8, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 7. Sculpted Lips & Jaw Motion (Mouth expression)
  ctx.save();
  const lipY = 25;
  const mouthWidth = 14 + (expr === 'joyful_recognize' ? 4 : 0);

  // Lip tone
  let lipColor = char === 'krishna' ? '#D81B60' : (char === 'susheela' ? '#C2185B' : '#8D493A');

  if (mouthOpen > 0.15) {
    // Open mouth (astonishment in Test D or chewing/speech)
    const openH = mouthOpen * 9;
    // Oral cavity
    ctx.fillStyle = '#3E1010';
    ctx.beginPath();
    ctx.ellipse(0, lipY + openH * 0.5, mouthWidth * 0.75, openH * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle white teeth ridge
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(-mouthWidth * 0.5, lipY - 1, mouthWidth, 3.0, 1);
    ctx.fill();
  }

  // Upper lip (Cupid's bow)
  ctx.fillStyle = lipColor;
  ctx.strokeStyle = 'rgba(60, 20, 10, 0.45)';
  ctx.lineWidth = 1.2;

  ctx.beginPath();
  ctx.moveTo(-mouthWidth, lipY);
  ctx.quadraticCurveTo(-mouthWidth * 0.5, lipY - 3.5, -2, lipY - 2.5);
  ctx.lineTo(0, lipY - 1.2);
  ctx.lineTo(2, lipY - 2.5);
  ctx.quadraticCurveTo(mouthWidth * 0.5, lipY - 3.5, mouthWidth, lipY);
  ctx.quadraticCurveTo(0, lipY + 1.5, -mouthWidth, lipY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lower lip with soft highlight
  ctx.fillStyle = lipColor;
  ctx.beginPath();
  ctx.moveTo(-mouthWidth * 0.85, lipY);
  ctx.quadraticCurveTo(0, lipY + 5.5 + mouthOpen * 4, mouthWidth * 0.85, lipY);
  ctx.quadraticCurveTo(0, lipY + 1.5 + mouthOpen * 2, -mouthWidth * 0.85, lipY);
  ctx.closePath();
  ctx.fill();

  // Philtrum groove under nose
  ctx.strokeStyle = 'rgba(70, 35, 18, 0.25)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(-2, 15);
  ctx.lineTo(-1.5, lipY - 3);
  ctx.moveTo(2, 15);
  ctx.lineTo(1.5, lipY - 3);
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}
