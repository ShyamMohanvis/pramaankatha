#!/usr/bin/env python3
"""Portable Hindi/Hinglish Audio & Sound Design Pipeline for PramaanKatha."""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
SOUND_LIB = REPO_ROOT / "audio" / "sound_design" / "library"


async def _synth_edge_tts(text: str, out_mp3: Path, voice: str = "hi-IN-MadhurNeural", rate: str = "-4%") -> bool:
    try:
        import edge_tts  # type: ignore

        communicate = edge_tts.Communicate(text, voice=voice, rate=rate)
        await communicate.save(str(out_mp3))
        return out_mp3.is_file() and out_mp3.stat().st_size > 512
    except Exception:
        return False


def _probe_duration(media_path: Path) -> float:
    p = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(media_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(p.stdout.strip())


def build_episode_audio(
    segments: list[dict[str, Any]],
    out_wav: Path,
    total_duration_s: float,
    ambience_rel: str = "wind/coastal_ocean_wind.wav",
    voice: str = "hi-IN-MadhurNeural",
) -> dict[str, Any]:
    """Synthesize narration segments, mix with CC0 ambience, and normalize to -15 LUFS."""
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    tmp_dir = out_wav.parent / "_audio_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)

    narration_parts: list[tuple[float, Path]] = []
    tts_mode = "edge-tts"
    limitations: list[str] = []

    for idx, seg in enumerate(segments):
        seg_mp3 = tmp_dir / f"seg_{idx:02d}.mp3"
        seg_wav = tmp_dir / f"seg_{idx:02d}.wav"
        ok = asyncio.run(_synth_edge_tts(seg["narration"], seg_mp3, voice=voice))
        if ok:
            subprocess.run(
                ["ffmpeg", "-y", "-i", str(seg_mp3), "-ar", "48000", "-ac", "2", str(seg_wav)],
                capture_output=True,
                check=True,
            )
            narration_parts.append((float(seg["start_s"]), seg_wav))
        else:
            tts_mode = "fallback_ambience_only"
            limitations.append(
                f"Segment {idx} TTS unavailable (offline or edge-tts unreachable); using ambience-only bed."
            )

    ambience_src = SOUND_LIB / ambience_rel
    if not ambience_src.is_file():
        # Fallback to generated soft pink/brown atmospheric bed
        ambience_src = tmp_dir / "fallback_ambience.wav"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-f",
                "lavfi",
                "-i",
                f"anoisesrc=color=brown:duration={total_duration_s}:amplitude=0.06",
                "-af",
                "lowpass=f=320",
                "-ar",
                "48000",
                "-ac",
                "2",
                str(ambience_src),
            ],
            capture_output=True,
            check=True,
        )

    raw_mix = tmp_dir / "raw_mix.wav"
    cmd = ["ffmpeg", "-y", "-stream_loop", "-1", "-i", str(ambience_src)]
    filter_parts = [f"[0:a]atrim=0:{total_duration_s},volume=0.38[amb]"]
    mix_inputs = ["[amb]"]

    for i, (start_s, wav_path) in enumerate(narration_parts, start=1):
        cmd.extend(["-i", str(wav_path)])
        delay_ms = max(0, int(round(start_s * 1000)))
        filter_parts.append(f"[{i}:a]adelay={delay_ms}|{delay_ms},volume=1.15[n{i}]")
        mix_inputs.append(f"[n{i}]")

    filter_parts.append(
        f"{''.join(mix_inputs)}amix=inputs={len(mix_inputs)}:duration=first:dropout_transition=0:normalize=0[mixed]"
    )
    filter_parts.append(
        f"[mixed]afade=t=in:st=0:d=0.4,afade=t=out:st={max(0.0, total_duration_s - 0.6):.2f}:d=0.6[faded]"
    )
    cmd.extend(["-filter_complex", ";".join(filter_parts), "-map", "[faded]", "-t", f"{total_duration_s:.3f}", "-ar", "48000", "-ac", "2", str(raw_mix)])
    subprocess.run(cmd, capture_output=True, check=True)

    # Loudness normalization (-15 LUFS, -1.5 dBTP)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(raw_mix),
            "-af",
            "loudnorm=I=-15:TP=-1.5:LRA=11",
            "-ar",
            "48000",
            "-ac",
            "2",
            str(out_wav),
        ],
        capture_output=True,
        check=True,
    )

    shutil.rmtree(tmp_dir, ignore_errors=True)
    return {
        "audio_path": str(out_wav),
        "duration_s": round(_probe_duration(out_wav), 3),
        "tts_mode": tts_mode,
        "voice": voice,
        "narration_segments": len(narration_parts),
        "ambience": str(ambience_src),
        "limitations": limitations,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Build PramaanKatha episode audio")
    parser.add_argument("--storyboard", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()

    sb = json.loads(args.storyboard.read_text(encoding="utf-8"))
    info = build_episode_audio(
        segments=sb["scenes"],
        out_wav=args.out,
        total_duration_s=float(sb["duration_s"]),
        ambience_rel=sb.get("ambience", "wind/coastal_ocean_wind.wav"),
    )
    print(json.dumps(info, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
