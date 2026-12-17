"""Authorized PramaanKatha narration generation and staging pipeline.

Reads ``productions/<production_id>/script.json`` (without altering it),
synthesizes or reuses cached shot narration via ``SanctionedElevenLabsClient``,
converts to 48kHz stereo WAV, validates duration/audio stream integrity, writes
``timing.json``, and stages the result via ``tools/stage_narration.py``.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional

WORKSPACE_ROOT = Path(__file__).resolve().parent.parent
TOOLS_DIR = WORKSPACE_ROOT / "tools"
for _p in (str(WORKSPACE_ROOT), str(TOOLS_DIR)):
    if _p not in sys.path:
        sys.path.insert(0, _p)

from tools.elevenlabs_client import (  # noqa: E402
    ExternalActionBlockedError,
    SanctionedElevenLabsClient,
    _ffprobe_audio_info,
    convert_to_master_wav,
    fail_closed_exit,
)
from tools.elevenlabs_executor import compute_script_digest  # noqa: E402
from tools.stage_narration import stage as stage_narration  # noqa: E402

DEFAULT_VOICE_ID = "czQ9pLzjRaF61EAYjcPC"
DEFAULT_MODEL_ID = "eleven_multilingual_v2"
DEFAULT_OUTPUT_FORMAT = "mp3_44100_128"
DEFAULT_VOICE_SETTINGS: Dict[str, Any] = {
    "stability": 0.72,
    "similarity_boost": 0.82,
    "style": 0.12,
    "use_speaker_boost": True,
    "speed": 0.85,
}


def _sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def _concat_wav_files(wav_paths: List[Path], output_wav: Path) -> None:
    output_wav.parent.mkdir(parents=True, exist_ok=True)
    concat_list = output_wav.with_suffix(".concat.txt")
    lines = [f"file '{p.resolve().as_posix()}'" for p in wav_paths]
    concat_list.write_text("\n".join(lines) + "\n", encoding="utf-8")
    try:
        cmd = [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat_list),
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "pcm_s16le",
            str(output_wav),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, check=False)
        if res.returncode != 0:
            raise RuntimeError(f"ffmpeg concat failed: {res.stderr}")
    finally:
        concat_list.unlink(missing_ok=True)


def run_production_narration(
    production_id: str,
    *,
    root: Path = WORKSPACE_ROOT,
    client: Optional[SanctionedElevenLabsClient] = None,
    voice_id: str = DEFAULT_VOICE_ID,
    model_id: str = DEFAULT_MODEL_ID,
    output_format: str = DEFAULT_OUTPUT_FORMAT,
    voice_settings: Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    """Synthesize and stage narration for a production from its immutable script.json."""
    root = Path(root).resolve()
    prod_dir = root / "productions" / production_id
    script_path = prod_dir / "script.json"
    if not script_path.exists():
        raise FileNotFoundError(f"Missing production script: {script_path}")

    script_data = json.loads(script_path.read_text(encoding="utf-8"))
    if str((script_data.get("narration") or {}).get("voice_status", "")).upper() == "APPROVED":
        raise PermissionError(f"Refusing to overwrite approved narration in {production_id}.")

    audio_dir = prod_dir / "audio"
    manifest_path = audio_dir / "narration_manifest.json"
    if manifest_path.is_file():
        existing_manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        if existing_manifest.get("voice_approved") or existing_manifest.get("publish_approved"):
            raise PermissionError(f"Refusing to overwrite approved audio manifest for {production_id}.")

    shots = script_data.get("shots") or script_data.get("shots_dialogue") or []
    if not shots:
        raise ValueError(f"No shots found in {script_path}")

    active_client = client or SanctionedElevenLabsClient(workspace_root=root)
    settings = voice_settings or dict(DEFAULT_VOICE_SETTINGS)

    shots_dir = audio_dir / "shots"
    shots_dir.mkdir(parents=True, exist_ok=True)

    full_narration_parts: List[str] = []
    for shot in shots:
        text = str(shot.get("narration") or shot.get("narration_exact_span") or "").strip()
        if text:
            full_narration_parts.append(text)
    full_script_text = " ".join(full_narration_parts)
    full_script_sha = compute_script_digest(full_script_text)

    shot_wavs: List[Path] = []
    timing_segments: List[Dict[str, Any]] = []
    provider_files: List[Dict[str, Any]] = []
    cursor_sec = 0.0
    total_credits = 0
    cache_hits = 0

    for idx, shot in enumerate(shots):
        shot_id = str(shot.get("id") or shot.get("shot_id") or f"shot_{idx + 1:02d}")
        text = str(shot.get("narration") or shot.get("narration_exact_span") or "").strip()
        if not text:
            continue
        shot_sha = compute_script_digest(text)
        result = active_client.synthesize(
            production_id=production_id,
            text=text,
            voice_id=voice_id,
            model_id=model_id,
            voice_settings=settings,
            output_format=output_format,
            script_sha256=shot_sha,
        )
        total_credits += int(result.get("credits_charged", 0))
        if result.get("status") == "CACHED":
            cache_hits += 1

        ext = "wav" if output_format.startswith("pcm_") else "mp3"
        provider_path = shots_dir / f"{shot_id}_provider.{ext}"
        provider_path.write_bytes(result["audio_bytes"])
        provider_files.append(
            {
                "shot_id": shot_id,
                "provider_file": str(provider_path.relative_to(root)),
                "provider_audio_sha256": result["audio_sha256"],
                "status": result["status"],
            }
        )

        shot_wav = shots_dir / f"{shot_id}.wav"
        info = convert_to_master_wav(result["audio_bytes"], shot_wav)
        dur = float(info["duration_seconds"])
        timing_segments.append(
            {
                "id": shot_id,
                "start_seconds": round(cursor_sec, 4),
                "end_seconds": round(cursor_sec + dur, 4),
                "duration_seconds": round(dur, 4),
                "timing_source": "ffprobe_decoded_shot_wav",
                "text": text,
            }
        )
        cursor_sec += dur
        shot_wavs.append(shot_wav)

    master_wav = audio_dir / "narration_master.wav"
    if len(shot_wavs) == 1:
        master_wav.write_bytes(shot_wavs[0].read_bytes())
    else:
        _concat_wav_files(shot_wavs, master_wav)

    master_info = _ffprobe_audio_info(master_wav)
    master_duration = float(master_info["duration_seconds"])
    if abs(master_duration - cursor_sec) > 0.05:
        raise RuntimeError(
            f"Decoded master WAV duration ({master_duration:.4f}s) diverges from shot sum ({cursor_sec:.4f}s)."
        )

    timing_payload = {
        "production_id": production_id,
        "script_sha256": full_script_sha,
        "duration_seconds": round(master_duration, 4),
        "shot_timing_source": "ffprobe_decoded_shot_wav",
        "word_timing_source": "ESTIMATED_PROPORTIONAL_UNALIGNED",
        "word_timings_verified": False,
        "segments": timing_segments,
    }
    timing_path = audio_dir / "timing.json"
    timing_path.write_text(json.dumps(timing_payload, indent=2, ensure_ascii=False), encoding="utf-8")

    manifest_payload = {
        "production_id": production_id,
        "narration": {"text": full_script_text},
        "script": full_script_text,
        "script_sha256": full_script_sha,
        "audio_sha256": _sha256_file(master_wav),
        "voice_id": voice_id,
        "model_id": model_id,
        "output_format": output_format,
        "voice_settings": settings,
        "credits_charged": total_credits,
        "cache_hits": cache_hits,
        "provider_files": provider_files,
        "word_timing_source": "ESTIMATED_PROPORTIONAL_UNALIGNED",
        "word_timings_verified": False,
    }
    manifest_path.write_text(json.dumps(manifest_payload, indent=2, ensure_ascii=False), encoding="utf-8")

    staged = stage_narration(
        root,
        master_wav,
        manifest_path.relative_to(root),
        timing_path.relative_to(root),
    )
    return {
        "production_id": production_id,
        "master_wav": str(master_wav),
        "timing_json": str(timing_path),
        "manifest_json": str(manifest_path),
        "staged": staged,
        "credits_charged": total_credits,
        "cache_hits": cache_hits,
    }


def main(argv: Optional[List[str]] = None) -> None:
    parser = argparse.ArgumentParser(description="Generate and stage sanctioned ElevenLabs narration.")
    parser.add_argument("--production", required=True, help="Production ID under productions/")
    parser.add_argument("--voice-id", default=DEFAULT_VOICE_ID)
    parser.add_argument("--model-id", default=DEFAULT_MODEL_ID)
    parser.add_argument("--studio-voice", action="store_true", help="Use the owner-authorized Studio narration executor.")
    args = parser.parse_args(argv)
    try:
        if args.studio_voice or args.production.startswith("pk_"):
            from tools.studio_voice_client import credential_path, render_narration
            if args.studio_voice or credential_path(staging=False).is_file():
                print(json.dumps(render_narration(args.production), indent=2))
                return
        summary = run_production_narration(
            args.production,
            voice_id=args.voice_id,
            model_id=args.model_id,
        )
        print(json.dumps(summary, indent=2))
    except ExternalActionBlockedError as exc:
        fail_closed_exit(exc)


if __name__ == "__main__":
    main()
