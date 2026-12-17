/**
 * kaal_bhairav_env.ts - High-Craft Procedural Canvas 2D Environments for Reel 12: Kaal Bhairav Avatara
 * 100% deterministic TypeScript vector code. Zero bitmaps, zero external assets.
 */

import { GOLD_METALLIC, createGoldGradient } from '../../illustration/materials';

export interface MeruEnvParams {
  width: number;
  height: number;
  timeSeed?: number;
  tension?: number;
  parallaxX?: number;
}

export interface PranavaEnvParams {
  width: number;
  height: number;
  timeSeed?: number;
  omPulse?: number;
  testimonyProgress?: number;
}

export interface BhruPortalEnvParams {
  width: number;
  height: number;
  timeSeed?: number;
  emergeProgress?: number;
  strikeFlash?: number;
}

export interface TrilokaEnvParams {
  width: number;
  height: number;
  timeSeed?: number;
  scrollOffset?: number;
}

export interface KashiEnvParams {
  width: number;
  height: number;
  timeSeed?: number;
  liberationProgress?: number;
  showThresholdGate?: boolean;
  showHangingBells?: boolean;
}

function drawDeterministicStarfield(
  ctx: CanvasRenderingContext2D,
  width: number,
  maxY: number,
  count: number,
  timeSeed: number,
  tint: string = '#EAF4FF',
  driftX: number = 0
): void {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const seed = (i * 193.7 + 31.3) % 1000;
    const x = (seed * 1.13 + driftX + timeSeed * 2.2) % width;
    const y = (seed * 1.71) % maxY;
    const r = 0.7 + (seed % 5) * 0.45;
    const twinkle = 0.25 + 0.75 * Math.abs(Math.sin(timeSeed * 1.9 + i * 1.3));
    ctx.globalAlpha = twinkle;
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.arc(x < 0 ? x + width : x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawDriftingMistBank(
  ctx: CanvasRenderingContext2D,
  width: number,
  baseY: number,
  timeSeed: number,
  color: string,
  layers: number = 3
): void {
  ctx.save();
  for (let i = 0; i < layers; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const xCenter = ((width * 0.5 + dir * timeSeed * (18 + i * 11) + i * 260) % (width + 420)) - 210;
    const w = 360 + i * 95;
    const h = 42 + i * 16;
    const y = baseY + i * 22;
    const g = ctx.createRadialGradient(xCenter, y, 8, xCenter, y, w * 0.55);
    g.addColorStop(0.0, color);
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(xCenter, y, w * 0.65, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draws a stepped Yajna Havan Kund with blazing multi-tongue flames & rising incense smoke.
 */
export function drawSacredYajnaKund(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  timeSeed: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Ambient fire light glow on surrounding terrace
  const fireGlow = ctx.createRadialGradient(0, -45, 6, 0, -45, 130);
  fireGlow.addColorStop(0.0, 'rgba(253, 224, 71, 0.45)');
  fireGlow.addColorStop(0.5, 'rgba(249, 115, 22, 0.22)');
  fireGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = fireGlow;
  ctx.beginPath();
  ctx.arc(0, -45, 130, 0, Math.PI * 2);
  ctx.fill();

  // Rising translucent curling sacred smoke
  ctx.save();
  for (let s = 0; s < 3; s++) {
    const phase = (timeSeed * 0.7 + s * 0.33) % 1;
    const alpha = Math.sin(phase * Math.PI) * 0.28;
    const sway = Math.sin(timeSeed * 3.1 + s * 2) * 18;
    ctx.strokeStyle = `rgba(226, 232, 240, ${alpha})`;
    ctx.lineWidth = 7 - s * 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo((s - 1) * 12, -55);
    ctx.bezierCurveTo(
      -18 + sway,
      -95 - phase * 40,
      20 - sway,
      -140 - phase * 65,
      sway * 0.6,
      -190 - phase * 70
    );
    ctx.stroke();
  }
  ctx.restore();

  // Multi-tongue animated Agni flames
  const flick1 = Math.sin(timeSeed * 11) * 8;
  const flick2 = Math.cos(timeSeed * 14) * 6;
  const flameG = ctx.createLinearGradient(0, -110, 0, -25);
  flameG.addColorStop(0.0, '#FEF08A');
  flameG.addColorStop(0.45, '#F97316');
  flameG.addColorStop(1.0, '#B91C1C');
  ctx.fillStyle = flameG;
  ctx.beginPath();
  ctx.moveTo(-36, -24);
  ctx.bezierCurveTo(-38, -62, -16 + flick2, -88, flick1, -116 - Math.abs(flick2));
  ctx.bezierCurveTo(18 + flick1, -85, 38, -60, 36, -24);
  ctx.closePath();
  ctx.fill();

  // Inner pale gold core tongue
  ctx.fillStyle = '#FFFBEB';
  ctx.beginPath();
  ctx.moveTo(-16, -24);
  ctx.bezierCurveTo(-14, -52, -4 + flick1 * 0.5, -72, flick2 * 0.4, -84);
  ctx.bezierCurveTo(8, -70, 14, -50, 16, -24);
  ctx.closePath();
  ctx.fill();

  // 3 stepped terracotta & gold brick altar tiers
  const tiers = [
    { w: 120, h: 16, yOff: -12, col: '#5C220F' },
    { w: 98, h: 14, yOff: -24, col: '#7C2D12' },
    { w: 78, h: 12, yOff: -34, col: '#9A3412' },
  ];
  for (const t of tiers) {
    ctx.fillStyle = t.col;
    ctx.strokeStyle = '#F5C451';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(-t.w * 0.5, t.yOff, t.w, t.h, 3);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Renders the luminous golden cosmic summit of Mount Meru for Shots 01 & 02.
 */
export function drawMountMeruSummit(ctx: CanvasRenderingContext2D, params: MeruEnvParams): void {
  const { width, height, timeSeed = 0, tension = 0.25, parallaxX = 0 } = params;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.68);
  skyGrad.addColorStop(0.0, '#030611');
  skyGrad.addColorStop(0.36, tension > 0.5 ? '#20102D' : '#0B1938');
  skyGrad.addColorStop(0.75, tension > 0.5 ? '#4C1B33' : '#1E3561');
  skyGrad.addColorStop(1.0, '#8A5224');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  drawDeterministicStarfield(ctx, width, height * 0.55, 58, timeSeed, '#EAF4FF', parallaxX * 0.2);

  // Subtle aurora corona behind Mount Meru
  ctx.save();
  const haloCX = width * 0.5 + parallaxX * 0.35;
  const haloCY = height * 0.35;
  const nebulaGrad = ctx.createRadialGradient(haloCX, haloCY, 24, haloCX, haloCY, 490);
  nebulaGrad.addColorStop(0.0, `rgba(255, 224, 128, ${0.24 + tension * 0.14})`);
  nebulaGrad.addColorStop(0.45, `rgba(216, 140, 40, ${0.15})`);
  nebulaGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = nebulaGrad;
  ctx.beginPath();
  ctx.arc(haloCX, haloCY, 490, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Midground faceted Golden Meru peaks with parallax depth
  ctx.save();
  ctx.translate(parallaxX * 0.5, 0);
  const horizonY = height * 0.62;
  ctx.fillStyle = '#18110C';
  ctx.beginPath();
  ctx.moveTo(-40, horizonY + 80);
  ctx.lineTo(width * 0.16, horizonY - 52);
  ctx.lineTo(width * 0.33, horizonY + 8);
  ctx.lineTo(width * 0.5, horizonY - 135);
  ctx.lineTo(width * 0.68, horizonY + 12);
  ctx.lineTo(width * 0.86, horizonY - 46);
  ctx.lineTo(width + 40, horizonY + 75);
  ctx.lineTo(width + 40, height);
  ctx.lineTo(-40, height);
  ctx.closePath();
  ctx.fill();

  // Sun-struck golden slope facet + specular crest line
  const meruGold = createGoldGradient(ctx, width * 0.3, horizonY - 135, width * 0.72, horizonY + 140);
  ctx.fillStyle = meruGold;
  ctx.beginPath();
  ctx.moveTo(width * 0.5, horizonY - 135);
  ctx.lineTo(width * 0.68, horizonY + 12);
  ctx.lineTo(width * 0.5, horizonY + 110);
  ctx.lineTo(width * 0.33, horizonY + 8);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(254, 240, 138, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width * 0.5, horizonY - 135);
  ctx.lineTo(width * 0.5, horizonY + 110);
  ctx.stroke();
  ctx.restore();

  drawDriftingMistBank(ctx, width, horizonY + 18, timeSeed, 'rgba(255, 224, 156, 0.14)', 3);

  // Carved sandstone & gold Meru Sabha Terrace
  const terraceY = height * 0.67;
  const terraceGrad = ctx.createLinearGradient(0, terraceY, 0, height);
  terraceGrad.addColorStop(0.0, '#4E3418');
  terraceGrad.addColorStop(0.22, '#2D1D0D');
  terraceGrad.addColorStop(0.62, '#140C07');
  terraceGrad.addColorStop(1.0, '#070403');
  ctx.fillStyle = terraceGrad;
  ctx.fillRect(0, terraceY, width, height - terraceY);

  // Ornamental lotus-arch terrace frieze trim
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.fillRect(0, terraceY, width, 6);
  ctx.fillStyle = GOLD_METALLIC.brightSpecular;
  ctx.fillRect(0, terraceY + 1, width, 2);

  ctx.strokeStyle = 'rgba(245, 196, 81, 0.25)';
  ctx.lineWidth = 1.4;
  for (let gx = 40; gx < width; gx += 68) {
    ctx.beginPath();
    ctx.arc(gx, terraceY + 18, 12, Math.PI, 0);
    ctx.stroke();
  }
}

/**
 * Renders the infinite Pranava Jyoti Pillar & 4 illuminated Vedas orbiting in cosmic testimony (Shot 03).
 */
export function drawPranavaJyotiPillar(ctx: CanvasRenderingContext2D, params: PranavaEnvParams): void {
  const { width, height, timeSeed = 0, omPulse = 0.5, testimonyProgress = 0.5 } = params;

  const bg = ctx.createRadialGradient(width * 0.34, height * 0.42, 40, width * 0.5, height * 0.5, height * 0.78);
  bg.addColorStop(0.0, '#16466E');
  bg.addColorStop(0.35, '#0B1D36');
  bg.addColorStop(0.76, '#050A18');
  bg.addColorStop(1.0, '#02040A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  drawDeterministicStarfield(ctx, width, height * 0.85, 64, timeSeed, '#CBE8FF');

  const pillarX = width * 0.33;
  const omY = height * 0.40;
  const pulseW = 52 + Math.sin(timeSeed * 3.4) * 9 + omPulse * 14;

  // Vertical luminous pillar of infinite Shiva light
  const pillarGrad = ctx.createLinearGradient(pillarX - pulseW * 2.2, 0, pillarX + pulseW * 2.2, 0);
  pillarGrad.addColorStop(0.0, 'rgba(56, 189, 248, 0)');
  pillarGrad.addColorStop(0.30, 'rgba(56, 189, 248, 0.30)');
  pillarGrad.addColorStop(0.46, 'rgba(224, 242, 254, 0.88)');
  pillarGrad.addColorStop(0.5, 'rgba(255, 252, 232, 0.99)');
  pillarGrad.addColorStop(0.54, 'rgba(224, 242, 254, 0.88)');
  pillarGrad.addColorStop(0.70, 'rgba(56, 189, 248, 0.30)');
  pillarGrad.addColorStop(1.0, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = pillarGrad;
  ctx.fillRect(pillarX - pulseW * 2.2, 140, pulseW * 4.4, height - 300);

  // Ascending luminous energy rings surging along the infinite pillar
  ctx.save();
  for (let r = 0; r < 5; r++) {
    const phase = (timeSeed * 0.48 + r * 0.2) % 1;
    const ry = height * 0.82 - phase * (height * 0.65);
    const rx = 44 + Math.sin(phase * Math.PI) * 28;
    const alpha = Math.sin(phase * Math.PI) * 0.65;
    ctx.strokeStyle = `rgba(254, 240, 138, ${alpha})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(pillarX, ry, rx, rx * 0.26, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Golden Testimony Rays projecting from Pranava Om toward proud Brahma
  ctx.save();
  const rayAlpha = 0.22 + Math.sin(testimonyProgress * Math.PI) * 0.28;
  const rayG = ctx.createLinearGradient(pillarX + 35, omY, width * 0.66, height * 0.47);
  rayG.addColorStop(0.0, `rgba(254, 240, 138, ${rayAlpha})`);
  rayG.addColorStop(1.0, 'rgba(254, 240, 138, 0.0)');
  ctx.fillStyle = rayG;
  ctx.beginPath();
  ctx.moveTo(pillarX + 25, omY - 30);
  ctx.lineTo(width * 0.66, height * 0.41);
  ctx.lineTo(width * 0.66, height * 0.56);
  ctx.lineTo(pillarX + 25, omY + 30);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Rotating sacred cosmic Yantra rings around Om
  ctx.save();
  ctx.translate(pillarX, omY);
  for (let r = 0; r < 3; r++) {
    ctx.save();
    ctx.rotate(timeSeed * (r % 2 === 0 ? 0.38 : -0.28) + r);
    ctx.strokeStyle = r === 1 ? 'rgba(248, 216, 107, 0.72)' : 'rgba(125, 211, 252, 0.52)';
    ctx.lineWidth = r === 0 ? 2.6 : 1.6;
    ctx.setLineDash([18, 9]);
    ctx.beginPath();
    ctx.arc(0, 0, 108 + r * 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Glowing Devanagari Om
  ctx.shadowColor = '#7DD3FC';
  ctx.shadowBlur = 32;
  ctx.fillStyle = '#FFF9DB';
  ctx.font = '700 118px "Nirmala UI", "Georgia", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ॐ', 0, 4);
  ctx.restore();

  // Four illuminated palm-leaf Vedic scrolls orbiting with depth perspective
  const vedasLabels = ['ऋग्', 'यजु', 'साम', 'अथर्व'];
  for (let v = 0; v < 4; v++) {
    const a = (v * Math.PI) / 2 + timeSeed * 0.55;
    const vx = pillarX + Math.cos(a) * 195;
    const vy = omY + Math.sin(a) * 110;
    const depthScale = 0.85 + Math.sin(a) * 0.16;

    ctx.save();
    ctx.translate(vx, vy);
    ctx.scale(depthScale, depthScale);
    ctx.rotate(Math.sin(timeSeed * 1.4 + v) * 0.08);
    ctx.shadowColor = 'rgba(251, 191, 36, 0.55)';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#F5C451';
    ctx.strokeStyle = '#6E3F07';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-34, -13, 68, 26, 5);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#451A03';
    ctx.font = '700 13px "Nirmala UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(vedasLabels[v], 0, 1);
    ctx.restore();
  }
}

/**
 * Renders Shiva's Cosmic Third-Eye (Bhru-Madhya) Eruption Portal & Lightning for Shot 04.
 */
export function drawBhruMadhyaPortal(ctx: CanvasRenderingContext2D, params: BhruPortalEnvParams): void {
  const { width, height, timeSeed = 0, emergeProgress = 0.5, strikeFlash = 0 } = params;

  const bg = ctx.createRadialGradient(width * 0.64, height * 0.44, 30, width * 0.5, height * 0.5, height * 0.78);
  bg.addColorStop(0.0, strikeFlash > 0.2 ? '#0EA5E9' : '#0C4A6E');
  bg.addColorStop(0.32, '#1E1B4B');
  bg.addColorStop(0.68, '#2D0A1B');
  bg.addColorStop(1.0, '#04050B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  drawDeterministicStarfield(ctx, width, height * 0.7, 50, timeSeed, '#BAE6FD');

  // Vertical Shiva Third-Eye Bhru-Madhya Portal Aperture behind Bhairava
  const px = width * 0.65;
  const py = height * 0.48;
  const openR = 135 + emergeProgress * 95;

  ctx.save();
  const portalGlow = ctx.createRadialGradient(px, py, 16, px, py, openR * 1.35);
  portalGlow.addColorStop(0.0, 'rgba(224, 242, 254, 0.92)');
  portalGlow.addColorStop(0.35, 'rgba(56, 189, 248, 0.52)');
  portalGlow.addColorStop(0.75, 'rgba(139, 92, 246, 0.22)');
  portalGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = portalGlow;
  ctx.beginPath();
  ctx.ellipse(px, py, openR * 0.78, openR * 1.45, 0, 0, Math.PI * 2);
  ctx.fill();

  // Concentric fiery energy mandala rings rotating around portal
  ctx.translate(px, py);
  for (let r = 0; r < 3; r++) {
    ctx.save();
    ctx.rotate(timeSeed * (r % 2 === 0 ? 1.1 : -0.9) + r);
    ctx.strokeStyle = r === 0 ? 'rgba(224, 242, 254, 0.75)' : 'rgba(249, 115, 22, 0.48)';
    ctx.lineWidth = 2.5 - r * 0.5;
    ctx.setLineDash([24, 14]);
    ctx.beginPath();
    ctx.ellipse(0, 0, (110 + r * 42) * (0.7 + emergeProgress * 0.35), (170 + r * 55) * (0.7 + emergeProgress * 0.35), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Deterministic cosmic lightning filaments radiating from emergence
  ctx.strokeStyle = `rgba(224, 242, 254, ${0.42 + strikeFlash * 0.5})`;
  ctx.lineWidth = 2.6;
  for (let b = 0; b < 5; b++) {
    const baseAngle = -2.2 + b * 0.9 + Math.sin(timeSeed * 9 + b) * 0.08;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    let lx = 0;
    let ly = 0;
    for (let seg = 1; seg <= 4; seg++) {
      const dist = seg * 68;
      const jitter = Math.sin(timeSeed * 25 + b * 7 + seg * 3.1) * 26;
      lx = Math.cos(baseAngle) * dist + jitter;
      ly = Math.sin(baseAngle) * dist + jitter * 0.6;
      ctx.lineTo(lx, ly);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Impact flash shockwave overlay when 5th crown is severed
  if (strikeFlash > 0.05) {
    ctx.save();
    ctx.strokeStyle = `rgba(224, 242, 254, ${strikeFlash * 0.85})`;
    ctx.lineWidth = 6 * strikeFlash;
    ctx.beginPath();
    ctx.arc(width * 0.27, height * 0.43, 60 + (1 - strikeFlash) * 280, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

/**
 * Renders turbulent twilight ridges across the Three Worlds (Triloka) with multi-plane parallax (Shot 05).
 */
export function drawTrilokaJourneySky(ctx: CanvasRenderingContext2D, params: TrilokaEnvParams): void {
  const { width, height, timeSeed = 0, scrollOffset = 0 } = params;

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0.0, '#07040B');
  sky.addColorStop(0.32, '#240C1A');
  sky.addColorStop(0.62, '#4A1622');
  sky.addColorStop(0.84, '#1B1118');
  sky.addColorStop(1.0, '#090609');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  drawDeterministicStarfield(ctx, width, height * 0.45, 44, timeSeed, '#FECDD3', -scrollOffset * 12);

  // Blood-moon twilight glow
  const moonGrad = ctx.createRadialGradient(width * 0.72, height * 0.26, 18, width * 0.72, height * 0.26, 230);
  moonGrad.addColorStop(0.0, 'rgba(254, 202, 202, 0.36)');
  moonGrad.addColorStop(0.45, 'rgba(185, 28, 28, 0.22)');
  moonGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = moonGrad;
  ctx.beginPath();
  ctx.arc(width * 0.72, height * 0.26, 230, 0, Math.PI * 2);
  ctx.fill();

  drawDriftingMistBank(ctx, width, height * 0.56, timeSeed * 1.4, 'rgba(244, 63, 94, 0.14)', 3);

  // Three Parallax Mountain Ridges scrolling cleanly right-to-left
  const ridgeConfigs = [
    { baseY: height * 0.53, amp: 76, speed: 32, color: '#21101C' },
    { baseY: height * 0.62, amp: 60, speed: 65, color: '#170B13' },
    { baseY: height * 0.70, amp: 42, speed: 115, color: '#0F070B' },
  ];

  for (const ridge of ridgeConfigs) {
    ctx.fillStyle = ridge.color;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + 50; x += 50) {
      const worldX = x + scrollOffset * ridge.speed;
      const y =
        ridge.baseY -
        Math.abs(Math.sin(worldX * 0.0042)) * ridge.amp -
        Math.cos(worldX * 0.011) * (ridge.amp * 0.32);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
  }

  // Cracked slate stone earth path with scrolling foreground pebbles
  const pathTopY = height * 0.73;
  const floorGrad = ctx.createLinearGradient(0, pathTopY, 0, height);
  floorGrad.addColorStop(0.0, '#2C1A23');
  floorGrad.addColorStop(0.45, '#170E14');
  floorGrad.addColorStop(1.0, '#070406');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, pathTopY, width, height - pathTopY);

  ctx.fillStyle = 'rgba(255, 190, 170, 0.12)';
  for (let st = 0; st < 12; st++) {
    const sx = width - ((st * 130 + scrollOffset * 180) % (width + 180));
    const sy = pathTopY + 18 + (st % 4) * 32;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 22 + (st % 3) * 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHangingTempleBell(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  chainLen: number,
  swayRad: number
): void {
  ctx.save();
  ctx.translate(x, topY);
  ctx.rotate(swayRad);

  // Brass chain
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, chainLen);
  ctx.stroke();

  // Flared brass ghanta bell
  ctx.translate(0, chainLen);
  const bellG = createGoldGradient(ctx, -26, 0, 26, 48);
  ctx.fillStyle = bellG;
  ctx.strokeStyle = '#451A03';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.bezierCurveTo(-16, 18, -22, 36, -28, 44);
  ctx.lineTo(28, 44);
  ctx.bezierCurveTo(22, 36, 16, 18, 10, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bell clapper
  ctx.fillStyle = GOLD_METALLIC.richGold;
  ctx.beginPath();
  ctx.arc(Math.sin(swayRad * 3) * 4, 48, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Renders the sacred Kashi threshold barrier, Shikhara spires with Dhwaja flags,
 * stepped Ganga ghats, floating river Dipams & hanging brass temple bells (Shots 06 & 07).
 */
export function drawKashiKapalamocanaGhat(ctx: CanvasRenderingContext2D, params: KashiEnvParams): void {
  const {
    width,
    height,
    timeSeed = 0,
    liberationProgress = 0.7,
    showThresholdGate = false,
    showHangingBells = true,
  } = params;

  // 1. Night-to-golden sunrise Kashi sky
  const sky = ctx.createLinearGradient(0, 0, 0, height * 0.68);
  sky.addColorStop(0.0, '#040B1A');
  sky.addColorStop(0.35, '#0C2344');
  sky.addColorStop(0.75, liberationProgress > 0.5 ? '#285378' : '#163554');
  sky.addColorStop(1.0, '#C07222');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height * 0.68);

  drawDeterministicStarfield(ctx, width, height * 0.45, 48, timeSeed);

  // Sacred Kashi sanctum golden sunrise radiance
  const auraX = width * 0.5;
  const auraY = height * 0.51;
  const cityGlow = ctx.createRadialGradient(auraX, auraY, 36, auraX, auraY, 540);
  cityGlow.addColorStop(0.0, `rgba(255, 232, 160, ${0.35 + liberationProgress * 0.30})`);
  cityGlow.addColorStop(0.45, 'rgba(245, 158, 11, 0.22)');
  cityGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = cityGlow;
  ctx.beginPath();
  ctx.arc(auraX, auraY, 540, 0, Math.PI * 2);
  ctx.fill();

  // Silhouette Kashi Shikhara Temple Spires + fluttering saffron Dhwaja flags
  const templeBaseY = height * 0.64;
  const spires = [
    { x: 145, w: 92, h: 185, flag: false },
    { x: 300, w: 118, h: 240, flag: true },
    { x: 775, w: 125, h: 255, flag: true },
    { x: 935, w: 96, h: 192, flag: false },
  ];
  for (let idx = 0; idx < spires.length; idx++) {
    const sp = spires[idx];
    ctx.fillStyle = '#17131D';
    ctx.beginPath();
    ctx.moveTo(sp.x - sp.w * 0.5, templeBaseY);
    ctx.quadraticCurveTo(sp.x - sp.w * 0.36, templeBaseY - sp.h * 0.7, sp.x, templeBaseY - sp.h);
    ctx.quadraticCurveTo(sp.x + sp.w * 0.36, templeBaseY - sp.h * 0.7, sp.x + sp.w * 0.5, templeBaseY);
    ctx.closePath();
    ctx.fill();

    // Vertical temple rib lines for carved architectural depth
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.14)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sp.x, templeBaseY - sp.h);
    ctx.lineTo(sp.x, templeBaseY);
    ctx.stroke();

    // Kalasha spire tip
    const tipY = templeBaseY - sp.h - 6;
    ctx.fillStyle = GOLD_METALLIC.paleGold;
    ctx.beginPath();
    ctx.arc(sp.x, tipY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Fluttering Saffron Dhwaja banner
    if (sp.flag) {
      const w1 = Math.sin(timeSeed * 5.2 + idx) * 6;
      ctx.strokeStyle = GOLD_METALLIC.richGold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sp.x, tipY);
      ctx.lineTo(sp.x, tipY - 34);
      ctx.stroke();

      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(sp.x, tipY - 32);
      ctx.quadraticCurveTo(sp.x + 18, tipY - 29 + w1, sp.x + 36, tipY - 22 - w1);
      ctx.lineTo(sp.x, tipY - 14);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Sacred Golden Kashi Threshold Light Barrier (blocks Brahmahatya cleanly!)
  if (showThresholdGate) {
    const gateX = width * 0.28;
    const beamG = ctx.createLinearGradient(gateX - 45, 0, gateX + 45, 0);
    beamG.addColorStop(0.0, 'rgba(254, 240, 138, 0)');
    beamG.addColorStop(0.45, 'rgba(254, 240, 138, 0.52)');
    beamG.addColorStop(0.5, 'rgba(255, 255, 255, 0.85)');
    beamG.addColorStop(0.55, 'rgba(254, 240, 138, 0.52)');
    beamG.addColorStop(1.0, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = beamG;
    ctx.fillRect(gateX - 45, height * 0.26, 90, templeBaseY - height * 0.26);
  }

  // Stepped Kashi sandstone ghat
  const terraceGrad = ctx.createLinearGradient(0, templeBaseY, 0, height * 0.78);
  terraceGrad.addColorStop(0.0, '#543A22');
  terraceGrad.addColorStop(0.5, '#332215');
  terraceGrad.addColorStop(1.0, '#1D120C');
  ctx.fillStyle = terraceGrad;
  ctx.fillRect(0, templeBaseY, width, height * 0.14);

  // Ghat step edge highlights
  for (let st = 0; st < 3; st++) {
    const sy = templeBaseY + st * 42;
    ctx.strokeStyle = `rgba(254, 240, 138, ${0.42 + liberationProgress * 0.35 - st * 0.12})`;
    ctx.lineWidth = st === 0 ? 3.5 : 1.5;
    ctx.beginPath();
    ctx.moveTo(0, sy + 2);
    ctx.lineTo(width, sy + 2);
    ctx.stroke();
  }

  // Holy Ganga waters in foreground
  const riverY = height * 0.76;
  const riverGrad = ctx.createLinearGradient(0, riverY, 0, height);
  riverGrad.addColorStop(0.0, '#0F3F64');
  riverGrad.addColorStop(0.45, '#08253E');
  riverGrad.addColorStop(1.0, '#020B17');
  ctx.fillStyle = riverGrad;
  ctx.fillRect(0, riverY, width, height - riverY);

  // Undulating water highlights
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.32)';
  ctx.lineWidth = 2;
  for (let w = 0; w < 6; w++) {
    const wy = riverY + 22 + w * 44;
    const shift = Math.sin(timeSeed * 2.4 + w) * 20;
    ctx.beginPath();
    ctx.moveTo(60 + shift, wy);
    ctx.quadraticCurveTo(width * 0.5, wy - 10, width - 60 + shift, wy);
    ctx.stroke();
  }

  // Drifting floating Ganga Deepdan leaf lamps
  for (let d = 0; d < 4; d++) {
    const dx = ((110 + d * 280 + timeSeed * (22 + d * 4)) % (width + 80)) - 40;
    const dy = riverY + 46 + (d % 2) * 38 + Math.sin(timeSeed * 2.8 + d) * 3;
    const flk = 0.82 + Math.sin(timeSeed * 10 + d) * 0.18;

    // Shimmer reflection on water below diya
    const refl = ctx.createLinearGradient(dx, dy, dx, dy + 28);
    refl.addColorStop(0.0, 'rgba(253, 224, 71, 0.45)');
    refl.addColorStop(1.0, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = refl;
    ctx.fillRect(dx - 4, dy + 4, 8, 26);

    ctx.fillStyle = '#065F46';
    ctx.beginPath();
    ctx.ellipse(dx, dy + 2, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.moveTo(dx, dy - 12 * flk);
    ctx.quadraticCurveTo(dx + 4.5, dy - 3, dx, dy + 1);
    ctx.quadraticCurveTo(dx - 4.5, dy - 3, dx, dy - 12 * flk);
    ctx.fill();
  }

  // Glowing sacred brass diya lamps lining the ghat steps
  const lampXs = [150, 290, 790, 930];
  for (let i = 0; i < lampXs.length; i++) {
    const lx = lampXs[i];
    const ly = templeBaseY + 26;
    const flicker = 0.82 + Math.sin(timeSeed * 9.5 + i * 2) * 0.18;

    const glow = ctx.createRadialGradient(lx, ly - 10, 2, lx, ly - 10, 42 * flicker);
    glow.addColorStop(0.0, 'rgba(255, 245, 180, 0.88)');
    glow.addColorStop(0.5, 'rgba(245, 158, 11, 0.36)');
    glow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly - 10, 42 * flicker, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = GOLD_METALLIC.richGold;
    ctx.beginPath();
    ctx.moveTo(lx - 14, ly);
    ctx.lineTo(lx + 14, ly);
    ctx.lineTo(lx + 8, ly + 8);
    ctx.lineTo(lx - 8, ly + 8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.moveTo(lx, ly - 18 * flicker);
    ctx.quadraticCurveTo(lx + 6, ly - 5, lx, ly);
    ctx.quadraticCurveTo(lx - 6, ly - 5, lx, ly - 18 * flicker);
    ctx.fill();
  }

  // Foreground brass temple bells hanging symmetrically below top header band
  if (showHangingBells) {
    drawHangingTempleBell(ctx, 64, 0, 215, Math.sin(timeSeed * 2.1) * 0.06);
    drawHangingTempleBell(ctx, width - 84, 0, 185, Math.sin(timeSeed * 2.1 + 1.1) * 0.06);
  }
}
