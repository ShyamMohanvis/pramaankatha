/**
 * art_primitives.ts - Art-Quality Rendering Primitives for Milestone 004b
 * 
 * Adheres strictly to the visual style of the reference video:
 * - Soft painterly edges with clean 1.0px ink contour strokes
 * - Continuous gradients (warm earthy browns, rich yellows, deep night tones)
 * - Clear, readable silhouettes with grounded contact shadows
 * - Anatomically proportionate human characters (no oversized/distorted limbs)
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp } from '../math.js';

export interface FaceOptions {
  char: 'krishna' | 'sudama' | 'susheela';
  expr?: 'neutral' | 'recognize' | 'warm_smile' | 'loving_bliss' | 'wonder' | 'deep_awe' | 'gratitude_tear';
  eyeOpen?: number;      // 0 (closed) to 1.2 (wide awe)
  gazeX?: number;        // -1 (left) to 1 (right)
  gazeY?: number;        // -1 (up) to 1 (down)
  browRaise?: number;    // -1 (furrowed) to 1 (lifted high)
  mouthOpen?: number;    // 0 (closed) to 1 (open jaw)
  chewing?: number;      // 0 to 1 (mandibular chewing displacement)
  headTilt?: number;     // radians
  scale?: number;
  smile?: number;
}

/**
 * Draws an expressive, anatomically proportioned head.
 */
export function drawArtFace(ctx: CanvasRenderingContext2D, x: number, y: number, opts: FaceOptions) {
  ctx.save();
  ctx.translate(x, y);
  const scale = opts.scale ?? 1.0;
  ctx.scale(scale, scale);
  ctx.rotate(opts.headTilt ?? 0);

  const char = opts.char;
  const expr = opts.expr ?? 'neutral';
  const eyeOpen = clamp(opts.eyeOpen ?? 0.85, 0, 1.3);
  const gazeX = clamp(opts.gazeX ?? 0, -1, 1);
  const gazeY = clamp(opts.gazeY ?? 0, -1, 1);
  const browRaise = opts.browRaise ?? (expr === 'deep_awe' ? 0.8 : (expr === 'recognize' ? 0.5 : 0));
  const mouthOpen = clamp(opts.mouthOpen ?? 0, 0, 1);
  const chew = (opts.chewing ?? 0) * Math.sin(Date.now() * 0.01);

  // 1. Skin Palette
  let skinBase = PALETTE.SUDAMA_SKIN_BASE;
  let skinShadow = PALETTE.SUDAMA_SKIN_SHADOW;
  let skinHighlight = '#E2B892';

  if (char === 'krishna') {
    skinBase = PALETTE.KRISHNA_SKIN_BASE; // Divine radiant blue/dusk
    skinShadow = PALETTE.KRISHNA_SKIN_SHADOW;
    skinHighlight = '#70B5F9';
  } else if (char === 'susheela') {
    skinBase = '#CF9B72';
    skinShadow = '#8C5A37';
    skinHighlight = '#E8BD98';
  }

  // 2. Cranium & Jaw Silhouette
  const headGrad = ctx.createRadialGradient(-5, -15, 10, 0, 0, 48);
  headGrad.addColorStop(0, skinHighlight);
  headGrad.addColorStop(0.65, skinBase);
  headGrad.addColorStop(1, skinShadow);

  ctx.fillStyle = headGrad;
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 1.2;

  // Sculpted head contour
  ctx.beginPath();
  ctx.moveTo(0, -42);
  ctx.bezierCurveTo(24, -42, 28, -20, 26, 6);
  // Cheekbone to jawline
  ctx.bezierCurveTo(24, 22, 16, 36 + chew * 2, 0, 39 + chew * 3);
  ctx.bezierCurveTo(-16, 36 + chew * 2, -24, 22, -26, 6);
  ctx.bezierCurveTo(-28, -20, -24, -42, 0, -42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 3. Ears
  for (const eside of [-1, 1]) {
    ctx.save();
    ctx.translate(eside * 26, 2);
    ctx.fillStyle = skinBase;
    ctx.strokeStyle = skinShadow;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 11, eside * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (char === 'krishna') {
      // Golden Kundala
      ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
      ctx.beginPath();
      ctx.arc(0, 10, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Hair & Headwear
  if (char === 'krishna') {
    // Rich midnight curls framing forehead
    ctx.fillStyle = '#061324';
    ctx.beginPath();
    ctx.moveTo(-26, -30);
    ctx.quadraticCurveTo(-32, -10, -25, 12);
    ctx.quadraticCurveTo(-22, 0, -20, -32);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(26, -30);
    ctx.quadraticCurveTo(32, -10, 25, 12);
    ctx.quadraticCurveTo(22, 0, 20, -32);
    ctx.fill();

    // Royal Golden Mukut (Crown)
    ctx.save();
    ctx.translate(0, -40);
    const goldGrad = ctx.createLinearGradient(-26, -40, 26, 10);
    goldGrad.addColorStop(0, '#FFF176');
    goldGrad.addColorStop(0.5, PALETTE.ANTIQUE_GOLD);
    goldGrad.addColorStop(1, '#8C6405');

    ctx.fillStyle = goldGrad;
    ctx.strokeStyle = '#5E4103';
    ctx.lineWidth = 1.4;

    ctx.beginPath();
    ctx.roundRect(-26, -6, 52, 12, 3);
    ctx.fill();
    ctx.stroke();

    // Crown spire
    ctx.beginPath();
    ctx.moveTo(-22, -6);
    ctx.quadraticCurveTo(-15, -35, 0, -48);
    ctx.quadraticCurveTo(15, -35, 22, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ruby jewel center
    ctx.fillStyle = '#C2185B';
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Peacock feather (Mayur Pankh)
    ctx.save();
    ctx.translate(10, -45);
    ctx.rotate(0.35);
    ctx.strokeStyle = '#7CB342';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(-4, -28);
    ctx.stroke();

    ctx.fillStyle = 'rgba(0, 150, 80, 0.85)';
    ctx.beginPath();
    ctx.ellipse(-4, -20, 8, 14, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
    ctx.beginPath();
    ctx.ellipse(-4, -20, 5, 9, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0D47A1';
    ctx.beginPath();
    ctx.ellipse(-4, -20, 2.5, 4.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();

  } else if (char === 'sudama') {
    // Ascetic hair and topknot
    ctx.fillStyle = '#261B16';
    ctx.beginPath();
    ctx.arc(0, -46, 11, 0, Math.PI * 2);
    ctx.fill();

    // Ascetic neat greyish-black beard and mustache
    ctx.fillStyle = '#3A2E28';
    ctx.strokeStyle = '#1F1511';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(-22, 10);
    ctx.quadraticCurveTo(-18, 38, 0, 44);
    ctx.quadraticCurveTo(18, 38, 22, 10);
    ctx.quadraticCurveTo(16, 26, 0, 28);
    ctx.quadraticCurveTo(-16, 26, -22, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Forehead Tilak (Gopichandan)
    ctx.fillStyle = '#FFF8E1';
    ctx.fillRect(-2, -32, 4, 15);
    ctx.fillStyle = '#D32F2F';
    ctx.beginPath();
    ctx.arc(0, -20, 1.5, 0, Math.PI * 2);
    ctx.fill();

  } else if (char === 'susheela') {
    // Susheela's lustrous hair and bun
    ctx.fillStyle = '#140D0A';
    ctx.beginPath();
    ctx.moveTo(-26, -28);
    ctx.quadraticCurveTo(0, -46, 26, -28);
    ctx.quadraticCurveTo(28, 2, 22, 16);
    ctx.quadraticCurveTo(14, -20, 0, -22);
    ctx.quadraticCurveTo(-14, -20, -22, 16);
    ctx.closePath();
    ctx.fill();

    // Hair bun on side
    ctx.beginPath();
    ctx.arc(-22, -10, 10, 0, Math.PI * 2);
    ctx.fill();

    // Vermilion bindi & sindoor
    ctx.fillStyle = '#C2185B';
    ctx.beginPath();
    ctx.arc(0, -18, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-1.5, -40, 3, 10);
  }

  // 5. Eyes & Eyebrows
  const eyeY = -8;
  const eyeDist = 12;
  const eyeW = 8.5;
  const eyeH = 5.2 * eyeOpen;

  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * eyeDist, eyeY);

    if (eyeOpen < 0.15) {
      // Closed eye in bliss or gentle smile
      ctx.strokeStyle = '#2A180E';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-eyeW, 0);
      ctx.quadraticCurveTo(0, 3.5, eyeW, 0);
      ctx.stroke();
    } else {
      // Sclera
      ctx.fillStyle = '#FAF7F0';
      ctx.strokeStyle = '#24140B';
      ctx.lineWidth = 1.1;

      ctx.beginPath();
      ctx.moveTo(-eyeW, 0);
      ctx.quadraticCurveTo(0, -eyeH * 1.15, eyeW, 0);
      ctx.quadraticCurveTo(0, eyeH * 0.95, -eyeW, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Iris & Catchlight
      ctx.save();
      ctx.clip();

      const ix = gazeX * 2.2;
      const iy = gazeY * 1.5;
      ctx.fillStyle = char === 'krishna' ? '#1565C0' : '#4E342E';
      ctx.beginPath();
      ctx.arc(ix, iy, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Pupil
      ctx.fillStyle = '#050201';
      ctx.beginPath();
      ctx.arc(ix, iy, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Corneal specular catchlight
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ix - 0.9, iy - 0.9, 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Eyebrows
    const bArch = -eyeH - 3 - browRaise * 4;
    const bTilt = (expr === 'deep_awe' ? -side * 0.12 : (expr === 'recognize' ? side * 0.08 : 0));

    ctx.strokeStyle = '#1F140E';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-eyeW * 1.05, bArch + bTilt * 3);
    ctx.quadraticCurveTo(0, bArch - 3, eyeW * 1.05, bArch - bTilt * 3);
    ctx.stroke();

    ctx.restore();
  }

  // 6. Sculpted Nose
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.quadraticCurveTo(-1.2, 4, -0.5, 9);
  ctx.stroke();

  // Subtle nostril curve
  ctx.fillStyle = skinShadow;
  ctx.beginPath();
  ctx.arc(-3.5, 10, 1.4, 0, Math.PI * 2);
  ctx.arc(3.5, 10, 1.4, 0, Math.PI * 2);
  ctx.fill();

  // 7. Lips & Mouth Expression
  const lipY = 19 + chew * 2;
  const mouthW = 10 + (expr === 'warm_smile' || expr === 'loving_bliss' ? 3 : 0);
  let lipColor = char === 'krishna' ? '#C2185B' : (char === 'susheela' ? '#AD1457' : '#79392D');

  if (mouthOpen > 0.2) {
    // Open mouth in awe
    const mH = mouthOpen * 7;
    ctx.fillStyle = '#310E0E';
    ctx.beginPath();
    ctx.ellipse(0, lipY + mH * 0.5, mouthW * 0.65, mH * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Teeth line
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-mouthW * 0.45, lipY - 0.5, mouthW * 0.9, 2.2);
  }

  // Upper lip
  ctx.fillStyle = lipColor;
  ctx.beginPath();
  ctx.moveTo(-mouthW, lipY);
  ctx.quadraticCurveTo(0, lipY - 2.5, mouthW, lipY);
  ctx.quadraticCurveTo(0, lipY + 1.2, -mouthW, lipY);
  ctx.closePath();
  ctx.fill();

  // Lower lip with gentle curve
  ctx.beginPath();
  ctx.moveTo(-mouthW * 0.8, lipY);
  ctx.quadraticCurveTo(0, lipY + 4 + mouthOpen * 3, mouthW * 0.8, lipY);
  ctx.quadraticCurveTo(0, lipY + 1.5, -mouthW * 0.8, lipY);
  ctx.closePath();
  ctx.fill();

  // Tear of gratitude on Sudama's cheek
  if (expr === 'gratitude_tear' || expr === 'deep_awe') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.ellipse(9, 6, 1.2, 2.4, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draws an anatomically proportionate hand with 5 distinct articulated fingers.
 */
export function drawArtHand(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  rotation: number,
  opts: {
    side?: 'left' | 'right';
    pose?: 'open' | 'reach' | 'pinch' | 'grip' | 'cup' | 'hug_back' | 'lift';
    skinColor?: string;
    shadowColor?: string;
    hasRice?: boolean;
  } = {}
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(rotation);

  const side = opts.side ?? 'left';
  const flip = side === 'right' ? -1 : 1;
  ctx.scale(flip, 1);

  const skin = opts.skinColor ?? PALETTE.KRISHNA_SKIN_BASE;
  const shadow = opts.shadowColor ?? PALETTE.KRISHNA_SKIN_SHADOW;
  const pose = opts.pose ?? 'open';

  // Forearm & Wrist
  ctx.fillStyle = skin;
  ctx.strokeStyle = shadow;
  ctx.lineWidth = 1.2;

  ctx.beginPath();
  ctx.moveTo(-10, 20);
  ctx.lineTo(-8, 0);
  ctx.lineTo(8, 0);
  ctx.lineTo(10, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Palm
  ctx.beginPath();
  ctx.moveTo(-9, 0);
  ctx.quadraticCurveTo(-12, -10, -8, -20);
  ctx.quadraticCurveTo(0, -22, 8, -20);
  ctx.quadraticCurveTo(11, -10, 8, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Distinct Fingers (Thumb, Index, Middle, Ring, Pinky)
  if (pose === 'pinch') {
    // Precision 3-finger pinch grip (Thumb, Index, Middle touching at tip)
    // Ring & Pinky curled back
    drawFinger(ctx, -7, -18, 14, -0.6, skin, shadow); // Pinky curled
    drawFinger(ctx, -4, -20, 16, -0.4, skin, shadow); // Ring curled
    drawFinger(ctx, 0, -22, 22, 0.1, skin, shadow);   // Middle pinched forward
    drawFinger(ctx, 4, -21, 20, 0.35, skin, shadow);  // Index pinched forward
    drawFinger(ctx, 8, -10, 15, 0.95, skin, shadow);  // Thumb pinching in

    if (opts.hasRice) {
      // 3-4 individual rice flakes between finger tips
      ctx.fillStyle = '#FFF8E7';
      ctx.strokeStyle = '#D7C29E';
      ctx.lineWidth = 0.8;
      for (let r = 0; r < 3; r++) {
        ctx.save();
        ctx.translate(14 + (r % 2) * 2, -26 + r * 3);
        ctx.rotate(r * 0.6);
        ctx.beginPath();
        ctx.ellipse(0, 0, 4.5, 2.0, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

  } else if (pose === 'grip' || pose === 'lift') {
    // Hand gripping cloth corner or bundle knot
    drawFinger(ctx, 7, -8, 14, 0.8, skin, shadow);   // Thumb wrapped over
    drawFinger(ctx, 4, -20, 20, 0.2, skin, shadow);   // Index curled over
    drawFinger(ctx, 0, -21, 21, 0.1, skin, shadow);   // Middle
    drawFinger(ctx, -4, -19, 18, -0.1, skin, shadow); // Ring
    drawFinger(ctx, -7, -17, 15, -0.3, skin, shadow); // Pinky

  } else if (pose === 'hug_back') {
    // Hand flat and gentle against back in an embrace
    drawFinger(ctx, 8, -6, 14, 0.6, skin, shadow);
    drawFinger(ctx, 5, -20, 22, 0.15, skin, shadow);
    drawFinger(ctx, 1, -22, 24, 0.05, skin, shadow);
    drawFinger(ctx, -3, -20, 21, -0.05, skin, shadow);
    drawFinger(ctx, -7, -18, 17, -0.2, skin, shadow);

  } else {
    // Open / Reaching Palm
    drawFinger(ctx, 8, -6, 14, 0.7, skin, shadow);
    drawFinger(ctx, 5, -20, 22, 0.15, skin, shadow);
    drawFinger(ctx, 1, -22, 24, 0.05, skin, shadow);
    drawFinger(ctx, -3, -20, 21, -0.05, skin, shadow);
    drawFinger(ctx, -7, -18, 17, -0.2, skin, shadow);
  }

  ctx.restore();
}

function drawFinger(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  len: number,
  angle: number,
  skin: string,
  shadow: string
) {
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(angle);

  ctx.fillStyle = skin;
  ctx.strokeStyle = shadow;
  ctx.lineWidth = 1.0;

  // 3-Phalange finger contour
  ctx.beginPath();
  ctx.moveTo(-2.5, 0);
  ctx.lineTo(-2.2, -len * 0.4); // PIP joint
  ctx.lineTo(-1.8, -len * 0.75); // DIP joint
  ctx.quadraticCurveTo(0, -len - 1.5, 1.8, -len * 0.75);
  ctx.lineTo(2.2, -len * 0.4);
  ctx.lineTo(2.5, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Fingernail
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.beginPath();
  ctx.ellipse(0, -len + 2.5, 1.4, 2.0, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the contained mound of flattened rice flakes (chivda).
 */
export function drawArtRiceMound(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius = 55) {
  ctx.save();
  // Rice mound shadow
  ctx.fillStyle = 'rgba(40, 25, 15, 0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 4, radius * 1.1, radius * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mound base volume
  const mGrad = ctx.createRadialGradient(cx, cy - 8, 5, cx, cy, radius);
  mGrad.addColorStop(0, '#FFFDF5');
  mGrad.addColorStop(0.5, '#F9EED4');
  mGrad.addColorStop(1, '#D8BE96');

  ctx.fillStyle = mGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, radius, radius * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Individual visible rice flakes (chivda)
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#C9AD81';
  ctx.lineWidth = 0.7;

  // Deterministic seed pattern
  for (let i = 0; i < 42; i++) {
    const angle = i * 2.39996; // Golden ratio
    const r = Math.sqrt(i / 42) * (radius - 8);
    const fx = cx + Math.cos(angle) * r;
    const fy = cy + Math.sin(angle) * r * 0.48 - 4;

    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate((i * 1.7) % Math.PI);
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.2, 2.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
