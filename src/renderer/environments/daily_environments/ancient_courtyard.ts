/**
 * ancient_courtyard.ts - Procedural Vector Environment for Ancient Stone Courtyard & Ganga Vista
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 *
 * Implements authoritative reference chiaroscuro:
 * - Deep cosmic twilight / Vedic dawn sky (RGB < 25 at top of frame)
 * - Majestic golden rising Surya above sacred river Ganga with soft atmospheric bloom
 * - Rich indigo river water with shimmering golden solar specular reflection path
 * - Sandstone balustrade (Jali lattice) and ancient terrace floor with warm directional side-lighting
 * - Dramatic contrast ensuring heroic characters with gold armor and silk pop with jewel-tone brilliance.
 */

export interface AncientCourtyardParams {
  width: number;
  height: number;
  sunlightIntensity?: number; // 0 to 1
  isSuryaVision?: boolean;
  timeSeed?: number;
}

export function drawAncientCourtyard(ctx: CanvasRenderingContext2D, params: AncientCourtyardParams): void {
  const {
    width,
    height,
    sunlightIntensity = 0.85,
    isSuryaVision = false,
    timeSeed = 0.5,
  } = params;

  ctx.save();

  // -------------------------------------------------------------
  // 1. Deep Vedic Dawn / Twilight Sky (Chiaroscuro: Dark Top, Radiant Horizon)
  // -------------------------------------------------------------
  const skyH = height * 0.62;
  const skyGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, skyH);

  if (isSuryaVision) {
    // Blazing Celestial Solar Vision
    skyGrad.addColorStop(0.0, '#100508'); // Deep cosmic night
    skyGrad.addColorStop(0.25, '#2B0A12'); // Rich imperial crimson
    skyGrad.addColorStop(0.50, '#661414'); // Burning madder red
    skyGrad.addColorStop(0.72, '#B83B1B'); // Solar fire orange
    skyGrad.addColorStop(0.88, '#E67E22'); // Radiant saffron
    skyGrad.addColorStop(1.0, '#F5B041');  // Blazing horizon
  } else {
    // Sacred Golden Hour Dawn over River Ganga
    skyGrad.addColorStop(0.0, '#070914'); // Deep velvety cosmic indigo (matches Ref Authority)
    skyGrad.addColorStop(0.22, '#141126'); // Midnight purple
    skyGrad.addColorStop(0.42, '#2C1530'); // Imperial madder plum
    skyGrad.addColorStop(0.62, '#5A1B28'); // Deep Vedic saffron-red
    skyGrad.addColorStop(0.80, '#9E381A'); // Warm morning terracotta
    skyGrad.addColorStop(0.92, '#D36A18'); // Radiant amber sunrise
    skyGrad.addColorStop(1.0, '#F39C12');  // Golden horizon rim
  }

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, skyH);

  // Distant twinkling morning stars in upper sky
  ctx.save();
  for (let s = 0; s < 30; s++) {
    const sx = (s * 139.7) % width;
    const sy = (s * 71.3) % (skyH * 0.45);
    const sAlpha = 0.25 + Math.sin(timeSeed * 2.0 + s) * 0.25;
    ctx.fillStyle = `rgba(255, 250, 230, ${sAlpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 0.9 + (s % 3) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // -------------------------------------------------------------
  // 2. Rising Surya Sun Disk with Multi-Layer Atmospheric Bloom
  // -------------------------------------------------------------
  const sunX = width * 0.5;
  const sunY = isSuryaVision ? height * 0.28 : height * 0.36;
  const sunBloomR = isSuryaVision ? 360 : 250;

  const sunBloom = ctx.createRadialGradient(sunX, sunY, 15, sunX, sunY, sunBloomR);
  sunBloom.addColorStop(0.0, 'rgba(255, 255, 255, 0.98)');
  sunBloom.addColorStop(0.18, isSuryaVision ? 'rgba(255, 225, 90, 0.85)' : 'rgba(255, 240, 170, 0.75)');
  sunBloom.addColorStop(0.45, isSuryaVision ? 'rgba(243, 156, 18, 0.40)' : 'rgba(230, 126, 34, 0.32)');
  sunBloom.addColorStop(0.75, isSuryaVision ? 'rgba(192, 57, 43, 0.18)' : 'rgba(186, 74, 0, 0.12)');
  sunBloom.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = sunBloom;
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunBloomR, 0, Math.PI * 2);
  ctx.fill();

  // Solid Sun Core
  ctx.beginPath();
  ctx.arc(sunX, sunY, 26, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  // Horizontal Atmospheric Morning Cloud Strata
  const drawCloudStrata = (cy: number, ch: number, alpha: number) => {
    ctx.save();
    ctx.fillStyle = `rgba(32, 12, 24, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    for (let x = 0; x <= width; x += 40) {
      const ny = cy + Math.sin(x * 0.006 + timeSeed * 0.1) * ch * 0.35 + Math.cos(x * 0.012) * ch * 0.5;
      ctx.lineTo(x, ny);
    }
    ctx.lineTo(width, cy + ch);
    ctx.lineTo(0, cy + ch);
    ctx.closePath();
    ctx.fill();

    // Golden under-lighting on cloud rims
    ctx.strokeStyle = `rgba(245, 176, 65, ${alpha * 0.75})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  };

  drawCloudStrata(skyH * 0.48, 32, 0.42);
  drawCloudStrata(skyH * 0.62, 40, 0.55);

  // -------------------------------------------------------------
  // 3. Distant River Shore & Temple Silhouettes
  // -------------------------------------------------------------
  const riverY = height * 0.46;
  const riverH = height * 0.18;

  // Far shore distant hills / tree line in soft morning haze
  ctx.fillStyle = isSuryaVision ? 'rgba(80, 20, 15, 0.75)' : 'rgba(28, 18, 38, 0.82)';
  ctx.beginPath();
  ctx.moveTo(0, riverY + 12);
  ctx.bezierCurveTo(width * 0.25, riverY - 14, width * 0.5, riverY - 4, width * 0.75, riverY - 18);
  ctx.bezierCurveTo(width * 0.9, riverY - 10, width * 0.98, riverY + 6, width, riverY + 10);
  ctx.lineTo(width, riverY + 25);
  ctx.lineTo(0, riverY + 25);
  ctx.closePath();
  ctx.fill();

  // Distant Temple Shikharas (spires) along the sacred river
  ctx.fillStyle = isSuryaVision ? 'rgba(65, 15, 10, 0.88)' : 'rgba(20, 14, 28, 0.92)';
  const templeSpirePositions = [width * 0.12, width * 0.28, width * 0.48, width * 0.72, width * 0.88];
  for (const tx of templeSpirePositions) {
    const sH = 38 + (Math.sin(tx) * 12);
    ctx.beginPath();
    ctx.moveTo(tx - 16, riverY + 15);
    ctx.lineTo(tx, riverY - sH);
    ctx.lineTo(tx + 16, riverY + 15);
    ctx.closePath();
    ctx.fill();

    // Kalasha finial on top of spire
    ctx.beginPath();
    ctx.arc(tx, riverY - sH - 3, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // -------------------------------------------------------------
  // 4. Sacred River Ganga (Deep Indigo Water with Shimmering Solar Path)
  // -------------------------------------------------------------
  const riverGrad = ctx.createLinearGradient(0, riverY, 0, riverY + riverH);
  if (isSuryaVision) {
    riverGrad.addColorStop(0.0, '#4A150E');
    riverGrad.addColorStop(0.4, '#2B0A06');
    riverGrad.addColorStop(1.0, '#150402');
  } else {
    riverGrad.addColorStop(0.0, '#152A42'); // Deep sacred Ganga blue
    riverGrad.addColorStop(0.35, '#0E1D2E');
    riverGrad.addColorStop(0.75, '#08121D');
    riverGrad.addColorStop(1.0, '#04090F');
  }
  ctx.fillStyle = riverGrad;
  ctx.fillRect(0, riverY + 10, width, riverH);

  // Solar Reflection Shimmer Trail on River
  const shimmerAlpha = isSuryaVision ? 0.55 : 0.42;
  const shimmerGrad = ctx.createLinearGradient(sunX - 110, 0, sunX + 110, 0);
  shimmerGrad.addColorStop(0.0, 'rgba(255, 215, 120, 0)');
  shimmerGrad.addColorStop(0.5, `rgba(255, 245, 210, ${shimmerAlpha})`);
  shimmerGrad.addColorStop(1.0, 'rgba(255, 215, 120, 0)');
  ctx.fillStyle = shimmerGrad;

  ctx.beginPath();
  ctx.moveTo(sunX - 25, riverY + 10);
  ctx.lineTo(sunX + 25, riverY + 10);
  ctx.lineTo(sunX + 140, riverY + riverH);
  ctx.lineTo(sunX - 140, riverY + riverH);
  ctx.closePath();
  ctx.fill();

  // Animated gentle river water ripples
  for (let rw = 0; rw < 6; rw++) {
    const wy = riverY + 18 + rw * 18;
    const wShift = (timeSeed * 25 + rw * 40) % (width * 0.4);
    ctx.strokeStyle = `rgba(255, 235, 170, ${0.32 - rw * 0.04})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let wx = -40; wx < width + 40; wx += 60) {
      const cy = wy + Math.sin(wx * 0.04 + timeSeed * 2) * 2.5;
      if (wx === -40) ctx.moveTo(wx + wShift, cy);
      else ctx.lineTo(wx + wShift, cy);
    }
    ctx.stroke();
  }

  // -------------------------------------------------------------
  // 5. Low Carved Sandstone Balustrade (Jali Lattice Railing along Terrace Edge)
  // -------------------------------------------------------------
  const terraceTopY = riverY + riverH;
  const railH = 56;
  const railTopY = terraceTopY - railH;

  // Railing base plinth (Warm ancient sandstone)
  const plinthGrad = ctx.createLinearGradient(0, railTopY, 0, terraceTopY);
  plinthGrad.addColorStop(0.0, '#8D5E37');
  plinthGrad.addColorStop(0.4, '#6E4522');
  plinthGrad.addColorStop(1.0, '#42240E');

  // Top handrail beam
  ctx.fillStyle = '#9C6F47';
  ctx.fillRect(0, railTopY, width, 14);
  ctx.strokeStyle = '#381B08';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(0, railTopY, width, 14);

  // Jali lattice carved posts
  const postSpacing = 55;
  for (let px = 10; px < width; px += postSpacing) {
    ctx.fillStyle = plinthGrad;
    ctx.fillRect(px, railTopY + 14, 10, railH - 22);
    ctx.strokeStyle = '#381B08';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(px, railTopY + 14, 10, railH - 22);

    // Carved flower motif in center of each bay
    ctx.beginPath();
    ctx.arc(px + postSpacing * 0.5, railTopY + 28, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#C89B73';
    ctx.fill();
    ctx.strokeStyle = '#381B08';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // Bottom plinth beam
  ctx.fillStyle = '#5E381A';
  ctx.fillRect(0, terraceTopY - 10, width, 14);
  ctx.strokeStyle = '#281003';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(0, terraceTopY - 10, width, 14);

  // -------------------------------------------------------------
  // 6. Polished Ancient Sandstone Terrace Floor (Rich Terracotta Stone)
  // -------------------------------------------------------------
  const floorGrad = ctx.createLinearGradient(0, terraceTopY, 0, height);
  floorGrad.addColorStop(0.0, '#5D3718'); // Warm ancient sandstone floor
  floorGrad.addColorStop(0.25, '#44240D');
  floorGrad.addColorStop(0.65, '#2A1406');
  floorGrad.addColorStop(1.0, '#140802');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, terraceTopY, width, height - terraceTopY);

  // Terrace flagstone perspective tile seams
  ctx.strokeStyle = 'rgba(25, 10, 3, 0.55)';
  ctx.lineWidth = 1.8;

  // Horizontal stone rows
  const rowStep = 64;
  for (let fy = terraceTopY; fy < height; fy += rowStep) {
    ctx.beginPath();
    ctx.moveTo(0, fy);
    ctx.lineTo(width, fy);
    ctx.stroke();
  }

  // Perspective vertical joints
  for (let fx = -width * 0.2; fx < width * 1.3; fx += 130) {
    ctx.beginPath();
    ctx.moveTo(width * 0.5 + (fx - width * 0.5) * 0.35, terraceTopY);
    ctx.lineTo(fx, height);
    ctx.stroke();
  }

  // -------------------------------------------------------------
  // 7. Directional Morning Sunlight God-Rays
  // -------------------------------------------------------------
  ctx.save();
  const rayGrad = ctx.createLinearGradient(width * 0.2, 0, width * 0.9, height);
  const rayAlpha = sunlightIntensity * (isSuryaVision ? 0.35 : 0.22);
  rayGrad.addColorStop(0.0, `rgba(255, 240, 190, ${rayAlpha})`);
  rayGrad.addColorStop(0.45, `rgba(255, 215, 120, ${rayAlpha * 0.5})`);
  rayGrad.addColorStop(1.0, 'rgba(255, 180, 50, 0)');

  ctx.fillStyle = rayGrad;
  ctx.beginPath();
  ctx.moveTo(width * 0.20, 0);
  ctx.lineTo(width * 0.55, 0);
  ctx.lineTo(width * 0.95, height * 0.88);
  ctx.lineTo(width * 0.35, height * 0.98);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}
