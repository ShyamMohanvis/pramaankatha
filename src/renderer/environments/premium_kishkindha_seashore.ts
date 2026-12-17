/**
 * premium_kishkindha_seashore.ts - Authoritative Coastal Environment for Kishkindha / Mahendra Parvata
 * Multi-plane cinematic staging: twilight sky with cloud strata, ocean swell physics,
 * specular reflection path, breaking wave crests, sea spray particles, and stratified rock cliffs.
 * 100% executable TypeScript Canvas code. Zero raster dependencies.
 */

export function drawPremiumKishkindhaSeashore(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920,
  time: number = 0,
  oceanWindSway: number = 0
): void {
  // -------------------------------------------------------------
  // 1. Vast Southern Sunset Sky & Twilight Atmospheric Depth
  // -------------------------------------------------------------
  const skyGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height * 0.65);
  skyGrad.addColorStop(0.0, '#0C0418'); // Deep cosmic twilight indigo
  skyGrad.addColorStop(0.28, '#260B33'); // Imperial purple
  skyGrad.addColorStop(0.52, '#641E3C'); // Rich madder crimson
  skyGrad.addColorStop(0.72, '#B83B1B'); // Burning sunset orange
  skyGrad.addColorStop(0.88, '#E67E22'); // Radiant saffron
  skyGrad.addColorStop(1.0, '#F5B041');  // Horizon golden brilliance

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Sinking Solar Disc at Horizon
  const sunX = width * 0.42;
  const sunY = height * 0.52;
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 15, sunX, sunY, 280);
  sunGrad.addColorStop(0.0, 'rgba(255, 252, 220, 0.95)');
  sunGrad.addColorStop(0.25, 'rgba(245, 176, 65, 0.65)');
  sunGrad.addColorStop(0.65, 'rgba(214, 69, 41, 0.25)');
  sunGrad.addColorStop(1.0, 'rgba(100, 30, 60, 0.0)');

  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 280, 0, Math.PI * 2);
  ctx.fill();

  // Horizontal Atmospheric Cloud Strata
  const drawCloudLayer = (cy: number, ch: number, alpha: number, speed: number) => {
    ctx.save();
    ctx.fillStyle = `rgba(50, 15, 35, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    for (let x = 0; x <= width; x += 40) {
      const ny = cy + Math.sin(x * 0.008 + time * speed) * ch * 0.4 + Math.cos(x * 0.015) * ch * 0.6;
      ctx.lineTo(x, ny);
    }
    ctx.lineTo(width, cy + ch);
    ctx.lineTo(0, cy + ch);
    ctx.closePath();
    ctx.fill();

    // Golden under-lighting on cloud rims
    ctx.strokeStyle = `rgba(255, 215, 120, ${alpha * 0.8})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  };

  drawCloudLayer(height * 0.28, 45, 0.35, 0.08);
  drawCloudLayer(height * 0.38, 55, 0.45, 0.12);
  drawCloudLayer(height * 0.46, 38, 0.6, 0.18);

  // -------------------------------------------------------------
  // 2. Vast Southern Ocean with Rolling Swells & Specular Path
  // -------------------------------------------------------------
  const horizonY = height * 0.525;
  const oceanGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  oceanGrad.addColorStop(0.0, '#0B273D');
  oceanGrad.addColorStop(0.25, '#071A29');
  oceanGrad.addColorStop(0.6, '#04101A');
  oceanGrad.addColorStop(1.0, '#02080D');

  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  // Sunlit Specular Reflection Path (Golden shimmering pillar on water)
  const specGrad = ctx.createLinearGradient(sunX - 120, horizonY, sunX + 120, horizonY);
  specGrad.addColorStop(0.0, 'rgba(245, 176, 65, 0.0)');
  specGrad.addColorStop(0.5, 'rgba(255, 240, 180, 0.45)');
  specGrad.addColorStop(1.0, 'rgba(245, 176, 65, 0.0)');

  ctx.save();
  ctx.fillStyle = specGrad;
  ctx.beginPath();
  ctx.moveTo(sunX - 25, horizonY);
  ctx.lineTo(sunX + 25, horizonY);
  ctx.lineTo(sunX + 260, height * 0.78);
  ctx.lineTo(sunX - 260, height * 0.78);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Multi-harmonic ocean waves
  const waveLayers = 5;
  for (let l = 0; l < waveLayers; l++) {
    const waveY = horizonY + 35 + l * 55;
    const speed = (l + 1) * 1.8;
    const amp = 5 + l * 6;
    const freq = 0.012 - l * 0.001;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, waveY);
    for (let x = 0; x <= width; x += 25) {
      const y = waveY + Math.sin(x * freq + time * speed) * amp + Math.cos(x * freq * 1.8 + time * speed * 0.7) * (amp * 0.4);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();

    ctx.fillStyle = `rgba(7, 24, 38, ${0.45 + l * 0.12})`;
    ctx.fill();

    // Wave crest foam & golden reflection highlights
    ctx.strokeStyle = `rgba(255, 230, 140, ${0.42 - l * 0.05})`;
    ctx.lineWidth = 2.2 - l * 0.2;
    ctx.stroke();

    // Breaking foam highlights
    for (let fx = (l * 90) % 200; fx < width; fx += 240) {
      const fy = waveY + Math.sin(fx * freq + time * speed) * amp;
      ctx.beginPath();
      ctx.ellipse(fx, fy + 2, 28, 4, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.fill();
    }
    ctx.restore();
  }

  // -------------------------------------------------------------
  // 3. Midground Mahendra Mountain Cliffs (Distant Headlands)
  // -------------------------------------------------------------
  const drawCliffHeadland = (
    startX: number,
    baseY: number,
    peakX: number,
    peakY: number,
    endX: number,
    color1: string,
    color2: string
  ) => {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(startX, baseY);
    ctx.lineTo(startX + 40, peakY + 60);
    ctx.bezierCurveTo(peakX - 80, peakY - 10, peakX - 20, peakY + 20, peakX, peakY);
    ctx.bezierCurveTo(peakX + 60, peakY + 40, endX - 80, baseY - 50, endX, baseY);
    ctx.lineTo(endX, height);
    ctx.lineTo(startX, height);
    ctx.closePath();

    const cGrad = ctx.createLinearGradient(peakX, peakY, peakX, baseY);
    cGrad.addColorStop(0.0, color1);
    cGrad.addColorStop(1.0, color2);
    ctx.fillStyle = cGrad;
    ctx.fill();

    // Golden Sunset Rim Light on Cliff Edge
    ctx.strokeStyle = 'rgba(243, 156, 18, 0.65)';
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Vertical geological strata lines
    for (let s = startX + 60; s < endX - 40; s += 55) {
      ctx.beginPath();
      ctx.moveTo(s, peakY + 45);
      ctx.lineTo(s + (s - peakX) * 0.15, baseY);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();
  };

  // Left distant cliff
  drawCliffHeadland(0, height * 0.72, width * 0.18, height * 0.54, width * 0.38, '#1A252F', '#0B1015');

  // -------------------------------------------------------------
  // 4. Foreground Weathered Granite Promontory (The Action Stage)
  // -------------------------------------------------------------
  const stageBaseY = height * 0.68;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, stageBaseY + 60);
  ctx.bezierCurveTo(width * 0.22, stageBaseY + 30, width * 0.42, stageBaseY + 80, width * 0.68, stageBaseY + 45);
  ctx.bezierCurveTo(width * 0.85, stageBaseY + 25, width * 0.95, stageBaseY + 50, width, stageBaseY + 40);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();

  const stageGrad = ctx.createLinearGradient(0, stageBaseY, 0, height);
  stageGrad.addColorStop(0.0, '#283747');
  stageGrad.addColorStop(0.35, '#1B2631');
  stageGrad.addColorStop(0.7, '#11171D');
  stageGrad.addColorStop(1.0, '#070A0D');

  ctx.fillStyle = stageGrad;
  ctx.fill();

  // Granite Edge Sunset Rim Highlight
  ctx.strokeStyle = 'rgba(245, 176, 65, 0.75)';
  ctx.lineWidth = 4.0;
  ctx.stroke();

  // Angular Faceted Rock Formations & Cracks
  const drawRockFacet = (fx: number, fy: number, fw: number, fh: number) => {
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + fw * 0.6, fy - fh * 0.4);
    ctx.lineTo(fx + fw, fy);
    ctx.lineTo(fx + fw * 0.8, fy + fh);
    ctx.lineTo(fx + fw * 0.2, fy + fh * 0.8);
    ctx.closePath();
    ctx.fillStyle = 'rgba(44, 62, 80, 0.6)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(15, 20, 25, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Top edge highlight
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + fw * 0.6, fy - fh * 0.4);
    ctx.lineTo(fx + fw, fy);
    ctx.strokeStyle = 'rgba(243, 156, 18, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  };

  // Seashore boulders where Hanuman sits
  drawRockFacet(width * 0.12, stageBaseY + 120, 180, 95);
  drawRockFacet(width * 0.48, stageBaseY + 140, 220, 110);
  drawRockFacet(width * 0.76, stageBaseY + 90, 190, 85);

  // Wet stone gloss sheen (Reflecting evening sky)
  const wetGrad = ctx.createLinearGradient(0, stageBaseY + 70, 0, stageBaseY + 180);
  wetGrad.addColorStop(0.0, 'rgba(245, 176, 65, 0.18)');
  wetGrad.addColorStop(0.5, 'rgba(100, 30, 60, 0.12)');
  wetGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');

  ctx.fillStyle = wetGrad;
  ctx.fillRect(0, stageBaseY + 70, width, 120);

  // -------------------------------------------------------------
  // 5. Dynamic Ocean Surf Spray Particles
  // -------------------------------------------------------------
  const sprayCount = 28;
  for (let p = 0; p < sprayCount; p++) {
    const seed = (p * 97) % 1000;
    const px = (seed / 1000) * width;
    const py = stageBaseY + 20 + Math.sin(time * 3 + p) * 35;
    const size = 1.5 + (p % 4) * 1.2;
    // Edge fade to prevent harsh boundary popping
    const edgeFade = Math.sin((px / width) * Math.PI);
    const alpha = Math.max(0, (0.25 + Math.sin(time * 4 + p) * 0.2) * edgeFade);

    ctx.beginPath();
    ctx.arc(px, py, size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 250, 230, ${alpha})`;
    ctx.fill();
  }

  ctx.restore();
}
