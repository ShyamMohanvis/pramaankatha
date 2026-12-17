#!/usr/bin/env python3
"""Portable Hindi/Hinglish Audio & Sound Design Pipeline (V2) for PramaanKatha."""

from __future__ import annotations

import argparse
import json
import math
import os
import shutil
import subprocess
import sys
from array import array
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.voice_intelligence import estimate_word_timestamps, synthesize_sentence

SOUND_LIB = REPO_ROOT / "audio" / "sound_design" / "library"


def _probe_duration(media_path: Path) -> float:
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(media_path)],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(p.stdout.strip())


def detect_audio_onsets(audio_path: Path, threshold: float = 0.015) -> dict[str, Any]:
    """Detect RMS energy onsets and estimate rhythmic pulse intervals via FFmpeg PCM."""
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(audio_path), "-vn", "-ac", "1", "-ar", "8000", "-f", "f32le", "-"],
        capture_output=True,
        check=True,
    ).stdout
    samples = array("f")
    samples.frombytes(raw)
    hop = 160  # 20ms @ 8kHz
    energy = [math.sqrt(sum(x * x for x in samples[i : i + hop]) / hop) for i in range(0, len(samples) - hop + 1, hop)]
    onsets: list[float] = []
    for i in range(1, len(energy)):
        if energy[i] - energy[i - 1] > threshold:
            t = round(i * 0.02, 2)
            if not onsets or (t - onsets[-1]) >= 0.25:
                onsets.append(t)
    return {"onset_count": len(onsets), "onsets_s": onsets[:30]}


def build_episode_audio(
    segments: list[dict[str, Any]],
    out_wav: Path,
    total_duration_s: float,
    ambience_rel: str = "wind/coastal_ocean_wind.wav",
    voice: str = "hi-IN-MadhurNeural",
    include_music_bed: bool = True,
    sfx_events: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    """Synthesize cached narration + timestamps, mix with CC0 ambience/SFX, duck & master to -15 LUFS."""
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    tmp_dir = out_wav.parent / "_audio_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)

    narration_parts: list[tuple[float, Path]] = []
    word_timestamps: list[dict[str, Any]] = []
    providers_used: set[str] = set()
    limitations: list[str] = []

    for idx, seg in enumerate(segments):
        text = (seg.get("narration") or "").strip()
        if not text:
            continue
        seg_wav = tmp_dir / f"seg_{idx:02d}.wav"
        info = synthesize_sentence(text, seg_wav, voice=voice, is_shloka=bool(seg.get("is_shloka", False)))
        providers_used.add(info["provider"])
        if info.get("limitation"):
            limitations.append(info["limitation"])
        if info["duration_s"] > 0 and seg_wav.is_file():
            start_s = float(seg["start_s"])
            narration_parts.append((start_s, seg_wav))
            word_timestamps.extend(estimate_word_timestamps(text, start_s, info["duration_s"]))

    ambience_src = SOUND_LIB / ambience_rel
    if not include_music_bed:
        # Native-Instagram-ready clean narration + SFX bed (near-silent room tone floor)
        ambience_src = tmp_dir / "clean_floor.wav"
        subprocess.run(
            ["ffmpeg", "-y", "-f", "lavfi", "-i", f"anullsrc=r=48000:cl=stereo:d={total_duration_s}", str(ambience_src)],
            capture_output=True,
            check=True,
        )
    elif not ambience_src.is_file():
        ambience_src = tmp_dir / "fallback_ambience.wav"
        subprocess.run(
            [
                "ffmpeg", "-y", "-f", "lavfi",
                "-i", f"anoisesrc=color=brown:duration={total_duration_s}:amplitude=0.06",
                "-af", "lowpass=f=320", "-ar", "48000", "-ac", "2", str(ambience_src),
            ],
            capture_output=True,
            check=True,
        )

    raw_mix = tmp_dir / "raw_mix.wav"
    cmd = ["ffmpeg", "-y", "-stream_loop", "-1", "-i", str(ambience_src)]
    amb_vol = "0.34" if include_music_bed else "0.0"
    filter_parts = [f"[0:a]atrim=0:{total_duration_s},volume={amb_vol}[amb]"]
    mix_inputs = ["[amb]"]
    in_idx = 1

    for start_s, wav_path in narration_parts:
        cmd.extend(["-i", str(wav_path)])
        delay_ms = max(0, int(round(start_s * 1000)))
        filter_parts.append(f"[{in_idx}:a]adelay={delay_ms}|{delay_ms},highpass=f=85,volume=1.2[n{in_idx}]")
        mix_inputs.append(f"[n{in_idx}]")
        in_idx += 1

    for sfx in (sfx_events or []):
        sfx_path = SOUND_LIB / sfx["rel_path"]
        if sfx_path.is_file():
            cmd.extend(["-i", str(sfx_path)])
            delay_ms = max(0, int(round(float(sfx["start_s"]) * 1000)))
            vol = float(sfx.get("volume", 0.45))
            filter_parts.append(f"[{in_idx}:a]adelay={delay_ms}|{delay_ms},volume={vol}[s{in_idx}]")
            mix_inputs.append(f"[s{in_idx}]")
            in_idx += 1

    filter_parts.append(f"{''.join(mix_inputs)}amix=inputs={len(mix_inputs)}:duration=first:dropout_transition=0:normalize=0[mixed]")
    filter_parts.append(f"[mixed]afade=t=in:st=0:d=0.4,afade=t=out:st={max(0.0, total_duration_s - 0.6):.2f}:d=0.6[faded]")
    cmd.extend(["-filter_complex", ";".join(filter_parts), "-map", "[faded]", "-t", f"{total_duration_s:.3f}", "-ar", "48000", "-ac", "2", str(raw_mix)])
    subprocess.run(cmd, capture_output=True, check=True)

    subprocess.run(
        ["ffmpeg", "-y", "-i", str(raw_mix), "-af", "loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "2", str(out_wav)],
        capture_output=True,
        check=True,
    )

    shutil.rmtree(tmp_dir, ignore_errors=True)
    return {
        "audio_path": str(out_wav),
        "duration_s": round(_probe_duration(out_wav), 3),
        "tts_mode": ",".join(sorted(providers_used)) if providers_used else "none",
        "voice": voice,
        "narration_segments": len(narration_parts),
        "word_timestamps_count": len(word_timestamps),
        "include_music_bed": include_music_bed,
        "ambience": str(ambience_src) if include_music_bed else "omitted_for_native_ig",
        "limitations": sorted(set(limitations)),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Build PramaanKatha episode audio (V2)")
    parser.add_argument("--storyboard", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--native-ig-clean", action="store_true")
    args = parser.parse_args()

    sb = json.loads(args.storyboard.read_text(encoding="utf-8"))
    info = build_episode_audio(
        segments=sb["scenes"],
        out_wav=args.out,
        total_duration_s=float(sb["duration_s"]),
        ambience_rel=sb.get("ambience", "wind/coastal_ocean_wind.wav"),
        include_music_bed=not args.native_ig_clean,
        sfx_events=sb.get("sfx_events"),
    )
    print(json.dumps(info, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
