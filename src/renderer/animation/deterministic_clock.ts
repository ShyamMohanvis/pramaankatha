/**
 * deterministic_clock.ts - Seeded Virtual Clock & Noise Generator for Canvas 2D
 * Part of Reel Studio Reanimate Engine Upgrade.
 * Eliminates render non-determinism, frame drops, and timer drift.
 *
 * Implements:
 * 1. Mulberry32 32-bit fast seedable PRNG
 * 2. Frame-rate independent exponential smoothing (frame-rate agnostic lerp)
 * 3. Multi-octave harmonic wave synthesizer for fluid, mist, and wind dynamics
 */

/**
 * Creates a seeded 32-bit Mulberry32 PRNG function.
 * Produces deterministic numbers in [0.0, 1.0) for any integer seed.
 */
export function createMulberry32(seed: number = 1): () => number {
  let s = (seed >>> 0) || 1;
  return function (): number {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministic Virtual Animation Clock for Canvas 2D Renders.
 */
export class DeterministicClock {
  readonly fps: number;
  readonly seed: number;
  private prng: () => number;

  constructor(seed: number = 108, fps: number = 30) {
    this.seed = seed;
    this.fps = fps;
    this.prng = createMulberry32(seed);
  }

  /**
   * Returns current elapsed virtual seconds for a given frame index.
   */
  timeSec(frameIndex: number): number {
    return frameIndex / this.fps;
  }

  /**
   * Resets the PRNG back to initial seed.
   */
  resetPrng(): void {
    this.prng = createMulberry32(this.seed);
  }

  /**
   * Generates a pseudo-random float [0.0, 1.0) from this clock's stream.
   */
  random(): number {
    return this.prng();
  }

  /**
   * Deterministic 1D hash function based on coordinate and seed.
   * Useful for particles where value must be a pure function of (id, frame).
   */
  static hash1D(x: number, seed: number = 108): number {
    let n = Math.sin(x * 12.9898 + seed * 78.233) * 43758.5453123;
    return n - Math.floor(n);
  }

  /**
   * Frame-rate independent exponential smoothing (Reanimate lag formula).
   * Ensures identical visual motion whether rendered at 30, 60, or variable FPS.
   *
   * @param current Current value
   * @param target Target destination value
   * @param rate Smoothing rate (0.0 to 1.0, e.g. 0.1 for gentle lag)
   * @param dtMs Time delta in milliseconds (default: 33.33ms for 30 FPS)
   */
  static smoothLerp(current: number, target: number, rate: number, dtMs: number = 33.33): number {
    const factor = 1.0 - Math.pow(1.0 - rate, dtMs / 16.6667);
    return current + (target - current) * factor;
  }

  /**
   * Multi-octave harmonic wave synthesizer.
   * Creates rich, non-repeating natural oscillations for water, cloth flutter, and cosmic mist.
   */
  static harmonicWave(
    time: number,
    octaves: { freq: number; amp: number; phase?: number }[] = [
      { freq: 1.0, amp: 1.0, phase: 0 },
      { freq: 2.13, amp: 0.5, phase: 0.8 },
      { freq: 4.37, amp: 0.25, phase: 1.7 },
    ]
  ): number {
    let total = 0.0;
    let maxAmp = 0.0;
    for (const oct of octaves) {
      total += Math.sin(time * oct.freq * Math.PI * 2 + (oct.phase ?? 0)) * oct.amp;
      maxAmp += Math.abs(oct.amp);
    }
    return maxAmp > 0 ? total / maxAmp : 0.0;
  }
}
