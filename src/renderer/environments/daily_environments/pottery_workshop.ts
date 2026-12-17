/**
 * pottery_workshop.ts - Procedural Vector Environment for Indian Pottery Studio
 * 100% Vector Canvas2D procedural geometry. Zero raster assets.
 *
 * Visual Components:
 * - Rustic earthen clay workshop walls with warm plaster tones
 * - Arched window with streaming diagonal golden sunlight shafts & dust particles
 * - Multi-tiered wooden artisan shelves with clay pots, vases, and earthen wares
 * - Wooden work table with clay board, water bowl, slip dish, tools
 * - Background brick kiln with warm firebox glow during firing scenes
 */

export interface PotteryWorkshopParams {
  width: number;
  height: number;
  mode?: 'workbench' | 'shelves' | 'kiln_focus' | 'macro_table';
  sunlightAngle?: number; // radians
  kilnActive?: boolean;
  kilnGlowIntensity?: number; // 0 to 1
  dustMoteSeed?: number;
}

export function drawPotteryWorkshop(ctx: CanvasRenderingContext2D, params: PotteryWorkshopParams): void {
  const {
    width,
    height,
    mode = 'workbench',
    sunlightAngle = 0.6,
    kilnActive = false,
    kilnGlowIntensity = 0.0,
    dustMoteSeed = 0.5,
  } = params;

  // 1. Base Earthen Wall Gradient
  const wallGrad = ctx.createLinearGradient(0, 0, width, height);
  wallGrad.addColorStop(0, '#5D4037');   // Dark walnut/terracotta wall
  wallGrad.addColorStop(0.4, '#8D6E63'); // Warm clay plaster
  wallGrad.addColorStop(0.8, '#6D4C41');
  wallGrad.addColorStop(1.0, '#3E2723'); // Floor shadow
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, width, height);

  // Earthen floor
  const floorY = height * 0.76;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, height);
  floorGrad.addColorStop(0, '#4E3420');
  floorGrad.addColorStop(0.3, '#3E2723');
  floorGrad.addColorStop(1.0, '#27160C');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, width, height - floorY);

  // Floor seam line
  ctx.strokeStyle = '#27160C';
  ctx.lineWidth = 3.0;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(width, floorY);
  ctx.stroke();

  // 2. Arched Rustic Window (High upper left background, clear of character heads)
  ctx.save();
  const winX = width * 0.05;
  const winY = height * 0.09;
  const winW = width * 0.22;
  const winH = height * 0.24;

  // Outer stone arch
  ctx.strokeStyle = '#27160C';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(winX, winY + winH);
  ctx.lineTo(winX, winY + winW * 0.5);
  ctx.arc(winX + winW * 0.5, winY + winW * 0.5, winW * 0.5, Math.PI, 0);
  ctx.lineTo(winX + winW, winY + winH);
  ctx.stroke();

  // Sky / Daylight glow through window
  const skyGrad = ctx.createRadialGradient(
    winX + winW * 0.5, winY + winH * 0.3, winW * 0.1,
    winX + winW * 0.5, winY + winH * 0.3, winW * 0.9
  );
  skyGrad.addColorStop(0, '#FFF5D6');
  skyGrad.addColorStop(0.5, '#F5CBA7');
  skyGrad.addColorStop(1, '#D35400');

  ctx.fillStyle = skyGrad;
  ctx.beginPath();
  ctx.moveTo(winX, winY + winH);
  ctx.lineTo(winX, winY + winW * 0.5);
  ctx.arc(winX + winW * 0.5, winY + winW * 0.5, winW * 0.5, Math.PI, 0);
  ctx.lineTo(winX + winW, winY + winH);
  ctx.closePath();
  ctx.fill();

  // Wooden window grille bars
  ctx.strokeStyle = 'rgba(39, 22, 12, 0.75)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(winX + winW * 0.5, winY);
  ctx.lineTo(winX + winW * 0.5, winY + winH);
  ctx.moveTo(winX, winY + winH * 0.6);
  ctx.lineTo(winX + winW, winY + winH * 0.6);
  ctx.stroke();
  ctx.restore();

  // 3. Diagonal Golden Sunlight Shaft (Gentle soft beam towards floor)
  ctx.save();
  const beamGrad = ctx.createLinearGradient(winX + winW * 0.5, winY, width * 0.65, height * 0.85);
  beamGrad.addColorStop(0, 'rgba(255, 245, 210, 0.28)');
  beamGrad.addColorStop(0.5, 'rgba(255, 225, 150, 0.14)');
  beamGrad.addColorStop(1, 'rgba(255, 220, 130, 0.0)');

  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(winX, winY + winH * 0.4);
  ctx.lineTo(winX + winW, winY);
  ctx.lineTo(width * 0.98, height * 0.88);
  ctx.lineTo(width * 0.35, height * 0.95);
  ctx.closePath();
  ctx.fill();

  // Floating ambient dust motes inside the sunlight shaft
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  for (let i = 0; i < 28; i++) {
    const moteX = winX + ((i * 37 + dustMoteSeed * 100) % (width * 0.75));
    const moteY = winY + ((i * 53 + dustMoteSeed * 150) % (height * 0.6));
    const moteR = (i % 3) * 0.8 + 1.2;
    ctx.beginPath();
    ctx.arc(moteX, moteY, moteR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 4. Background Artisan Wooden Shelves (right wall)
  ctx.save();
  const shelfX = width * 0.55;
  const shelfW = width * 0.42;

  // Shelf planks
  for (const sY of [height * 0.22, height * 0.38, height * 0.54]) {
    // Wooden plank
    const woodGrad = ctx.createLinearGradient(shelfX, sY, shelfX + shelfW, sY + 16);
    woodGrad.addColorStop(0, '#5D4037');
    woodGrad.addColorStop(0.5, '#795548');
    woodGrad.addColorStop(1, '#4E3420');
    ctx.fillStyle = woodGrad;
    ctx.fillRect(shelfX, sY, shelfW, 16);
    ctx.strokeStyle = '#27160C';
    ctx.lineWidth = 2;
    ctx.strokeRect(shelfX, sY, shelfW, 16);

    // Shelf supporting brackets
    ctx.fillStyle = '#3E2723';
    ctx.beginPath();
    ctx.moveTo(shelfX + 25, sY + 16);
    ctx.lineTo(shelfX + 45, sY + 45);
    ctx.lineTo(shelfX + 25, sY + 45);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(shelfX + shelfW - 45, sY + 16);
    ctx.lineTo(shelfX + shelfW - 25, sY + 45);
    ctx.lineTo(shelfX + shelfW - 45, sY + 45);
    ctx.closePath();
    ctx.fill();

    // Terracotta pots & vessels on shelves
    drawTerracottaVessel(ctx, shelfX + 45, sY, 32, 48, '#BA4A00');
    drawTerracottaVessel(ctx, shelfX + 110, sY, 26, 36, '#D35400');
    drawTerracottaVessel(ctx, shelfX + 175, sY, 40, 56, '#A04000');
    drawTerracottaVessel(ctx, shelfX + 245, sY, 24, 30, '#E59866');
  }
  ctx.restore();

  // 5. Earthen Pottery Kiln (in background left when active or kiln_focus)
  if (kilnActive || mode === 'kiln_focus') {
    ctx.save();
    const kilnCX = width * 0.28;
    const kilnCY = height * 0.62;
    const kilnR = 120;

    // Earthen brick domed kiln
    const kilnGrad = ctx.createRadialGradient(kilnCX, kilnCY, 20, kilnCX, kilnCY, kilnR);
    kilnGrad.addColorStop(0, '#8D6E63');
    kilnGrad.addColorStop(0.7, '#5D4037');
    kilnGrad.addColorStop(1.0, '#3E2723');

    ctx.fillStyle = kilnGrad;
    ctx.beginPath();
    ctx.arc(kilnCX, kilnCY, kilnR, Math.PI, 0);
    ctx.lineTo(kilnCX + kilnR, floorY);
    ctx.lineTo(kilnCX - kilnR, floorY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#27160C';
    ctx.lineWidth = 3.0;
    ctx.stroke();

    // Brick mortar lines
    ctx.strokeStyle = 'rgba(46, 26, 12, 0.4)';
    ctx.lineWidth = 1.5;
    for (let by = kilnCY - 80; by < floorY; by += 26) {
      ctx.beginPath();
      ctx.moveTo(kilnCX - kilnR + 15, by);
      ctx.lineTo(kilnCX + kilnR - 15, by);
      ctx.stroke();
    }

    // Kiln firebox opening
    const doorW = 75;
    const doorH = 95;
    const doorX = kilnCX - doorW * 0.5;
    const doorY = floorY - doorH;

    // Fire glow from inside
    const glowAmt = Math.max(0.3, kilnGlowIntensity);
    const fireGrad = ctx.createRadialGradient(kilnCX, doorY + doorH * 0.6, 10, kilnCX, doorY + doorH * 0.6, 80);
    fireGrad.addColorStop(0, '#FFFFFF');
    fireGrad.addColorStop(0.3, `rgba(243, 156, 18, ${glowAmt})`);
    fireGrad.addColorStop(0.7, `rgba(211, 84, 0, ${glowAmt * 0.8})`);
    fireGrad.addColorStop(1.0, 'rgba(120, 40, 0, 0)');

    // Ambient glow halo on floor and walls
    ctx.fillStyle = fireGrad;
    ctx.beginPath();
    ctx.arc(kilnCX, doorY + doorH * 0.6, 140, 0, Math.PI * 2);
    ctx.fill();

    // Dark arch door frame
    ctx.fillStyle = '#1A0E08';
    ctx.beginPath();
    ctx.roundRect(doorX, doorY, doorW, doorH, [35, 35, 4, 4]);
    ctx.fill();
    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Active red/orange fire embers inside
    if (glowAmt > 0.1) {
      const emberGrad = ctx.createRadialGradient(kilnCX, doorY + doorH * 0.7, 5, kilnCX, doorY + doorH * 0.7, 35);
      emberGrad.addColorStop(0, '#FFF59D');
      emberGrad.addColorStop(0.5, '#F57C00');
      emberGrad.addColorStop(1, '#D84315');
      ctx.fillStyle = emberGrad;
      ctx.beginPath();
      ctx.ellipse(kilnCX, doorY + doorH * 0.7, 24, 18, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 6. Master Pottery Workbench (Foreground)
  if (mode === 'workbench' || mode === 'macro_table') {
    ctx.save();
    const tableY = height * 0.68;
    const tableH = height - tableY;

    // Heavy rustic wooden tabletop
    const tableGrad = ctx.createLinearGradient(0, tableY, 0, tableY + 50);
    tableGrad.addColorStop(0, '#8D6E63');
    tableGrad.addColorStop(0.2, '#6D4C41');
    tableGrad.addColorStop(1.0, '#3E2723');

    ctx.fillStyle = tableGrad;
    ctx.fillRect(0, tableY, width, 45);
    ctx.strokeStyle = '#27160C';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(0, tableY, width, 45);

    // Front apron of workbench
    ctx.fillStyle = '#4E3420';
    ctx.fillRect(0, tableY + 45, width, tableH - 45);

    // Work surface tools: clay board, slip bowl, sponge
    // Circular wooden turntable plate
    ctx.save();
    ctx.fillStyle = '#5D4037';
    ctx.beginPath();
    ctx.ellipse(width * 0.5, tableY + 12, 180, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Earthen bowl with water / clay slip (left side of table)
    ctx.save();
    const bowlX = width * 0.22;
    const bowlY = tableY + 8;
    ctx.fillStyle = '#BA4A00'; // Terracotta bowl
    ctx.beginPath();
    ctx.ellipse(bowlX, bowlY, 32, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5E2605';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Water surface inside bowl
    ctx.fillStyle = 'rgba(174, 214, 241, 0.75)';
    ctx.beginPath();
    ctx.ellipse(bowlX, bowlY, 26, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Wooden clay modeling rib (right side of table)
    ctx.save();
    const ribX = width * 0.82;
    const ribY = tableY + 10;
    ctx.fillStyle = '#D4AC0D';
    ctx.beginPath();
    ctx.ellipse(ribX, ribY, 24, 8, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7D6608';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }
}

/**
 * Helper to draw procedural terracotta pots on shelves
 */
function drawTerracottaVessel(
  ctx: CanvasRenderingContext2D,
  baseX: number,
  baseY: number,
  radius: number,
  vesselHeight: number,
  color: string
): void {
  ctx.save();
  const potGrad = ctx.createLinearGradient(baseX - radius, baseY - vesselHeight, baseX + radius, baseY);
  potGrad.addColorStop(0, '#EDBB99');
  potGrad.addColorStop(0.3, color);
  potGrad.addColorStop(1.0, '#4A235A');

  ctx.fillStyle = potGrad;
  ctx.beginPath();
  ctx.moveTo(baseX - radius * 0.4, baseY - vesselHeight); // Rim left
  ctx.lineTo(baseX + radius * 0.4, baseY - vesselHeight); // Rim right
  ctx.bezierCurveTo(baseX + radius * 1.1, baseY - vesselHeight * 0.5, baseX + radius, baseY - 8, baseX + radius * 0.6, baseY);
  ctx.lineTo(baseX - radius * 0.6, baseY);
  ctx.bezierCurveTo(baseX - radius, baseY - 8, baseX - radius * 1.1, baseY - vesselHeight * 0.5, baseX - radius * 0.4, baseY - vesselHeight);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2C1810';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Neck rim ellipse
  ctx.fillStyle = '#2C1810';
  ctx.beginPath();
  ctx.ellipse(baseX, baseY - vesselHeight, radius * 0.4, radius * 0.15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
