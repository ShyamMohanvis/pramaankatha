/**
 * math.ts - Easing functions, interpolation, and geometric utilities.
 */

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

export function interpolate(a: number, b: number, t: number): number {
  return lerp(a, b, t);
}

export function smoothstep(min: number, max: number, v: number): number {
  const x = clamp((v - min) / (max - min), 0, 1);
  return x * x * (3 - 2 * x);
}

export function smootherstep(
  a: number,
  b?: number,
  c?: number
): number {
  if (b === undefined && c === undefined) {
    const x = clamp(a, 0, 1);
    return x * x * x * (x * (x * 6 - 15) + 10);
  }
  const min = a;
  const max = b ?? 1;
  const value = c ?? 0;
  if (max === min) return value >= max ? 1 : 0;
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

export function easeInOutQuad(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 2 * c * c : -1 + (4 - 2 * c) * c;
}

export function easeOutQuad(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - (1 - c) * (1 - c);
}

export function easeInOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 4 * c * c * c : (c - 1) * (2 * c - 2) * (2 * c - 2) + 1;
}

export function easeOutCubic(t: number): number {
  const c = clamp(t, 0, 1) - 1;
  return c * c * c + 1;
}

export function easeInCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * c;
}
