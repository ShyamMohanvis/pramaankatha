/**
 * ocean_churning_and_kailash.ts - Procedural Vector Environments for Reel 05 Neelkanth
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 *
 * Implements:
 * 1. Cosmic Ocean of Milk (Kshira Sagara Churning with foaming vortex & toxic clouds)
 * 2. Mount Kailash (Majestic multi-layered snow peaks, floating mist, sacred serenity)
 */

export interface OceanChurningParams {
  width: number;
  height: number;
  churnSpeed?: number;
  poisonDarkness?: number; // 0 = milky celestial ocean, 1 = dark toxic storm sky
  timeSeed?: number;
}

export function drawOceanChurning(ctx: CanvasRenderingContext2D, params: OceanChurningParams): void {
  const { width, height, churnSpeed = 1.0, poisonDarkness = 0.0, timeSeed = 0.5 } = params;

  // 1. Sky (Celestial Milk Sky vs Toxic Halahala Storm)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.55);
  if (poisonDarkness > 0.1) {
    skyGrad.addColorStop(0, '#17202A'); // Midnight toxic gloom
    skyGrad.addColorStop(0.4, '#2E183B'); // Violet gloom
    skyGrad.addColorStop(0.8, '#4A235A');
    skyGrad.addColorStop(1.0, '#1A5276');
  } else {
    skyGrad.addColorStop(0, '#1B4F72');
    skyGrad.addColorStop(0.5, '#5499C7');
    skyGrad.addColorStop(0.85, '#D4E6F1');
    skyGrad.addColorStop(1.0, '#EBF5FB');
  }

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height * 0.55);

  // Toxic Halahala fumes drifting across sky
  if (poisonDarkness > 0.1) {
    ctx.fillStyle = `rgba(30, 15, 45, ${poisonDarkness * 0.65})`;
    for (let c = 0; c < 5; c++) {
      const cx = (c * 240 + timeSeed * 40) % (width + 200) - 100;
      const cy = height * 0.2 + (c % 3) * 45;
      ctx.beginPath();
      ctx.arc(cx, cy, 110, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Cosmic Ocean of Milk (Kshira Sagara)
  const oceanY = height * 0.52;
  const oceanGrad = ctx.createLinearGradient(0, oceanY, 0, height);
  if (poisonDarkness > 0.3) {
    oceanGrad.addColorStop(0, '#1B2631');
    oceanGrad.addColorStop(0.4, '#154360');
    oceanGrad.addColorStop(1.0, '#0B172A');
  } else {
    oceanGrad.addColorStop(0, '#EBF5FB'); // Creamy milk foam surface
    oceanGrad.addColorStop(0.3, '#A9CCE3');
    oceanGrad.addColorStop(0.7, '#2980B9');
    oceanGrad.addColorStop(1.0, '#154360');
  }

  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, oceanY, width, height - oceanY);

  // Concentric Churning Foam Rings around center
  const churnCX = width * 0.5;
  const churnCY = height * 0.72;
  ctx.strokeStyle = poisonDarkness > 0.5 ? 'rgba(84, 153, 199, 0.4)' : 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 4.0;

  for (let r = 80; r < width * 0.65; r += 55) {
    const rx = r + Math.sin(timeSeed * 3 + r) * 12;
    const ry = (r + Math.cos(timeSeed * 3 + r) * 6) * 0.35;
    ctx.beginPath();
    ctx.ellipse(churnCX, churnCY, rx, ry, timeSeed * 0.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Churning water splash crests
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10 + timeSeed * 2.0;
    const dist = 140 + (i % 4) * 40;
    const sx = churnCX + Math.cos(a) * dist;
    const sy = churnCY + Math.sin(a) * (dist * 0.35);
    ctx.beginPath();
    ctx.arc(sx, sy, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

export interface KailashParams {
  width: number;
  height: number;
  timeSeed?: number;
}

export function drawKailashEnvironment(ctx: CanvasRenderingContext2D, params: KailashParams): void {
  const { width, height, timeSeed = 0.5 } = params;

  // 1. Pristine High-Altitude Himalayan Twilight Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.65);
  skyGrad.addColorStop(0, '#060B14'); // Deep cosmic midnight blue
  skyGrad.addColorStop(0.35, '#0E1F38');
  skyGrad.addColorStop(0.70, '#1B3B60');
  skyGrad.addColorStop(1.0, '#3A6073');

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height * 0.65);

  // Twinkling Himalayan stars
  ctx.fillStyle = '#FFFFFF';
  for (let s = 0; s < 36; s++) {
    const sx = (s * 47 + timeSeed * 5) % width;
    const sy = (s * 31) % (height * 0.38);
    const sr = (s % 3) * 0.6 + 0.8;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glowing Celestial Full Moon above Mount Kailash
  const moonCX = width * 0.5;
  const moonCY = height * 0.14;
  const mHalo = ctx.createRadialGradient(moonCX, moonCY, 20, moonCX, moonCY, 140);
  mHalo.addColorStop(0.0, 'rgba(235, 245, 255, 0.45)');
  mHalo.addColorStop(0.4, 'rgba(180, 215, 255, 0.20)');
  mHalo.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = mHalo;
  ctx.beginPath();
  ctx.arc(moonCX, moonCY, 140, 0, Math.PI * 2);
  ctx.fill();

  const moonDisc = ctx.createRadialGradient(moonCX - 10, moonCY - 10, 5, moonCX, moonCY, 38);
  moonDisc.addColorStop(0.0, '#FFFFFF');
  moonDisc.addColorStop(0.6, '#F0F8FF');
  moonDisc.addColorStop(1.0, '#D4E6F1');
  ctx.fillStyle = moonDisc;
  ctx.beginPath();
  ctx.arc(moonCX, moonCY, 38, 0, Math.PI * 2);
  ctx.fill();

  // 2. Majestic Mount Kailash Peak (Faceted Diamond Mountain with organic snow gullies)
  const peakCX = width * 0.5;
  const peakY = height * 0.18;
  const peakBaseY = height * 0.66;

  // Distant rugged mountain ridges behind Kailash
  ctx.fillStyle = '#111D28';
  ctx.beginPath();
  ctx.moveTo(0, peakBaseY - 60);
  ctx.bezierCurveTo(width * 0.2, peakBaseY - 130, width * 0.35, peakBaseY - 110, width * 0.45, peakBaseY - 80);
  ctx.bezierCurveTo(width * 0.55, peakBaseY - 80, width * 0.7, peakBaseY - 140, width, peakBaseY - 70);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Left Shaded Face of Mount Kailash (Deep glacial blue-grey shadow)
  const leftFaceGrad = ctx.createLinearGradient(peakCX - 240, peakBaseY, peakCX, peakY);
  leftFaceGrad.addColorStop(0.0, '#15222E');
  leftFaceGrad.addColorStop(0.4, '#243342');
  leftFaceGrad.addColorStop(0.8, '#415B76');
  leftFaceGrad.addColorStop(1.0, '#9AB4CC');

  ctx.beginPath();
  ctx.moveTo(peakCX, peakY); // Summit
  ctx.bezierCurveTo(peakCX - 80, peakY + 120, peakCX - 170, peakBaseY - 110, peakCX - 250, peakBaseY);
  ctx.lineTo(peakCX, peakBaseY);
  // Center vertical arête ridge
  ctx.bezierCurveTo(peakCX - 15, peakY + 240, peakCX - 8, peakY + 110, peakCX, peakY);
  ctx.closePath();
  ctx.fillStyle = leftFaceGrad;
  ctx.fill();

  // Right Sunlit Face of Mount Kailash (Luminous silver snow slope)
  const rightFaceGrad = ctx.createLinearGradient(peakCX, peakY, peakCX + 240, peakBaseY);
  rightFaceGrad.addColorStop(0.0, '#FFFFFF');
  rightFaceGrad.addColorStop(0.3, '#EBF5FB');
  rightFaceGrad.addColorStop(0.7, '#AEC6CF');
  rightFaceGrad.addColorStop(1.0, '#4A6572');

  ctx.beginPath();
  ctx.moveTo(peakCX, peakY);
  ctx.bezierCurveTo(peakCX - 8, peakY + 110, peakCX - 15, peakY + 240, peakCX, peakBaseY);
  ctx.lineTo(peakCX + 250, peakBaseY);
  ctx.bezierCurveTo(peakCX + 170, peakBaseY - 110, peakCX + 80, peakY + 120, peakCX, peakY);
  ctx.closePath();
  ctx.fillStyle = rightFaceGrad;
  ctx.fill();

  // Organic snow gullies and Couloirs on Kailash face
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 3.2;
  const couloirs = [
    [0.15, 0.40, 0.28, 0.75],
    [0.35, 0.50, 0.48, 0.85],
    [0.55, 0.35, 0.72, 0.70],
    [0.70, 0.55, 0.88, 0.82]
  ];
  for (const [x1f, y1f, x2f, y2f] of couloirs) {
    const x1 = peakCX + (x1f - 0.5) * 220;
    const y1 = peakY + y1f * (peakBaseY - peakY);
    const x2 = peakCX + (x2f - 0.5) * 380;
    const y2 = peakY + y2f * (peakBaseY - peakY);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo((x1 + x2) * 0.5 + 8, (y1 + y2) * 0.5, x2 - 5, y2 - 10, x2, y2);
    ctx.stroke();
  }

  // 3. Sacred Foreground Meditation Platform (Ancient Himalayan slate stone terrace)
  const platY = height * 0.62;
  const platGrad = ctx.createLinearGradient(0, platY, 0, height);
  platGrad.addColorStop(0.0, '#2C3E50');
  platGrad.addColorStop(0.35, '#1B2631');
  platGrad.addColorStop(0.80, '#0E171E');
  platGrad.addColorStop(1.0, '#070C10');

  ctx.fillStyle = platGrad;
  ctx.fillRect(0, platY, width, height - platY);

  // Platform carved edge line with rim light
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(0, platY);
  ctx.lineTo(width, platY);
  ctx.stroke();

  // Floating Himalayan mystic mist clouds drifting over mountain base
  ctx.fillStyle = 'rgba(220, 240, 255, 0.35)';
  for (let m = 0; m < 5; m++) {
    const mx = (m * 280 + timeSeed * 20) % (width + 300) - 150;
    const my = platY - 45 + (m % 3) * 16;
    ctx.beginPath();
    ctx.ellipse(mx, my, 190, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
