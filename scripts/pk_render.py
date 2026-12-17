#!/usr/bin/env python3
"""Resource-aware, SHA-256 scene-cached PramaanKatha Cloud Render Orchestrator."""

from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.pk_audio import build_episode_audio
from shared.runtime_env import find_browser, inspect_environment

RENDERER_VERSION = "1.0.0"


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def compute_scene_cache_key(
    bundle_sha: str,
    scene: dict[str, Any],
    width: int,
    height: int,
    fps: int,
    fonts_hash: str,
    episode_id: str = "",
) -> str:
    payload = json.dumps(
        {
            "renderer_version": RENDERER_VERSION,
            "episode_id": episode_id,
            "bundle_sha": bundle_sha,
            "scene": scene,
            "width": width,
            "height": height,
            "fps": fps,
            "fonts_hash": fonts_hash,
        },
        sort_keys=True,
    ).encode("utf-8")
    return _sha256_bytes(payload)


def build_stage_bundle(entry_ts: Path, stage_dir: Path) -> tuple[Path, str]:
    stage_dir.mkdir(parents=True, exist_ok=True)
    bundle_js = stage_dir / "benchmark_bundle.js"
    stage_html = stage_dir / "stage.html"

    stage_html.write_text(
        """<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8">
  <title>PramaanKatha Cloud Stage</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #07050C; width: 1080px; height: 1920px; overflow: hidden; }
    #previewCanvas { width: 1080px; height: 1920px; display: block; background: #000; }
  </style>
</head>
<body>
  <canvas id="previewCanvas" width="1080" height="1920"></canvas>
  <script src="benchmark_bundle.js"></script>
</body>
</html>
""",
        encoding="utf-8",
    )

    esbuild_bin = REPO_ROOT / "node_modules" / ".bin" / ("esbuild.cmd" if os.name == "nt" else "esbuild")
    if not esbuild_bin.is_file():
        esbuild_cmd = ["npx", "esbuild"]
    else:
        esbuild_cmd = [str(esbuild_bin)]

    cmd = [
        *esbuild_cmd,
        str(entry_ts),
        "--bundle",
        f"--outfile={bundle_js}",
        "--format=iife",
        "--target=chrome120",
    ]
    proc = subprocess.run(cmd, cwd=str(REPO_ROOT), capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(f"esbuild failed: {proc.stderr or proc.stdout}")
    return stage_html, _sha256_file(bundle_js)


def _render_single_scene(
    episode_id: str,
    scene_idx: int,
    scene: dict[str, Any],
    stage_html: Path,
    cache_mp4: Path,
    width: int,
    height: int,
    fps: int,
    browser_path: str | None,
) -> dict[str, Any]:
    frames = int(round(float(scene["duration_s"]) * fps))
    worker = REPO_ROOT / "scripts" / "pk_render_worker.mjs"
    cmd = [
        "node",
        str(worker),
        "--stage",
        str(stage_html),
        "--out",
        str(cache_mp4),
        "--episode",
        episode_id,
        "--scene-idx",
        str(scene_idx),
        "--frames",
        str(frames),
        "--fps",
        str(fps),
        "--width",
        str(width),
        "--height",
        str(height),
    ]
    if browser_path:
        cmd.extend(["--browser", browser_path])

    proc = subprocess.run(cmd, cwd=str(REPO_ROOT), capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(f"Scene {scene['id']} render failed:\n{proc.stderr}\n{proc.stdout}")
    stats = json.loads(proc.stdout.strip().splitlines()[-1])
    stats["scene_id"] = scene["id"]
    stats["cached"] = False
    return stats


def render_episode(
    storyboard_path: Path,
    entry_ts: Path,
    out_mp4: Path,
    *,
    preview: bool = False,
    concurrency: int | None = None,
    only_scenes: set[str] | None = None,
    use_cache: bool = True,
    cache_dir: Path | None = None,
) -> dict[str, Any]:
    t_wall_start = time.perf_counter()
    env_info = inspect_environment(REPO_ROOT)
    if not env_info["ok"]:
        raise RuntimeError(f"Preflight failed, missing critical tools: {env_info['missing_critical']}")

    sb = json.loads(storyboard_path.read_text(encoding="utf-8"))
    width = 540 if preview else int(sb.get("width", 1080))
    height = 960 if preview else int(sb.get("height", 1920))
    fps = 15 if preview else int(sb.get("fps", 30))

    effective_conc = concurrency if concurrency is not None else int(env_info["recommended_concurrency"])
    effective_conc = max(1, min(2, effective_conc))

    cache_root = cache_dir or (REPO_ROOT / ".pk-cache")
    stage_dir = cache_root / "stage"
    scenes_cache_dir = cache_root / "scenes"
    scenes_cache_dir.mkdir(parents=True, exist_ok=True)

    stage_html, bundle_sha = build_stage_bundle(entry_ts, stage_dir)
    fonts_hash = _sha256_bytes(json.dumps(env_info["fonts"], sort_keys=True).encode("utf-8"))[:16]
    browser_path = find_browser(REPO_ROOT)

    scenes = sb["scenes"]
    episode_id = sb["episode_id"]
    scene_outputs: list[tuple[int, dict[str, Any], Path, bool]] = []
    for idx, sc in enumerate(scenes):
        key = compute_scene_cache_key(bundle_sha, sc, width, height, fps, fonts_hash, episode_id=episode_id)
        sc_mp4 = scenes_cache_dir / f"{episode_id}_{sc['id']}_{key[:16]}.mp4"
        need_render = (not use_cache) or (not sc_mp4.is_file()) or (only_scenes is not None and sc["id"] in only_scenes)
        if only_scenes is not None and sc["id"] not in only_scenes and sc_mp4.is_file():
            need_render = False
        scene_outputs.append((idx, sc, sc_mp4, need_render))

    t_render_start = time.perf_counter()
    scene_stats: list[dict[str, Any]] = []
    to_render = [item for item in scene_outputs if item[3]]

    if effective_conc == 1 or len(to_render) <= 1:
        for idx, sc, sc_mp4, _ in to_render:
            scene_stats.append(_render_single_scene(episode_id, idx, sc, stage_html, sc_mp4, width, height, fps, browser_path))
    else:
        with concurrent.futures.ThreadPoolExecutor(max_workers=effective_conc) as pool:
            futs = [
                pool.submit(_render_single_scene, episode_id, idx, sc, stage_html, sc_mp4, width, height, fps, browser_path)
                for idx, sc, sc_mp4, _ in to_render
            ]
            for fut in concurrent.futures.as_completed(futs):
                scene_stats.append(fut.result())

    for idx, sc, sc_mp4, need in scene_outputs:
        if not need:
            scene_stats.append({
                "scene_idx": idx,
                "scene_id": sc["id"],
                "frames": int(round(float(sc["duration_s"]) * fps)),
                "fps": fps,
                "width": width,
                "height": height,
                "elapsed_s": 0.0,
                "cached": True,
                "failed_frames": 0,
                "out_mp4": str(sc_mp4),
            })
    scene_stats.sort(key=lambda x: x["scene_idx"])
    render_only_s = time.perf_counter() - t_render_start

    # Concatenate scenes
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    concat_txt = cache_root / f"concat_{sb['episode_id']}.txt"
    concat_txt.write_text(
        "\n".join(f"file '{Path(sc_mp4).resolve().as_posix()}'" for _, _, sc_mp4, _ in scene_outputs) + "\n",
        encoding="utf-8",
    )
    video_only_mp4 = cache_root / f"{sb['episode_id']}_video.mp4"
    subprocess.run(
        ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt), "-c", "copy", str(video_only_mp4)],
        capture_output=True,
        check=True,
    )

    # Build audio
    audio_wav = cache_root / f"{sb['episode_id']}_master.wav"
    audio_info = build_episode_audio(
        segments=scenes,
        out_wav=audio_wav,
        total_duration_s=float(sb["duration_s"]),
        ambience_rel=sb.get("ambience", "wind/coastal_ocean_wind.wav"),
        sfx_events=sb.get("sfx_events"),
    )

    # Atomic final mux
    tmp_final = out_mp4.with_suffix(".tmp.mp4")
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(video_only_mp4),
            "-i",
            str(audio_wav),
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-ar",
            "48000",
            "-shortest",
            "-movflags",
            "+faststart",
            str(tmp_final),
        ],
        capture_output=True,
        check=True,
    )
    tmp_final.replace(out_mp4)

    total_wall_s = time.perf_counter() - t_wall_start
    total_frames = sum(s["frames"] for s in scene_stats)
    failed_frames = sum(s.get("failed_frames", 0) for s in scene_stats)

    return {
        "episode_id": sb["episode_id"],
        "output_mp4": str(out_mp4),
        "output_bytes": out_mp4.stat().st_size,
        "width": width,
        "height": height,
        "fps": fps,
        "total_frames": total_frames,
        "failed_frames": failed_frames,
        "concurrency_used": effective_conc,
        "cache_hits": sum(1 for s in scene_stats if s.get("cached")),
        "cache_misses": sum(1 for s in scene_stats if not s.get("cached")),
        "render_only_s": round(render_only_s, 3),
        "total_wall_s": round(total_wall_s, 3),
        "avg_render_fps": round(total_frames / render_only_s, 2) if render_only_s > 0 else 0.0,
        "audio": audio_info,
        "scenes": scene_stats,
        "environment": {
            "platform": env_info["platform"],
            "cpu_count": env_info["cpu_count"],
            "cgroup_cpu_quota": env_info["cgroup_cpu_quota"],
            "ram_available_gb": env_info["ram_available_gb"],
            "cgroup_memory_limit_gb": env_info["cgroup_memory_limit_gb"],
        },
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="PramaanKatha Cloud Render Orchestrator")
    parser.add_argument("--storyboard", type=Path, default=REPO_ROOT / "cloud_engine" / "benchmark_storyboard.json")
    parser.add_argument("--entry", type=Path, default=REPO_ROOT / "cloud_engine" / "benchmark_entry.ts")
    parser.add_argument("--out", type=Path, default=REPO_ROOT / "renders" / "benchmark_48s.mp4")
    parser.add_argument("--preview", action="store_true")
    parser.add_argument("--concurrency", type=int, default=None, choices=(1, 2))
    parser.add_argument("--scenes", default="", help="Comma-separated scene IDs to selectively re-render")
    parser.add_argument("--no-cache", action="store_true")
    args = parser.parse_args(argv)

    only = {s.strip() for s in args.scenes.split(",") if s.strip()} if args.scenes else None
    report = render_episode(
        storyboard_path=args.storyboard,
        entry_ts=args.entry,
        out_mp4=args.out,
        preview=args.preview,
        concurrency=args.concurrency,
        only_scenes=only,
        use_cache=not args.no_cache,
    )
    print(json.dumps(report, indent=2))
    return 0 if report["failed_frames"] == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
