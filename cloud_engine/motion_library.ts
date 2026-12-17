/**
 * cloud_engine/motion_library.ts
 * Executable Canvas 2D Motion Primitives for Indian Mythological Storytelling.
 * Covers environmental physics, divine manifestations, cosmic skies, sacred symbolism,
 * weather, weapons/projectiles, camera choreography, and transitions.
 */

export function drawCosmicStarfield(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, count: number = 90) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = ((i * 197 + 31) % w);
    const y = ((i * 293 + 17) % (h * 0.72));
    const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.2 + (i % 5) * 0.4) + i));
    const r = (i % 3 === 0) ? 2.4 : 1.3;
    ctx.globalAlpha = twinkle * 0.85;
    ctx.fillStyle = i % 7 === 0 ? '#FFE082' : '#E3F2FD';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawPoleStarBeacon(ctx: CanvasRenderingContext2D, x: number, y: number, t: number, intensity: number) {
  if (intensity <= 0.01) return;
  ctx.save();
  const pulse = 0.85 + 0.15 * Math.sin(t * 2.5);
  const r = 110 * intensity * pulse;
  const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
  grad.addColorStop(0, `rgba(255, 253, 231, ${0.95 * intensity})`);
  grad.addColorStop(0.25, `rgba(255, 224, 130, ${0.55 * intensity})`);
  grad.addColorStop(1, 'rgba(130, 177, 255, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  // 4-point sacred star flare
  ctx.strokeStyle = `rgba(255, 248, 225, ${0.85 * intensity})`;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - r * 0.45, y);
  ctx.lineTo(x + r * 0.45, y);
  ctx.moveTo(x, y - r * 0.45);
  ctx.lineTo(x, y + r * 0.45);
  ctx.stroke();
  ctx.restore();
}

export function drawSacredMandalaHalo(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, t: number, alpha: number) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.18);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#FFD54F';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  const petals = 12;
  for (let i = 0; i < petals; i++) {
    const a = (i * Math.PI * 2) / petals;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * radius * 0.78, Math.sin(a) * radius * 0.78, radius * 0.22, radius * 0.08, a, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawForestSilhouetteLayer(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, parallaxX: number, baseColor: string) {
  ctx.save();
  ctx.fillStyle = baseColor;
  const groundY = h * 0.76;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, groundY);
  for (let x = 0; x <= w; x += 60) {
    const sway = Math.sin(t * 1.4 + x * 0.02) * 5;
    const canopy = Math.sin((x + parallaxX) * 0.018) * 55 + Math.cos((x + parallaxX) * 0.045) * 28;
    ctx.lineTo(x, groundY - Math.abs(canopy) + sway);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawRainAndLightning(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, intensity: number) {
  if (intensity <= 0.05) return;
  ctx.save();
  ctx.strokeStyle = `rgba(179, 229, 252, ${0.32 * intensity})`;
  ctx.lineWidth = 1.6;
  const drops = Math.floor(80 * intensity);
  for (let i = 0; i < drops; i++) {
    const x = ((i * 89 + t * 240) % (w + 100)) - 50;
    const y = ((i * 173 + t * 1450) % (h + 100)) - 50;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 10, y + 36);
    ctx.stroke();
  }
  // Occasional distant lightning pulse
  if (Math.sin(t * 7.3) > 0.96) {
    ctx.fillStyle = `rgba(225, 245, 254, ${0.18 * intensity})`;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
}

export function drawRisingEmbers(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, count: number = 45) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const speed = 60 + (i % 5) * 35;
    const y = h - ((t * speed + i * 97) % h);
    const x = ((i * 131) % w) + Math.sin(t * 2.2 + i) * 24;
    const r = 1.8 + (i % 4);
    ctx.globalAlpha = 0.35 + 0.5 * Math.sin(t * 4 + i);
    ctx.fillStyle = i % 2 === 0 ? '#FFAB40' : '#FF5722';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawFlyingJatayuSilhouette(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, t: number, wingFlap: number, injured: boolean = false) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  if (injured) ctx.rotate(0.28 + Math.sin(t * 4) * 0.06);

  const flap = Math.sin(t * 6.5) * 38 * wingFlap;
  ctx.fillStyle = '#3E2723';
  ctx.strokeStyle = '#D7CCC8';
  ctx.lineWidth = 2;

  // Left wing
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-90, -65 + flap, -190, -25 + flap * 1.3);
  ctx.quadraticCurveTo(-110, 20 + flap * 0.4, -15, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right wing (shortened if injured)
  const rightSpan = injured ? 95 : 190;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(rightSpan * 0.48, -65 + flap, rightSpan, -25 + flap * 1.3);
  ctx.quadraticCurveTo(rightSpan * 0.55, 20 + flap * 0.4, 15, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Body & crest
  ctx.fillStyle = '#5D4037';
  ctx.beginPath();
  ctx.ellipse(0, 8, 22, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFE0B2';
  ctx.beginPath();
  ctx.moveTo(-6, -34);
  ctx.lineTo(0, -52);
  ctx.lineTo(10, -34);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawPushpakaChariotSilhouette(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, t: number) {
  ctx.save();
  ctx.translate(cx, cy + Math.sin(t * 2.0) * 6);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#21132A';
  ctx.strokeStyle = '#FFD54F';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-90, 20);
  ctx.lineTo(-65, -25);
  ctx.lineTo(65, -25);
  ctx.lineTo(95, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Canopy dome
  ctx.beginPath();
  ctx.arc(0, -25, 38, Math.PI, 0);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawDynamicArrowTrail(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  const curX = x1 + (x2 - x1) * p;
  const curY = y1 + (y2 - y1) * p;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  const grad = ctx.createLinearGradient(x1, y1, curX, curY);
  grad.addColorStop(0, 'rgba(255, 213, 79, 0)');
  grad.addColorStop(1, 'rgba(255, 224, 130, 0.95)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(curX, curY);
  ctx.stroke();

  ctx.translate(curX, curY);
  ctx.rotate(angle);
  ctx.fillStyle = '#FFF8E1';
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(-8, -6);
  ctx.lineTo(-8, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawSceneTransitionOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, progress: number, mode: 'crossfade' | 'iris_gold' | 'ink_wipe') {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.01) return;
  ctx.save();
  if (mode === 'crossfade') {
    ctx.fillStyle = `rgba(7, 5, 12, ${p})`;
    ctx.fillRect(0, 0, w, h);
  } else if (mode === 'iris_gold') {
    ctx.fillStyle = `rgba(255, 213, 79, ${p * 0.45})`;
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.fillStyle = '#07050C';
    ctx.fillRect(0, 0, w * p, h);
  }
  ctx.restore();
}
