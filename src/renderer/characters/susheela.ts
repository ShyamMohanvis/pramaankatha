/**
 * susheela.ts - Vector character rig for Sudama's wife (Susheela / ब्राह्मणी)
 * Traditional cotton sari, modest silver bangles, graceful posture,
 * articulated hands for knot-tying and handing over the gift.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp } from '../math.js';

export interface SusheelaOptions {
  action?: 'tying_knot' | 'extending_gift' | 'welcoming' | 'sitting_thoughtful';
  knotProgress?: number; // 0 to 1
  breathCycle?: number;
  facing?: number;
}

export function drawSusheela(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  t: number,
  facing: number = 1,
  opts: SusheelaOptions = {}
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);

  const breath = Math.sin((opts.breathCycle ?? t) * 2.5);
  const breathY = breath * 2.8;

  // 1. Ground Contact Shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(0, 10, 10, 0, 10, 115 * scale);
  shadowGrad.addColorStop(0, 'rgba(8, 6, 12, 0.60)');
  shadowGrad.addColorStop(1, 'rgba(8, 6, 12, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 10, 100 * scale, 22 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Cotton Sari Skirt with Terracotta / Ochre Shading
  ctx.save();
  ctx.translate(0, -165 + breathY * 0.3);

  const sariGrad = ctx.createLinearGradient(-65, 0, 65, 175);
  sariGrad.addColorStop(0, PALETTE.SUSHEELA_SARI);
  sariGrad.addColorStop(0.7, '#7C2E22');
  sariGrad.addColorStop(1, '#521D15');

  ctx.fillStyle = sariGrad;
  ctx.strokeStyle = '#3A140F';
  ctx.lineWidth = 2.2;

  ctx.beginPath();
  ctx.moveTo(-50, -20);
  ctx.quadraticCurveTo(-68, 75, -45, 175);
  ctx.quadraticCurveTo(0, 185, 45, 175);
  ctx.quadraticCurveTo(68, 75, 50, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sari Border Pattern (Decorative golden-ochre hem)
  ctx.strokeStyle = PALETTE.SUSHEELA_SARI_BORDER;
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.moveTo(-44, 168);
  ctx.quadraticCurveTo(0, 178, 44, 168);
  ctx.stroke();

  ctx.restore();

  // 3. Torso & Pallu Drape
  ctx.save();
  ctx.translate(0, -260 + breathY);

  // Blouse / Torso
  const skinGrad = ctx.createRadialGradient(-10, -25, 15, 0, 10, 90);
  skinGrad.addColorStop(0, '#D49D77');
  skinGrad.addColorStop(0.65, PALETTE.SUSHEELA_SKIN_BASE);
  skinGrad.addColorStop(1, PALETTE.SUSHEELA_SKIN_SHADOW);

  ctx.fillStyle = PALETTE.SUSHEELA_SARI;
  ctx.strokeStyle = '#3A140F';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-42, -65, 84, 80, 12);
  ctx.fill();
  ctx.stroke();

  // Sari Pallu draped gracefully over shoulder and chest
  ctx.fillStyle = '#923628';
  ctx.beginPath();
  ctx.moveTo(-42, -65);
  ctx.bezierCurveTo(-15, -15, 20, 20, 42, 15);
  ctx.lineTo(40, -60);
  ctx.quadraticCurveTo(0, -75, -42, -65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Modest silver mangalsutra necklace
  ctx.strokeStyle = '#D1D5DB';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -32, 16, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.restore();

  // 4. Face and Hair Bun
  ctx.save();
  ctx.translate(0, -355 + breathY * 1.3);

  // Neck
  ctx.fillStyle = PALETTE.SUSHEELA_SKIN_BASE;
  ctx.strokeStyle = '#5B3722';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.rect(-14, 10, 28, 38);
  ctx.fill();
  ctx.stroke();

  // Head contour (gentle, modest, caring Indian woman)
  ctx.beginPath();
  ctx.moveTo(0, -60);
  ctx.bezierCurveTo(38, -60, 40, -10, 30, 22);
  ctx.bezierCurveTo(20, 46, 0, 52, -10, 52);
  ctx.bezierCurveTo(-22, 48, -38, 18, -36, -12);
  ctx.bezierCurveTo(-36, -58, -25, -60, 0, -60);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lustrous black hair parted in middle (Maang) with neat low bun
  ctx.fillStyle = '#181210';
  ctx.beginPath();
  ctx.moveTo(-32, -45);
  ctx.quadraticCurveTo(0, -68, 32, -45);
  ctx.quadraticCurveTo(36, -20, 30, 5);
  ctx.quadraticCurveTo(15, -40, 0, -42);
  ctx.quadraticCurveTo(-15, -40, -30, 5);
  ctx.fill();

  // Low hair bun behind head
  ctx.beginPath();
  ctx.ellipse(-28, -25, 14, 18, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Vermilion Sindoor on hair parting & round red Bindi
  ctx.fillStyle = '#C2185B';
  ctx.fillRect(-2, -58, 4, 16);
  ctx.beginPath();
  ctx.arc(0, -30, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Gentle, compassionate eyes
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#221510';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-14, -14, 8, 5.5, 0.05, 0, Math.PI * 2);
  ctx.ellipse(14, -14, 8, 5.5, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Irises
  ctx.fillStyle = '#261B16';
  ctx.beginPath();
  ctx.arc(-14, -14, 3.8, 0, Math.PI * 2);
  ctx.arc(14, -14, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Gentle smile
  ctx.strokeStyle = '#8E2818';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-10, 22);
  ctx.quadraticCurveTo(0, 28, 10, 22);
  ctx.stroke();

  ctx.restore();

  // 5. Arms & Hands (Tying knot or extending gift)
  ctx.save();
  ctx.translate(0, -260 + breathY);
  ctx.strokeStyle = '#5B3722';
  ctx.lineWidth = 2.2;
  ctx.fillStyle = PALETTE.SUSHEELA_SKIN_BASE;

  const action = opts.action ?? 'extending_gift';

  if (action === 'extending_gift') {
    // SCENE 3: Extending bundle forward to Sudama
    ctx.beginPath();
    ctx.moveTo(-38, -55);
    ctx.quadraticCurveTo(-15, -10, 40, 5);
    ctx.lineTo(48, -2);
    ctx.quadraticCurveTo(-10, -25, -28, -55);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(38, -55);
    ctx.quadraticCurveTo(25, -10, 55, 12);
    ctx.lineTo(62, 5);
    ctx.quadraticCurveTo(32, -25, 30, -55);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Silver glass bangles (Churi)
    ctx.strokeStyle = '#90CAF9';
    ctx.lineWidth = 2.0;
    ctx.strokeRect(32, -5, 6, 12);
    ctx.strokeRect(45, 2, 6, 12);

  } else if (action === 'welcoming') {
    // SCENE 7: Namaste / Welcoming gesture with Aarti plate
    ctx.beginPath();
    ctx.moveTo(-38, -55);
    ctx.quadraticCurveTo(-20, -10, 0, -5);
    ctx.moveTo(38, -55);
    ctx.quadraticCurveTo(20, -10, 0, -5);
    ctx.stroke();
    // Folded hands
    ctx.beginPath();
    ctx.ellipse(0, -5, 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

  } else {
    // Natural resting arms
    ctx.beginPath();
    ctx.moveTo(-38, -55);
    ctx.quadraticCurveTo(-50, 0, -42, 65);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(38, -55);
    ctx.quadraticCurveTo(50, 0, 42, 65);
    ctx.stroke();
  }

  ctx.restore(); // end arms
  ctx.restore(); // end Susheela
}
