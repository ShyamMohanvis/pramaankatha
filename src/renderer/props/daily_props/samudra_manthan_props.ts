/**
 * samudra_manthan_props.ts - Cosmic Churning Apparatus & Halahala Poison Props
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 *
 * Implements:
 * - Mount Mandara (Golden/basalt mountain pivot in cosmic ocean)
 * - Serpent King Vasuki (Coiled churning rope with articulated scales and hoods)
 * - Halahala Poison (Dark smoky viscous fluid with toxic violet/cyan luminescence)
 */

export interface MandaraVasukiParams {
  x: number;
  y: number;
  scale?: number;
  churnAngle?: number; // radians of rotational churning wobble
  churnTension?: number; // pulling stretch on coils
}

export function drawMandaraVasuki(ctx: CanvasRenderingContext2D, params: MandaraVasukiParams): void {
  const { x, y, scale = 1.0, churnAngle = 0.0, churnTension = 0.5 } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(churnAngle * 0.05);

  // 1. Mount Mandara (Monumental Mountain Column)
  const mountainW = 140;
  const mountainH = 340;
  const mGrad = ctx.createLinearGradient(-mountainW * 0.5, -mountainH, mountainW * 0.5, 0);
  mGrad.addColorStop(0, '#F9E79F'); // Golden divine peak
  mGrad.addColorStop(0.35, '#7D6608');
  mGrad.addColorStop(0.7, '#2C3E50'); // Deep rocky basalt
  mGrad.addColorStop(1.0, '#1A252F');

  ctx.fillStyle = mGrad;
  ctx.beginPath();
  ctx.moveTo(0, -mountainH); // Peak
  ctx.lineTo(mountainW * 0.45, -mountainH * 0.4);
  ctx.lineTo(mountainW * 0.6, 20); // Base in ocean
  ctx.lineTo(-mountainW * 0.6, 20);
  ctx.lineTo(-mountainW * 0.45, -mountainH * 0.4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#17202A';
  ctx.lineWidth = 3.0;
  ctx.stroke();

  // Mountain crags and rock ridges
  ctx.strokeStyle = 'rgba(249, 231, 159, 0.35)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(0, -mountainH);
  ctx.lineTo(-15, -mountainH * 0.5);
  ctx.lineTo(10, -mountainH * 0.2);
  ctx.lineTo(0, 20);
  ctx.stroke();

  // 2. Serpent King Vasuki (Coils wrapped around Mandara)
  const coilGrad = ctx.createLinearGradient(-mountainW, 0, mountainW, 0);
  coilGrad.addColorStop(0, '#1E8449'); // Emerald serpent scales
  coilGrad.addColorStop(0.5, '#52BE80');
  coilGrad.addColorStop(1.0, '#145A32');

  ctx.fillStyle = coilGrad;
  ctx.strokeStyle = '#0E6655';
  ctx.lineWidth = 3.0;

  // 3 Large Coils around mountain
  for (let c = 0; c < 3; c++) {
    const cY = -mountainH * 0.25 - c * 55 + Math.sin(churnAngle + c) * 6;
    ctx.beginPath();
    ctx.ellipse(0, cY, mountainW * 0.65, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Scale highlights
    ctx.strokeStyle = '#A9DFBF';
    ctx.lineWidth = 1.5;
    for (let s = -mountainW * 0.4; s <= mountainW * 0.4; s += 22) {
      ctx.beginPath();
      ctx.arc(s, cY, 8, 0, Math.PI);
      ctx.stroke();
    }
  }

  // Vasuki's Extended Pulling Sections (Left to Asuras, Right to Devas)
  ctx.strokeStyle = '#1E8449';
  ctx.lineWidth = 24;
  ctx.lineCap = 'round';

  // Left segment (Asuras side - serpent hood direction)
  ctx.beginPath();
  ctx.moveTo(-mountainW * 0.6, -mountainH * 0.25);
  ctx.quadraticCurveTo(-widthOffset(scale), -mountainH * 0.25 + 20, -widthOffset(scale) - 100, -mountainH * 0.2);
  ctx.stroke();

  // Right segment (Devas side - serpent tail direction)
  ctx.beginPath();
  ctx.moveTo(mountainW * 0.6, -mountainH * 0.25);
  ctx.quadraticCurveTo(widthOffset(scale), -mountainH * 0.25 + 20, widthOffset(scale) + 100, -mountainH * 0.2);
  ctx.stroke();

  ctx.restore();
}

function widthOffset(scale: number): number {
  return 180 * scale;
}

export interface HalahalaPoisonParams {
  x: number;
  y: number;
  scale?: number;
  smokeIntensity?: number;
  timeSeed?: number;
}

export function drawHalahalaPoison(ctx: CanvasRenderingContext2D, params: HalahalaPoisonParams): void {
  const { x, y, scale = 1.0, smokeIntensity = 0.8, timeSeed = 0.5 } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Toxic outer luminescence (Dark violet & eerie cyan)
  const poisonGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, 45);
  poisonGrad.addColorStop(0, '#17202A'); // Midnight core
  poisonGrad.addColorStop(0.4, 'rgba(81, 46, 95, 0.85)'); // Toxic violet
  poisonGrad.addColorStop(0.75, 'rgba(22, 160, 133, 0.55)'); // Cyan smoke
  poisonGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = poisonGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.fill();

  // Viscous droplet core
  ctx.fillStyle = '#0B0C10';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 12, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#A569BD';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Rising toxic wisps of smoke
  if (smokeIntensity > 0.1) {
    ctx.strokeStyle = `rgba(165, 105, 189, ${smokeIntensity * 0.65})`;
    ctx.lineWidth = 2.2;
    for (let w = -2; w <= 2; w++) {
      const offsetX = w * 8;
      const wave = Math.sin(timeSeed * 4 + w) * 6;
      ctx.beginPath();
      ctx.moveTo(offsetX, 0);
      ctx.quadraticCurveTo(offsetX + wave, -20, offsetX - wave, -45);
      ctx.stroke();
    }
  }

  ctx.restore();
}
