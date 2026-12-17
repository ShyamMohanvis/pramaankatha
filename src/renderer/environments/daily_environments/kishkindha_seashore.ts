/**
 * kishkindha_seashore.ts - Code-rendered ocean seashore of Mahendra Parvata
 * 100% Canvas2D procedural geometry, gradients, and animated waves.
 */

export function drawKishkindhaSeashore(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920,
  time: number = 0
): void {
  // 1. Vast Southern Sunset Sky
  const skyGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height * 0.65);
  skyGrad.addColorStop(0.0, '#1A0B2E'); // Deep twilight purple
  skyGrad.addColorStop(0.35, '#4A154B'); // Royal magenta
  skyGrad.addColorStop(0.65, '#C0392B'); // Sunset crimson
  skyGrad.addColorStop(0.85, '#E67E22'); // Radiant saffron
  skyGrad.addColorStop(1.0, '#F39C12');  // Golden horizon
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Distant glowing sun sinking into ocean
  const sunGrad = ctx.createRadialGradient(width * 0.5, height * 0.52, 20, width * 0.5, height * 0.52, 240);
  sunGrad.addColorStop(0.0, 'rgba(255, 245, 180, 0.9)');
  sunGrad.addColorStop(0.3, 'rgba(243, 156, 18, 0.5)');
  sunGrad.addColorStop(1.0, 'rgba(192, 57, 43, 0.0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(width * 0.5, height * 0.52, 240, 0, Math.PI * 2);
  ctx.fill();

  // 2. Vast Ocean with Procedural Rolling Waves
  const horizonY = height * 0.54;
  const oceanGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  oceanGrad.addColorStop(0.0, '#0E3A53');
  oceanGrad.addColorStop(0.3, '#082537');
  oceanGrad.addColorStop(0.7, '#041724');
  oceanGrad.addColorStop(1.0, '#020C13');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  // Procedural wave layers
  for (let layer = 0; layer < 4; layer++) {
    const waveY = horizonY + 60 + layer * 70;
    const speed = (layer + 1) * 1.5;
    const amp = 6 + layer * 5;
    ctx.beginPath();
    ctx.moveTo(0, waveY);
    for (let x = 0; x <= width; x += 30) {
      const y = waveY + Math.sin(x * 0.015 + time * speed + layer) * amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = `rgba(14, 58, 83, ${0.4 + layer * 0.15})`;
    ctx.fill();

    // Golden wave crest reflection
    ctx.strokeStyle = `rgba(245, 176, 65, ${0.35 - layer * 0.06})`;
    ctx.lineWidth = 2.5 - layer * 0.4;
    ctx.stroke();
  }

  // 3. Foreground Rocky Seashore Cliff (Mahendra Mountain edge)
  const cliffGrad = ctx.createLinearGradient(0, height * 0.65, 0, height);
  cliffGrad.addColorStop(0.0, '#212F3D');
  cliffGrad.addColorStop(0.4, '#17202A');
  cliffGrad.addColorStop(1.0, '#0B1015');

  ctx.fillStyle = cliffGrad;
  ctx.beginPath();
  ctx.moveTo(0, height * 0.72);
  ctx.bezierCurveTo(width * 0.25, height * 0.68, width * 0.45, height * 0.74, width * 0.7, height * 0.70);
  ctx.quadraticCurveTo(width * 0.88, height * 0.68, width, height * 0.73);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Rock edge highlights (sunset rim)
  ctx.strokeStyle = 'rgba(230, 126, 34, 0.45)';
  ctx.lineWidth = 3.5;
  ctx.stroke();
}
