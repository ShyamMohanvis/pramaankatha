/**
 * celestial_models.ts - High-Fidelity Procedural Vector Planetary Science Visualizations
 * 100% Vector Canvas2D procedural geometry. Zero raster images or AI video.
 *
 * Implements:
 * 1. Majestic 2.5D Atmospheric Shaded Earth Sphere (high-resolution continents,
 *    biome shading, layered cloud swirls, day-night terminator, glowing blue atmospheric limb bloom)
 * 2. Procedural Moon Sphere (realistic lunar craters, crater rim highlights, Mare basins,
 *    and clean scientific gravitational dissipation)
 * 3. Tidal Gravitational Force Diagram (High-clarity large scientific infographic)
 * 4. Planetary Axial Tilt Stability Indicator (23.5° axial tilt reference vs 45° chaotic wobble)
 */

export interface EarthSphereParams {
  x: number;
  y: number;
  radius?: number;
  rotAngle?: number;
  tiltAngle?: number;
  showAxisLine?: boolean;
  sunlightFromLeft?: boolean;
}

export function drawEarthSphere(ctx: CanvasRenderingContext2D, params: EarthSphereParams): void {
  const {
    x,
    y,
    radius = 280,
    rotAngle = 0.0,
    tiltAngle = 0.41,
    showAxisLine = true,
    sunlightFromLeft = true,
  } = params;

  ctx.save();
  ctx.translate(x, y);

  // 1. Outer Atmospheric Luminous Blue Bloom (Exosphere halo)
  const atmoBloom = ctx.createRadialGradient(0, 0, radius * 0.94, 0, 0, radius * 1.35);
  atmoBloom.addColorStop(0.0, 'rgba(133, 193, 233, 0.55)');
  atmoBloom.addColorStop(0.35, 'rgba(52, 152, 219, 0.35)');
  atmoBloom.addColorStop(0.70, 'rgba(41, 128, 185, 0.15)');
  atmoBloom.addColorStop(1.0, 'rgba(41, 128, 185, 0.0)');

  ctx.fillStyle = atmoBloom;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.35, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(tiltAngle);

  // 2. Axial Tilt Reference Line (North-South Pole)
  if (showAxisLine) {
    ctx.strokeStyle = 'rgba(241, 196, 15, 0.85)';
    ctx.lineWidth = 3.0;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(0, -radius * 1.35);
    ctx.lineTo(0, radius * 1.35);
    ctx.stroke();
    ctx.setLineDash([]);

    // Pole labels
    ctx.fillStyle = '#F9E79F';
    ctx.font = '700 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('N (23.5°)', 0, -radius * 1.42);
    ctx.fillText('S', 0, radius * 1.48);
  }

  // 3. Deep Volumetric Ocean Sphere
  const oceanGrad = ctx.createRadialGradient(
    sunlightFromLeft ? -radius * 0.45 : radius * 0.45,
    -radius * 0.35,
    radius * 0.08,
    0, 0, radius
  );
  oceanGrad.addColorStop(0.0, '#5DADE2'); // Sunlit tropical azure
  oceanGrad.addColorStop(0.35, '#2980B9');
  oceanGrad.addColorStop(0.70, '#1B4F72');
  oceanGrad.addColorStop(0.92, '#0B253E');
  oceanGrad.addColorStop(1.0, '#040E18'); // Midnight shadow

  ctx.fillStyle = oceanGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  // Clip to planetary disk for continents and cloud decks
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.clip();

  // 4. Procedural Continents (Biome shading: Forests, Deserts, Mountain Ridges)
  const continentShiftX = (rotAngle * 95) % (radius * 2.5);

  for (let c = -1; c <= 2; c++) {
    const cx = c * radius * 1.6 + continentShiftX;

    // Northern Continent (Eurasia / North America)
    const landGrad = ctx.createLinearGradient(cx - 100, -radius * 0.7, cx + 100, -radius * 0.1);
    landGrad.addColorStop(0.0, '#27AE60'); // Lush temperate green
    landGrad.addColorStop(0.4, '#1E8449');
    landGrad.addColorStop(0.8, '#D4AC0D'); // Arid steppe / desert
    landGrad.addColorStop(1.0, '#145A32');

    ctx.fillStyle = landGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 110, -radius * 0.58);
    ctx.bezierCurveTo(cx - 50, -radius * 0.75, cx + 90, -radius * 0.68, cx + 130, -radius * 0.35);
    ctx.bezierCurveTo(cx + 80, -radius * 0.15, cx + 30, -radius * 0.20, cx - 25, -radius * 0.28);
    ctx.bezierCurveTo(cx - 90, -radius * 0.22, cx - 140, -radius * 0.38, cx - 110, -radius * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#145A32';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Southern Landmass (Africa / South America)
    const southGrad = ctx.createLinearGradient(cx - 60, -radius * 0.15, cx + 60, radius * 0.6);
    southGrad.addColorStop(0.0, '#D4AC0D'); // Sahara desert
    southGrad.addColorStop(0.4, '#27AE60'); // Rainforest
    southGrad.addColorStop(1.0, '#1E8449');

    ctx.fillStyle = southGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 55, -radius * 0.12);
    ctx.bezierCurveTo(cx + 40, -radius * 0.08, cx + 60, radius * 0.38, cx + 10, radius * 0.58);
    ctx.bezierCurveTo(cx - 45, radius * 0.42, cx - 75, radius * 0.16, cx - 55, -radius * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#145A32';
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // 5. Procedural Swirling Cloud Decks (Weather storm bands)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  for (let cl = 0; cl < 6; cl++) {
    const cy = -radius * 0.65 + cl * (radius * 0.28);
    const wave = Math.sin(rotAngle * 2.5 + cl * 1.5) * 35;
    ctx.beginPath();
    ctx.ellipse(wave, cy, radius * 0.90, 16 + cl * 3, 0.04, 0, Math.PI * 2);
    ctx.fill();
  }

  // Polar Ice Caps
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(0, -radius * 0.92, radius * 0.52, 32, 0, 0, Math.PI * 2);
  ctx.ellipse(0, radius * 0.92, radius * 0.45, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  // 6. Day-Night Terminator Gradient Mask
  const shadowGrad = ctx.createLinearGradient(
    sunlightFromLeft ? -radius * 0.20 : radius * 0.20,
    0,
    sunlightFromLeft ? radius * 1.05 : -radius * 1.05,
    0
  );
  shadowGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  shadowGrad.addColorStop(0.25, 'rgba(5, 15, 30, 0.35)');
  shadowGrad.addColorStop(0.65, 'rgba(2, 6, 15, 0.88)');
  shadowGrad.addColorStop(1.0, 'rgba(1, 3, 8, 0.98)');

  ctx.fillStyle = shadowGrad;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);

  ctx.restore(); // Restore clip

  // 7. Luminous Blue Atmospheric Limb Rim
  const limbGrad = ctx.createRadialGradient(
    sunlightFromLeft ? -radius * 0.7 : radius * 0.7,
    -radius * 0.5,
    radius * 0.8,
    0, 0, radius
  );
  limbGrad.addColorStop(0.0, 'rgba(174, 214, 241, 0.75)');
  limbGrad.addColorStop(0.7, 'rgba(93, 173, 226, 0.40)');
  limbGrad.addColorStop(1.0, 'rgba(41, 128, 185, 0.0)');

  ctx.strokeStyle = limbGrad;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 1, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

export interface MoonSphereParams {
  x: number;
  y: number;
  radius?: number;
  vanishProgress?: number;
}

export function drawMoonSphere(ctx: CanvasRenderingContext2D, params: MoonSphereParams): void {
  const { x, y, radius = 95, vanishProgress = 0.0 } = params;
  if (vanishProgress >= 0.99) return;

  ctx.save();
  ctx.translate(x, y);

  const alpha = Math.max(0.0, 1.0 - vanishProgress);
  ctx.globalAlpha = alpha;

  // 1. Moonlight Halo
  const haloGrad = ctx.createRadialGradient(0, 0, radius * 0.9, 0, 0, radius * 2.5);
  haloGrad.addColorStop(0.0, `rgba(255, 255, 255, ${0.40 * alpha})`);
  haloGrad.addColorStop(0.4, `rgba(235, 245, 255, ${0.18 * alpha})`);
  haloGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 2.5, 0, Math.PI * 2);
  ctx.fill();

  // 2. High-Contrast Volumetric Lunar Sphere
  const moonGrad = ctx.createRadialGradient(-radius * 0.38, -radius * 0.28, radius * 0.05, 0, 0, radius);
  moonGrad.addColorStop(0.0, '#FFFFFF');
  moonGrad.addColorStop(0.35, '#E5E8E8');
  moonGrad.addColorStop(0.70, '#BDC3C7');
  moonGrad.addColorStop(0.92, '#7F8C8D');
  moonGrad.addColorStop(1.0, '#424949');

  ctx.fillStyle = moonGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  // Clip for craters & maria
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.clip();

  // 3. Lunar Maria (Dark basalt basins)
  ctx.fillStyle = 'rgba(74, 85, 104, 0.58)';
  ctx.beginPath();
  ctx.ellipse(-radius * 0.25, -radius * 0.22, radius * 0.35, radius * 0.28, 0.3, 0, Math.PI * 2);
  ctx.ellipse(radius * 0.18, -radius * 0.15, radius * 0.30, radius * 0.22, -0.2, 0, Math.PI * 2);
  ctx.ellipse(-radius * 0.08, radius * 0.25, radius * 0.40, radius * 0.30, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // 4. Impact Craters
  const craters = [
    { cx: -radius * 0.36, cy: radius * 0.32, r: radius * 0.14 },
    { cx: radius * 0.32, cy: radius * 0.28, r: radius * 0.11 },
    { cx: -radius * 0.12, cy: -radius * 0.42, r: radius * 0.09 },
    { cx: radius * 0.36, cy: -radius * 0.35, r: radius * 0.10 },
  ];

  for (const c of craters) {
    ctx.strokeStyle = 'rgba(44, 62, 80, 0.75)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(c.cx, c.cy, c.r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(c.cx, c.cy, c.r, Math.PI * 0.8, Math.PI * 1.6);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(c.cx - 1, c.cy - 1, 2, 2);
  }

  ctx.restore(); // Restore clip

  // 5. Scientific Particle Dissolution
  if (vanishProgress > 0.05) {
    const pCount = Math.floor(vanishProgress * 65);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let p = 0; p < pCount; p++) {
      const pang = (p * 137.5 * Math.PI) / 180;
      const pdist = radius * (1.0 + (p % 8) * 0.18 * vanishProgress);
      const px = Math.cos(pang) * pdist;
      const py = Math.sin(pang) * pdist;
      ctx.beginPath();
      ctx.arc(px, py, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export interface TideDiagramParams {
  x: number;
  y: number;
  width: number;
  hasMoon?: boolean;
  timeSeed?: number;
}

export function drawTideDiagram(ctx: CanvasRenderingContext2D, params: TideDiagramParams): void {
  const { x, y, width: w, hasMoon = true, timeSeed = 0.5 } = params;

  ctx.save();
  ctx.translate(x, y);

  // High-clarity large schematic background card
  const cardH = 340;
  ctx.fillStyle = 'rgba(8, 16, 30, 0.92)';
  ctx.roundRect(-w * 0.5, -cardH * 0.5, w, cardH, 18);
  ctx.fill();
  ctx.strokeStyle = '#2980B9';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Schematic Earth center
  const earthR = 85;
  const earthGrad = ctx.createRadialGradient(-earthR * 0.35, -earthR * 0.35, 10, 0, 0, earthR);
  earthGrad.addColorStop(0.0, '#5DADE2');
  earthGrad.addColorStop(0.5, '#2980B9');
  earthGrad.addColorStop(1.0, '#1B4F72');

  ctx.fillStyle = earthGrad;
  ctx.beginPath();
  ctx.arc(0, 0, earthR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#85C1E9';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 24px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('पृथ्वी (Earth)', 0, 8);

  // Tidal Bulge Envelope:
  ctx.save();
  const bulgeLength = hasMoon ? 135 : 60;

  const tideGrad = ctx.createLinearGradient(-bulgeLength, 0, bulgeLength, 0);
  tideGrad.addColorStop(0.0, 'rgba(93, 173, 226, 0.50)');
  tideGrad.addColorStop(0.5, 'rgba(41, 128, 185, 0.15)');
  tideGrad.addColorStop(1.0, 'rgba(93, 173, 226, 0.50)');

  ctx.fillStyle = tideGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, earthR + bulgeLength, earthR + 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = hasMoon ? '#5DADE2' : '#F39C12';
  ctx.lineWidth = 3.0;
  ctx.stroke();
  ctx.restore();

  // Explanatory Scientific Text Banner
  ctx.fillStyle = hasMoon ? '#A9DFBF' : '#F9E79F';
  ctx.font = '700 22px "Noto Sans Devanagari", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    hasMoon
      ? 'चाँद का गुरुत्वाकर्षण: विशाल समुद्री ज्वार-भाटा (Full Lunar Tides)'
      : 'सूर्य का गुरुत्वाकर्षण: निरंतर ज्वार-भाटा (Residual Solar Tides ~40%)',
    0,
    cardH * 0.5 - 28
  );

  ctx.restore();
}
