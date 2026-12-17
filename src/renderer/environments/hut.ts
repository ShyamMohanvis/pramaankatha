/**
 * hut.ts - Sudama's humble dwelling environment (Scene 2 & Scene 3)
 * Mud-plaster clay walls, thatched door frame, earthenware pots,
 * simple straw mat, soft morning sunbeam communicating simplicity and scarcity.
 */

import { PALETTE } from '../palette.js';

export function drawHumbleHut(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cameraPanX: number = 0,
  cameraPanY: number = 0,
  zoom: number = 1.0
) {
  ctx.save();

  // 1. Mud-plaster clay wall background
  const wallGrad = ctx.createLinearGradient(0, 0, 0, h);
  wallGrad.addColorStop(0, '#261814');
  wallGrad.addColorStop(0.5, '#452A20');
  wallGrad.addColorStop(1, '#1A110E');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, h);

  // Organic plaster texture streaks
  ctx.strokeStyle = 'rgba(139, 64, 38, 0.18)';
  ctx.lineWidth = 4.0;
  for (let i = 0; i < 18; i++) {
    const y = 80 + i * 95;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(w * 0.5, y + (i % 2 === 0 ? 25 : -25), w, y);
    ctx.stroke();
  }

  // 2. Doorway opening with soft morning light (left side)
  const doorX = w * 0.22 + cameraPanX * 0.4;
  const doorY = h * 0.28 + cameraPanY * 0.4;
  const doorW = 320;
  const doorH = 920;

  // Exterior morning sky visible through door
  const skyGrad = ctx.createLinearGradient(doorX, doorY, doorX, doorY + doorH);
  skyGrad.addColorStop(0, '#FFE0B2');
  skyGrad.addColorStop(0.5, '#FFCC80');
  skyGrad.addColorStop(1, '#A1887F');
  ctx.fillStyle = skyGrad;
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, doorW, doorH, [25, 25, 0, 0]);
  ctx.fill();

  // Rustic wooden door frame
  ctx.strokeStyle = '#2D1B13';
  ctx.lineWidth = 18;
  ctx.stroke();

  // 3. Earthen Floor
  const floorY = h * 0.66 + cameraPanY * 0.5;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
  floorGrad.addColorStop(0, '#382218');
  floorGrad.addColorStop(0.5, '#281710');
  floorGrad.addColorStop(1, '#140B07');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, w, h - floorY);

  // 4. Props communicating poverty and austerity:
  // Sparse straw mat (चटाई)
  ctx.fillStyle = '#6D5B43';
  ctx.strokeStyle = '#4A3D2C';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.ellipse(w * 0.52 + cameraPanX * 0.7, floorY + 110, 260, 48, 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Earthenware clay water pot (मटका) near doorway
  const potX = doorX + doorW + 45;
  const potY = floorY + 65;
  ctx.save();
  ctx.translate(potX, potY);

  const potGrad = ctx.createRadialGradient(-10, -15, 10, 0, 0, 55);
  potGrad.addColorStop(0, '#B35E38');
  potGrad.addColorStop(0.7, '#6E3218');
  potGrad.addColorStop(1, '#3B180A');
  ctx.fillStyle = potGrad;
  ctx.strokeStyle = '#281006';
  ctx.lineWidth = 2.2;

  // Pot round body
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pot rim
  ctx.beginPath();
  ctx.ellipse(0, -42, 22, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Thatched straw overhang at top
  ctx.fillStyle = '#4E3E2A';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, 140);
  for (let sx = w; sx >= 0; sx -= 30) {
    ctx.lineTo(sx - 15, 160 + (sx % 60 === 0 ? 25 : 0));
    ctx.lineTo(sx - 30, 140);
  }
  ctx.closePath();
  ctx.fill();

  // 5. Morning Sunbeam streaming into the room
  const beamGrad = ctx.createLinearGradient(doorX + 50, doorY + 50, w * 0.85, floorY + 160);
  beamGrad.addColorStop(0, 'rgba(255, 236, 179, 0.32)');
  beamGrad.addColorStop(0.6, 'rgba(255, 204, 128, 0.12)');
  beamGrad.addColorStop(1, 'rgba(255, 204, 128, 0)');

  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(doorX + 20, doorY);
  ctx.lineTo(doorX + doorW - 20, doorY);
  ctx.lineTo(w * 0.95, floorY + 180);
  ctx.lineTo(doorX + 80, floorY + 180);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
