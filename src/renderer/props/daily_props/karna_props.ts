/**
 * karna_props.ts - Divine Kavach, Kundal & Shakti Astra Props
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 *
 * Implements:
 * - Kavach (Golden armor breastplate with embossed Surya solar disc)
 * - Kundal (Celestial earrings with dangling radiant gems)
 * - Vasava Shakti Astra (Divine lightning dart / spear gifted by Indra)
 */

export interface KavachKundalParams {
  x: number;
  y: number;
  scale?: number;
  glowIntensity?: number;
  rotation?: number;
}

export function drawKavachKundalProp(ctx: CanvasRenderingContext2D, params: KavachKundalParams): void {
  const { x, y, scale = 1.0, glowIntensity = 0.5, rotation = 0.0 } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (rotation !== 0) ctx.rotate(rotation);

  // Divine golden aura halo
  if (glowIntensity > 0.05) {
    const haloGrad = ctx.createRadialGradient(0, 0, 15, 0, 0, 75);
    haloGrad.addColorStop(0, `rgba(255, 235, 150, ${glowIntensity * 0.7})`);
    haloGrad.addColorStop(0.5, `rgba(243, 156, 18, ${glowIntensity * 0.35})`);
    haloGrad.addColorStop(1, 'rgba(211, 84, 0, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 80, 0, Math.PI * 2);
    ctx.fill();
  }

  // Golden Breastplate (Kavach)
  const goldGrad = ctx.createLinearGradient(-35, -45, 35, 45);
  goldGrad.addColorStop(0, '#FFF9C4'); // Bright gold highlight
  goldGrad.addColorStop(0.3, '#F1C40F');
  goldGrad.addColorStop(0.7, '#D4AC0D');
  goldGrad.addColorStop(1.0, '#9A7D0A'); // Shadow bronze

  ctx.fillStyle = goldGrad;
  ctx.beginPath();
  ctx.moveTo(-35, -40);
  ctx.quadraticCurveTo(0, -48, 35, -40);
  ctx.bezierCurveTo(45, -10, 38, 25, 0, 48); // V-tapered chest plate
  ctx.bezierCurveTo(-38, 25, -45, -10, -35, -40);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#7D6608';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Embossed Solar Disc in center of armor
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, -6, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 2.0;
  for (let r = 0; r < 8; r++) {
    const angle = (r * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * 11, -6 + Math.sin(angle) * 11);
    ctx.lineTo(Math.cos(angle) * 19, -6 + Math.sin(angle) * 19);
    ctx.stroke();
  }
  ctx.restore();

  // Kundal (Pair of radiant earrings floating beside armor)
  for (const side of [-1, 1]) {
    const kX = side * 46;
    const kY = -22;

    // Golden loop
    ctx.strokeStyle = '#F1C40F';
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.arc(kX, kY, 8, 0, Math.PI * 2);
    ctx.stroke();

    // Dangling gem
    ctx.fillStyle = '#E74C3C'; // Ruby jewel
    ctx.beginPath();
    ctx.ellipse(kX, kY + 12, 4.5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#78281F';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Celestial light spark
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(kX - 1, kY + 10, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export interface ShaktiAstraParams {
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  energyGaze?: number; // 0 to 1
}

export function drawShaktiAstra(ctx: CanvasRenderingContext2D, params: ShaktiAstraParams): void {
  const { x, y, scale = 1.0, rotation = -0.4, energyGaze = 0.8 } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(rotation);

  // Electrical divine aura
  if (energyGaze > 0.1) {
    const auraGrad = ctx.createRadialGradient(0, -60, 10, 0, -60, 65);
    auraGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    auraGrad.addColorStop(0.3, `rgba(52, 152, 219, ${energyGaze * 0.6})`);
    auraGrad.addColorStop(0.7, `rgba(142, 68, 173, ${energyGaze * 0.3})`);
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, -60, 65, 0, Math.PI * 2);
    ctx.fill();
  }

  // Slender golden shaft
  const shaftGrad = ctx.createLinearGradient(-3, -120, 3, 120);
  shaftGrad.addColorStop(0, '#F9E79F');
  shaftGrad.addColorStop(0.5, '#F1C40F');
  shaftGrad.addColorStop(1.0, '#B7950B');
  ctx.fillStyle = shaftGrad;
  ctx.beginPath();
  ctx.roundRect(-3.5, -90, 7, 180, 2);
  ctx.fill();
  ctx.strokeStyle = '#7D6608';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Divine trident-flanged lightning spearhead
  ctx.fillStyle = '#FDFEFE';
  ctx.beginPath();
  ctx.moveTo(0, -135);
  ctx.lineTo(12, -90);
  ctx.lineTo(4, -85);
  ctx.lineTo(0, -90);
  ctx.lineTo(-4, -85);
  ctx.lineTo(-12, -90);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2980B9';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Central blue energy jewel
  ctx.fillStyle = '#3498DB';
  ctx.beginPath();
  ctx.arc(0, -88, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
