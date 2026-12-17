"""
easing_calculator.py - Mathematical Easing & Spring Physics Fitting Engine
Part of Reel Studio Reanimate Skill (reel-reanimate).
Adapted from Niaz Morshed's reanimate framework.

Features:
- Numerical bisection root-finding for 20+ cubic-bezier curves.
- Computes delay, visible duration, and overshoot percentage.
- Evaluates RMSE for candidate easing families.
- Fits harmonic damped spring physics (damping ratio zeta, natural frequency omega_n).
"""

import sys
import json
import math
import argparse
from typing import List, Tuple, Dict, Any

def bezier_eval(x1: float, y1: float, x2: float, y2: float, t: float) -> float:
    """Solve x(u) = t for u using bisection, then evaluate y(u)."""
    t = max(0.0, min(1.0, t))
    lo, hi = 0.0, 1.0
    u = t
    for _ in range(32):
        u = (lo + hi) * 0.5
        x = 3.0 * (1.0 - u)**2 * u * x1 + 3.0 * (1.0 - u) * u**2 * x2 + u**3
        if x < t:
            lo = u
        else:
            hi = u
    return 3.0 * (1.0 - u)**2 * u * y1 + 3.0 * (1.0 - u) * u**2 * y2 + u**3

EASINGS: Dict[str, Tuple[float, float, float, float]] = {
    "linear": (0.0, 0.0, 1.0, 1.0),
    "ease": (0.25, 0.1, 0.25, 1.0),
    "ease-in": (0.42, 0.0, 1.0, 1.0),
    "ease-out": (0.0, 0.0, 0.58, 1.0),
    "ease-in-out": (0.42, 0.0, 0.58, 1.0),
    "easeOutExpo (0.16, 1, 0.3, 1)": (0.16, 1.0, 0.3, 1.0),
    "easeOutQuint (0.22, 1, 0.36, 1)": (0.22, 1.0, 0.36, 1.0),
    "easeOutCubic (0.33, 1, 0.68, 1)": (0.33, 1.0, 0.68, 1.0),
    "easeOutQuart (0.25, 1, 0.5, 1)": (0.25, 1.0, 0.5, 1.0),
    "easeOutQuad (0.5, 1, 0.89, 1)": (0.5, 1.0, 0.89, 1.0),
    "easeInOutCubic (0.65, 0, 0.35, 1)": (0.65, 0.0, 0.35, 1.0),
    "easeInOutQuint (0.83, 0, 0.17, 1)": (0.83, 0.0, 0.17, 1.0),
    "easeInOutExpo (0.87, 0, 0.13, 1)": (0.87, 0.0, 0.13, 1.0),
    "easeOutBack (0.34, 1.56, 0.64, 1)": (0.34, 1.56, 0.64, 1.0),
    "easeInOutBack (0.68, -0.6, 0.32, 1.6)": (0.68, -0.6, 0.32, 1.6),
    "material_standard (0.4, 0, 0.2, 1)": (0.4, 0.0, 0.2, 1.0),
    "material_emphasized (0.2, 0, 0, 1)": (0.2, 0.0, 0.0, 1.0),
}

def fit_series(series: List[Tuple[float, float]]) -> Dict[str, Any]:
    """
    Fits an animation time-series [[t_ms, value], ...] to standard easing curves.
    """
    if len(series) < 4:
        return {"error": "Not enough samples (minimum 4 required)"}

    t0 = series[0][0]
    start_val = series[0][1]
    end_val = series[-1][1]
    val_range = end_val - start_val
    eps = max(abs(val_range) * 0.01, 0.002)

    # Detect first and last change
    first_change = 0
    for idx, (_, v) in enumerate(series):
        if abs(v - start_val) > eps:
            first_change = max(0, idx - 1)
            break

    last_change = len(series) - 1
    for idx in range(len(series) - 1, 0, -1):
        if abs(series[idx][1] - end_val) > eps:
            last_change = min(len(series) - 1, idx + 1)
            break

    delay_ms = series[first_change][0] - t0
    dur_ms = series[last_change][0] - series[first_change][0]

    # Detect overshoot
    extremes = [v for _, v in series]
    if val_range != 0:
        max_deviation = max((v - start_val) * (1.0 if val_range > 0 else -1.0) for v in extremes)
        overshoot = max(0.0, (max_deviation - abs(val_range)) / abs(val_range))
    else:
        overshoot = 0.0

    # Fit candidate curves
    fits = []
    if abs(val_range) > 0 and dur_ms > 0:
        base_t = series[first_change][0]
        raw_pts = [
            (t - base_t, (v - start_val) / val_range)
            for t, v in series[first_change:]
            if t <= series[last_change][0] + dur_ms * 0.05
        ]

        for name, (x1, y1, x2, y2) in EASINGS.items():
            best_rmse = float("inf")
            best_duration = dur_ms

            # Test duration scaling factor from 1.0x to 1.8x
            for k_step in range(17):
                k = 1.0 + k_step * 0.05
                d = dur_ms * k
                valid_pts = [p for p in raw_pts if p[0] <= d * 1.05]
                if not valid_pts:
                    continue

                sse = sum(
                    (bezier_eval(x1, y1, x2, y2, min(1.0, max(0.0, pt[0] / d))) - pt[1]) ** 2
                    for pt in valid_pts
                )
                rmse = math.sqrt(sse / len(valid_pts))

                if rmse < best_rmse:
                    best_rmse = rmse
                    best_duration = round(d)

            fits.append({
                "name": name,
                "rmse": round(best_rmse, 4),
                "fitted_duration_ms": best_duration
            })

        fits.sort(key=lambda x: x["rmse"])

    # Spring physics estimation if overshoot detected
    spring_model = None
    if overshoot > 0.02:
        # Overshoot = exp(-pi * zeta / sqrt(1 - zeta^2))
        # ln(OS) = -pi * zeta / sqrt(1 - zeta^2)
        ln_os = math.log(max(0.001, overshoot))
        zeta = math.sqrt(ln_os**2 / (math.pi**2 + ln_os**2))
        settle_sec = dur_ms / 1000.0
        omega_n = 4.0 / (zeta * settle_sec) if (zeta * settle_sec) > 0 else 10.0
        stiffness = round(omega_n**2, 1)
        damping = round(2.0 * zeta * omega_n, 1)

        spring_model = {
            "damping_ratio_zeta": round(zeta, 3),
            "natural_frequency_rad_s": round(omega_n, 2),
            "suggested_framer_stiffness": stiffness,
            "suggested_framer_damping": damping,
            "overshoot_percentage": round(overshoot * 100, 1),
            "settle_time_ms": round(dur_ms, 1)
        }

    verdict = (
        f"Spring-like with {overshoot*100:.1f}% overshoot"
        if overshoot > 0.02
        else (f"{fits[0]['name']} (RMSE={fits[0]['rmse']})" if fits else "No detectable motion")
    )

    return {
        "samples_count": len(series),
        "start_val": round(start_val, 4),
        "end_val": round(end_val, 4),
        "delta": round(val_range, 4),
        "delay_ms": round(delay_ms, 1),
        "visible_duration_ms": round(dur_ms, 1),
        "overshoot_pct": round(overshoot * 100, 1),
        "verdict": verdict,
        "best_fits": fits[:5] if fits else [],
        "spring_physics": spring_model
    }

def main():
    parser = argparse.ArgumentParser(description="Reel Studio Easing & Spring Physics Calculator")
    parser.add_argument("--series", type=str, help="JSON list of [time_ms, value] pairs")
    parser.add_argument("--file", type=str, help="Path to JSON file containing samples")
    args = parser.parse_args()

    if args.series:
        data = json.loads(args.series)
    elif args.file:
        with open(args.file, "r", encoding="utf-8") as f:
            data = json.load(f)
    else:
        # Example demonstration series: easeOutExpo curve
        print("No input provided. Running demonstration on canonical easeOutExpo series:")
        data = [[t * 16.67, 100.0 * (1.0 - math.pow(2.0, -10.0 * (t / 60.0)))] for t in range(61)]

    result = fit_series(data)
    print(json.dumps(result, indent=2))

if __name__ == "__main__":
    main()
