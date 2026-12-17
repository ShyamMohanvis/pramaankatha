/**
 * salt_experiment.ts - Code-rendered clay water bowl & salt dissolving simulation
 * 100% Canvas2D procedural geometry, gradients, and particle mechanics.
 */

export function drawSaltBowl(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number = 1.0,
  dissolveProgress: number = 0.5,
  fallingSalt: boolean = false
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // 1. Clay Bowl Exterior
  const bowlGrad = ctx.createLinearGradient(-70, -40, 70, 40);
  bowlGrad.addColorStop(0.0, '#DC7633'); // Terracotta
  bowlGrad.addColorStop(0.5, '#BA4A00');
  bowlGrad.addColorStop(1.0, '#6E2C00');

  ctx.fillStyle = bowlGrad;
  ctx.beginPath();
  ctx.moveTo(-75, -20);
  ctx.quadraticCurveTo(-80, 50, 0, 55);
  ctx.quadraticCurveTo(80, 50, 75, -20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#441800';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // 2. Clear Water Surface with Meniscus
  const waterGrad = ctx.createRadialGradient(0, -15, 10, 0, -15, 65);
  waterGrad.addColorStop(0.0, 'rgba(212, 239, 252, 0.75)');
  waterGrad.addColorStop(0.7, 'rgba(133, 193, 233, 0.55)');
  waterGrad.addColorStop(1.0, 'rgba(41, 128, 185, 0.85)');

  ctx.fillStyle = waterGrad;
  ctx.beginPath();
  ctx.ellipse(0, -18, 70, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // 3. Falling Salt Crystals or Dissolved Water
  if (fallingSalt) {
    // White salt pinch crystals falling into water
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 18; i++) {
      const sx = Math.sin(i * 1.5) * 16;
      const sy = -70 + i * 4.5;
      ctx.fillRect(sx, sy, 3, 3);
    }
  }

  // Suspended / Dissolving Grains
  if (dissolveProgress < 0.9) {
    const grainAlpha = 1.0 - dissolveProgress;
    ctx.fillStyle = `rgba(255, 255, 255, ${grainAlpha})`;
    for (let g = 0; g < 12; g++) {
      const gx = Math.cos(g * 2.1) * (20 + g * 3);
      const gy = -15 + Math.sin(g * 1.7) * 8;
      ctx.beginPath();
      ctx.arc(gx, gy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}
