/**
 * dwaita_forest_lake.ts - Code-rendered enchanted forest lake of Dwaitavana
 * 100% Canvas2D procedural geometry, water ripples, and atmospheric god-rays.
 */

export function drawDwaitaForestLake(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920,
  time: number = 0
): void {
  // 1. Forest Canopy Twilight Background
  const canopyGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height * 0.6);
  canopyGrad.addColorStop(0.0, '#04150C'); // Deep jungle dark green
  canopyGrad.addColorStop(0.4, '#0A2917');
  canopyGrad.addColorStop(0.7, '#145A32');
  canopyGrad.addColorStop(1.0, '#1E8449');
  ctx.fillStyle = canopyGrad;
  ctx.fillRect(0, 0, width, height);

  // Filtered Sunlight God-Rays
  ctx.save();
  for (let r = 0; r < 4; r++) {
    const rx = 240 + r * 220;
    const rayGrad = ctx.createLinearGradient(rx, 0, rx + 160, height * 0.7);
    rayGrad.addColorStop(0.0, 'rgba(255, 255, 200, 0.16)');
    rayGrad.addColorStop(0.5, 'rgba(244, 208, 63, 0.08)');
    rayGrad.addColorStop(1.0, 'rgba(244, 208, 63, 0.0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(rx, 0);
    ctx.lineTo(rx + 80, 0);
    ctx.lineTo(rx + 240, height * 0.7);
    ctx.lineTo(rx + 120, height * 0.7);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Ancient Forest Trees (Trunks & Branches)
  const drawTree = (tx: number, tw: number) => {
    const trunkGrad = ctx.createLinearGradient(tx - tw * 0.5, 0, tx + tw * 0.5, 0);
    trunkGrad.addColorStop(0.0, '#1B2631');
    trunkGrad.addColorStop(0.5, '#2C3E50');
    trunkGrad.addColorStop(1.0, '#0E171E');
    ctx.fillStyle = trunkGrad;
    ctx.fillRect(tx - tw * 0.5, 0, tw, height * 0.65);
  };
  drawTree(120, 90);
  drawTree(960, 110);
  drawTree(780, 60);

  // 2. Enchanted Sacred Lake
  const lakeY = height * 0.55;
  const lakeGrad = ctx.createLinearGradient(0, lakeY, 0, height);
  lakeGrad.addColorStop(0.0, '#0E3A53');
  lakeGrad.addColorStop(0.25, '#117A65'); // Sacred emerald
  lakeGrad.addColorStop(0.65, '#0B5345');
  lakeGrad.addColorStop(1.0, '#04221C');
  ctx.fillStyle = lakeGrad;
  ctx.fillRect(0, lakeY, width, height - lakeY);

  // Subtle Water Ripples
  for (let i = 0; i < 5; i++) {
    const ry = lakeY + 40 + i * 55;
    const offset = Math.sin(time * 2.0 + i) * 6;
    ctx.beginPath();
    ctx.ellipse(width * 0.5 + offset, ry, 340 + i * 80, 18 + i * 6, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(163, 228, 215, ${0.28 - i * 0.04})`;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  // 3. Foreground Mossy Bank
  const bankGrad = ctx.createLinearGradient(0, height * 0.74, 0, height);
  bankGrad.addColorStop(0.0, '#196F3D');
  bankGrad.addColorStop(0.3, '#145A32');
  bankGrad.addColorStop(1.0, '#0B2912');

  ctx.fillStyle = bankGrad;
  ctx.beginPath();
  ctx.moveTo(0, height * 0.78);
  ctx.bezierCurveTo(width * 0.3, height * 0.72, width * 0.6, height * 0.82, width, height * 0.75);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#27AE60';
  ctx.lineWidth = 3.0;
  ctx.stroke();
}
