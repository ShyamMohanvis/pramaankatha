/**
 * space_and_coast.ts - Procedural Vector Space & Coastal Environments
 * 100% Vector Canvas2D geometry. Zero external bitmaps or AI video.
 */

export interface NightCoastParams {
  width: number;
  height: number;
  moonlightActive?: boolean;
  moonlightIntensity?: number; // 0.0 = dark night without moon, 1.0 = bright silver moonlight
  timeSeed?: number;
}

export function drawNightCoast(ctx: CanvasRenderingContext2D, params: NightCoastParams): void {
  const { width: w, height: h, moonlightActive = true, moonlightIntensity = 1.0, timeSeed = 0.0 } = params;

  ctx.save();

  // 1. Night Sky Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.65);
  if (moonlightActive && moonlightIntensity > 0.3) {
    skyGrad.addColorStop(0, '#0B132B');
    skyGrad.addColorStop(0.5, '#1C2541');
    skyGrad.addColorStop(1.0, '#2C3E50');
  } else {
    // Darker moonless night sky
    skyGrad.addColorStop(0, '#030712');
    skyGrad.addColorStop(0.5, '#0B0F19');
    skyGrad.addColorStop(1.0, '#111827');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Starfield (Fixed procedural positions)
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 90; i++) {
    const sx = ((i * 137.5) % w);
    const sy = ((i * 73.1 + Math.sin(i)) % (h * 0.55));
    const starR = (i % 5 === 0) ? 1.8 : ((i % 3 === 0) ? 1.2 : 0.8);
    const twinkle = 0.7 + Math.sin(timeSeed * 3 + i) * 0.3;
    ctx.globalAlpha = twinkle;
    ctx.beginPath();
    ctx.arc(sx, sy, starR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // 3. Distant Mountains / Coastline Silhouettes
  ctx.fillStyle = moonlightActive && moonlightIntensity > 0.3 ? '#162032' : '#080C14';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.52);
  ctx.bezierCurveTo(w * 0.25, h * 0.48, w * 0.45, h * 0.54, w * 0.7, h * 0.50);
  ctx.bezierCurveTo(w * 0.85, h * 0.47, w * 0.95, h * 0.52, w, h * 0.51);
  ctx.lineTo(w, h * 0.58);
  ctx.lineTo(0, h * 0.58);
  ctx.closePath();
  ctx.fill();

  // 4. Animated Coastal Sea / Waves
  const seaGrad = ctx.createLinearGradient(0, h * 0.54, 0, h);
  if (moonlightActive && moonlightIntensity > 0.3) {
    seaGrad.addColorStop(0, '#1B263B');
    seaGrad.addColorStop(0.4, '#0D1B2A');
    seaGrad.addColorStop(1.0, '#050D1A');
  } else {
    seaGrad.addColorStop(0, '#0D1117');
    seaGrad.addColorStop(0.4, '#070A0F');
    seaGrad.addColorStop(1.0, '#030508');
  }
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, h * 0.54, w, h * 0.46);

  // Moonlight vertical shimmer trail on water (if moon active)
  if (moonlightActive && moonlightIntensity > 0.1) {
    const shimmerAlpha = 0.35 * moonlightIntensity;
    const shimmerGrad = ctx.createLinearGradient(w * 0.42, h * 0.54, w * 0.58, h * 0.54);
    shimmerGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    shimmerGrad.addColorStop(0.5, `rgba(235, 245, 255, ${shimmerAlpha})`);
    shimmerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = shimmerGrad;
    ctx.beginPath();
    ctx.moveTo(w * 0.48, h * 0.54);
    ctx.lineTo(w * 0.52, h * 0.54);
    ctx.lineTo(w * 0.65, h);
    ctx.lineTo(w * 0.35, h);
    ctx.closePath();
    ctx.fill();
  }

  // Animated Wave crests (sine curves rolling towards shore)
  for (let layer = 0; layer < 6; layer++) {
    const waveY = h * 0.58 + layer * 75;
    const waveSpeed = 1.5 + layer * 0.3;
    const waveOffset = (timeSeed * waveSpeed * 40) % (w * 0.5);

    ctx.strokeStyle = moonlightActive && moonlightIntensity > 0.3
      ? `rgba(214, 234, 248, ${0.35 - layer * 0.04})`
      : `rgba(90, 110, 130, ${0.22 - layer * 0.03})`;
    ctx.lineWidth = 2.5 + layer * 0.5;

    ctx.beginPath();
    for (let x = 0; x <= w; x += 30) {
      const yVal = waveY + Math.sin((x + waveOffset) * 0.015 + layer) * (6 + layer * 3);
      if (x === 0) ctx.moveTo(x, yVal);
      else ctx.lineTo(x, yVal);
    }
    ctx.stroke();
  }

  // 5. Sandy Beach Foreground
  const sandGrad = ctx.createLinearGradient(0, h * 0.82, 0, h);
  if (moonlightActive && moonlightIntensity > 0.3) {
    sandGrad.addColorStop(0, 'rgba(44, 62, 80, 0.7)');
    sandGrad.addColorStop(1.0, '#1A252F');
  } else {
    sandGrad.addColorStop(0, 'rgba(20, 24, 33, 0.85)');
    sandGrad.addColorStop(1.0, '#0D1117');
  }
  ctx.fillStyle = sandGrad;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.84);
  ctx.bezierCurveTo(w * 0.3, h * 0.82, w * 0.7, h * 0.86, w, h * 0.83);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export interface DeepSpaceParams {
  width: number;
  height: number;
  showSunGlowLeft?: boolean;
  timeSeed?: number;
}

export function drawDeepSpace(ctx: CanvasRenderingContext2D, params: DeepSpaceParams): void {
  const { width: w, height: h, showSunGlowLeft = true, timeSeed = 0.0 } = params;

  ctx.save();

  // Cosmic deep space black/indigo
  const spaceGrad = ctx.createRadialGradient(
    showSunGlowLeft ? 0 : w * 0.5,
    h * 0.3,
    50,
    w * 0.5,
    h * 0.5,
    w
  );
  if (showSunGlowLeft) {
    spaceGrad.addColorStop(0, '#1F293D');
    spaceGrad.addColorStop(0.3, '#0E1726');
    spaceGrad.addColorStop(0.8, '#060A12');
    spaceGrad.addColorStop(1.0, '#020306');
  } else {
    spaceGrad.addColorStop(0, '#0D1424');
    spaceGrad.addColorStop(0.7, '#05070D');
    spaceGrad.addColorStop(1.0, '#020305');
  }

  ctx.fillStyle = spaceGrad;
  ctx.fillRect(0, 0, w, h);

  // Background procedural stars
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 140; i++) {
    const sx = ((i * 197.3) % w);
    const sy = ((i * 113.7) % h);
    const starR = (i % 7 === 0) ? 2.0 : ((i % 4 === 0) ? 1.4 : 0.7);
    const twinkle = 0.65 + Math.sin(timeSeed * 2.5 + i) * 0.35;
    ctx.globalAlpha = twinkle;
    ctx.beginPath();
    ctx.arc(sx, sy, starR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Distant glowing nebula haze
  const nebGrad = ctx.createRadialGradient(w * 0.8, h * 0.75, 40, w * 0.8, h * 0.75, 260);
  nebGrad.addColorStop(0, 'rgba(88, 41, 140, 0.16)');
  nebGrad.addColorStop(0.6, 'rgba(26, 82, 118, 0.10)');
  nebGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = nebGrad;
  ctx.fillRect(w * 0.4, h * 0.5, w * 0.6, h * 0.5);

  ctx.restore();
}
