/**
 * krishna.ts - Detailed royal vector rig for Shri Krishna (श्रीकृष्ण)
 * Majestic Dwarka ruler: azure skin tones, royal Pitambar silk pleats,
 * intricate Mukut crown with iridescent peacock feather, lotus eyes,
 * articulated arms (rising, open arms, embrace, untying knot, eating rice).
 */

import { PALETTE } from '../palette.js';
import { clamp, lerp } from '../math.js';

export interface KrishnaOptions {
  pose?: 'seated_throne' | 'rising' | 'walking' | 'open_arms' | 'embrace' | 'receiving_gift' | 'eating_rice' | 'standing_warm';
  walkPhase?: number;
  riseProgress?: number; // 0 (seated) to 1 (standing)
  armSpread?: number; // 0 to 1
  eatingProgress?: number; // 0 (hand at bundle) to 1 (hand at mouth)
  expression?: 'regal' | 'joyful_recognize' | 'warm_welcome' | 'divine_love';
  breathCycle?: number;
  facing?: number;
}

export function drawKrishna(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  t: number,
  facing: number = 1,
  opts: KrishnaOptions = {}
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);

  const breath = Math.sin((opts.breathCycle ?? t) * 2.2);
  const breathY = breath * 3.2;
  const pose = opts.pose ?? 'standing_warm';

  // 1. Ground Contact Shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(0, 10, 15, 0, 10, 140 * scale);
  shadowGrad.addColorStop(0, 'rgba(8, 6, 12, 0.65)');
  shadowGrad.addColorStop(1, 'rgba(8, 6, 12, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 10, 125 * scale, 28 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Royal Pitambar Silk Dhoti & Golden Pleats
  ctx.save();
  const isSeated = pose === 'seated_throne';
  const riseProg = opts.riseProgress ?? (isSeated ? 0 : 1);
  const dhotiY = lerp(-120, -185, riseProg) + breathY * 0.3;

  ctx.translate(0, dhotiY);

  // Golden silk gradient
  const silkGrad = ctx.createLinearGradient(-85, 0, 85, 200);
  silkGrad.addColorStop(0, PALETTE.KRISHNA_PITAMBAR);
  silkGrad.addColorStop(0.65, PALETTE.KRISHNA_PITAMBAR_DARK);
  silkGrad.addColorStop(1, '#8C5604');

  ctx.fillStyle = silkGrad;
  ctx.strokeStyle = '#523405';
  ctx.lineWidth = 2.4;

  if (riseProg < 0.3) {
    // Seated spread dhoti on throne
    ctx.beginPath();
    ctx.moveTo(-90, -20);
    ctx.quadraticCurveTo(-115, 80, -95, 150);
    ctx.quadraticCurveTo(0, 170, 95, 150);
    ctx.quadraticCurveTo(115, 80, 90, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Standing / walking flowing dhoti
    const walkPhase = opts.walkPhase ?? 0;
    const legSwing = Math.sin(walkPhase) * 18 * riseProg;
    ctx.beginPath();
    ctx.moveTo(-65, -20);
    ctx.quadraticCurveTo(-85 + legSwing * 0.3, 85, -55 - legSwing * 0.4, 195);
    ctx.quadraticCurveTo(0, 205, 55 + legSwing * 0.4, 195);
    ctx.quadraticCurveTo(85 - legSwing * 0.3, 85, 65, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Shaded vertical gold pleats
    ctx.strokeStyle = 'rgba(92, 58, 6, 0.55)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-20, -15);
    ctx.quadraticCurveTo(-26, 90, -22, 198);
    ctx.moveTo(0, -18);
    ctx.quadraticCurveTo(3, 98, 0, 202);
    ctx.moveTo(20, -15);
    ctx.quadraticCurveTo(26, 90, 22, 198);
    ctx.stroke();
  }

  // Golden waist girdle (Kanchi / Mekhala) with hanging jewel tassels
  ctx.fillStyle = PALETTE.KRISHNA_GOLD_CROWN;
  ctx.strokeStyle = '#6E4E00';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.ellipse(0, -20, 68, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Hanging central jewel pendant
  ctx.fillStyle = '#C2185B'; // Ruby accent
  ctx.beginPath();
  ctx.arc(0, -2, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  // 3. Divine Royal Torso (Shyamavarna - Deep Lotus Azure)
  ctx.save();
  const torsoY = lerp(-230, -295, riseProg) + breathY;
  ctx.translate(0, torsoY);

  const krishnaSkin = ctx.createRadialGradient(-18, -35, 25, 0, 10, 120);
  krishnaSkin.addColorStop(0, PALETTE.KRISHNA_SKIN_HIGHLIGHT);
  krishnaSkin.addColorStop(0.6, PALETTE.KRISHNA_SKIN_BASE);
  krishnaSkin.addColorStop(1, PALETTE.KRISHNA_SKIN_SHADOW);

  ctx.fillStyle = krishnaSkin;
  ctx.strokeStyle = '#1D3552';
  ctx.lineWidth = 2.4;

  // Broad majestic royal chest
  ctx.beginPath();
  ctx.moveTo(-62, -82);
  ctx.bezierCurveTo(-78, -35, -60, 45, -55, 85);
  ctx.lineTo(55, 85);
  ctx.bezierCurveTo(60, 45, 78, -35, 62, -82);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Kaustubha Gem & Vaijayanti Flower Garland (माला)
  // Floral garland
  ctx.strokeStyle = '#E0F2F1';
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.moveTo(-45, -78);
  ctx.bezierCurveTo(-55, 10, -30, 75, 0, 85);
  ctx.bezierCurveTo(30, 75, 55, 10, 45, -78);
  ctx.stroke();

  // Kaustubha jewel at center of chest
  ctx.fillStyle = '#D81B60'; // Radiant ruby
  ctx.strokeStyle = PALETTE.KRISHNA_GOLD_CROWN;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, -32, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Draped royal silk shawl (Uttariya)
  ctx.fillStyle = PALETTE.KRISHNA_PITAMBAR;
  ctx.strokeStyle = '#523405';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-62, -82);
  ctx.quadraticCurveTo(-82, 0, -58, 85);
  ctx.quadraticCurveTo(-42, 35, -48, -40);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  // 4. Divine Royal Face, Lotus Eyes & Mukut Crown
  ctx.save();
  const headY = lerp(-335, -400, riseProg) + breathY * 1.3;
  ctx.translate(0, headY);

  // Neck with royal golden necklaces (Kantha Haar)
  ctx.fillStyle = PALETTE.KRISHNA_SKIN_BASE;
  ctx.strokeStyle = '#1D3552';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-22, 10);
  ctx.lineTo(-20, 52);
  ctx.lineTo(20, 52);
  ctx.lineTo(22, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Neck golden choker
  ctx.fillStyle = PALETTE.KRISHNA_GOLD_CROWN;
  ctx.strokeStyle = '#6E4E00';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, 32, 24, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head contour (radiant, youthful yet majestic)
  ctx.fillStyle = krishnaSkin;
  ctx.strokeStyle = '#1D3552';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -70);
  ctx.bezierCurveTo(48, -70, 50, -10, 38, 25);
  ctx.bezierCurveTo(26, 52, 0, 60, -12, 60);
  ctx.bezierCurveTo(-26, 54, -48, 20, -46, -15);
  ctx.bezierCurveTo(-46, -65, -32, -70, 0, -70);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lustrous dark curly locks (Kuntala)
  ctx.fillStyle = '#10141D';
  ctx.beginPath();
  ctx.moveTo(-45, -50);
  ctx.quadraticCurveTo(-58, 0, -42, 35);
  ctx.quadraticCurveTo(-38, 15, -40, -20);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(45, -50);
  ctx.quadraticCurveTo(58, 0, 42, 35);
  ctx.quadraticCurveTo(38, 15, 40, -20);
  ctx.fill();

  // Tilak (Kasturi Tilak / Chandan on forehead)
  ctx.fillStyle = '#FFF8E1';
  ctx.beginPath();
  ctx.moveTo(-8, -62);
  ctx.lineTo(0, -32);
  ctx.lineTo(8, -62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#D81B60'; // Kumkum center dot
  ctx.beginPath();
  ctx.arc(0, -45, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Lotus-petal Eyes (Kamala-nayanam)
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#152538';
  ctx.lineWidth = 1.8;
  // Left eye
  ctx.beginPath();
  ctx.moveTo(-32, -20);
  ctx.quadraticCurveTo(-18, -32, -4, -20);
  ctx.quadraticCurveTo(-18, -12, -32, -20);
  ctx.fill();
  ctx.stroke();
  // Right eye
  ctx.beginPath();
  ctx.moveTo(4, -20);
  ctx.quadraticCurveTo(18, -32, 32, -20);
  ctx.quadraticCurveTo(18, -12, 4, -20);
  ctx.fill();
  ctx.stroke();

  // Irises (warm, compassionate dark hazel/black)
  ctx.fillStyle = '#1D130C';
  ctx.beginPath();
  ctx.arc(-18, -20, 4.5, 0, Math.PI * 2);
  ctx.arc(18, -20, 4.5, 0, Math.PI * 2);
  ctx.fill();
  // Divine highlights
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-20, -22, 1.6, 0, Math.PI * 2);
  ctx.arc(16, -22, 1.6, 0, Math.PI * 2);
  ctx.fill();

  // Divine Smile (Manda-hasam)
  ctx.strokeStyle = '#A33E26';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-16, 20);
  ctx.quadraticCurveTo(0, 30, 16, 20);
  ctx.stroke();

  // Golden Kundal (Makarakundala earrings)
  ctx.fillStyle = PALETTE.KRISHNA_GOLD_CROWN;
  ctx.strokeStyle = '#6E4E00';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(-46, 5, 8, 0, Math.PI * 2);
  ctx.arc(46, 5, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 5. Ornate Golden Mukut Crown & Iridescent Peacock Feather (Mayur Pankh)
  // Golden Mukut
  const crownGrad = ctx.createLinearGradient(-40, -140, 40, -70);
  crownGrad.addColorStop(0, '#FFE082');
  crownGrad.addColorStop(0.5, PALETTE.KRISHNA_GOLD_CROWN);
  crownGrad.addColorStop(1, '#C49000');
  ctx.fillStyle = crownGrad;
  ctx.strokeStyle = '#5E4300';
  ctx.lineWidth = 2.2;

  ctx.beginPath();
  ctx.moveTo(-44, -68);
  ctx.lineTo(-40, -110);
  ctx.lineTo(-18, -95);
  ctx.lineTo(0, -145); // Central spire
  ctx.lineTo(18, -95);
  ctx.lineTo(40, -110);
  ctx.lineTo(44, -68);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crown jewels
  ctx.fillStyle = '#D81B60'; // Center ruby
  ctx.beginPath();
  ctx.arc(0, -105, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#00897B'; // Emeralds
  ctx.beginPath();
  ctx.arc(-22, -88, 4, 0, Math.PI * 2);
  ctx.arc(22, -88, 4, 0, Math.PI * 2);
  ctx.fill();

  // Sacred Peacock Feather (मोरपंख) angled gracefully at top-right
  ctx.save();
  ctx.translate(14, -135);
  ctx.rotate(0.35);

  // Feather stem
  ctx.strokeStyle = '#A5D6A7';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.quadraticCurveTo(8, -25, 20, -75);
  ctx.stroke();

  // Outer green fronds
  ctx.fillStyle = PALETTE.PEACOCK_FEATHER_GREEN;
  ctx.beginPath();
  ctx.ellipse(18, -55, 22, 34, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Teal ring
  ctx.fillStyle = PALETTE.PEACOCK_EYE_TEAL;
  ctx.beginPath();
  ctx.ellipse(18, -55, 15, 24, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Royal blue eye
  ctx.fillStyle = PALETTE.PEACOCK_EYE_BLUE;
  ctx.beginPath();
  ctx.ellipse(18, -55, 9, 15, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Deep indigo pupil
  ctx.fillStyle = '#0D1B2A';
  ctx.beginPath();
  ctx.arc(18, -55, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // end feather
  ctx.restore(); // end head

  // 6. Articulated Arms and Hands
  ctx.save();
  ctx.translate(0, torsoY);
  ctx.strokeStyle = '#1D3552';
  ctx.lineWidth = 2.4;
  ctx.fillStyle = PALETTE.KRISHNA_SKIN_BASE;

  if (pose === 'open_arms' || opts.armSpread) {
    // SCENE 4: Rising and opening both arms wide to welcome Sudama
    const spread = opts.armSpread ?? 1.0;
    const armAngle = lerp(0.3, 0.85, spread);

    // Left arm extending outward
    ctx.beginPath();
    ctx.moveTo(-60, -75);
    ctx.quadraticCurveTo(-95 - 40 * spread, -30, -110 * spread, 10);
    ctx.lineTo(-105 * spread, 22);
    ctx.quadraticCurveTo(-80, -15, -45, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right arm extending outward
    ctx.beginPath();
    ctx.moveTo(60, -75);
    ctx.quadraticCurveTo(95 + 40 * spread, -30, 110 * spread, 10);
    ctx.lineTo(105 * spread, 22);
    ctx.quadraticCurveTo(80, -15, 45, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Golden armlets (Keyura) & wrist bangles (Kangana)
    ctx.fillStyle = PALETTE.KRISHNA_GOLD_CROWN;
    ctx.fillRect(-92 * spread, -15, 12, 14);
    ctx.fillRect(80 * spread, -15, 12, 14);

  } else if (pose === 'embrace') {
    // SCENE 4: Full warm embrace (holding Sudama with arms wrapping over shoulders)
    // Left arm wrapping over Sudama's shoulder
    ctx.beginPath();
    ctx.moveTo(-60, -75);
    ctx.quadraticCurveTo(-85, -20, -55, 30);
    ctx.lineTo(-40, 25);
    ctx.quadraticCurveTo(-70, -20, -45, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right arm wrapping around
    ctx.beginPath();
    ctx.moveTo(60, -75);
    ctx.quadraticCurveTo(85, -20, 55, 30);
    ctx.lineTo(40, 25);
    ctx.quadraticCurveTo(70, -20, 45, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

  } else if (pose === 'eating_rice') {
    // SCENE 6: Krishna taking pinch of rice and raising to lips
    const prog = opts.eatingProgress ?? 0.8;
    const handY = lerp(35, -70, prog);
    const handX = lerp(20, 10, prog);

    // Left arm holding open bundle
    ctx.beginPath();
    ctx.moveTo(-60, -75);
    ctx.quadraticCurveTo(-75, -20, -35, 40);
    ctx.lineTo(-20, 35);
    ctx.stroke();

    // Right arm raising pinch of rice toward lips
    ctx.beginPath();
    ctx.moveTo(60, -75);
    ctx.quadraticCurveTo(75, -30, handX + 25, handY + 15);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    // Hand with pinch of rice
    ctx.save();
    ctx.translate(handX, handY);
    // 5 fingers: thumb and index touching
    ctx.fillStyle = PALETTE.KRISHNA_SKIN_BASE;
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Rice flakes pinched between fingers
    ctx.fillStyle = PALETTE.RICE_GRAIN;
    ctx.beginPath();
    ctx.ellipse(3, -4, 4, 2.5, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

  } else {
    // Standing warm / neutral
    ctx.beginPath();
    ctx.moveTo(-60, -75);
    ctx.quadraticCurveTo(-78, -10, -65, 55);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(60, -75);
    ctx.quadraticCurveTo(78, -10, 65, 55);
    ctx.stroke();
  }

  ctx.restore(); // end arms
  ctx.restore(); // end Krishna
}
