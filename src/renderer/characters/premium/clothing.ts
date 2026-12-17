/**
 * clothing.ts - Shared Premium Drapery & Textile Illustration
 * Multi-pleated silk dhotis with zari borders, floating sashes, warrior kamarbandhs,
 * articulated vanara tail physics, and regal angavastrams.
 * 100% executable TypeScript Canvas code. Zero raster dependencies.
 */

import { GOLD_METALLIC, SILK_PITAMBARA } from '../../illustration/materials';

export interface DhotiOptions {
  weightShift?: number; // -1.0 to 1.0
  pan?: number;         // -1.0 to 1.0
  sashSway?: number;    // radians
  width?: number;
  length?: number;
  colorTheme?: 'pitambara_gold' | 'saffron_warrior' | 'ascetic_ochre' | 'white_cotton';
}

/**
 * Draws a multi-pleated cascading dhoti with authentic Indian drapery physics and zari borders
 */
export function drawPremiumDhoti(
  ctx: CanvasRenderingContext2D,
  hipX: number,
  hipY: number,
  options: DhotiOptions = {}
): void {
  const {
    weightShift = 0,
    pan = 0,
    sashSway = 0,
    width = 96,
    length = 290,
    colorTheme = 'saffron_warrior',
  } = options;

  ctx.save();
  ctx.translate(hipX, hipY);

  const w = width;
  const h = length;
  const shift = weightShift * 12;

  let baseColor1 = SILK_PITAMBARA.brightYellow;
  let baseColor2 = SILK_PITAMBARA.goldenAmber;
  let shadowColor = SILK_PITAMBARA.deepOchre;
  let creaseColor = SILK_PITAMBARA.creaseShadow;

  if (colorTheme === 'saffron_warrior') {
    // Hanuman's heroic sacred saffron
    baseColor1 = '#F39C12';
    baseColor2 = '#E67E22';
    shadowColor = '#B9770E';
    creaseColor = '#7E5109';
  } else if (colorTheme === 'ascetic_ochre') {
    baseColor1 = '#E59866';
    baseColor2 = '#BA4A00';
    shadowColor = '#873600';
    creaseColor = '#4D1F00';
  } else if (colorTheme === 'white_cotton') {
    baseColor1 = '#FFFFFF';
    baseColor2 = '#EAEDED';
    shadowColor = '#BDC3C7';
    creaseColor = '#7F8C8D';
  }

  // 1. Under-layer Thigh Wrap (Left & Right legs)
  const drawLegWrap = (isRight: boolean) => {
    const dir = isRight ? 1 : -1;
    const legShift = isRight ? shift * 0.3 : shift * 0.7;

    ctx.beginPath();
    ctx.moveTo(dir * 12, 0);
    ctx.bezierCurveTo(dir * (w * 0.45) + legShift, h * 0.25, dir * (w * 0.52) + legShift, h * 0.65, dir * (w * 0.38) + legShift, h * 0.88);
    ctx.bezierCurveTo(dir * (w * 0.25) + legShift, h * 0.94, dir * (w * 0.1) + legShift, h * 0.88, 0, h * 0.78);
    ctx.closePath();

    const legGrad = ctx.createLinearGradient(0, 0, dir * w * 0.5, h);
    legGrad.addColorStop(0.0, baseColor1);
    legGrad.addColorStop(0.5, baseColor2);
    legGrad.addColorStop(1.0, shadowColor);
    ctx.fillStyle = legGrad;
    ctx.fill();
    ctx.strokeStyle = creaseColor;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Cascading fold lines along thigh contour
    for (let f = 1; f <= 3; f++) {
      const fy = h * (0.2 + f * 0.18);
      ctx.beginPath();
      ctx.moveTo(dir * 16, fy - 15);
      ctx.quadraticCurveTo(dir * (w * 0.35) + legShift, fy, dir * (w * 0.36) + legShift, fy + 12);
      ctx.strokeStyle = creaseColor;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Fold highlight ridge
      ctx.beginPath();
      ctx.moveTo(dir * 16, fy - 17);
      ctx.quadraticCurveTo(dir * (w * 0.35) + legShift, fy - 2, dir * (w * 0.36) + legShift, fy + 10);
      ctx.strokeStyle = `${baseColor1}88`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  };

  drawLegWrap(false);
  drawLegWrap(true);

  // 2. Center Pleated Fan (Kaccha / Patka) with Flowing Sway
  ctx.save();
  ctx.rotate(sashSway * 0.25);

  const pleatW = w * 0.38;
  const pleatH = h * 0.95;

  ctx.beginPath();
  ctx.moveTo(-pleatW * 0.5 + shift * 0.5, 0);
  ctx.lineTo(pleatW * 0.5 + shift * 0.5, 0);
  ctx.bezierCurveTo(pleatW * 0.7 + shift * 0.5, pleatH * 0.5, pleatW * 0.65 + shift * 0.5, pleatH * 0.9, pleatW * 0.55 + shift * 0.5, pleatH);
  ctx.lineTo(-pleatW * 0.55 + shift * 0.5, pleatH);
  ctx.bezierCurveTo(-pleatW * 0.65 + shift * 0.5, pleatH * 0.9, -pleatW * 0.7 + shift * 0.5, pleatH * 0.5, -pleatW * 0.5 + shift * 0.5, 0);
  ctx.closePath();

  const pleatGrad = ctx.createLinearGradient(0, 0, 0, pleatH);
  pleatGrad.addColorStop(0.0, baseColor1);
  pleatGrad.addColorStop(0.6, baseColor2);
  pleatGrad.addColorStop(1.0, shadowColor);
  ctx.fillStyle = pleatGrad;
  ctx.fill();
  ctx.strokeStyle = creaseColor;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Vertical pleat ridges
  for (let p = -2; p <= 2; p++) {
    const px = (p / 2.5) * (pleatW * 0.45) + shift * 0.5;
    ctx.beginPath();
    ctx.moveTo(px * 0.6, 4);
    ctx.bezierCurveTo(px * 0.8, pleatH * 0.4, px * 1.1, pleatH * 0.8, px * 1.15, pleatH - 4);
    ctx.strokeStyle = creaseColor;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(px * 0.6 + 1.2, 4);
    ctx.bezierCurveTo(px * 0.8 + 1.2, pleatH * 0.4, px * 1.1 + 1.2, pleatH * 0.8, px * 1.15 + 1.2, pleatH - 4);
    ctx.strokeStyle = `${baseColor1}99`;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // Golden Zari Hem Border
  ctx.beginPath();
  ctx.moveTo(-pleatW * 0.55 + shift * 0.5, pleatH - 12);
  ctx.lineTo(pleatW * 0.55 + shift * 0.5, pleatH - 12);
  ctx.lineTo(pleatW * 0.55 + shift * 0.5, pleatH);
  ctx.lineTo(-pleatW * 0.55 + shift * 0.5, pleatH);
  ctx.closePath();
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  ctx.restore(); // Pleat sway

  // 3. Golden Waistband (Kamarbandh)
  ctx.beginPath();
  ctx.rect(-w * 0.55 + shift * 0.4, -8, w * 1.1, 16);
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Center buckle medallion
  ctx.beginPath();
  ctx.arc(shift * 0.4, 0, 10, 0, Math.PI * 2);
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Central Ruby jewel
  ctx.beginPath();
  ctx.arc(shift * 0.4, 0, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#D32F2F';
  ctx.fill();

  ctx.restore();
}

/**
 * Renders an articulated Vanara tail with smooth multi-segment Bézier curves and physics sway
 */
export function drawArticulatedVanaraTail(
  ctx: CanvasRenderingContext2D,
  rootX: number,
  rootY: number,
  options: {
    curl?: number; // 0.0 (relaxed) to 1.0 (alert/powerful high arch)
    sway?: number; // radians oscillation
    furColor?: string;
    furHighlight?: string;
    thickness?: number;
  } = {}
): void {
  const {
    curl = 0.5,
    sway = 0,
    furColor = '#D68910',
    furHighlight = '#FFE8A3',
    thickness = 15,
  } = options;

  ctx.save();
  ctx.translate(rootX, rootY);

  const tMidX = -120 - curl * 50 + Math.sin(sway) * 15;
  const tMidY = -180 - curl * 70;
  const tHighX = -80 + curl * 60 + Math.cos(sway) * 20;
  const tHighY = -340 - (1.0 - curl) * 50;
  const tTipX = -15 + curl * 50;
  const tTipY = -310 + Math.sin(sway * 1.2) * 15;

  // 1. Main Tail Arch
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(tMidX, tMidY, tHighX, tHighY, tTipX, tTipY);
  ctx.strokeStyle = furColor;
  ctx.lineWidth = thickness;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Highlight along upper ridge of tail
  ctx.beginPath();
  ctx.moveTo(0, -2);
  ctx.bezierCurveTo(tMidX, tMidY - 3, tHighX, tHighY - 3, tTipX, tTipY - 2);
  ctx.strokeStyle = `${furHighlight}88`;
  ctx.lineWidth = thickness * 0.35;
  ctx.stroke();

  // 2. Soft Tufted Brush Tip
  ctx.save();
  ctx.translate(tTipX, tTipY);

  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 14, 0.4, 0, Math.PI * 2);
  ctx.fillStyle = furHighlight;
  ctx.fill();
  ctx.strokeStyle = furColor;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Individual hair whisps on tuft
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * 10, Math.sin(angle) * 8);
    ctx.lineTo(Math.cos(angle) * 19, Math.sin(angle) * 15);
    ctx.strokeStyle = furHighlight;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

/**
 * Draws a warrior tiara (Mukut-Bandh) for Hanuman or royal characters
 */
export function drawWarriorTiara(
  ctx: CanvasRenderingContext2D,
  browX: number,
  browY: number,
  options: {
    pan?: number;
    width?: number;
  } = {}
): void {
  const { pan = 0, width = 72 } = options;

  ctx.save();
  ctx.translate(browX, browY);

  const w = width;

  // 1. Golden Diadem Circlet
  ctx.beginPath();
  ctx.moveTo(-w * 0.5 + pan * 8, -4);
  ctx.quadraticCurveTo(pan * 8, -14, w * 0.5 + pan * 8, -4);
  ctx.lineTo(w * 0.5 + pan * 8, 4);
  ctx.quadraticCurveTo(pan * 8, -6, -w * 0.5 + pan * 8, 4);
  ctx.closePath();
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 2. Central Warrior Crest Peak
  ctx.beginPath();
  ctx.moveTo(pan * 8 - 14, -10);
  ctx.lineTo(pan * 8, -32);
  ctx.lineTo(pan * 8 + 14, -10);
  ctx.closePath();
  ctx.fillStyle = GOLD_METALLIC.paleGold;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.richGold;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Ruby Gem in center of crest
  ctx.beginPath();
  ctx.ellipse(pan * 8, -18, 4.5, 7, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#D32F2F';
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  ctx.restore();
}
