/**
 * clothing.ts - Shri Krishna's Pitambara (Golden Silk Dhoti), crimson sash, and angavastram
 * Anatomical leg drapery, layered kaccha pleats, and rich gold zari embroidery.
 */

import {
  createGoldGradient,
  createSilkGradient,
  GOLD_METALLIC,
  SILK_CRIMSON,
  SILK_PITAMBARA,
} from '../../illustration/materials';

export interface ClothingOptions {
  weightShift?: number; // -1 to 1 hip shift (tribhanga stance)
  pan?: number;
  sashSway?: number;
}

/**
 * Renders the Golden Silk Pitambara (Dhoti) and Waist Sash
 */
export function drawPitambaraDhoti(
  ctx: CanvasRenderingContext2D,
  cx: number,
  hipY: number,
  options: ClothingOptions = {}
): void {
  const shift = options.weightShift ?? 0;
  const pan = options.pan ?? 0;
  const sway = options.sashSway ?? 0;

  ctx.save();
  ctx.translate(cx, hipY);

  const hipW = 74;
  const dhotiH = 470;

  // -------------------------------------------------------------
  // 1. Left & Right Leg Silk Drapery (Dual leg volumes)
  // -------------------------------------------------------------
  const drawLegDhoti = (isRight: boolean) => {
    ctx.save();
    const dir = isRight ? 1 : -1;
    const legShift = shift * 8;

    const legGrad = createSilkGradient(
      ctx,
      dir * 10 - legShift,
      0,
      dir * (hipW + 10) - legShift,
      dhotiH,
      SILK_PITAMBARA
    );

    ctx.beginPath();
    // Inseam start
    ctx.moveTo(0 - legShift, 30);
    // Outer hip contour
    ctx.bezierCurveTo(dir * (hipW + 8) - legShift, 50, dir * (hipW + 4) - legShift, 180, dir * (hipW - 10) - legShift, 320);
    // Ankle cuff
    ctx.bezierCurveTo(dir * (hipW - 14) - legShift, 410, dir * 48 - legShift, dhotiH - 10, dir * 34 - legShift, dhotiH);
    // Inseam ankle to crotch
    ctx.bezierCurveTo(dir * 18 - legShift, dhotiH - 12, dir * 6 - legShift, 250, 0 - legShift, 30);
    ctx.closePath();
    ctx.fillStyle = legGrad;
    ctx.fill();
    ctx.strokeStyle = '#5A3800';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Cascading diagonal silk creases along the thigh
    for (let f = 1; f <= 4; f++) {
      const fy = 60 + f * 65;
      ctx.beginPath();
      ctx.moveTo(dir * 8 - legShift, fy - 20);
      ctx.quadraticCurveTo(dir * (hipW * 0.5) - legShift, fy + 15, dir * (hipW - 8) - legShift, fy - 5);
      ctx.strokeStyle = SILK_PITAMBARA.deepOchre;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(dir * 8 - legShift, fy - 19);
      ctx.quadraticCurveTo(dir * (hipW * 0.5) - legShift, fy + 16, dir * (hipW - 8) - legShift, fy - 4);
      ctx.strokeStyle = SILK_PITAMBARA.creaseShadow;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // Gold zari border at the lower cuff
    const cuffGrad = createGoldGradient(ctx, dir * 18 - legShift, dhotiH - 14, dir * 36 - legShift, dhotiH);
    ctx.beginPath();
    ctx.moveTo(dir * 34 - legShift, dhotiH);
    ctx.lineTo(dir * 34 - legShift, dhotiH - 10);
    ctx.bezierCurveTo(dir * 26 - legShift, dhotiH - 18, dir * 20 - legShift, dhotiH - 18, dir * 16 - legShift, dhotiH - 10);
    ctx.lineTo(dir * 16 - legShift, dhotiH);
    ctx.closePath();
    ctx.fillStyle = cuffGrad;
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
  };

  drawLegDhoti(false); // Left leg
  drawLegDhoti(true);  // Right leg

  // -------------------------------------------------------------
  // 2. Central Pleated Cascade (Kaccha Folds)
  // -------------------------------------------------------------
  const pleatCount = 5;
  const pleatW = 34;
  const pleatShift = pan * 8 - shift * 10;

  for (let i = 0; i < pleatCount; i++) {
    const px = pleatShift + (i - (pleatCount - 1) * 0.5) * 8.5;
    const pyStart = 15;
    const pyEnd = dhotiH - 35 + i * 5;

    const pleatGrad = ctx.createLinearGradient(px - 12, pyStart, px + 12, pyEnd);
    pleatGrad.addColorStop(0.0, SILK_PITAMBARA.highlight);
    pleatGrad.addColorStop(0.3, SILK_PITAMBARA.brightYellow);
    pleatGrad.addColorStop(0.75, SILK_PITAMBARA.goldenAmber);
    pleatGrad.addColorStop(1.0, SILK_PITAMBARA.deepOchre);

    ctx.beginPath();
    ctx.moveTo(px - pleatW * 0.35, pyStart);
    ctx.bezierCurveTo(px - pleatW * 0.45, pyStart + 150, px - pleatW * 0.4, pyEnd - 60, px - pleatW * 0.35, pyEnd);
    ctx.lineTo(px + pleatW * 0.35, pyEnd);
    ctx.bezierCurveTo(px + pleatW * 0.4, pyEnd - 60, px + pleatW * 0.45, pyStart + 150, px + pleatW * 0.35, pyStart);
    ctx.closePath();
    ctx.fillStyle = pleatGrad;
    ctx.fill();
    ctx.strokeStyle = SILK_PITAMBARA.creaseShadow;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Zari gold hem on pleat bottom
    ctx.beginPath();
    ctx.moveTo(px - pleatW * 0.35, pyEnd - 4);
    ctx.lineTo(px + pleatW * 0.35, pyEnd - 4);
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  // -------------------------------------------------------------
  // 3. Golden Waist Girdle (Mekhala / Kanchi)
  // -------------------------------------------------------------
  const girdleH = 18;
  const girdleGrad = createGoldGradient(ctx, -hipW, -5, hipW, girdleH);
  ctx.beginPath();
  ctx.rect(-hipW - shift * 8, -4, (hipW * 2), girdleH);
  ctx.fillStyle = girdleGrad;
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Inset red gems on mekhala
  for (let g = 0; g < 5; g++) {
    const gx = (-hipW * 0.7 + g * (hipW * 1.4 / 4)) - shift * 8;
    ctx.beginPath();
    ctx.arc(gx, girdleH * 0.5 - 4, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#D32F2F';
    ctx.fill();
  }

  // -------------------------------------------------------------
  // 4. Flowing Crimson Silk Waist Sash (Patka)
  // -------------------------------------------------------------
  ctx.save();
  ctx.translate(pleatShift - 12, girdleH);
  ctx.rotate(sway);

  const sashW = 28;
  const sashL = 270;

  const sashGrad = ctx.createLinearGradient(0, 0, sashW, sashL);
  sashGrad.addColorStop(0.0, SILK_CRIMSON.highlight);
  sashGrad.addColorStop(0.3, SILK_CRIMSON.base);
  sashGrad.addColorStop(0.75, SILK_CRIMSON.deepRed);
  sashGrad.addColorStop(1.0, SILK_CRIMSON.shadow);

  ctx.beginPath();
  ctx.moveTo(-sashW * 0.5, 0);
  ctx.bezierCurveTo(-sashW * 0.8, sashL * 0.4, -sashW * 0.6 + sway * 35, sashL * 0.8, -sashW * 0.4 + sway * 50, sashL);
  ctx.lineTo(sashW * 0.4 + sway * 50, sashL);
  ctx.bezierCurveTo(sashW * 0.6 + sway * 35, sashL * 0.8, sashW * 0.8, sashL * 0.4, sashW * 0.5, 0);
  ctx.closePath();
  ctx.fillStyle = sashGrad;
  ctx.fill();
  ctx.strokeStyle = SILK_CRIMSON.shadow;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Golden fringe tassels on sash
  for (let i = 0; i < 7; i++) {
    const tx = (-sashW * 0.35 + i * (sashW * 0.7 / 6)) + sway * 50;
    ctx.beginPath();
    ctx.moveTo(tx, sashL);
    ctx.lineTo(tx, sashL + 18);
    ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  ctx.restore();

  ctx.restore();
}

/**
 * Draws the draped saffron shawl (Angavastram) across the shoulder
 */
export function drawAngavastram(
  ctx: CanvasRenderingContext2D,
  cx: number,
  shoulderY: number,
  sway: number = 0
): void {
  ctx.save();
  ctx.translate(cx, shoulderY);

  const shawlGrad = ctx.createLinearGradient(-85, 0, 35, 330);
  shawlGrad.addColorStop(0.0, '#FFA726');
  shawlGrad.addColorStop(0.5, '#FB8C00');
  shawlGrad.addColorStop(0.85, '#E65100');
  shawlGrad.addColorStop(1.0, '#BF360C');

  ctx.beginPath();
  ctx.moveTo(-92, -10);
  ctx.bezierCurveTo(-110, 60, -85 + sway * 25, 200, -65 + sway * 40, 320);
  ctx.lineTo(-40 + sway * 40, 315);
  ctx.bezierCurveTo(-60 + sway * 25, 190, -70, 70, -60, -6);
  ctx.closePath();
  ctx.fillStyle = shawlGrad;
  ctx.fill();
  ctx.strokeStyle = '#872102';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Gold zari border
  ctx.beginPath();
  ctx.moveTo(-65 + sway * 40, 320);
  ctx.lineTo(-40 + sway * 40, 315);
  ctx.strokeStyle = GOLD_METALLIC.brightSpecular;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.restore();
}
