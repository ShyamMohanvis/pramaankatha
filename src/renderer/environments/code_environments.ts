/**
 * code_environments.ts - Procedural code-rendered environments for Krishna-Sudama
 * 100% Canvas2D vectors, gradients, and architectural paths. Zero external bitmaps.
 */

import { GOLD_METALLIC } from '../illustration/materials';

/**
 * Renders Dwarka Palace interior / royal court
 */
export function drawDwarkaCourt(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920,
  options: { hasThrone?: boolean; entrance?: boolean } = {}
): void {
  // 1. Deep celestial gradient
  const bgGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height);
  bgGrad.addColorStop(0.0, '#06040A');
  bgGrad.addColorStop(0.35, '#0C0B18');
  bgGrad.addColorStop(0.7, '#121626');
  bgGrad.addColorStop(1.0, '#191320');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Marble floor ground plane
  const floorY = 1450;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, height);
  floorGrad.addColorStop(0.0, '#161424');
  floorGrad.addColorStop(0.3, '#100D1C');
  floorGrad.addColorStop(1.0, '#080610');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, width, height - floorY);

  // Golden floor trim
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(width, floorY);
  ctx.strokeStyle = 'rgba(216, 175, 80, 0.3)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // 3. Ornate Royal Pillars
  const drawPillar = (px: number, pw: number) => {
    const pGrad = ctx.createLinearGradient(px - pw * 0.5, 0, px + pw * 0.5, 0);
    pGrad.addColorStop(0.0, '#0C0A18');
    pGrad.addColorStop(0.4, '#1C1932');
    pGrad.addColorStop(0.7, '#25213F');
    pGrad.addColorStop(1.0, '#0F0C1E');
    ctx.fillStyle = pGrad;
    ctx.fillRect(px - pw * 0.5, 0, pw, floorY);

    // Capital
    ctx.beginPath();
    ctx.rect(px - pw * 0.6, 180, pw * 1.2, 22);
    ctx.fillStyle = '#4A3B18';
    ctx.fill();
    ctx.strokeStyle = 'rgba(216, 175, 80, 0.4)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  };

  drawPillar(110, 68);
  drawPillar(970, 68);

  // 4. Royal Seat / Throne in background (if hasThrone)
  if (options.hasThrone) {
    const tx = 540;
    const ty = floorY - 30;
    // Golden pedestal dais
    ctx.beginPath();
    ctx.rect(tx - 150, ty - 60, 300, 60);
    ctx.fillStyle = '#2C2210';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Red cushion throne back
    ctx.beginPath();
    ctx.ellipse(tx, ty - 180, 110, 140, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#8E0000';
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.richGold;
    ctx.lineWidth = 3.0;
    ctx.stroke();
  }

  // 5. Divine sunbeam shaft from above
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(width * 0.5 - 70, 0);
  ctx.lineTo(width * 0.5 + 70, 0);
  ctx.lineTo(width * 0.5 + 340, floorY + 100);
  ctx.lineTo(width * 0.5 - 340, floorY + 100);
  ctx.closePath();
  const beamGrad = ctx.createLinearGradient(0, 0, 0, floorY);
  beamGrad.addColorStop(0.0, 'rgba(255, 235, 170, 0.08)');
  beamGrad.addColorStop(0.6, 'rgba(255, 215, 120, 0.04)');
  beamGrad.addColorStop(1.0, 'rgba(255, 200, 80, 0.0)');
  ctx.fillStyle = beamGrad;
  ctx.fill();
  ctx.restore();
}

/**
 * Renders Sudama's humble rural home (interior or exterior)
 */
export function drawRuralHome(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920,
  isInterior: boolean = true
): void {
  // 1. Modest earthen walls
  const wallGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height);
  wallGrad.addColorStop(0.0, '#1E1510');
  wallGrad.addColorStop(0.4, '#38251B');
  wallGrad.addColorStop(0.8, '#4A3224');
  wallGrad.addColorStop(1.0, '#2A1C14');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Earthen floor
  const floorY = 1450;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, height);
  floorGrad.addColorStop(0.0, '#3D281C');
  floorGrad.addColorStop(0.4, '#2B1A11');
  floorGrad.addColorStop(1.0, '#170E08');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, width, height - floorY);

  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(width, floorY);
  ctx.strokeStyle = '#5A3D2A';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 3. Wooden doorframe / window with morning sunlight
  const doorX = 540;
  const doorW = 320;
  const doorH = 750;
  const doorY = floorY - doorH;

  // Outer wooden frame
  ctx.beginPath();
  ctx.rect(doorX - doorW * 0.5 - 12, doorY - 12, doorW + 24, doorH + 12);
  ctx.fillStyle = '#22150D';
  ctx.fill();
  ctx.strokeStyle = '#3E271B';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Luminous morning sky through doorway
  const skyGrad = ctx.createLinearGradient(0, doorY, 0, floorY);
  skyGrad.addColorStop(0.0, '#FFF2D6');
  skyGrad.addColorStop(0.3, '#FFE0B2');
  skyGrad.addColorStop(0.8, '#FFB74D');
  skyGrad.addColorStop(1.0, '#E65100');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(doorX - doorW * 0.5, doorY, doorW, doorH);

  // Warm sunlight spilling across the floor
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(doorX - doorW * 0.5, floorY);
  ctx.lineTo(doorX + doorW * 0.5, floorY);
  ctx.lineTo(doorX + doorW * 0.9, height);
  ctx.lineTo(doorX - doorW * 0.9, height);
  ctx.closePath();
  const spillGrad = ctx.createLinearGradient(0, floorY, 0, height);
  spillGrad.addColorStop(0.0, 'rgba(255, 230, 160, 0.45)');
  spillGrad.addColorStop(0.6, 'rgba(255, 210, 120, 0.2)');
  spillGrad.addColorStop(1.0, 'rgba(255, 180, 80, 0)');
  ctx.fillStyle = spillGrad;
  ctx.fill();
  ctx.restore();

  // 4. Empty clay vessel (Matka / Handi) on floor
  const matkaX = 280;
  const matkaY = floorY - 20;
  const matkaGrad = ctx.createRadialGradient(matkaX - 8, matkaY - 8, 5, matkaX, matkaY, 35);
  matkaGrad.addColorStop(0.0, '#B35B3B');
  matkaGrad.addColorStop(0.5, '#8D3A1B');
  matkaGrad.addColorStop(1.0, '#4E1B09');

  ctx.beginPath();
  ctx.ellipse(matkaX, matkaY, 32, 28, 0, 0, Math.PI * 2);
  ctx.fillStyle = matkaGrad;
  ctx.fill();
  ctx.strokeStyle = '#2E0F04';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Matka rim
  ctx.beginPath();
  ctx.ellipse(matkaX, matkaY - 26, 18, 6, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#5A2411';
  ctx.fill();
  ctx.strokeStyle = '#2E0F04';
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

/**
 * Renders the transformed golden palace residence (Swarna Mandir / Mahal)
 */
export function drawTransformedPalace(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920
): void {
  // 1. Radiant celestial sunrise sky
  const skyGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height);
  skyGrad.addColorStop(0.0, '#E65100');
  skyGrad.addColorStop(0.3, '#FF8F00');
  skyGrad.addColorStop(0.65, '#FFD54F');
  skyGrad.addColorStop(1.0, '#FFF9C4');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Marble palace terrace / courtyard
  const floorY = 1380;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, height);
  floorGrad.addColorStop(0.0, '#FFF8E1');
  floorGrad.addColorStop(0.4, '#FFE082');
  floorGrad.addColorStop(1.0, '#FFCA28');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, width, height - floorY);

  // 3. Magnificent Golden Palace (Swarna Mandir) Architecture
  const cx = 540;
  const cy = floorY - 20;

  // Grand marble steps
  for (let s = 0; s < 4; s++) {
    const sw = 420 + s * 40;
    const sy = cy - s * 14;
    ctx.beginPath();
    ctx.rect(cx - sw * 0.5, sy, sw, 14);
    ctx.fillStyle = '#FFF8E1';
    ctx.fill();
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Palace Base Pavilion
  const baseW = 380;
  const baseH = 240;
  const baseY = cy - 4 * 14 - baseH;
  const baseGrad = ctx.createLinearGradient(cx - baseW * 0.5, baseY, cx + baseW * 0.5, baseY + baseH);
  baseGrad.addColorStop(0.0, '#FFF9C4');
  baseGrad.addColorStop(0.5, '#FFE082');
  baseGrad.addColorStop(1.0, '#FFC107');
  ctx.beginPath();
  ctx.rect(cx - baseW * 0.5, baseY, baseW, baseH);
  ctx.fillStyle = baseGrad;
  ctx.fill();
  ctx.strokeStyle = '#B28704';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Grand arched palace entrance doorway
  ctx.beginPath();
  ctx.arc(cx, baseY + baseH - 120, 65, Math.PI, 0);
  ctx.lineTo(cx + 65, baseY + baseH);
  ctx.lineTo(cx - 65, baseY + baseH);
  ctx.closePath();
  ctx.fillStyle = '#FFB300';
  ctx.fill();
  ctx.strokeStyle = '#7F5E00';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Inner doorway divine glow
  ctx.beginPath();
  ctx.arc(cx, baseY + baseH - 120, 50, Math.PI, 0);
  ctx.lineTo(cx + 50, baseY + baseH);
  ctx.lineTo(cx - 50, baseY + baseH);
  ctx.closePath();
  ctx.fillStyle = '#FFFDE7';
  ctx.fill();

  // Tiered Golden Shikhara Spires
  // Middle roof tier
  ctx.beginPath();
  ctx.rect(cx - baseW * 0.42, baseY - 35, baseW * 0.84, 35);
  ctx.fillStyle = '#FFD54F';
  ctx.fill();
  ctx.strokeStyle = '#B28704';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Central majestic Golden Shikhara dome
  const domeH = 220;
  const domeW = 160;
  const domeY = baseY - 35 - domeH;
  const domeGrad = ctx.createLinearGradient(cx - domeW * 0.5, domeY, cx + domeW * 0.5, domeY + domeH);
  domeGrad.addColorStop(0.0, '#FFF59D');
  domeGrad.addColorStop(0.4, '#FFD54F');
  domeGrad.addColorStop(0.85, '#FFB300');
  domeGrad.addColorStop(1.0, '#FF8F00');

  ctx.beginPath();
  ctx.moveTo(cx - domeW * 0.5, domeY + domeH);
  ctx.bezierCurveTo(cx - domeW * 0.45, domeY + domeH * 0.4, cx - domeW * 0.2, domeY + 20, cx, domeY);
  ctx.bezierCurveTo(cx + domeW * 0.2, domeY + 20, cx + domeW * 0.45, domeY + domeH * 0.4, cx + domeW * 0.5, domeY + domeH);
  ctx.closePath();
  ctx.fillStyle = domeGrad;
  ctx.fill();
  ctx.strokeStyle = '#8C6200';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Golden Kalasha finial & flag (Dhwaja) atop dome
  ctx.beginPath();
  ctx.arc(cx, domeY - 12, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#FFF59D';
  ctx.fill();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Saffron flag flutter
  ctx.beginPath();
  ctx.moveTo(cx, domeY - 22);
  ctx.lineTo(cx + 38, domeY - 32);
  ctx.lineTo(cx, domeY - 42);
  ctx.closePath();
  ctx.fillStyle = '#E65100';
  ctx.fill();

  // 4. Divine radiant aura burst around the palace
  ctx.save();
  const auraGrad = ctx.createRadialGradient(cx, baseY + 60, 50, cx, baseY + 60, 480);
  auraGrad.addColorStop(0.0, 'rgba(255, 255, 230, 0.45)');
  auraGrad.addColorStop(0.45, 'rgba(255, 215, 100, 0.22)');
  auraGrad.addColorStop(0.8, 'rgba(255, 180, 50, 0.08)');
  auraGrad.addColorStop(1.0, 'rgba(255, 160, 40, 0)');
  ctx.beginPath();
  ctx.arc(cx, baseY + 60, 480, 0, Math.PI * 2);
  ctx.fillStyle = auraGrad;
  ctx.fill();
  ctx.restore();
}
