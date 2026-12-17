/**
 * lighting.ts - Atmospheric and contact lighting
 * Floor grounding shadows, ambient occlusion, rim light, divine aura glow,
 * cinematic vignetting, and floating atmospheric particles.
 * 100% executable TypeScript Canvas2D vector code. Zero external raster assets.
 */

export function drawGroundContactShadow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  alpha: number = 0.55
): void {
  ctx.save();
  const grad = ctx.createRadialGradient(cx, cy, ry * 0.2, cx, cy, rx);
  grad.addColorStop(0.0, `rgba(8, 6, 14, ${alpha})`);
  grad.addColorStop(0.4, `rgba(12, 10, 20, ${alpha * 0.7})`);
  grad.addColorStop(0.75, `rgba(16, 14, 28, ${alpha * 0.3})`);
  grad.addColorStop(1.0, 'rgba(18, 16, 32, 0)');

  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

export function drawDivineAuraGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  intensity: number = 0.35
): void {
  ctx.save();
  const grad = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius);
  grad.addColorStop(0.0, `rgba(255, 235, 170, ${intensity})`);
  grad.addColorStop(0.45, `rgba(240, 190, 80, ${intensity * 0.5})`);
  grad.addColorStop(0.8, `rgba(180, 130, 40, ${intensity * 0.15})`);
  grad.addColorStop(1.0, 'rgba(100, 70, 20, 0)');

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a subtle cinematic chiaroscuro vignette around the frame perimeter.
 * Darkens outer edges while preserving crystal clarity in the central character action safe zone.
 */
export function drawCinematicVignette(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920,
  intensity: number = 0.45
): void {
  ctx.save();
  // Radial vignette centered slightly above middle (golden ratio vertical center 0.44)
  const cx = width * 0.5;
  const cy = height * 0.44;
  const innerR = width * 0.38;
  const outerR = Math.hypot(width * 0.5, height * 0.5) * 0.98;

  const vig = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
  vig.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(0.55, `rgba(4, 3, 8, ${intensity * 0.25})`);
  vig.addColorStop(0.82, `rgba(3, 2, 6, ${intensity * 0.65})`);
  vig.addColorStop(1.0, `rgba(2, 1, 4, ${intensity * 0.92})`);

  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  // Subtle top and bottom letterbox gradient bars for television broadcast intimacy
  const topGrad = ctx.createLinearGradient(0, 0, 0, 160);
  topGrad.addColorStop(0.0, `rgba(2, 1, 5, ${intensity * 0.7})`);
  topGrad.addColorStop(1.0, 'rgba(2, 1, 5, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, width, 160);

  const btmGrad = ctx.createLinearGradient(0, height - 200, 0, height);
  btmGrad.addColorStop(0.0, 'rgba(2, 1, 5, 0)');
  btmGrad.addColorStop(1.0, `rgba(2, 1, 5, ${intensity * 0.85})`);
  ctx.fillStyle = btmGrad;
  ctx.fillRect(0, height - 200, width, 200);

  ctx.restore();
}

/**
 * Procedural floating atmospheric motes, embers, or stardust that drift smoothly over time.
 */
export function drawAtmosphericParticles(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920,
  count: number = 24,
  timeSeed: number = 0,
  type: 'gold_motes' | 'embers' | 'cosmic_stars' | 'workshop_dust' = 'gold_motes'
): void {
  ctx.save();

  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random distribution with temporal drifting
    const pSeed = (i * 137.5 + 47.1) % 1000;
    const speedX = ((pSeed % 13) - 6) * 4;
    const speedY = -24 - (pSeed % 19) * 3;

    const baseX = (pSeed * 1.08) % width;
    const baseY = ((pSeed * 1.92) + timeSeed * speedY) % (height + 100);
    const curY = baseY < 0 ? baseY + height + 100 : baseY;
    const curX = (baseX + Math.sin(timeSeed * 1.2 + i) * 22 + timeSeed * speedX) % width;
    const safeX = curX < 0 ? curX + width : curX;

    const size = 1.2 + (pSeed % 7) * 0.45;
    const pulse = 0.5 + Math.sin(timeSeed * 2.5 + i * 0.8) * 0.5;

    let fillStyle = 'rgba(255, 230, 150, 0.4)';
    if (type === 'gold_motes') {
      fillStyle = `rgba(255, 220, 120, ${0.25 + pulse * 0.45})`;
    } else if (type === 'embers') {
      fillStyle = `rgba(255, 140, 50, ${0.3 + pulse * 0.55})`;
    } else if (type === 'cosmic_stars') {
      fillStyle = `rgba(210, 235, 255, ${0.3 + pulse * 0.6})`;
    } else if (type === 'workshop_dust') {
      fillStyle = `rgba(235, 215, 185, ${0.18 + pulse * 0.3})`;
    }

    ctx.beginPath();
    ctx.arc(safeX, curY, size, 0, Math.PI * 2);
    ctx.fillStyle = fillStyle;
    ctx.fill();

    // Specular star glint on prominent particles
    if (i % 5 === 0) {
      ctx.strokeStyle = fillStyle;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(safeX - size * 2.5, curY);
      ctx.lineTo(safeX + size * 2.5, curY);
      ctx.moveTo(safeX, curY - size * 2.5);
      ctx.lineTo(safeX, curY + size * 2.5);
      ctx.stroke();
    }
  }

  ctx.restore();
}
