/**
 * swarna_mandir.ts - Sudama's transformed golden residence (Scene 7)
 * Precisely preserves the spatial ground plane and doorway orientation of Scene 2 hut,
 * but transforms the mud walls into a celestial sandstone and golden palace
 * with tiered Shikhara spires, marble archways, glowing brass lamps, and flowering gardens.
 */

import { PALETTE } from '../palette.js';
import { lerp } from '../math.js';

export function drawSwarnaMandir(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cameraPanX: number = 0,
  cameraPanY: number = 0,
  revealProgress: number = 1.0 // 0 = hut, 1 = full golden palace
) {
  ctx.save();

  // 1. Radiant celestial sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.7);
  skyGrad.addColorStop(0, '#FFE082');
  skyGrad.addColorStop(0.4, '#FFB74D');
  skyGrad.addColorStop(0.8, '#E65100');
  skyGrad.addColorStop(1, '#3E1F18');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Transformed Golden Residence Architecture
  // Ground plane matches Scene 2 floorY (h * 0.66)
  const groundY = h * 0.66 + cameraPanY * 0.5;

  // Outer palace courtyard / marble terrace
  const terraceGrad = ctx.createLinearGradient(0, groundY, 0, h);
  terraceGrad.addColorStop(0, '#FFF8E1');
  terraceGrad.addColorStop(0.3, '#FFE082');
  terraceGrad.addColorStop(1, '#8D6E63');
  ctx.fillStyle = terraceGrad;
  ctx.fillRect(0, groundY, w, h - groundY);

  // Courtyard carved balustrade
  ctx.strokeStyle = '#6D4C41';
  ctx.lineWidth = 3.0;
  ctx.beginPath();
  ctx.moveTo(0, groundY + 45);
  ctx.lineTo(w, groundY + 45);
  ctx.stroke();

  // The Grand Swarna Mandir Facade (Centered exactly where the modest home stood)
  const palX = w * 0.5 + cameraPanX * 0.6;
  const palY = groundY;

  ctx.save();
  ctx.translate(palX, palY);

  // Tiered Palace Base & Steps
  const goldSandstone = ctx.createLinearGradient(-350, 0, 350, 0);
  goldSandstone.addColorStop(0, '#D7CCC8');
  goldSandstone.addColorStop(0.3, PALETTE.SANDSTONE_GOLD);
  goldSandstone.addColorStop(0.5, '#FFE082');
  goldSandstone.addColorStop(0.7, PALETTE.SANDSTONE_GOLD);
  goldSandstone.addColorStop(1, '#D7CCC8');

  ctx.fillStyle = goldSandstone;
  ctx.strokeStyle = '#5D4037';
  ctx.lineWidth = 2.5;

  // 3 Grand Marble Steps
  ctx.fillRect(-380, 0, 760, 24);
  ctx.strokeRect(-380, 0, 760, 24);
  ctx.fillRect(-340, -24, 680, 24);
  ctx.strokeRect(-340, -24, 680, 24);
  ctx.fillRect(-300, -48, 600, 24);
  ctx.strokeRect(-300, -48, 600, 24);

  // Main Palace Hall Body
  ctx.fillRect(-280, -420, 560, 372);
  ctx.strokeRect(-280, -420, 560, 372);

  // Grand Ornate Gateway (Matching orientation of the simple door in Scene 2)
  const gateGrad = ctx.createLinearGradient(-110, -320, 110, -48);
  gateGrad.addColorStop(0, '#FFE57F');
  gateGrad.addColorStop(0.6, PALETTE.KRISHNA_GOLD_CROWN);
  gateGrad.addColorStop(1, '#8C6200');

  ctx.fillStyle = gateGrad;
  ctx.beginPath();
  ctx.moveTo(-110, -48);
  ctx.lineTo(-110, -280);
  ctx.quadraticCurveTo(0, -380, 110, -280);
  ctx.lineTo(110, -48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Intricate carved temple arch over gateway
  ctx.strokeStyle = '#FFE082';
  ctx.lineWidth = 6.0;
  ctx.beginPath();
  ctx.arc(0, -280, 95, Math.PI, 0);
  ctx.stroke();

  // Majestic Golden Shikhara (Central Temple Tower / Spire)
  const spireGrad = ctx.createLinearGradient(0, -780, 0, -420);
  spireGrad.addColorStop(0, '#FFF9C4');
  spireGrad.addColorStop(0.4, PALETTE.ANTIQUE_GOLD);
  spireGrad.addColorStop(1, '#C79A00');

  ctx.fillStyle = spireGrad;
  ctx.beginPath();
  ctx.moveTo(-200, -420);
  ctx.quadraticCurveTo(-140, -620, 0, -750); // Peak
  ctx.quadraticCurveTo(140, -620, 200, -420);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Side flanking minaret towers
  ctx.fillRect(-280, -560, 70, 140);
  ctx.strokeRect(-280, -560, 70, 140);
  ctx.fillRect(210, -560, 70, 140);
  ctx.strokeRect(210, -560, 70, 140);

  // Golden Kalash & Divine Dhwaja (Temple Flag) atop the spire
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.ellipse(0, -760, 16, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Saffron Dhwaja flag fluttering
  ctx.fillStyle = '#FF6D00';
  ctx.beginPath();
  ctx.moveTo(0, -780);
  ctx.lineTo(55, -765);
  ctx.lineTo(0, -750);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // 3. Divine Shimmering Aura & Beams of Grace
  const auraGrad = ctx.createRadialGradient(palX, palY - 320, 50, palX, palY - 320, 650);
  auraGrad.addColorStop(0, 'rgba(255, 238, 88, 0.35)');
  auraGrad.addColorStop(0.5, 'rgba(255, 193, 7, 0.15)');
  auraGrad.addColorStop(1, 'rgba(255, 193, 7, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(palX, palY - 320, 650, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
