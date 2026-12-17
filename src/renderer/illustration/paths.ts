/**
 * paths.ts - Vector spline and procedural curve utilities for illustrated 2D animation
 * Zero bitmap images. Pure mathematical Bézier contours and calligraphic strokes.
 */

export interface Point2D {
  x: number;
  y: number;
}

/**
 * Draws a smooth cubic Bézier spline through a list of points
 */
export function drawSmoothSpline(
  ctx: CanvasRenderingContext2D,
  points: Point2D[],
  closed: boolean = false,
  tension: number = 0.35
): void {
  if (points.length < 2) return;

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  if (points.length === 2) {
    ctx.lineTo(points[1].x, points[1].y);
    return;
  }

  const n = points.length;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];

    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
  }

  if (closed) {
    ctx.closePath();
  }
}

/**
 * Draws a calligraphic tapered stroke with varying thickness along a curve
 */
export function drawTaperedStroke(
  ctx: CanvasRenderingContext2D,
  p0: Point2D,
  cp1: Point2D,
  cp2: Point2D,
  p1: Point2D,
  w0: number,
  w1: number,
  color: string | CanvasGradient
): void {
  // Approximate curve with segments to build an offset outline ribbon
  const steps = 16;
  const leftPts: Point2D[] = [];
  const rightPts: Point2D[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const mt2 = mt * mt;
    const mt3 = mt2 * mt;
    const t2 = t * t;
    const t3 = t2 * t;

    // Point on curve
    const x = mt3 * p0.x + 3 * mt2 * t * cp1.x + 3 * mt * t2 * cp2.x + t3 * p1.x;
    const y = mt3 * p0.y + 3 * mt2 * t * cp1.y + 3 * mt * t2 * cp2.y + t3 * p1.y;

    // Tangent vector
    const dx = 3 * mt2 * (cp1.x - p0.x) + 6 * mt * t * (cp2.x - cp1.x) + 3 * t2 * (p1.x - cp2.x);
    const dy = 3 * mt2 * (cp1.y - p0.y) + 6 * mt * t * (cp2.y - cp1.y) + 3 * t2 * (p1.y - cp2.y);

    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    // Linear thickness interpolation
    const w = (w0 + (w1 - w0) * t) * 0.5;

    leftPts.push({ x: x + nx * w, y: y + ny * w });
    rightPts.push({ x: x - nx * w, y: y - ny * w });
  }

  ctx.beginPath();
  ctx.moveTo(leftPts[0].x, leftPts[0].y);
  for (let i = 1; i < leftPts.length; i++) {
    ctx.lineTo(leftPts[i].x, leftPts[i].y);
  }
  for (let i = rightPts.length - 1; i >= 0; i--) {
    ctx.lineTo(rightPts[i].x, rightPts[i].y);
  }
  ctx.closePath();

  ctx.fillStyle = color;
  ctx.fill();
}

/**
 * Draws an anatomical contour with soft shading fill and delicate 1.0px contour
 */
export function drawIllustratedShape(
  ctx: CanvasRenderingContext2D,
  pathFn: (ctx: CanvasRenderingContext2D) => void,
  fillStyle: string | CanvasGradient,
  strokeStyle?: string,
  strokeWidth: number = 1.0
): void {
  ctx.save();
  ctx.beginPath();
  pathFn(ctx);
  ctx.fillStyle = fillStyle;
  ctx.fill();

  if (strokeStyle && strokeWidth > 0) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.restore();
}
