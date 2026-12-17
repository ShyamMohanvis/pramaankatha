/**
 * hair.ts - Sudama's ascetic Brahmin hair
 * Natural dark hair drawn into a neat topknot / shikha at the crown.
 */

export const SUDAMA_HAIR = {
  deep: '#100B07',
  base: '#1E140D',
  highlight: '#322318',
};

export function drawSudamaBackHair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, headY);

  // 1. Back topknot / chignon (shikha)
  const knotX = pan * 12 - 2;
  const knotY = -74;
  const knotGrad = ctx.createRadialGradient(knotX - 3, knotY - 3, 4, knotX, knotY, 30);
  knotGrad.addColorStop(0.0, SUDAMA_HAIR.highlight);
  knotGrad.addColorStop(0.5, SUDAMA_HAIR.base);
  knotGrad.addColorStop(1.0, SUDAMA_HAIR.deep);

  ctx.beginPath();
  ctx.ellipse(knotX, knotY, 26, 22, 0, 0, Math.PI * 2);
  ctx.fillStyle = knotGrad;
  ctx.fill();
  ctx.strokeStyle = '#0E0805';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Brahmin shikha tuft strand at top
  ctx.beginPath();
  ctx.moveTo(knotX, knotY - 20);
  ctx.bezierCurveTo(knotX - 6, knotY - 32, knotX + 4, knotY - 42, knotX + 2, knotY - 50);
  ctx.strokeStyle = SUDAMA_HAIR.deep;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Knot fabric cord tie
  ctx.beginPath();
  ctx.ellipse(knotX, knotY + 12, 12, 5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#C29868';
  ctx.fill();
  ctx.strokeStyle = '#7A542C';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 2. Head volume dome behind skull
  const domeGrad = ctx.createRadialGradient(pan * 8, -48, 10, 0, -48, 55);
  domeGrad.addColorStop(0.0, SUDAMA_HAIR.highlight);
  domeGrad.addColorStop(0.6, SUDAMA_HAIR.base);
  domeGrad.addColorStop(1.0, SUDAMA_HAIR.deep);

  ctx.beginPath();
  ctx.ellipse(pan * 8, -46, 52, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = domeGrad;
  ctx.fill();

  ctx.restore();
}

export function drawSudamaFrontHair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  pan: number = 0
): void {
  ctx.save();
  ctx.translate(cx, headY);

  const headW = 48;
  const browY = -24;

  const hairGrad = ctx.createLinearGradient(0, browY - 36, 0, browY + 10);
  hairGrad.addColorStop(0.0, SUDAMA_HAIR.highlight);
  hairGrad.addColorStop(0.4, SUDAMA_HAIR.base);
  hairGrad.addColorStop(1.0, SUDAMA_HAIR.deep);

  // 1. Receding ascetic scholar hairline across forehead
  ctx.beginPath();
  ctx.moveTo(pan * 8, browY - 26);
  ctx.bezierCurveTo(-15 + pan * 6, browY - 28, -32 + pan * 4, browY - 22, -headW - 2 + pan * 8, -4);
  ctx.bezierCurveTo(-headW - 5 + pan * 8, -16, -headW * 0.8 + pan * 8, browY - 34, -headW * 0.5 + pan * 8, browY - 40);
  ctx.bezierCurveTo(-26 + pan * 6, browY - 48, 26 + pan * 6, browY - 48, headW * 0.5 + pan * 8, browY - 40);
  ctx.bezierCurveTo(headW * 0.8 + pan * 8, browY - 34, headW + 5 + pan * 8, -16, headW + 2 + pan * 8, -4);
  ctx.bezierCurveTo(32 + pan * 4, browY - 22, 15 + pan * 6, browY - 28, pan * 8, browY - 26);
  ctx.closePath();
  ctx.fillStyle = hairGrad;
  ctx.fill();
  ctx.strokeStyle = '#0E0805';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 2. Temple locks framing the ears
  ctx.beginPath();
  ctx.moveTo(-headW + 2 + pan * 8, -4);
  ctx.bezierCurveTo(-headW - 4 + pan * 8, 8, -headW + 2 + pan * 8, 20, -headW + 5 + pan * 8, 26);
  ctx.strokeStyle = SUDAMA_HAIR.base;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(headW - 2 + pan * 8, -4);
  ctx.bezierCurveTo(headW + 4 + pan * 8, 8, headW - 2 + pan * 8, 20, headW - 5 + pan * 8, 26);
  ctx.strokeStyle = SUDAMA_HAIR.base;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.restore();
}

// Backward-compatible alias
export const drawSudamaHair = drawSudamaBackHair;

