/**
 * bhrigu_environments.ts - Procedural Vector Environments for Reel 09: The Test of Bhrigu
 * 100% Vector Canvas2D procedural geometry. Zero raster assets. Zero bitmaps.
 *
 * Implements:
 * 1. Vaikuntha Realm (Kshira Sagara milk ocean, Adishesha hoods canopy, lotus pillars, cosmic nebula)
 * 2. Brahmaloka Realm (Satyaloka golden solar radiance, concentric sacred mandalas, cosmic dais)
 * 3. Kailash Realm (Mount Kailash snow peaks, icy Himalayan twilight, prayer banners, mystical tranquility)
 * 4. Saraswati Riverbanks (Lush sacred riverbanks, flowing holy waters, Vedic yajna sacrificial pavilion)
 */

import { GOLD_METALLIC } from '../../illustration/materials';

// ===========================================================================
// 1. VAIKUNTHA REALM (CELESTIAL OCEAN OF MILK & ADISHESHA CANOPY)
// ===========================================================================

export interface VaikunthaRealmParams {
  width: number;
  height: number;
  time?: number;
  sheshaGlow?: number; // 0 to 1
  milkOceanMotion?: number;
}

export function drawVaikunthaRealm(
  ctx: CanvasRenderingContext2D,
  params: VaikunthaRealmParams
): void {
  const { width, height, time = 0, sheshaGlow = 1.0, milkOceanMotion = 0 } = params;

  // 1. Cosmic Sky: Deep Lapis & Violet Nebula with Glistening Stars
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.65);
  skyGrad.addColorStop(0.0, '#0A0E1A');
  skyGrad.addColorStop(0.3, '#101B38');
  skyGrad.addColorStop(0.7, '#1C315E');
  skyGrad.addColorStop(1.0, '#2D4B82');

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height * 0.65);

  // Nebula Cloud Clouds
  const nebulaGrad = ctx.createRadialGradient(width * 0.5, height * 0.25, 50, width * 0.5, height * 0.25, width * 0.55);
  nebulaGrad.addColorStop(0.0, 'rgba(120, 160, 255, 0.25)');
  nebulaGrad.addColorStop(0.5, 'rgba(180, 120, 240, 0.15)');
  nebulaGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = nebulaGrad;
  ctx.fillRect(0, 0, width, height * 0.65);

  // Twinkling Celestial Constellations
  ctx.fillStyle = '#FFFFFF';
  for (let s = 0; s < 45; s++) {
    const sx = (s * 73 + 47) % width;
    const sy = (s * 59 + 29) % (height * 0.52);
    const twinkle = 0.4 + 0.6 * Math.sin(time * 3 + s * 1.7);
    ctx.save();
    ctx.globalAlpha = twinkle;
    ctx.beginPath();
    ctx.arc(sx, sy, (s % 3 === 0 ? 2.2 : 1.2), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 2. Majestic Celestial Golden Lotus Pillars flanking the throne
  for (const px of [width * 0.1, width * 0.9]) {
    const pGrad = ctx.createLinearGradient(px - 35, 0, px + 35, 0);
    pGrad.addColorStop(0.0, '#7D6608');
    pGrad.addColorStop(0.3, '#D4AC0D');
    pGrad.addColorStop(0.7, '#F9E79F');
    pGrad.addColorStop(1.0, '#7D6608');

    ctx.fillStyle = pGrad;
    ctx.fillRect(px - 30, height * 0.12, 60, height * 0.55);

    // Pillar Base & Capital
    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.fillRect(px - 45, height * 0.10, 90, 22);
    ctx.fillRect(px - 45, height * 0.65, 90, 24);
  }

  // 3. Adishesha Canopy: 7 Divine Luminous Serpent Hoods arching behind the Lord
  const canopyX = width * 0.5;
  const canopyY = height * 0.46;

  ctx.save();
  for (let h = -3; h <= 3; h++) {
    const hoodAngle = h * 0.18;
    const hoodLen = 220 - Math.abs(h) * 18;
    const hx = canopyX + Math.sin(hoodAngle) * 110;
    const hy = canopyY - Math.cos(hoodAngle) * hoodLen * 0.7;

    // Glowing Serpent Hood (White & Golden Shesha scales)
    const hoodGrad = ctx.createRadialGradient(hx, hy, 10, hx, hy, 55);
    hoodGrad.addColorStop(0.0, '#FFFFFF');
    hoodGrad.addColorStop(0.4, '#FCF3CF');
    hoodGrad.addColorStop(0.75, '#F9E79F');
    hoodGrad.addColorStop(1.0, '#D4AC0D');

    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(hoodAngle);

    ctx.fillStyle = hoodGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 32, 55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9A7D0A';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Golden Mani (Crest Jewel) on each hood
    const rubyGrad = ctx.createRadialGradient(0, -32, 2, 0, -32, 10);
    rubyGrad.addColorStop(0.0, '#FFCDD2');
    rubyGrad.addColorStop(0.5, '#E53935');
    rubyGrad.addColorStop(1.0, '#B71C1C');
    ctx.fillStyle = rubyGrad;
    ctx.beginPath();
    ctx.arc(0, -32, 8.5, 0, Math.PI * 2);
    ctx.fill();

    // Radiance rays from the Mani
    if (sheshaGlow > 0.5) {
      ctx.strokeStyle = 'rgba(255, 235, 150, 0.6)';
      ctx.lineWidth = 1.4;
      for (let r = 0; r < 6; r++) {
        const ra = (r / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ra) * 10, -32 + Math.sin(ra) * 10);
        ctx.lineTo(Math.cos(ra) * 22, -32 + Math.sin(ra) * 22);
        ctx.stroke();
      }
    }

    ctx.restore();
  }
  ctx.restore();

  // 4. Kshira Sagara (Cosmic Ocean of Milk)
  const oceanY = height * 0.58;
  const oceanGrad = ctx.createLinearGradient(0, oceanY, 0, height);
  oceanGrad.addColorStop(0.0, '#FFFFFF'); // Pure gleaming milk foam
  oceanGrad.addColorStop(0.2, '#EBF5FB');
  oceanGrad.addColorStop(0.6, '#AED6F1');
  oceanGrad.addColorStop(1.0, '#5DADE2');

  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, oceanY, width, height - oceanY);

  // Soft undulating milk waves
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 3.0;
  for (let w = 0; w < 6; w++) {
    const wy = oceanY + 30 + w * 45;
    ctx.beginPath();
    ctx.moveTo(0, wy);
    for (let x = 0; x <= width; x += 30) {
      const yWave = Math.sin((x * 0.015) + (time * 2.5) + (w * 1.2) + milkOceanMotion) * 8;
      ctx.lineTo(x, wy + yWave);
    }
    ctx.stroke();
  }

  // Floating Pink Divine Lotus Blooms
  for (let l = 0; l < 5; l++) {
    const lx = (l * 210 + 130) % width;
    const ly = oceanY + 50 + (l % 3) * 60;
    drawFloatingLotus(ctx, lx, ly, 1.0);
  }
}

/**
 * Draws a floating pink lotus flower on water
 */
function drawFloatingLotus(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number = 1.0
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Lotus leaf (pad)
  ctx.fillStyle = '#27AE60';
  ctx.beginPath();
  ctx.ellipse(0, 10, 36, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#196F3D';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Pink Petals
  const petalGrad = ctx.createLinearGradient(0, 12, 0, -18);
  petalGrad.addColorStop(0.0, '#FFC0CB');
  petalGrad.addColorStop(0.5, '#FF69B4');
  petalGrad.addColorStop(1.0, '#FFFFFF');

  for (let p = -3; p <= 3; p++) {
    ctx.save();
    ctx.rotate(p * 0.22);
    ctx.fillStyle = petalGrad;
    ctx.beginPath();
    ctx.ellipse(0, -6, 8, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Golden pericarp center
  ctx.fillStyle = '#F1C40F';
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ===========================================================================
// 2. BRAHMALOKA REALM (SATYALOKA GOLDEN MANDALA REALM)
// ===========================================================================

export interface BrahmalokaParams {
  width: number;
  height: number;
  time?: number;
  wrathHeat?: number; // 0 to 1
}

export function drawBrahmalokaRealm(
  ctx: CanvasRenderingContext2D,
  params: BrahmalokaParams
): void {
  const { width, height, time = 0, wrathHeat = 0 } = params;

  // 1. Golden Solar Celestial Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  if (wrathHeat > 0.4) {
    skyGrad.addColorStop(0.0, '#5D1405'); // Heated amber crimson
    skyGrad.addColorStop(0.3, '#943110');
    skyGrad.addColorStop(0.7, '#D35400');
    skyGrad.addColorStop(1.0, '#F39C12');
  } else {
    skyGrad.addColorStop(0.0, '#6E4804');
    skyGrad.addColorStop(0.3, '#B7950B');
    skyGrad.addColorStop(0.7, '#F1C40F');
    skyGrad.addColorStop(1.0, '#FFF9C4');
  }

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Rotating Concentric Sacred Vedic Mandalas in the cosmic background
  const centerX = width * 0.5;
  const centerY = height * 0.38;

  ctx.save();
  ctx.translate(centerX, centerY);

  for (let r = 1; r <= 5; r++) {
    const rad = r * 85;
    ctx.strokeStyle = (wrathHeat > 0.4 ? 'rgba(255, 140, 50, 0.45)' : 'rgba(255, 235, 150, 0.4)');
    ctx.lineWidth = (r % 2 === 0 ? 2.5 : 1.2);
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Mandala petal spokes
    const spokeCount = r * 8;
    for (let s = 0; s < spokeCount; s++) {
      const angle = (s / spokeCount) * Math.PI * 2 + time * 0.08 * (r % 2 === 0 ? 1 : -1);
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * (rad - 15), Math.sin(angle) * (rad - 15));
      ctx.lineTo(Math.cos(angle) * rad, Math.sin(angle) * rad);
      ctx.stroke();
    }
  }
  ctx.restore();

  // 3. Golden Dais & Lotus Throne Steps
  const daisY = height * 0.72;
  const daisGrad = ctx.createLinearGradient(0, daisY, 0, height);
  daisGrad.addColorStop(0.0, '#D4AC0D');
  daisGrad.addColorStop(0.4, '#9A7D0A');
  daisGrad.addColorStop(1.0, '#563806');

  ctx.fillStyle = daisGrad;
  ctx.fillRect(0, daisY, width, height - daisY);
  ctx.strokeStyle = '#382200';
  ctx.lineWidth = 2.0;
  ctx.strokeRect(0, daisY, width, height - daisY);
}

// ===========================================================================
// 3. KAILASH REALM (SACRED HIMALAYAN SNOW PEAKS)
// ===========================================================================

export interface KailashRealmParams {
  width: number;
  height: number;
  time?: number;
  furyStorm?: number; // 0 to 1
}

export function drawKailashRealm(
  ctx: CanvasRenderingContext2D,
  params: KailashRealmParams
): void {
  const { width, height, time = 0, furyStorm = 0 } = params;

  // 1. Icy Twilight Sky vs Crimson Thunder Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.65);
  if (furyStorm > 0.4) {
    skyGrad.addColorStop(0.0, '#210606');
    skyGrad.addColorStop(0.4, '#5C1D1D');
    skyGrad.addColorStop(0.8, '#922B21');
    skyGrad.addColorStop(1.0, '#D98880');
  } else {
    skyGrad.addColorStop(0.0, '#0B132B'); // Deepest indigo
    skyGrad.addColorStop(0.4, '#1C2541');
    skyGrad.addColorStop(0.8, '#3A506B');
    skyGrad.addColorStop(1.0, '#5BC0BE');
  }

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height * 0.65);

  // 2. Majestic Mount Kailash Central Pyramid Peak
  const peakX = width * 0.5;
  const peakY = height * 0.22;

  // Snow & Granite gradient
  const kailashGrad = ctx.createLinearGradient(peakX, peakY, peakX, height * 0.7);
  kailashGrad.addColorStop(0.0, '#FFFFFF'); // Diamond snow crest
  kailashGrad.addColorStop(0.3, '#E5E8E8');
  kailashGrad.addColorStop(0.7, '#5D6D7E');
  kailashGrad.addColorStop(1.0, '#2C3E50');

  ctx.fillStyle = kailashGrad;
  ctx.beginPath();
  ctx.moveTo(peakX, peakY);
  ctx.lineTo(width * 0.88, height * 0.72);
  ctx.lineTo(width * 0.12, height * 0.72);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1C2833';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Chiseled Snow Crevasses & Ridges
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.lineWidth = 3.0;
  ctx.beginPath();
  ctx.moveTo(peakX, peakY);
  ctx.quadraticCurveTo(peakX - 30, height * 0.42, peakX - 90, height * 0.72);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(peakX, peakY);
  ctx.quadraticCurveTo(peakX + 40, height * 0.45, peakX + 110, height * 0.72);
  ctx.stroke();

  // Shadow side of mountain
  ctx.fillStyle = 'rgba(23, 32, 42, 0.45)';
  ctx.beginPath();
  ctx.moveTo(peakX, peakY);
  ctx.quadraticCurveTo(peakX - 30, height * 0.42, peakX - 90, height * 0.72);
  ctx.lineTo(width * 0.12, height * 0.72);
  ctx.closePath();
  ctx.fill();

  // 3. Foreground Snow Ground Terrace
  const groundY = height * 0.70;
  const groundGrad = ctx.createLinearGradient(0, groundY, 0, height);
  groundGrad.addColorStop(0.0, '#FFFFFF');
  groundGrad.addColorStop(0.4, '#D6EAF8');
  groundGrad.addColorStop(1.0, '#85929E');

  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, groundY, width, height - groundY);

  // 4. Swirling Snow Crystal Particles
  ctx.fillStyle = '#FFFFFF';
  for (let p = 0; p < 35; p++) {
    const px = (p * 53 + time * 140) % width;
    const py = (p * 71 + time * 90) % height;
    ctx.save();
    ctx.globalAlpha = 0.5 + 0.5 * Math.sin(time * 4 + p);
    ctx.beginPath();
    ctx.arc(px, py, (p % 4 === 0 ? 2.5 : 1.4), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ===========================================================================
// 4. SARASWATI RIVERBANKS & VEDIC YAJNA PAVILION
// ===========================================================================

export interface SaraswatiBanksParams {
  width: number;
  height: number;
  time?: number;
}

export function drawSaraswatiBanks(
  ctx: CanvasRenderingContext2D,
  params: SaraswatiBanksParams
): void {
  const { width, height, time = 0 } = params;

  // 1. Serene Morning Dawn Sky over Sacred Waters
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.55);
  skyGrad.addColorStop(0.0, '#1F618D');
  skyGrad.addColorStop(0.4, '#5499C7');
  skyGrad.addColorStop(0.75, '#FAD7A0'); // Golden dawn light
  skyGrad.addColorStop(1.0, '#FDF2E9');

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height * 0.55);

  // Golden Sun Rising over distant horizon
  const sunX = width * 0.5;
  const sunY = height * 0.35;
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 15, sunX, sunY, 130);
  sunGrad.addColorStop(0.0, 'rgba(255, 245, 180, 0.95)');
  sunGrad.addColorStop(0.4, 'rgba(255, 180, 80, 0.45)');
  sunGrad.addColorStop(1.0, 'rgba(255, 140, 40, 0.0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 130, 0, Math.PI * 2);
  ctx.fill();

  // 2. Sacred Saraswati River Waters
  const riverY = height * 0.42;
  const riverGrad = ctx.createLinearGradient(0, riverY, 0, height * 0.68);
  riverGrad.addColorStop(0.0, '#85C1E9');
  riverGrad.addColorStop(0.5, '#3498DB');
  riverGrad.addColorStop(1.0, '#1B4F72');

  ctx.fillStyle = riverGrad;
  ctx.fillRect(0, riverY, width, height * 0.26);

  // Shimmering Golden Sun Reflections on Water
  ctx.strokeStyle = 'rgba(255, 248, 200, 0.7)';
  ctx.lineWidth = 2.0;
  for (let r = 0; r < 8; r++) {
    const ry = riverY + 20 + r * 14;
    const rw = 90 + r * 28;
    const rx = sunX - rw * 0.5 + Math.sin(time * 3 + r) * 12;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + rw, ry);
    ctx.stroke();
  }

  // 3. Lush Sacred Green Riverbank with Kusha Grass
  const bankY = height * 0.65;
  const bankGrad = ctx.createLinearGradient(0, bankY, 0, height);
  bankGrad.addColorStop(0.0, '#58D68D');
  bankGrad.addColorStop(0.3, '#229954');
  bankGrad.addColorStop(0.8, '#145A32');
  bankGrad.addColorStop(1.0, '#0E3D22');

  ctx.fillStyle = bankGrad;
  ctx.fillRect(0, bankY, width, height - bankY);

  // Kusha grass blades along edge
  ctx.strokeStyle = '#27AE60';
  ctx.lineWidth = 2.0;
  for (let g = 0; g < width; g += 18) {
    const gh = 18 + Math.sin(g * 0.2 + time) * 8;
    ctx.beginPath();
    ctx.moveTo(g, bankY + 4);
    ctx.lineTo(g + 4, bankY - gh);
    ctx.stroke();
  }

  // 4. Sacred Vedic Yajna Mandapa (Thatched Bamboo Canopy Poles)
  ctx.fillStyle = '#795548';
  ctx.fillRect(width * 0.08, height * 0.38, 16, height * 0.35);
  ctx.fillRect(width * 0.88, height * 0.38, 16, height * 0.35);

  // Thatched canopy roof
  ctx.fillStyle = '#B7950B';
  ctx.beginPath();
  ctx.moveTo(width * 0.04, height * 0.38);
  ctx.lineTo(width * 0.5, height * 0.28);
  ctx.lineTo(width * 0.96, height * 0.38);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6E2C00';
  ctx.lineWidth = 2.0;
  ctx.stroke();
}
