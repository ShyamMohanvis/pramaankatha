/**
 * clay_elephant.ts - Single Stable Procedural Clay Elephant Geometry
 * 100% Vector Canvas2D code. Deterministic across all 7 scenes.
 *
 * Implements strict state progression:
 * - soft_intact: wet raw clay, smooth surface, specular highlights
 * - soft_broken: trunk snapped at base; matching cross-section geometry on head and detached trunk
 * - scored: needle cross-hatch marks on both mating surfaces
 * - slip_applied: wet slurry sheen across the scored surfaces
 * - reattached_wet: trunk pressed back into head socket at slightly crooked angle, wet seam
 * - dried: paler, diffuse matte clay, shrinkage texture, no gloss
 * - fired: warm reddish terracotta earthenware with kiln-baked warmth
 * - painted: traditional folk terracotta decoration (white/vermilion motifs, yellow caparison)
 */

export type ClayElephantState =
  | 'soft_intact'
  | 'soft_broken'
  | 'scored'
  | 'slip_applied'
  | 'reattached_wet'
  | 'dried'
  | 'fired'
  | 'painted';

export interface ClayElephantParams {
  x: number;
  y: number;
  scale?: number;
  state: ClayElephantState;
  trunkDetachProgress?: number; // 0 = at head socket, 1 = fallen on table
  trunkCrookedAngle?: number;  // slight crooked tilt when reattached (default ~0.18 rad)
  repairBlendProgress?: number; // 0 = raw seam, 1 = smoothed clay seam
  brushPaintProgress?: number; // 0 to 1 for progressive painting in beat 5
  rotation?: number;
}

export function drawClayElephant(ctx: CanvasRenderingContext2D, params: ClayElephantParams): void {
  const {
    x,
    y,
    scale = 1.0,
    state,
    trunkDetachProgress = 0.0,
    trunkCrookedAngle = 0.18,
    repairBlendProgress = 0.0,
    brushPaintProgress = 1.0,
    rotation = 0.0,
  } = params;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (rotation !== 0) {
    ctx.rotate(rotation);
  }

  // Material palette based on state
  let baseColor = '#7A5230';
  let shadowColor = '#4E3420';
  let highlightColor = '#A07044';
  let hasWetGloss = false;
  let isTerracotta = false;

  if (state === 'soft_intact' || state === 'soft_broken' || state === 'scored' || state === 'slip_applied' || state === 'reattached_wet') {
    baseColor = '#6D4C41';
    shadowColor = '#3E2723';
    highlightColor = '#8D6E63';
    hasWetGloss = true;
  } else if (state === 'dried') {
    baseColor = '#A1887F';
    shadowColor = '#6D4C41';
    highlightColor = '#D7CCC8';
    hasWetGloss = false;
  } else if (state === 'fired' || state === 'painted') {
    baseColor = '#D35400';
    shadowColor = '#873600';
    highlightColor = '#F39C12';
    hasWetGloss = false;
    isTerracotta = true;
  }

  // 1. Ground contact shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 75);
  shadowGrad.addColorStop(0, 'rgba(20, 15, 10, 0.45)');
  shadowGrad.addColorStop(1, 'rgba(20, 15, 10, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 80, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Far Legs (Back and front left)
  ctx.fillStyle = shadowColor;
  // Far back leg
  ctx.beginPath();
  ctx.roundRect(-45, -50, 18, 48, [4, 4, 8, 8]);
  ctx.fill();
  // Far front leg
  ctx.beginPath();
  ctx.roundRect(18, -50, 18, 48, [4, 4, 8, 8]);
  ctx.fill();

  // 3. Tail
  ctx.strokeStyle = shadowColor;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-50, -65);
  ctx.quadraticCurveTo(-65, -55, -60, -35);
  ctx.stroke();

  // 4. Main Elephant Body (Rounded handcrafted earthen silhouette)
  ctx.save();
  const bodyGrad = ctx.createRadialGradient(-10, -75, 15, -5, -65, 60);
  bodyGrad.addColorStop(0, highlightColor);
  bodyGrad.addColorStop(0.65, baseColor);
  bodyGrad.addColorStop(1.0, shadowColor);

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-52, -55);
  ctx.bezierCurveTo(-58, -85, -30, -105, 5, -100); // Back arch
  ctx.bezierCurveTo(35, -95, 45, -80, 42, -58);    // Shoulder
  ctx.bezierCurveTo(40, -42, 25, -35, -10, -35);   // Belly
  ctx.bezierCurveTo(-38, -35, -48, -42, -52, -55); // Rump
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = shadowColor;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // 5. Near Legs (Articulated sturdy handcrafted clay columns)
  ctx.save();
  const legGrad = ctx.createLinearGradient(0, -55, 0, -2);
  legGrad.addColorStop(0, highlightColor);
  legGrad.addColorStop(0.5, baseColor);
  legGrad.addColorStop(1.0, shadowColor);
  ctx.fillStyle = legGrad;

  // Near back leg
  ctx.beginPath();
  ctx.moveTo(-38, -50);
  ctx.lineTo(-24, -50);
  ctx.lineTo(-22, -2);
  ctx.lineTo(-40, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Near front leg
  ctx.beginPath();
  ctx.moveTo(10, -50);
  ctx.lineTo(26, -50);
  ctx.lineTo(28, -2);
  ctx.lineTo(8, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 6. Elephant Head
  ctx.save();
  const headGrad = ctx.createRadialGradient(38, -85, 8, 38, -85, 36);
  headGrad.addColorStop(0, highlightColor);
  headGrad.addColorStop(0.7, baseColor);
  headGrad.addColorStop(1.0, shadowColor);

  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.arc(38, -85, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 7. Elephant Ear (Large traditional rounded ear with clay depression)
  ctx.save();
  const earGrad = ctx.createRadialGradient(24, -84, 5, 22, -84, 22);
  earGrad.addColorStop(0, shadowColor);
  earGrad.addColorStop(0.8, baseColor);
  earGrad.addColorStop(1.0, highlightColor);
  ctx.fillStyle = earGrad;
  ctx.beginPath();
  ctx.ellipse(22, -84, 16, 22, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = shadowColor;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Eye socket / eye dot
  ctx.fillStyle = isTerracotta ? '#2C1810' : '#1A0E08';
  ctx.beginPath();
  ctx.arc(46, -92, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Head socket cross-section (where trunk attaches or breaks)
  const socketX = 58;
  const socketY = -80;

  if (state === 'soft_broken' || state === 'scored' || state === 'slip_applied') {
    // Visible broken / scored joint on head
    ctx.save();
    ctx.translate(socketX, socketY);
    ctx.rotate(0.3);

    // Rough ragged clay fracture face
    ctx.fillStyle = state === 'slip_applied' ? '#8D6E63' : '#4E3420';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    if (state === 'scored' || state === 'slip_applied') {
      // Cross-hatch needle scoring marks
      ctx.strokeStyle = '#27160C';
      ctx.lineWidth = 1.2;
      for (let s = -6; s <= 6; s += 3) {
        ctx.beginPath();
        ctx.moveTo(s, -8);
        ctx.lineTo(s + 3, 8);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(s + 3, -8);
        ctx.lineTo(s, 8);
        ctx.stroke();
      }
    }

    if (state === 'slip_applied') {
      // Wet clay slip droplets / liquid gloss
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(1, -2, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 8. Trunk Geometry
  // In intact or reattached states, trunk is attached at (socketX, socketY).
  // In soft_broken, trunk detaches and falls according to trunkDetachProgress.
  ctx.save();

  if (state === 'soft_broken') {
    // Interpolate trunk detachment: moves from socket to table surface
    const detachX = socketX + trunkDetachProgress * 32;
    const detachY = socketY + trunkDetachProgress * 78;
    const detachRot = trunkDetachProgress * 1.2;
    ctx.translate(detachX, detachY);
    ctx.rotate(detachRot);
  } else if (state === 'scored' || state === 'slip_applied') {
    // Trunk held near socket showing mating scored face
    ctx.translate(socketX + 18, socketY + 8);
    ctx.rotate(0.4);
  } else if (state === 'reattached_wet' || state === 'dried' || state === 'fired' || state === 'painted') {
    // Reattached at socket with authentic charming slightly crooked angle
    ctx.translate(socketX, socketY);
    ctx.rotate(trunkCrookedAngle);
  } else {
    // soft_intact
    ctx.translate(socketX, socketY);
    ctx.rotate(0.1);
  }

  // Draw the trunk path
  const trunkGrad = ctx.createLinearGradient(0, -6, 25, 28);
  trunkGrad.addColorStop(0, highlightColor);
  trunkGrad.addColorStop(0.5, baseColor);
  trunkGrad.addColorStop(1.0, shadowColor);
  ctx.fillStyle = trunkGrad;

  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.bezierCurveTo(15, -4, 28, 12, 24, 28); // outer curve
  ctx.bezierCurveTo(22, 38, 14, 40, 8, 38);   // trunk tip curl
  ctx.bezierCurveTo(6, 32, 10, 26, 12, 20);   // inner curl
  ctx.bezierCurveTo(14, 12, 10, 2, 0, 7);     // inner curve to base
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = shadowColor;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // If broken or scored, draw matching mating face at trunk root
  if (state === 'soft_broken' || state === 'scored' || state === 'slip_applied') {
    ctx.save();
    ctx.fillStyle = state === 'slip_applied' ? '#8D6E63' : '#4E3420';
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    if (state === 'scored' || state === 'slip_applied') {
      ctx.strokeStyle = '#27160C';
      ctx.lineWidth = 1.0;
      for (let s = -4; s <= 4; s += 2.5) {
        ctx.beginPath();
        ctx.moveTo(s, -6);
        ctx.lineTo(s + 2, 6);
        ctx.stroke();
      }
    }
    if (state === 'slip_applied') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(0, 0, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Wet clay join line / smoothed repair ring
  if (state === 'reattached_wet') {
    ctx.save();
    ctx.strokeStyle = repairBlendProgress > 0.7 ? 'rgba(109, 76, 65, 0.4)' : '#3E2723';
    ctx.lineWidth = 2.0 * (1.0 - repairBlendProgress * 0.6);
    ctx.beginPath();
    ctx.ellipse(0, 0, 4, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Wet clay blend smudge
    ctx.fillStyle = 'rgba(141, 110, 99, 0.5)';
    ctx.beginPath();
    ctx.ellipse(2, 0, 6, 9, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore(); // restore trunk transform

  // 9. Traditional Indian Folk Painting Decoration (State === 'painted')
  if (state === 'painted' && brushPaintProgress > 0.05) {
    ctx.save();
    const alpha = Math.min(1.0, brushPaintProgress);

    // Traditional white chalk pigment motifs (Warli / terracotta style)
    ctx.strokeStyle = `rgba(255, 250, 240, ${alpha * 0.95})`;
    ctx.lineWidth = 2.2;
    ctx.fillStyle = `rgba(255, 250, 240, ${alpha * 0.95})`;

    // Head bindi / floral forehead medallion
    ctx.beginPath();
    ctx.arc(38, -94, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(192, 57, 43, ${alpha * 0.95})`; // Vermilion ring
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(38, -94, 6.0, 0, Math.PI * 2);
    ctx.stroke();

    // Decorative white dots along curved trunk
    ctx.fillStyle = `rgba(255, 250, 240, ${alpha * 0.9})`;
    const trunkDots = [
      { dx: 60, dy: -80 },
      { dx: 68, dy: -76 },
      { dx: 76, dy: -68 },
      { dx: 80, dy: -58 },
      { dx: 77, dy: -50 }
    ];
    for (const d of trunkDots) {
      ctx.beginPath();
      ctx.arc(d.dx, d.dy, 2.0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ear rim floral scalloping
    ctx.strokeStyle = `rgba(255, 250, 240, ${alpha * 0.85})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(22, -84, 13, 19, -0.2, -Math.PI * 0.5, Math.PI * 0.7);
    ctx.stroke();

    // Golden / Vermilion ceremonial saddle caparison (Jhool)
    ctx.fillStyle = `rgba(241, 196, 15, ${alpha * 0.85})`; // Gold base
    ctx.beginPath();
    ctx.moveTo(-32, -80);
    ctx.bezierCurveTo(-10, -82, 10, -78, 22, -72);
    ctx.lineTo(20, -50);
    ctx.bezierCurveTo(5, -46, -15, -48, -30, -52);
    ctx.closePath();
    ctx.fill();

    // Vermilion decorative fringe
    ctx.strokeStyle = `rgba(192, 57, 43, ${alpha * 0.9})`;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-30, -52);
    ctx.bezierCurveTo(-15, -48, 5, -46, 20, -50);
    ctx.stroke();

    // Folk diamond pattern on saddle
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-15, -65);
    ctx.lineTo(-5, -73);
    ctx.lineTo(5, -65);
    ctx.lineTo(-5, -57);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
  }

  // 10. Specular wet gloss highlights (when raw wet clay)
  if (hasWetGloss) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    // Head wet shine
    ctx.beginPath();
    ctx.ellipse(32, -92, 6, 3, -0.4, 0, Math.PI * 2);
    ctx.fill();
    // Back ridge shine
    ctx.beginPath();
    ctx.ellipse(-15, -92, 18, 4, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}
