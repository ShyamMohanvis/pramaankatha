/**
 * vedic_hermitage.ts - Code-rendered Vedic Gurukul hermitage of sage Uddalaka
 * 100% Canvas2D procedural geometry, thatch roof, wooden pillars, morning sunlight.
 */

export function drawVedicHermitage(
  ctx: CanvasRenderingContext2D,
  width: number = 1080,
  height: number = 1920
): void {
  // 1. Serene Morning Dawn Sky
  const skyGrad = ctx.createLinearGradient(width * 0.5, 0, width * 0.5, height * 0.65);
  skyGrad.addColorStop(0.0, '#1B2631'); // Soft indigo dawn
  skyGrad.addColorStop(0.35, '#5D6D7E');
  skyGrad.addColorStop(0.7, '#EDBB99'); // Morning apricot warmth
  skyGrad.addColorStop(1.0, '#FAD7A0'); // Golden light
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Distant Sacred Hermitage Trees (Ashvattha / Banyan)
  ctx.fillStyle = '#1E8449';
  ctx.beginPath();
  ctx.arc(220, height * 0.52, 280, 0, Math.PI * 2);
  ctx.arc(880, height * 0.54, 240, 0, Math.PI * 2);
  ctx.fill();

  // 2. Earthen Courtyard Ground
  const floorY = height * 0.65;
  const groundGrad = ctx.createLinearGradient(0, floorY, 0, height);
  groundGrad.addColorStop(0.0, '#D35400'); // Clean swept red ochre soil
  groundGrad.addColorStop(0.4, '#BA4A00');
  groundGrad.addColorStop(1.0, '#6E2C00');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, floorY, width, height - floorY);

  // 3. Wooden Hermitage Pillars (Veranda)
  const drawPillar = (px: number, pw: number) => {
    const pGrad = ctx.createLinearGradient(px - pw * 0.5, 0, px + pw * 0.5, 0);
    pGrad.addColorStop(0.0, '#3E2723'); // Ancient teak
    pGrad.addColorStop(0.5, '#5D4037');
    pGrad.addColorStop(1.0, '#271202');
    ctx.fillStyle = pGrad;
    ctx.fillRect(px - pw * 0.5, 120, pw, floorY - 120);
  };
  drawPillar(140, 48);
  drawPillar(940, 48);

  // 4. Overhanging Thatched Bamboo Roof
  const thatchGrad = ctx.createLinearGradient(0, 0, 0, 180);
  thatchGrad.addColorStop(0.0, '#7D6608');
  thatchGrad.addColorStop(0.6, '#B7950B');
  thatchGrad.addColorStop(1.0, '#F9E79F');

  ctx.fillStyle = thatchGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width, 0);
  ctx.lineTo(width, 140);
  ctx.quadraticCurveTo(width * 0.5, 180, 0, 140);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4D3E03';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Handcrafted bamboo reed and straw thatch fringe strokes
  ctx.strokeStyle = '#F9E79F';
  ctx.lineWidth = 1.8;
  const fringeCount = 42;
  for (let f = 0; f < fringeCount; f++) {
    const fx = (f / fringeCount) * width;
    const fyBase = 140 + Math.sin((fx / width) * Math.PI) * 40;
    const flen = 12 + (f % 5) * 4;
    const fAngle = -0.15 + (f % 4) * 0.08;
    ctx.beginPath();
    ctx.moveTo(fx, fyBase);
    ctx.lineTo(fx + Math.sin(fAngle) * flen, fyBase + Math.cos(fAngle) * flen);
    ctx.stroke();
  }
}
