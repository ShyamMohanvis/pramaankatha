/**
 * konark_sun_temple.ts - Code-rendered architectural environment of Konark Sun Temple
 * 100% Canvas2D procedural geometry, gradients, tiered vimana, and sunrise lighting.
 */

import { KONARK_STONE } from '../../illustration/daily_materials';

export function drawKonarkTemple(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920,
  time: number = 0
): void {
  // 1. Coastal Sunrise Sky (Bay of Bengal)
  const skyGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height * 0.65);
  skyGrad.addColorStop(0.0, '#1A0826'); // Pre-dawn purple
  skyGrad.addColorStop(0.35, '#5B1E31');
  skyGrad.addColorStop(0.65, '#D35400'); // Radiant amber sunrise
  skyGrad.addColorStop(0.9, '#F39C12');
  skyGrad.addColorStop(1.0, '#F9E79F');  // Sun disc brilliance
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Surya (Sun Disc) rising in East
  const sunPulse = Math.sin(time * 2.0) * 15;
  const sunGrad = ctx.createRadialGradient(width * 0.5, height * 0.42, 20, width * 0.5, height * 0.42, 320 + sunPulse);
  sunGrad.addColorStop(0.0, 'rgba(255, 255, 230, 0.95)');
  sunGrad.addColorStop(0.3, 'rgba(243, 156, 18, 0.6)');
  sunGrad.addColorStop(1.0, 'rgba(211, 84, 0, 0.0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(width * 0.5, height * 0.42, 320 + sunPulse, 0, Math.PI * 2);
  ctx.fill();

  // Dynamic Volumetric God Rays radiating from Surya
  ctx.save();
  ctx.translate(width * 0.5, height * 0.42);
  const rayCount = 8;
  for (let r = 0; r < rayCount; r++) {
    const rayAngle = (r / rayCount) * Math.PI - Math.PI * 0.5 + Math.sin(time * 0.5 + r) * 0.05;
    ctx.save();
    ctx.rotate(rayAngle);
    const rayGrad = ctx.createLinearGradient(0, 0, 0, height * 0.65);
    rayGrad.addColorStop(0.0, 'rgba(255, 235, 180, 0.22)');
    rayGrad.addColorStop(0.5, 'rgba(243, 156, 18, 0.10)');
    rayGrad.addColorStop(1.0, 'rgba(211, 84, 0, 0.0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(-35, 30);
    ctx.lineTo(35, 30);
    ctx.lineTo(160, height * 0.65);
    ctx.lineTo(-160, height * 0.65);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Coastal seabirds in morning flight across amber sky
  ctx.save();
  ctx.strokeStyle = 'rgba(77, 62, 3, 0.65)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (let b = 0; b < 3; b++) {
    const bx = ((width * 0.2 + b * 260 + time * 45) % (width + 120)) - 60;
    const by = height * 0.28 + Math.sin(time * 1.5 + b * 2) * 16 + b * 25;
    const wingFlap = Math.sin(time * 6.0 + b * 1.8) * 8;
    ctx.beginPath();
    ctx.moveTo(bx - 14, by - wingFlap);
    ctx.quadraticCurveTo(bx - 7, by + 4, bx, by);
    ctx.quadraticCurveTo(bx + 7, by + 4, bx + 14, by - wingFlap);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Distant Temple Chariot Silhouette (Jagamohana / Vimana)
  ctx.fillStyle = '#4D3E03';
  ctx.beginPath();
  // Central Shikhara Pyramid Tiers
  ctx.moveTo(width * 0.5, height * 0.22);
  ctx.lineTo(width * 0.68, height * 0.48);
  ctx.lineTo(width * 0.85, height * 0.55);
  ctx.lineTo(width * 0.15, height * 0.55);
  ctx.lineTo(width * 0.32, height * 0.48);
  ctx.closePath();
  ctx.fill();

  // Kalasha and Amalaka Crown on top of pyramid
  ctx.beginPath();
  ctx.arc(width * 0.5, height * 0.20, 22, 0, Math.PI * 2);
  ctx.fill();

  // Coastal atmospheric sunrise haze over Bay of Bengal horizon
  const hazeGrad = ctx.createLinearGradient(0, height * 0.48, 0, height * 0.62);
  hazeGrad.addColorStop(0.0, 'rgba(243, 156, 18, 0.0)');
  hazeGrad.addColorStop(0.5, 'rgba(248, 196, 113, 0.35)');
  hazeGrad.addColorStop(1.0, 'rgba(230, 126, 34, 0.6)');
  ctx.fillStyle = hazeGrad;
  ctx.fillRect(0, height * 0.48, width, height * 0.14);

  // 3. Monumental Carved Stone Plinth Ground
  const plinthY = height * 0.62;
  const plinthGrad = ctx.createLinearGradient(0, plinthY, 0, height);
  plinthGrad.addColorStop(0.0, KONARK_STONE.warmOchre);
  plinthGrad.addColorStop(0.35, KONARK_STONE.sandstoneBase);
  plinthGrad.addColorStop(0.75, KONARK_STONE.weatheredRust);
  plinthGrad.addColorStop(1.0, KONARK_STONE.deepCarvedShadow);

  ctx.fillStyle = plinthGrad;
  ctx.fillRect(0, plinthY, width, height - plinthY);

  // Intricate Horizontal Carved Moldings (Pitha)
  for (let m = 0; m < 5; m++) {
    const my = plinthY + m * 45;
    ctx.strokeStyle = KONARK_STONE.ancientCrevice;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo(0, my);
    ctx.lineTo(width, my);
    ctx.stroke();

    ctx.strokeStyle = KONARK_STONE.sunlitHighlight;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, my + 3);
    ctx.lineTo(width, my + 3);
    ctx.stroke();
  }
}
