/**
 * sudama.ts - Detailed vector rig for Sudama (सुदामा)
 * Authentic Brahmin ascetic: lean build, shaded cotton dhoti folds,
 * expressive face (anxiety, humility, deep devotion, awe), 5-finger hands.
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp } from '../math.js';
import { drawDetailedBundle } from '../props/bundle.js';

export interface SudamaOptions {
  walkPhase?: number;
  armAction?: 'clutch_chest' | 'reaching' | 'embrace' | 'awe_hands' | 'idle';
  headTurn?: number; // -1 (left profile) to 0 (3/4) to 1 (front)
  expression?: 'anxious' | 'pensive' | 'hesitant' | 'smiling' | 'astonished';
  breathCycle?: number;
  clutchIntensity?: number;
  showBundle?: boolean;
}

export function drawSudama(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  t: number,
  facing: number = 1,
  opts: SudamaOptions = {}
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);

  const breath = Math.sin((opts.breathCycle ?? t) * 2.4);
  const breathY = breath * 3.5;
  const walkPhase = opts.walkPhase ?? 0;
  const legSwing = Math.sin(walkPhase) * 22;

  // 1. Ground Contact Shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(0, 10, 10, 0, 10, 130 * scale);
  shadowGrad.addColorStop(0, 'rgba(8, 6, 12, 0.65)');
  shadowGrad.addColorStop(1, 'rgba(8, 6, 12, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 10, 115 * scale, 24 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Bare Ascetic Feet & Lower Legs
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_SHADOW;
  ctx.strokeStyle = '#4A2F22';
  ctx.lineWidth = 2.0;

  // Left Foot
  ctx.save();
  ctx.translate(-22 - legSwing * 0.4, -15);
  ctx.beginPath();
  ctx.ellipse(0, 20, 26, 10, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Toes
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(14 - i * 5, 20, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Right Foot
  ctx.save();
  ctx.translate(22 + legSwing * 0.4, -15);
  ctx.beginPath();
  ctx.ellipse(0, 20, 26, 10, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(14 - i * 5, 20, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 3. Faded Cotton Dhoti (Layered Fabric Folds)
  ctx.save();
  ctx.translate(0, -180 + breathY * 0.3);

  const dhotiGrad = ctx.createLinearGradient(-75, 0, 75, 180);
  dhotiGrad.addColorStop(0, PALETTE.SUDAMA_DHOTI);
  dhotiGrad.addColorStop(0.7, PALETTE.SUDAMA_DHOTI_SHADOW);
  dhotiGrad.addColorStop(1, '#9C9588');

  ctx.fillStyle = dhotiGrad;
  ctx.strokeStyle = '#5A5246';
  ctx.lineWidth = 2.2;

  // Dhoti skirt / pleats
  ctx.beginPath();
  ctx.moveTo(-55, -20);
  ctx.quadraticCurveTo(-75 + legSwing * 0.3, 80, -45 - legSwing * 0.4, 185);
  ctx.quadraticCurveTo(0, 195, 45 + legSwing * 0.4, 185);
  ctx.quadraticCurveTo(75 - legSwing * 0.3, 80, 55, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Shaded vertical cloth pleats (Kaccha)
  ctx.strokeStyle = 'rgba(78, 68, 58, 0.55)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-15, -15);
  ctx.quadraticCurveTo(-22, 90, -18, 188);
  ctx.moveTo(0, -18);
  ctx.quadraticCurveTo(2, 95, 0, 192);
  ctx.moveTo(18, -15);
  ctx.quadraticCurveTo(24, 85, 20, 186);
  ctx.stroke();

  // Waist sash (Patka)
  ctx.fillStyle = '#C8BFB2';
  ctx.beginPath();
  ctx.ellipse(0, -22, 60, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 4. Lean Torso with Rib Cage Definition & Sacred Thread (Yajnopavita)
  ctx.save();
  ctx.translate(0, -280 + breathY);

  const skinGrad = ctx.createRadialGradient(-15, -30, 20, 0, 10, 110);
  skinGrad.addColorStop(0, PALETTE.SUDAMA_SKIN_HIGHLIGHT);
  skinGrad.addColorStop(0.65, PALETTE.SUDAMA_SKIN_BASE);
  skinGrad.addColorStop(1, PALETTE.SUDAMA_SKIN_SHADOW);

  ctx.fillStyle = skinGrad;
  ctx.strokeStyle = '#5B3722';
  ctx.lineWidth = 2.2;

  // Ascetic lean torso
  ctx.beginPath();
  ctx.moveTo(-52, -75);
  ctx.bezierCurveTo(-65, -30, -50, 40, -48, 80);
  ctx.lineTo(48, 80);
  ctx.bezierCurveTo(50, 40, 65, -30, 52, -75);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle rib definition
  ctx.strokeStyle = 'rgba(98, 58, 36, 0.38)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 3; i++) {
    const ry = -15 + i * 20;
    ctx.beginPath();
    ctx.moveTo(-38, ry);
    ctx.quadraticCurveTo(-15, ry + 8, -5, ry);
    ctx.moveTo(38, ry);
    ctx.quadraticCurveTo(15, ry + 8, 5, ry);
    ctx.stroke();
  }

  // Sacred Thread (Janeu) draped across left shoulder to right waist
  ctx.strokeStyle = '#F0EAD6';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-45, -72);
  ctx.bezierCurveTo(-10, -10, 15, 30, 46, 78);
  ctx.stroke();

  // Upper drape (Uttariya) over left shoulder
  ctx.fillStyle = PALETTE.SUDAMA_DHOTI;
  ctx.strokeStyle = '#5A5246';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-56, -78);
  ctx.quadraticCurveTo(-68, 0, -42, 75);
  ctx.quadraticCurveTo(-28, 40, -32, -30);
  ctx.quadraticCurveTo(-38, -60, -45, -78);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  // 5. Head and Expressive Ascetic Face
  ctx.save();
  ctx.translate(0, -385 + breathY * 1.3);

  // Neck
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.strokeStyle = '#5B3722';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-18, 15);
  ctx.lineTo(-16, 50);
  ctx.lineTo(16, 50);
  ctx.lineTo(18, 15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Head contour (lean, mature Brahmin ascetic)
  const headTurn = opts.headTurn ?? 0;
  ctx.save();
  ctx.translate(headTurn * 12, 0);

  ctx.beginPath();
  ctx.moveTo(0, -68);
  ctx.bezierCurveTo(46, -68, 48, -10, 36, 25);
  ctx.bezierCurveTo(24, 52, 0, 58, -12, 58);
  ctx.bezierCurveTo(-28, 54, -45, 20, -44, -15);
  ctx.bezierCurveTo(-44, -65, -30, -68, 0, -68);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Hair & Brahmin Shikha (topknot)
  ctx.fillStyle = PALETTE.SUDAMA_HAIR_BEARD;
  ctx.beginPath();
  ctx.moveTo(-35, -55);
  ctx.quadraticCurveTo(0, -78, 32, -55);
  ctx.quadraticCurveTo(46, -30, 40, -10);
  ctx.quadraticCurveTo(25, -50, -15, -52);
  ctx.quadraticCurveTo(-35, -45, -35, -55);
  ctx.fill();

  // Topknot / Shikha
  ctx.beginPath();
  ctx.ellipse(-18, -75, 14, 18, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Mature ascetic beard & moustache
  ctx.beginPath();
  ctx.moveTo(-32, 10);
  ctx.quadraticCurveTo(-15, 38, -8, 65);
  ctx.quadraticCurveTo(15, 62, 28, 25);
  ctx.quadraticCurveTo(18, 18, 0, 22);
  ctx.quadraticCurveTo(-18, 18, -32, 10);
  ctx.fill();

  // Eyes, Brows, and Tilak
  // Sacred Tripundra / Urdhva Pundra Tilak on forehead
  ctx.fillStyle = '#EDE7D8';
  ctx.fillRect(-6, -55, 12, 24);
  ctx.fillStyle = '#C23A22'; // Chandan / Kumkum center dot
  ctx.beginPath();
  ctx.arc(0, -42, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Brows
  ctx.strokeStyle = PALETTE.SUDAMA_HAIR_BEARD;
  ctx.lineWidth = 2.5;
  const browAngle = opts.expression === 'hesitant' || opts.expression === 'anxious' ? 0.22 : -0.05;
  ctx.beginPath();
  // Left brow
  ctx.moveTo(-28, -25 + browAngle * 10);
  ctx.quadraticCurveTo(-16, -32 - browAngle * 8, -4, -26);
  // Right brow
  ctx.moveTo(4, -26);
  ctx.quadraticCurveTo(16, -32 - browAngle * 8, 28, -25 + browAngle * 10);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-16, -18, 9, 6.5, 0.05, 0, Math.PI * 2);
  ctx.ellipse(16, -18, 9, 6.5, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Iris & Pupil (gazing down in hesitation, or wide in awe)
  const gazeY = opts.expression === 'hesitant' ? 2.5 : opts.expression === 'astonished' ? -1.0 : 0;
  const gazeX = facing > 0 ? 1.5 : -1.5;
  ctx.fillStyle = '#261B16';
  ctx.beginPath();
  ctx.arc(-16 + gazeX, -18 + gazeY, 4.2, 0, Math.PI * 2);
  ctx.arc(16 + gazeX, -18 + gazeY, 4.2, 0, Math.PI * 2);
  ctx.fill();
  // Eye gleam
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-18 + gazeX, -20 + gazeY, 1.4, 0, Math.PI * 2);
  ctx.arc(14 + gazeX, -20 + gazeY, 1.4, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.strokeStyle = '#5B3722';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(2, 2);
  ctx.quadraticCurveTo(-4, 6, -8, 2);
  ctx.stroke();

  ctx.restore(); // end head turn
  ctx.restore(); // end head

  // 6. Arms and Articulated 5-Finger Hands
  ctx.save();
  ctx.translate(0, -280 + breathY);

  const action = opts.armAction ?? 'idle';

  if (action === 'clutch_chest') {
    // SCENE 5 & SCENE 1: Sudama clutching the humble cloth bundle against his ribs/chest
    // Left arm holding bottom of bundle
    ctx.strokeStyle = '#5B3722';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;

    // Left Arm folded across chest
    ctx.beginPath();
    ctx.moveTo(-52, -65);
    ctx.quadraticCurveTo(-65, -10, -25, 20);
    ctx.lineTo(15, 10);
    ctx.lineTo(10, -5);
    ctx.quadraticCurveTo(-35, -15, -42, -65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // The Bundle held tightly against chest
    drawDetailedBundle(ctx, 10, 0, 0.72, opts.clutchIntensity ?? 0.65, 0.95);

    // Right Arm coming over bundle, fingers grasping securely
    ctx.beginPath();
    ctx.moveTo(52, -65);
    ctx.quadraticCurveTo(62, -15, 30, -5);
    ctx.lineTo(-5, -5);
    ctx.lineTo(-2, -18);
    ctx.quadraticCurveTo(35, -28, 42, -65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 5 Articulated Fingers gripping the bundle
    ctx.save();
    ctx.translate(5, -10);
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.roundRect(-12 + f * 7, 0, 6, 16, 3);
      ctx.fill();
      ctx.stroke();
    }
    // Thumb curled over
    ctx.beginPath();
    ctx.roundRect(-18, -6, 12, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

  } else if (action === 'awe_hands') {
    // SCENE 7: Sudama stops, astonished, hands dropping and opening in wonder
    ctx.strokeStyle = '#5B3722';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;

    // Left arm hanging slightly back
    ctx.beginPath();
    ctx.moveTo(-52, -65);
    ctx.quadraticCurveTo(-75, 10, -65, 75);
    ctx.stroke();

    // Right arm extended forward, open palm
    ctx.beginPath();
    ctx.moveTo(52, -65);
    ctx.quadraticCurveTo(70, -10, 65, 45);
    ctx.stroke();

    // Open hand
    ctx.save();
    ctx.translate(65, 45);
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.roundRect(f * 5, 0, 4.5, 14, 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

  } else if (action === 'reaching') {
    // SCENE 3 & SCENE 6: Extending hands to receive or present the bundle
    ctx.strokeStyle = '#5B3722';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;

    ctx.beginPath();
    ctx.moveTo(-50, -65);
    ctx.quadraticCurveTo(-20, -10, 45, 10);
    ctx.lineTo(55, 5);
    ctx.quadraticCurveTo(-15, -25, -40, -65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(50, -65);
    ctx.quadraticCurveTo(30, -10, 65, 15);
    ctx.lineTo(75, 8);
    ctx.quadraticCurveTo(40, -25, 42, -65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

  } else {
    // Idle / natural walking arms
    ctx.strokeStyle = '#5B3722';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;

    const armSwing = Math.sin(walkPhase) * 20;

    // Left arm
    ctx.beginPath();
    ctx.moveTo(-52, -65);
    ctx.quadraticCurveTo(-65 - armSwing, 0, -55 - armSwing, 70);
    ctx.stroke();

    // Right arm
    ctx.beginPath();
    ctx.moveTo(52, -65);
    ctx.quadraticCurveTo(65 + armSwing, 0, 55 + armSwing, 70);
    ctx.stroke();
  }

  ctx.restore(); // end arms
  ctx.restore(); // end character
}

/**
 * Dedicated Extreme Close-Up of Sudama's Hands and Bundle (SCENE 1)
 * Fills 40-60% of vertical screen.
 */
export function drawSudamaCloseUpHands(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  t: number,
  tension: number = 0.5
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Soft trembling / pulse of nervous breath
  const jitterX = Math.sin(t * 7.5) * 1.5 * tension;
  const jitterY = Math.cos(t * 6.2) * 1.2 * tension;
  ctx.translate(jitterX, jitterY);

  // Draw the bundle in the center (dominant hero prop)
  drawDetailedBundle(ctx, 0, 0, 1.8, tension * 0.8, 1.0);

  // Left hand gripping left side of bundle
  ctx.fillStyle = PALETTE.SUDAMA_SKIN_BASE;
  ctx.strokeStyle = '#4D2F1E';
  ctx.lineWidth = 2.8;

  ctx.save();
  ctx.translate(-140, 20);
  ctx.rotate(0.35 + tension * 0.1);
  // Palm
  ctx.beginPath();
  ctx.roundRect(-40, -35, 75, 70, 15);
  ctx.fill();
  ctx.stroke();
  // 4 Grasping fingers wrapping around the cloth
  for (let f = 0; f < 4; f++) {
    const fy = -28 + f * 18;
    const curl = Math.sin(t * 3.0 + f * 0.4) * 3 * tension;
    ctx.beginPath();
    ctx.roundRect(28 + curl, fy, 45, 15, 7);
    ctx.fill();
    ctx.stroke();
    // Finger joint creases
    ctx.strokeStyle = 'rgba(77, 47, 30, 0.5)';
    ctx.beginPath();
    ctx.moveTo(48 + curl, fy + 2);
    ctx.lineTo(48 + curl, fy + 13);
    ctx.stroke();
    ctx.strokeStyle = '#4D2F1E';
  }
  // Thumb pushing on cloth
  ctx.beginPath();
  ctx.roundRect(5, -45, 38, 18, 9);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Right hand gripping right side of bundle
  ctx.save();
  ctx.translate(140, 15);
  ctx.rotate(-0.35 - tension * 0.1);
  ctx.beginPath();
  ctx.roundRect(-35, -35, 75, 70, 15);
  ctx.fill();
  ctx.stroke();
  for (let f = 0; f < 4; f++) {
    const fy = -28 + f * 18;
    const curl = Math.cos(t * 3.2 + f * 0.4) * 3 * tension;
    ctx.beginPath();
    ctx.roundRect(-68 - curl, fy, 45, 15, 7);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(77, 47, 30, 0.5)';
    ctx.beginPath();
    ctx.moveTo(-48 - curl, fy + 2);
    ctx.lineTo(-48 - curl, fy + 13);
    ctx.stroke();
    ctx.strokeStyle = '#4D2F1E';
  }
  ctx.restore();

  ctx.restore();
}
