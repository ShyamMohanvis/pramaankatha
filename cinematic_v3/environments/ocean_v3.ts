/**
 * cinematic_v3/environments/ocean_v3.ts
 * 6-Layer Painterly/Atmospheric Ocean, Sky, Clouds, Cliff & Spray System.
 */

import { VisualStyleMode } from '../characters/hanuman_v3';
import { clamp, lerp } from '../rig/skeletal_v3';

export function drawSkyAndSunV3(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, style: VisualStyleMode) {
  const horizonY = h * 0.56;
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (style === 'painterly_25d') {
    skyGrad.addColorStop(0, '#0E1738');
    skyGrad.addColorStop(0.45, '#3E2759');
    skyGrad.addColorStop(0.8, '#C85A32');
    skyGrad.addColorStop(1, '#FFB74D');
  } else {
    skyGrad.addColorStop(0, '#0A132E');
    skyGrad.addColorStop(0.5, '#26235C');
    skyGrad.addColorStop(0.85, '#B84A27');
    skyGrad.addColorStop(1, '#FFCA64');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, horizonY + 10);

  // Golden Sun Disc + Atmospheric Scattering Rays
  const sunX = w * 0.72 - t * 8;
  const sunY = horizonY - 110;
  const glow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 460);
  glow.addColorStop(0, 'rgba(255, 248, 225, 0.95)');
  glow.addColorStop(0.18, 'rgba(255, 213, 79, 0.65)');
  glow.addColorStop(0.55, 'rgba(255, 138, 0, 0.22)');
  glow.addColorStop(1, 'rgba(255, 138, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, horizonY + 120);

  ctx.fillStyle = '#FFF8E1';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 54, 0, Math.PI * 2);
  ctx.fill();
}

export function drawLayeredCloudsV3(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, layer: 'far' | 'near') {
  ctx.save();
  const speed = layer === 'far' ? 35 : 210;
  const yBase = layer === 'far' ? h * 0.38 : h * 0.24;
  const alpha = layer === 'far' ? 0.38 : 0.22;
  const count = layer === 'far' ? 5 : 3;

  for (let i = 0; i < count; i++) {
    const cx = w - (((t * speed + i * 420) % (w + 620)) - 310);
    const cy = yBase + (i % 3) * 105;
    const s = layer === 'far' ? 1.0 : 1.45;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(-180, 26);
    ctx.bezierCurveTo(-195, -18, -120, -45, -75, -24);
    ctx.bezierCurveTo(-45, -68, 45, -72, 78, -28);
    ctx.bezierCurveTo(130, -42, 195, -10, 175, 26);
    ctx.closePath();
    const cGrad = ctx.createLinearGradient(0, -68, 0, 26);
    cGrad.addColorStop(0, layer === 'far' ? `rgba(255, 236, 179, ${alpha * 1.25})` : `rgba(255, 248, 225, ${alpha * 1.3})`);
    cGrad.addColorStop(1, layer === 'far' ? `rgba(120, 72, 110, ${alpha * 0.7})` : `rgba(92, 68, 112, ${alpha * 0.65})`);
    ctx.fillStyle = cGrad;
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function drawPerspectiveOceanV3(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const horizonY = h * 0.56;
  const oceanH = h - horizonY;

  // Base deep ocean perspective gradient
  const oGrad = ctx.createLinearGradient(0, horizonY, 0, h);
  oGrad.addColorStop(0, '#3C5E80');
  oGrad.addColorStop(0.25, '#193C60');
  oGrad.addColorStop(0.7, '#0B223D');
  oGrad.addColorStop(1, '#040F1E');
  ctx.fillStyle = oGrad;
  ctx.fillRect(0, horizonY, w, oceanH);

  // Sun specular reflection column on water
  const sunX = w * 0.72 - t * 8;
  for (let row = 0; row < 18; row++) {
    const depth = row / 18;
    const y = horizonY + Math.pow(depth, 1.55) * oceanH;
    const rw = lerp(35, 220, depth) + Math.sin(t * 5 + row) * 18;
    ctx.fillStyle = `rgba(255, 213, 79, ${lerp(0.32, 0.08, depth)})`;
    ctx.fillRect(sunX - rw * 0.5 + Math.sin(t * 3 + row * 1.4) * 14, y, rw, lerp(2, 9, depth));
  }

  // Multi-depth directional wave crests & white foam
  const scrollX = t > 3.0 ? (t - 3.0) * 320 : 0;
  for (let band = 0; band < 12; band++) {
    const depth = band / 11; // 0 far -> 1 near
    const y = horizonY + 12 + Math.pow(depth, 1.45) * (oceanH - 40);
    const amp = lerp(2.5, 16, depth);
    const freq = lerp(0.032, 0.011, depth);
    const phase = t * lerp(1.6, 4.2, depth) + scrollX * lerp(0.005, 0.02, depth);

    ctx.beginPath();
    ctx.moveTo(0, y + 60);
    for (let x = 0; x <= w; x += 24) {
      const wy = y + Math.sin(x * freq + phase + band) * amp + Math.cos(x * freq * 1.9 - phase * 0.7) * (amp * 0.4);
      ctx.lineTo(x, wy);
    }
    ctx.lineTo(w, y + 80);
    ctx.closePath();
    ctx.fillStyle = band % 2 === 0 ? `rgba(11, 38, 66, ${lerp(0.25, 0.7, depth)})` : `rgba(19, 58, 94, ${lerp(0.2, 0.55, depth)})`;
    ctx.fill();

    // Foam highlight on wave crests
    ctx.strokeStyle = `rgba(224, 247, 250, ${lerp(0.15, 0.45, depth)})`;
    ctx.lineWidth = lerp(1.0, 3.2, depth);
    ctx.beginPath();
    for (let x = 0; x <= w; x += 24) {
      const wy = y + Math.sin(x * freq + phase + band) * amp + Math.cos(x * freq * 1.9 - phase * 0.7) * (amp * 0.4);
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }
}

export function drawMahendragiriCliffV3(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  if (t > 4.6) return; // Cliff recedes behind after launch
  const slideDown = t > 3.0 ? Math.pow((t - 3.0) / 1.6, 1.5) * 750 : 0;
  ctx.save();
  ctx.translate(0, slideDown);

  const grad = ctx.createLinearGradient(0, 1340, 0, h);
  grad.addColorStop(0, '#3E2723');
  grad.addColorStop(0.35, '#261714');
  grad.addColorStop(1, '#0F0908');
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, 1420);
  ctx.lineTo(240, 1455);
  ctx.lineTo(440, 1470);
  ctx.lineTo(660, 1478);
  ctx.lineTo(790, 1525);
  ctx.lineTo(920, 1680);
  ctx.lineTo(w, 1790);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Warm rim highlight along cliff top edge
  ctx.strokeStyle = 'rgba(255, 183, 77, 0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 1420);
  ctx.lineTo(440, 1470);
  ctx.lineTo(660, 1478);
  ctx.stroke();

  // Takeoff Shockwave Ring at t=3.0..4.2s
  if (t >= 3.0 && t <= 4.3) {
    const p = (t - 3.0) / 1.3;
    ctx.strokeStyle = `rgba(255, 224, 130, ${(1 - p) * 0.85})`;
    ctx.lineWidth = lerp(10, 2, p);
    ctx.beginPath();
    ctx.ellipse(520, 1485, lerp(40, 420, p), lerp(14, 95, p), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawWindSpeedStreaksV3(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  if (t < 3.1) return;
  const intensity = clamp((t - 3.1) / 1.2, 0, 1);
  ctx.save();
  ctx.strokeStyle = `rgba(255, 248, 225, ${0.22 * intensity})`;
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 22; i++) {
    const y = (i * 89 + 40) % h;
    const len = 90 + (i % 4) * 65;
    const x = w - (((t * 1400 + i * 210) % (w + 400)) - 200);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + len * 0.14);
    ctx.stroke();
  }
  ctx.restore();
}
