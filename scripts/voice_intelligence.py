#!/usr/bin/env python3
"""Provider-independent Hindi & Sanskrit Voice Intelligence Engine."""

from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import os
import re
import shutil
import subprocess
import unicodedata
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
TTS_CACHE_DIR = REPO_ROOT / ".pk-cache" / "tts"

# Pronunciation dictionary for Sanskrit-derived names & terms to improve TTS clarity
SANSKRIT_PRONUNCIATION_DICT: dict[str, str] = {
    "हनुमान": "हनुमान्",
    "जाम्बवान": "जाम्बवान्",
    "श्रीराम": "श्री राम",
    "अर्जुन": "अर्जुन",
    "भीष्म": "भीष्म",
    "कर्ण": "कर्ण",
    "द्रोणाचार्य": "द्रोणा-चार्य",
    "अश्वत्थामा": "अश्वत्थामा",
    "सुदर्शन चक्र": "सुदर्शन चक्र",
    "संजीवनी": "संजीवनी",
    "जटायु": "जटायु",
    "ध्रुव": "ध्रुव",
    "प्रह्लाद": "प्रह्लाद",
    "कुरुक्षेत्र": "कुरु-क्षेत्र",
    "किष्किन्धा": "किष्किन्धा",
}

BENCHMARK_WORDS = [
    "हनुमान",
    "जाम्बवान",
    "श्रीराम",
    "अर्जुन",
    "भीष्म",
    "कर्ण",
    "द्रोणाचार्य",
    "अश्वत्थामा",
    "सुदर्शन चक्र",
    "संजीवनी",
]


def normalize_devanagari(text: str) -> str:
    """Normalize Unicode NFC, clean zero-width artifacts, and preserve natural danda pauses."""
    norm = unicodedata.normalize("NFC", text)
    norm = norm.replace("\u200c", "").replace("\u200d", "")
    norm = re.sub(r"\s+", " ", norm).strip()
    return norm


def apply_pronunciation_dict(text: str, is_shloka: bool = False) -> str:
    out = normalize_devanagari(text)
    for k, v in SANSKRIT_PRONUNCIATION_DICT.items():
        out = out.replace(k, v)
    if is_shloka:
        out = out.replace("॥", "। । ").replace("।", "। ")
    return out


def estimate_word_timestamps(text: str, start_s: float, duration_s: float) -> list[dict[str, Any]]:
    words = [w for w in normalize_devanagari(text).split(" ") if w]
    if not words or duration_s <= 0:
        return []
    total_chars = sum(len(w) for w in words) or len(words)
    cursor = start_s
    out: list[dict[str, Any]] = []
    for w in words:
        w_dur = duration_s * (len(w) / total_chars)
        out.append({"word": w, "start_s": round(cursor, 3), "end_s": round(cursor + w_dur, 3)})
        cursor += w_dur
    return out


async def _synth_edge(text: str, out_mp3: Path, voice: str, rate: str) -> bool:
    try:
        import edge_tts  # type: ignore

        comm = edge_tts.Communicate(text, voice=voice, rate=rate)
        await comm.save(str(out_mp3))
        return out_mp3.is_file() and out_mp3.stat().st_size > 512
    except Exception:
        return False


def _synth_espeak_fallback(text: str, out_wav: Path) -> bool:
    espeak = shutil.which("espeak-ng") or shutil.which("espeak")
    if not espeak:
        return False
    proc = subprocess.run([espeak, "-v", "hi", "-w", str(out_wav), text], capture_output=True, check=False)
    return proc.returncode == 0 and out_wav.is_file() and out_wav.stat().st_size > 512


def _probe_wav(wav_path: Path) -> dict[str, Any]:
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "stream=sample_rate,channels,duration", "-of", "json", str(wav_path)],
        capture_output=True,
        text=True,
        check=True,
    )
    st = json.loads(p.stdout)["streams"][0]
    return {"duration_s": round(float(st["duration"]), 3), "sample_rate": int(st["sample_rate"]), "channels": int(st["channels"])}


def synthesize_sentence(
    text: str,
    out_wav: Path,
    *,
    voice: str = "hi-IN-MadhurNeural",
    rate: str = "-4%",
    is_shloka: bool = False,
    owner_audio_path: Path | None = None,
    cache_dir: Path = TTS_CACHE_DIR,
) -> dict[str, Any]:
    """Synthesize or load cached WAV for a single Hindi/Sanskrit sentence."""
    spoken = apply_pronunciation_dict(text, is_shloka=is_shloka)
    cache_dir.mkdir(parents=True, exist_ok=True)
    out_wav.parent.mkdir(parents=True, exist_ok=True)

    if owner_audio_path and owner_audio_path.is_file():
        subprocess.run(["ffmpeg", "-y", "-i", str(owner_audio_path), "-ar", "48000", "-ac", "2", str(out_wav)], capture_output=True, check=True)
        return {"provider": "owner_recorded", "spoken_text": spoken, "cached": False, **_probe_wav(out_wav)}

    key = hashlib.sha256(f"{voice}|{rate}|{spoken}".encode("utf-8")).hexdigest()[:20]
    cached_wav = cache_dir / f"{key}.wav"
    if cached_wav.is_file() and cached_wav.stat().st_size > 1024:
        shutil.copy2(cached_wav, out_wav)
        return {"provider": "edge-tts-cache", "spoken_text": spoken, "cached": True, **_probe_wav(out_wav)}

    tmp_mp3 = cache_dir / f"{key}.mp3"
    if asyncio.run(_synth_edge(spoken, tmp_mp3, voice=voice, rate=rate)):
        subprocess.run(["ffmpeg", "-y", "-i", str(tmp_mp3), "-ar", "48000", "-ac", "2", str(cached_wav)], capture_output=True, check=True)
        tmp_mp3.unlink(missing_ok=True)
        shutil.copy2(cached_wav, out_wav)
        return {"provider": "edge-tts", "spoken_text": spoken, "cached": False, **_probe_wav(out_wav)}

    if _synth_espeak_fallback(spoken, cached_wav):
        shutil.copy2(cached_wav, out_wav)
        return {"provider": "espeak-ng-offline", "spoken_text": spoken, "cached": False, "limitation": "Offline robotic synthesis; owner-recorded audio recommended for release.", **_probe_wav(out_wav)}

    return {"provider": "none", "spoken_text": spoken, "cached": False, "duration_s": 0.0, "limitation": "No online or offline Hindi TTS available; supply owner-recorded narration."}


def run_pronunciation_benchmark(out_dir: Path) -> dict[str, Any]:
    out_dir.mkdir(parents=True, exist_ok=True)
    results: list[dict[str, Any]] = []
    for idx, word in enumerate(BENCHMARK_WORDS):
        wav = out_dir / f"word_{idx:02d}.wav"
        info = synthesize_sentence(word, wav)
        results.append({"word": word, "wav": str(wav), **info})
    report = {
        "word_count": len(results),
        "generated_count": sum(1 for r in results if r["duration_s"] > 0),
        "results": results,
    }
    (out_dir / "pronunciation_benchmark.json").write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    return report


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Hindi & Sanskrit Voice Intelligence")
    sub = parser.add_subparsers(dest="cmd", required=True)
    p_bench = sub.add_parser("benchmark-pronunciation")
    p_bench.add_argument("--out-dir", type=Path, default=REPO_ROOT / ".pk-cache" / "pronunciation_bench")
    args = parser.parse_args(argv)
    if args.cmd == "benchmark-pronunciation":
        rep = run_pronunciation_benchmark(args.out_dir)
        print(json.dumps(rep, indent=2, ensure_ascii=False))
        return 0 if rep["generated_count"] == rep["word_count"] else 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
