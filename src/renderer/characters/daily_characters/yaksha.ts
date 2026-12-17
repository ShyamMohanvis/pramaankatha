/**
 * yaksha.ts - Code-rendered celestial deity (Dharmaraja Yaksha) and resting Pandavas
 * 100% Canvas2D procedural vector illustration. Zero bitmaps. Zero external assets.
 * Implements authoritative classical Indian iconography.
 */

import { GOLD_METALLIC } from '../../illustration/materials';
import { drawTaperedStroke } from '../../illustration/paths';

export interface YakshaParams {
  x: number;
  y: number;
  scale?: number;
  glowProgress?: number;
  pulseTime?: number;
}

/**
 * Renders the imposing celestial Yaksha (Lord Dharma in divine form)
 * Towering, majestic crowned deity floating with luminous cosmic aura.
 */
export function drawYaksha(ctx: CanvasRenderingContext2D, params: YakshaParams): void {
  const {
    x,
    y,
    scale = 1.0,
    glowProgress = 1.0,
    pulseTime = 0.0,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const pulse = Math.sin(pulseTime * 2.2) * 0.12 + 0.88;
  const breath = Math.sin(pulseTime * 2.0) * 4;

  // 1. Grand Celestial Halo & Radiant Light Rays
  const auraGrad = ctx.createRadialGradient(0, -220, 40, 0, -220, 360 * pulse);
  auraGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
  auraGrad.addColorStop(0.2, `rgba(163, 228, 215, ${0.75 * glowProgress})`);
  auraGrad.addColorStop(0.5, `rgba(46, 204, 113, ${0.35 * glowProgress})`);
  auraGrad.addColorStop(0.8, `rgba(22, 160, 133, ${0.15 * glowProgress})`);
  auraGrad.addColorStop(1.0, 'rgba(10, 40, 35, 0.0)');

  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, -220, 360 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Celestial golden rays
  ctx.save();
  ctx.globalAlpha = 0.35 * glowProgress;
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 1.5;
  for (let r = 0; r < 16; r++) {
    const angle = (r / 16) * Math.PI * 2 + pulseTime * 0.2;
    const innerR = 120 * pulse;
    const outerR = (240 + (r % 3) * 40) * pulse;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * innerR, -220 + Math.sin(angle) * innerR);
    ctx.lineTo(Math.cos(angle) * outerR, -220 + Math.sin(angle) * outerR);
    ctx.stroke();
  }
  ctx.restore();

  // Floating ethereal lower body (cloud-like divine mist flowing downward)
  const mistGrad = ctx.createLinearGradient(0, -90, 0, 80);
  mistGrad.addColorStop(0.0, 'rgba(163, 228, 215, 0.75)');
  mistGrad.addColorStop(0.5, 'rgba(46, 204, 113, 0.45)');
  mistGrad.addColorStop(1.0, 'rgba(22, 160, 133, 0.0)');

  ctx.beginPath();
  ctx.moveTo(-50, -80);
  ctx.bezierCurveTo(-70, -20, -40, 40, 0, 80 + Math.sin(pulseTime * 3) * 10);
  ctx.bezierCurveTo(40, 40, 70, -20, 50, -80);
  ctx.closePath();
  ctx.fillStyle = mistGrad;
  ctx.fill();

  // 2. Muscular Divine Celestial Torso
  const torsoW = 58;
  const chestGrad = ctx.createLinearGradient(0, -260, 0, -80);
  chestGrad.addColorStop(0.0, '#E8F8F5');
  chestGrad.addColorStop(0.4, '#A3E4D7');
  chestGrad.addColorStop(0.8, '#48C9B0');
  chestGrad.addColorStop(1.0, '#16A085');

  ctx.beginPath();
  ctx.moveTo(0, -240 + breath);
  ctx.bezierCurveTo(-torsoW * 0.7, -248 + breath, -torsoW, -235 + breath, -torsoW - 6, -210 + breath);
  ctx.bezierCurveTo(-torsoW - 8, -165 + breath, -torsoW * 0.8, -125 + breath, -38, -90 + breath);
  ctx.bezierCurveTo(-20, -78 + breath, 20, -78 + breath, 38, -90 + breath);
  ctx.bezierCurveTo(torsoW * 0.8, -125 + breath, torsoW + 8, -165 + breath, torsoW + 6, -210 + breath);
  ctx.bezierCurveTo(torsoW, -235 + breath, torsoW * 0.7, -248 + breath, 0, -240 + breath);
  ctx.closePath();
  ctx.fillStyle = chestGrad;
  ctx.fill();
  ctx.strokeStyle = '#0E6251';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Golden Celestial Breastplate Armor (Kavacha)
  const kavachaGrad = ctx.createLinearGradient(-torsoW, -230, torsoW, -140);
  kavachaGrad.addColorStop(0.0, '#F9E79F');
  kavachaGrad.addColorStop(0.5, '#F1C40F');
  kavachaGrad.addColorStop(1.0, '#B7950B');

  ctx.beginPath();
  ctx.moveTo(0, -235 + breath);
  ctx.quadraticCurveTo(-35, -230 + breath, -42, -180 + breath);
  ctx.quadraticCurveTo(-20, -140 + breath, 0, -135 + breath);
  ctx.quadraticCurveTo(20, -140 + breath, 42, -180 + breath);
  ctx.quadraticCurveTo(35, -230 + breath, 0, -235 + breath);
  ctx.closePath();
  ctx.fillStyle = kavachaGrad;
  ctx.fill();
  ctx.strokeStyle = '#7D6608';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Ruby in breastplate center
  ctx.beginPath();
  ctx.arc(0, -185 + breath, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#C0392B';
  ctx.fill();
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 3. Imposing Divine Arms
  // Left arm resting regally on celestial hip / sash
  ctx.beginPath();
  ctx.moveTo(-torsoW + 4, -220 + breath);
  ctx.bezierCurveTo(-torsoW - 25, -190 + breath, -torsoW - 30, -140 + breath, -torsoW - 14, -100 + breath);
  ctx.bezierCurveTo(-torsoW - 5, -85 + breath, -38, -95 + breath, -34, -105 + breath);
  ctx.strokeStyle = '#A3E4D7';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#0E6251';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Right arm raised in authoritative divine inquest mudra (pointing finger of cosmic truth)
  ctx.save();
  ctx.translate(torsoW - 4, -220 + breath);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(28, -25, 45, -60, 52, -105);
  ctx.strokeStyle = '#A3E4D7';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#0E6251';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Golden Keyura (Armlet) on raised arm
  ctx.beginPath();
  ctx.rect(14, -38, 16, 12);
  ctx.fillStyle = '#F1C40F';
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Raised divine hand with extended index finger
  ctx.translate(52, -105);
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 12, 0.2, 0, Math.PI * 2);
  ctx.fillStyle = '#E8F8F5';
  ctx.fill();
  // Pointing index finger
  ctx.beginPath();
  ctx.moveTo(2, -6);
  ctx.lineTo(8, -24);
  ctx.lineTo(13, -22);
  ctx.lineTo(6, -4);
  ctx.closePath();
  ctx.fillStyle = '#E8F8F5';
  ctx.fill();
  ctx.strokeStyle = '#0E6251';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Cosmic spark at fingertip
  const sparkPulse = Math.sin(pulseTime * 5.0) * 0.3 + 0.7;
  ctx.beginPath();
  ctx.arc(10, -25, 6 * sparkPulse, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 200, 0.9)';
  ctx.fill();
  ctx.restore();

  // 4. Divine Neck & Head
  const headCenterY = -285 + breath;
  ctx.save();
  ctx.translate(0, headCenterY);

  // Smooth neck connecting into collar
  const neckGrad = ctx.createLinearGradient(-16, 10, 16, 45);
  neckGrad.addColorStop(0, '#E8F8F5');
  neckGrad.addColorStop(1, '#A3E4D7');
  ctx.beginPath();
  ctx.moveTo(-16, 10);
  ctx.lineTo(-20, 45);
  ctx.lineTo(20, 45);
  ctx.lineTo(16, 10);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Golden jeweled collar (Kantha)
  ctx.beginPath();
  ctx.arc(0, 42, 28, Math.PI, 0);
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Celestial Head & Jaw Contour
  const faceGrad = ctx.createRadialGradient(0, -6, 10, 0, 0, 42);
  faceGrad.addColorStop(0.0, '#FFFFFF');
  faceGrad.addColorStop(0.4, '#E8F8F5');
  faceGrad.addColorStop(0.8, '#A3E4D7');
  faceGrad.addColorStop(1.0, '#76D7C4');

  const headW = 34;
  ctx.beginPath();
  ctx.moveTo(-headW * 0.75, -24);
  ctx.bezierCurveTo(-headW * 0.4, -32, headW * 0.4, -32, headW * 0.75, -24);
  ctx.bezierCurveTo(headW + 4, -4, headW + 2, 14, headW * 0.82, 22);
  ctx.bezierCurveTo(headW * 0.6, 36, 16, 44, 0, 44);
  ctx.bezierCurveTo(-16, 44, -headW * 0.6, 36, -headW * 0.82, 22);
  ctx.bezierCurveTo(-headW - 2, 14, -headW - 4, -4, -headW * 0.75, -24);
  ctx.closePath();
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = '#0E6251';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Piercing Divine Lotus Eyes (Kamal Nayan)
  const drawYakshaEye = (ex: number, isRight: boolean) => {
    ctx.save();
    ctx.translate(ex, -2);
    if (!isRight) ctx.scale(-1, 1);

    const ew = 8.5;
    const eh = 4.4;

    // Sclera (Celestial soft ivory)
    ctx.beginPath();
    ctx.moveTo(-ew, 0);
    ctx.bezierCurveTo(-ew * 0.4, -eh * 1.3, ew * 0.4, -eh * 1.3, ew, 0);
    ctx.bezierCurveTo(ew * 0.5, eh * 0.8, -ew * 0.5, eh * 0.8, -ew, 0);
    ctx.closePath();
    ctx.fillStyle = '#F4FBF9';
    ctx.fill();

    // Sclera upper shadow
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.rect(-ew - 1, -eh * 1.5, (ew + 2) * 2, eh * 0.9);
    ctx.fillStyle = 'rgba(14, 98, 81, 0.22)';
    ctx.fill();

    // Luminous emerald/cyan divine iris
    const irisR = 3.8;
    const irisGrad = ctx.createRadialGradient(0, 0, 0.5, 0, 0, irisR);
    irisGrad.addColorStop(0.0, '#A3E4D7');
    irisGrad.addColorStop(0.5, '#16A085');
    irisGrad.addColorStop(1.0, '#0E6251');
    ctx.beginPath();
    ctx.arc(0, 0, irisR, 0, Math.PI * 2);
    ctx.fillStyle = irisGrad;
    ctx.fill();

    // Pupil with bright specular spark
    ctx.beginPath();
    ctx.arc(0, 0, 1.6, 0, Math.PI * 2);
    ctx.fillStyle = '#0B5345';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-0.8, -0.8, 0.9, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    // Eyelash line & wing
    ctx.beginPath();
    ctx.moveTo(-ew, 0);
    ctx.bezierCurveTo(-ew * 0.4, -eh * 1.3, ew * 0.4, -eh * 1.3, ew, 0);
    ctx.bezierCurveTo(ew + 1.5, -0.8, ew + 2.5, -1.5, ew + 3.2, -2.0);
    ctx.strokeStyle = '#0E6251';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.restore();
  };

  drawYakshaEye(-13, false);
  drawYakshaEye(13, true);

  // Arched Celestial Eyebrows
  drawTaperedStroke(ctx, { x: -22, y: -9 }, { x: -14, y: -14 }, { x: -6, y: -11 }, { x: -2, y: -8 }, 1.0, 2.4, '#0E6251');
  drawTaperedStroke(ctx, { x: 2, y: -8 }, { x: 6, y: -11 }, { x: 14, y: -14 }, { x: 22, y: -9 }, 2.4, 1.0, '#0E6251');

  // Divine Golden Tilak (Urdhva Pundra) on forehead
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(-4, -14);
  ctx.lineTo(4, -14);
  ctx.closePath();
  ctx.fillStyle = '#F1C40F';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -12, 2.0, 0, Math.PI * 2);
  ctx.fillStyle = '#E74C3C';
  ctx.fill();

  // Sculpted Divine Nose
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(0, 12);
  ctx.lineTo(4, 14);
  ctx.lineTo(-4, 14);
  ctx.strokeStyle = '#117A65';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Calm, Authoritative Celestial Lips
  ctx.beginPath();
  ctx.moveTo(-9, 24);
  ctx.bezierCurveTo(-4, 23, 4, 23, 9, 24);
  ctx.bezierCurveTo(5, 29, -5, 29, -9, 24);
  ctx.closePath();
  ctx.fillStyle = '#E59866';
  ctx.fill();
  ctx.strokeStyle = '#935116';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 5. Majestic Golden Crown (Kirita-Mukuta)
  const crownGrad = ctx.createLinearGradient(-35, -90, 35, -20);
  crownGrad.addColorStop(0.0, '#FCF3CF');
  crownGrad.addColorStop(0.3, '#F4D03F');
  crownGrad.addColorStop(0.7, '#D4AC0D');
  crownGrad.addColorStop(1.0, '#9A7D0A');

  ctx.beginPath();
  ctx.moveTo(-headW * 0.9, -22);
  ctx.lineTo(-headW * 0.95, -45);
  ctx.lineTo(-headW * 0.5, -55);
  ctx.lineTo(0, -88); // Towering central spire
  ctx.lineTo(headW * 0.5, -55);
  ctx.lineTo(headW * 0.95, -45);
  ctx.lineTo(headW * 0.9, -22);
  ctx.closePath();
  ctx.fillStyle = crownGrad;
  ctx.fill();
  ctx.strokeStyle = '#7D6608';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Crown jewels
  ctx.beginPath();
  ctx.arc(0, -52, 5.0, 0, Math.PI * 2);
  ctx.fillStyle = '#2ECC71'; // Glowing Emerald
  ctx.fill();
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(-16, -42, 3.5, 0, Math.PI * 2);
  ctx.arc(16, -42, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#E74C3C'; // Rubies
  ctx.fill();

  // Golden Makara Kundalas (Earrings)
  const drawYakshaEarring = (earX: number) => {
    ctx.beginPath();
    ctx.arc(earX, 12, 6.0, 0, Math.PI * 2);
    ctx.strokeStyle = '#F1C40F';
    ctx.lineWidth = 2.0;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(earX, 18, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#2ECC71';
    ctx.fill();
  };
  drawYakshaEarring(-headW - 2);
  drawYakshaEarring(headW + 2);

  ctx.restore(); // Head
  ctx.restore(); // Yaksha
}

/**
 * Renders the unconscious brothers resting peacefully on the mossy lakeside
 * Enhanced with detailed classical anatomy and princely drapery.
 */
export function drawRestingBrothers(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  ctx.translate(x, y);

  // Soft mossy riverbank ground shadow
  ctx.fillStyle = 'rgba(10, 25, 15, 0.55)';
  ctx.beginPath();
  ctx.ellipse(90, 4, 150, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Mighty Bhima (resting peacefully under shade in background)
  ctx.save();
  ctx.translate(-40, -32);
  const bhimaGrad = ctx.createLinearGradient(0, -40, 160, 0);
  bhimaGrad.addColorStop(0.0, '#784212');
  bhimaGrad.addColorStop(1.0, '#3E1F07');
  ctx.fillStyle = bhimaGrad;
  ctx.beginPath();
  ctx.ellipse(90, -15, 80, 28, 0.04, 0, Math.PI * 2);
  ctx.fill();
  // Golden Mace lying on moss
  ctx.fillStyle = '#F39C12';
  ctx.fillRect(10, 5, 110, 10);
  ctx.beginPath();
  ctx.arc(125, 10, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Sahadeva (younger twin resting in mid-ground)
  ctx.save();
  ctx.translate(40, -20);
  const bgBodyGrad = ctx.createLinearGradient(0, -25, 120, 0);
  bgBodyGrad.addColorStop(0.0, '#9C640C');
  bgBodyGrad.addColorStop(1.0, '#4A2810');
  ctx.fillStyle = bgBodyGrad;
  ctx.beginPath();
  ctx.ellipse(60, -12, 58, 20, 0.04, 0, Math.PI * 2);
  ctx.fill();

  // Sahadeva head & profile
  ctx.fillStyle = '#E59866';
  ctx.beginPath();
  ctx.ellipse(14, -20, 16, 13, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3. Prince Nakula (foreground twin, noble prince in peaceful slumber)
  const bodyGrad = ctx.createLinearGradient(0, -35, 180, 0);
  bodyGrad.addColorStop(0.0, '#E59866');
  bodyGrad.addColorStop(0.5, '#C0392B');
  bodyGrad.addColorStop(1.0, '#641E16');

  // Torso and shoulder curvature
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(80, -22, 74, 24, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Pleated Gold Silk Dhoti with rich folds
  const dhotiGrad = ctx.createLinearGradient(60, -20, 160, 0);
  dhotiGrad.addColorStop(0.0, '#F7DC6F');
  dhotiGrad.addColorStop(0.5, '#D4AC0D');
  dhotiGrad.addColorStop(1.0, '#7D6608');
  ctx.fillStyle = dhotiGrad;
  ctx.beginPath();
  ctx.ellipse(120, -18, 54, 22, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Dhoti fold strokes
  ctx.strokeStyle = 'rgba(125, 102, 8, 0.8)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(85, -26);
  ctx.quadraticCurveTo(120, -12, 155, -22);
  ctx.moveTo(95, -18);
  ctx.quadraticCurveTo(128, -6, 160, -14);
  ctx.stroke();

  // Royal Golden Armlet (Keyura)
  ctx.fillStyle = '#F1C40F';
  ctx.beginPath();
  ctx.rect(52, -28, 14, 16);
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Handsome Prince Head resting on moss
  const faceGrad = ctx.createLinearGradient(0, -38, 38, -15);
  faceGrad.addColorStop(0.0, '#FAD7A0');
  faceGrad.addColorStop(0.6, '#F0B27A');
  faceGrad.addColorStop(1.0, '#BA4A00');
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.ellipse(22, -30, 22, 17, -0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6E2C00';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Serene closed eyelid with fine lashes
  ctx.strokeStyle = '#4A1C08';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.arc(22, -30, 8, 0.15, Math.PI - 0.15);
  ctx.stroke();

  // Arched eyebrow
  ctx.strokeStyle = '#270F02';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(22, -37, 10, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Royal Prince Diadem / Headband
  ctx.beginPath();
  ctx.arc(15, -34, 18, Math.PI * 0.7, Math.PI * 1.4);
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Fine dark hair curls resting on moss
  ctx.fillStyle = '#17202A';
  ctx.beginPath();
  ctx.arc(12, -40, 14, 0.4, Math.PI * 1.6);
  ctx.fill();

  ctx.restore();
}
