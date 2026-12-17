/**
 * materials.ts - Procedural shaders and continuous multi-stop gradients
 * Creates rich painterly skin tones, silk drapes, metallic gold sheen, and jewel optics.
 */

export interface SkinShading {
  highlight: string;
  midtone: string;
  base: string;
  shadow: string;
  deepShadow: string;
  inkOutline: string;
}

// Divine Shyama Varna (Celestial raincloud blue)
export const KRISHNA_SKIN: SkinShading = {
  highlight: '#9DC5EE',
  midtone: '#739CC8',
  base: '#527EA8',
  shadow: '#385F85',
  deepShadow: '#223F5E',
  inkOutline: '#15283C',
};

// Sudama: Warm natural Indian bronze complexion (gentle, weathered ascetic)
export const SUDAMA_SKIN: SkinShading = {
  highlight: '#E2BA91',
  midtone: '#C6966C',
  base: '#A6744C',
  shadow: '#7A4F2C',
  deepShadow: '#4E2F16',
  inkOutline: '#28170A',
};

// Susheela: Soft golden-wheat complexion with gentle warmth
export const SUSHEELA_SKIN: SkinShading = {
  highlight: '#F3D2AE',
  midtone: '#DCA981',
  base: '#BF8A60',
  shadow: '#91603A',
  deepShadow: '#5E381D',
  inkOutline: '#311B0C',
};

export const GOLD_METALLIC = {
  brightSpecular: '#FFF5BD',
  paleGold: '#F8D86B',
  richGold: '#D8A027',
  shadowGold: '#946610',
  deepBronze: '#563806',
  outline: '#382200',
};

export const SILK_PITAMBARA = {
  highlight: '#FFF2A8',
  brightYellow: '#FBC02D',
  goldenAmber: '#E69500',
  deepOchre: '#B26200',
  creaseShadow: '#6B3800',
  zariBorder: '#D4AF37',
};

export const SILK_CRIMSON = {
  highlight: '#FF8A8A',
  base: '#D32F2F',
  deepRed: '#9A1C1C',
  shadow: '#590D0D',
};

// Plain humble off-white cotton (Sudama's garments)
export const COTTON_OFFWHITE = {
  highlight: '#FFFFFF',
  bright: '#F5F1EA',
  body: '#E5DDD0',
  shadow: '#C2B5A2',
  crease: '#8F7F6B',
  border: '#A84832', // Subtle sacred terracotta thread
};

// Traditional auspicious madder-red cotton sari (Susheela)
export const COTTON_SARI_RED = {
  highlight: '#EF9A9A',
  bright: '#E53935',
  body: '#C62828',
  shadow: '#8E0000',
  crease: '#4A0000',
  border: '#E5B63E',
  zariBorder: '#E5B63E',
};

/**
 * Creates a smooth volumetric skin gradient along a direction
 */
export function createSkinGradient(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  skin: SkinShading = KRISHNA_SKIN
): CanvasGradient {
  const grad = ctx.createLinearGradient(x0, y0, x1, y1);
  grad.addColorStop(0.0, skin.highlight);
  grad.addColorStop(0.25, skin.midtone);
  grad.addColorStop(0.65, skin.base);
  grad.addColorStop(0.88, skin.shadow);
  grad.addColorStop(1.0, skin.deepShadow);
  return grad;
}

/**
 * Creates radial volumetric skin shading for rounded volumes (cheeks, chin, forehead)
 */
export function createRadialSkinGradient(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  lightOffsetX: number = -0.3,
  lightOffsetY: number = -0.3,
  skin: SkinShading = KRISHNA_SKIN
): CanvasGradient {
  const lx = cx + r * lightOffsetX;
  const ly = cy + r * lightOffsetY;
  const grad = ctx.createRadialGradient(lx, ly, r * 0.1, cx, cy, r);
  grad.addColorStop(0.0, skin.highlight);
  grad.addColorStop(0.35, skin.midtone);
  grad.addColorStop(0.7, skin.base);
  grad.addColorStop(0.92, skin.shadow);
  grad.addColorStop(1.0, skin.deepShadow);
  return grad;
}

/**
 * Creates a gleaming metallic gold gradient across a jewel or crown facet
 */
export function createGoldGradient(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number
): CanvasGradient {
  const grad = ctx.createLinearGradient(x0, y0, x1, y1);
  grad.addColorStop(0.0, GOLD_METALLIC.brightSpecular);
  grad.addColorStop(0.22, GOLD_METALLIC.paleGold);
  grad.addColorStop(0.55, GOLD_METALLIC.richGold);
  grad.addColorStop(0.82, GOLD_METALLIC.shadowGold);
  grad.addColorStop(1.0, GOLD_METALLIC.deepBronze);
  return grad;
}

/**
 * Creates a luxurious silk gradient with anisotropic luster
 */
export function createSilkGradient(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  silk = SILK_PITAMBARA
): CanvasGradient {
  const grad = ctx.createLinearGradient(x0, y0, x1, y1);
  grad.addColorStop(0.0, silk.highlight);
  grad.addColorStop(0.2, silk.brightYellow);
  grad.addColorStop(0.5, silk.goldenAmber);
  grad.addColorStop(0.8, silk.deepOchre);
  grad.addColorStop(1.0, silk.creaseShadow);
  return grad;
}

/**
 * Creates a soft matte cotton fabric gradient
 */
export function createCottonGradient(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  cotton = COTTON_OFFWHITE
): CanvasGradient {
  const grad = ctx.createLinearGradient(x0, y0, x1, y1);
  grad.addColorStop(0.0, cotton.highlight);
  grad.addColorStop(0.3, cotton.bright);
  grad.addColorStop(0.7, cotton.body);
  grad.addColorStop(0.9, cotton.shadow);
  grad.addColorStop(1.0, cotton.crease);
  return grad;
}

/**
 * Renders a glowing gemstone cabochon with internal refraction and specular spot
 */
export function drawGemCabochon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  type: 'ruby' | 'emerald' | 'sapphire' = 'ruby'
): void {
  ctx.save();

  let innerLight = '#FF6B8B';
  let bodyColor = '#C2185B';
  let deepColor = '#500720';
  if (type === 'emerald') {
    innerLight = '#69F0AE';
    bodyColor = '#00897B';
    deepColor = '#00332C';
  } else if (type === 'sapphire') {
    innerLight = '#82B1FF';
    bodyColor = '#1565C0';
    deepColor = '#0A1E4A';
  }

  const grad = ctx.createRadialGradient(cx - rx * 0.3, cy - ry * 0.3, rx * 0.15, cx, cy, rx);
  grad.addColorStop(0.0, innerLight);
  grad.addColorStop(0.4, bodyColor);
  grad.addColorStop(1.0, deepColor);

  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 1.2;
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx - rx * 0.35, cy - ry * 0.35, rx * 0.25, ry * 0.2, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.fill();

  ctx.restore();
}

/**
 * Draws a string of shaded pearls
 */
export function drawPearlStrand(
  ctx: CanvasRenderingContext2D,
  points: { x: number; y: number; r: number }[]
): void {
  ctx.save();
  for (const p of points) {
    const pGrad = ctx.createRadialGradient(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.1, p.x, p.y, p.r);
    pGrad.addColorStop(0.0, '#FFFFFF');
    pGrad.addColorStop(0.4, '#F8F9FA');
    pGrad.addColorStop(0.8, '#D8DEE4');
    pGrad.addColorStop(1.0, '#9AA5B1');

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = pGrad;
    ctx.fill();

    ctx.lineWidth = 0.5;
    ctx.strokeStyle = 'rgba(100, 115, 130, 0.4)';
    ctx.stroke();
  }
  ctx.restore();
}
