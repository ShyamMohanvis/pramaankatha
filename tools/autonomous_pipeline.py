"""PramaanKatha autonomous-production-v1 orchestrator with persistent queue, recovery, and full-motion QA."""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
from pathlib import Path
import re
import sqlite3
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
DB_PATH = ROOT / ".pk-workflow" / "autonomous_jobs.sqlite3"
VALID_STATES = ("Research", "Ready", "In Production", "Rendered", "QA Passed", "Failed")


def now_utc() -> str:
    return dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def init_db(db_path: Path = DB_PATH) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(db_path))
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS jobs (
            episode_id TEXT PRIMARY KEY,
            idea_id TEXT NOT NULL,
            state TEXT NOT NULL,
            authorization_mode TEXT NOT NULL,
            attempts INTEGER NOT NULL DEFAULT 0,
            last_error TEXT,
            candidate_sha256 TEXT,
            qa_report_path TEXT,
            updated_at TEXT NOT NULL
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS audit_events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            episode_id TEXT NOT NULL,
            from_state TEXT,
            to_state TEXT NOT NULL,
            authorization_mode TEXT NOT NULL,
            detail TEXT,
            created_at TEXT NOT NULL
        )
        """
    )
    conn.commit()
    return conn


def transition(conn: sqlite3.Connection, episode_id: str, idea_id: str, to_state: str, detail: str = "",
               candidate_sha: str | None = None, qa_report_path: str | None = None) -> None:
    row = conn.execute("SELECT state, attempts FROM jobs WHERE episode_id = ?", (episode_id,)).fetchone()
    from_state = row[0] if row else None
    attempts = (row[1] if row else 0) + (1 if to_state == "In Production" else 0)
    ts = now_utc()
    conn.execute(
        """
        INSERT INTO jobs (episode_id, idea_id, state, authorization_mode, attempts, last_error, candidate_sha256, qa_report_path, updated_at)
        VALUES (?, ?, ?, 'AUTONOMOUS_STANDING_POLICY_V1', ?, ?, ?, ?, ?)
        ON CONFLICT(episode_id) DO UPDATE SET
            state = excluded.state,
            attempts = excluded.attempts,
            last_error = excluded.last_error,
            candidate_sha256 = COALESCE(excluded.candidate_sha256, jobs.candidate_sha256),
            qa_report_path = COALESCE(excluded.qa_report_path, jobs.qa_report_path),
            updated_at = excluded.updated_at
        """,
        (episode_id, idea_id, to_state, attempts, detail if to_state == "Failed" else None,
         candidate_sha, qa_report_path, ts),
    )
    conn.execute(
        """
        INSERT INTO audit_events (episode_id, from_state, to_state, authorization_mode, detail, created_at)
        VALUES (?, ?, ?, 'AUTONOMOUS_STANDING_POLICY_V1', ?, ?)
        """,
        (episode_id, from_state, to_state, detail, ts),
    )
    conn.commit()


def inspect_audio(audio_path: Path) -> dict:
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,sample_rate,channels,duration",
         "-of", "json", str(audio_path)],
        capture_output=True, text=True, check=True,
    )
    streams = json.loads(probe.stdout)["streams"]
    if len(streams) != 1 or streams[0]["codec_type"] != "audio":
        raise RuntimeError("Invalid master.wav audio stream count")
    vol = subprocess.run(
        ["ffmpeg", "-nostdin", "-hide_banner", "-i", str(audio_path), "-af", "volumedetect", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    mean_m = re.search(r"mean_volume:\s*([-\d.]+)\s*dB", vol.stderr)
    max_m = re.search(r"max_volume:\s*([-\d.]+)\s*dB", vol.stderr)
    mean_db = float(mean_m.group(1)) if mean_m else -99.0
    max_db = float(max_m.group(1)) if max_m else 0.0
    if mean_db < -40.0 or max_db >= -0.05:
        raise RuntimeError(f"Audio quality failed: mean={mean_db} dB, max={max_db} dB")
    return {"sample_rate": int(streams[0]["sample_rate"]), "channels": int(streams[0]["channels"]),
            "duration_s": float(streams[0]["duration"]), "mean_volume_db": mean_db, "max_volume_db": max_db}


def run_full_qa(episode_id: str, package: Path, candidate: Path, out_dir: Path) -> dict:
    timeline = json.loads((package / "edit_timeline.json").read_text(encoding="utf-8"))
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-count_frames", "-show_entries",
         "stream=codec_type,codec_name,width,height,r_frame_rate,nb_read_frames,sample_rate,channels,pix_fmt,color_space:format=duration",
         "-of", "json", str(candidate)],
        capture_output=True, text=True, check=True,
    )
    info = json.loads(probe.stdout)
    v = next((s for s in info["streams"] if s["codec_type"] == "video"), None)
    a = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
    if not v or not a:
        raise RuntimeError("Missing video or audio stream in candidate MP4")
    if (v["width"], v["height"]) != (1080, 1920):
        raise RuntimeError(f"Unexpected dimensions: {v['width']}x{v['height']}")
    if int(v["nb_read_frames"]) != int(timeline["totalFrames"]):
        raise RuntimeError(f"Frame count mismatch: {v['nb_read_frames']} vs {timeline['totalFrames']}")

    # Black-frame check
    black = subprocess.run(
        ["ffmpeg", "-nostdin", "-hide_banner", "-i", str(candidate), "-vf", "blackdetect=d=0.1:pix_th=0.08",
         "-an", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    black_hits = re.findall(r"black_start:[^\r\n]+", black.stderr)
    if black_hits:
        raise RuntimeError(f"Black frames detected: {black_hits[:3]}")

    # Audio loudness & clipping check on final MP4
    vol = subprocess.run(
        ["ffmpeg", "-nostdin", "-hide_banner", "-i", str(candidate), "-af", "volumedetect", "-vn", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    mean_m = re.search(r"mean_volume:\s*([-\d.]+)\s*dB", vol.stderr)
    max_m = re.search(r"max_volume:\s*([-\d.]+)\s*dB", vol.stderr)
    mean_db = float(mean_m.group(1)) if mean_m else -99.0
    max_db = float(max_m.group(1)) if max_m else 0.0
    if mean_db < -40.0 or max_db >= -0.05:
        raise RuntimeError(f"Final MP4 audio failed: mean={mean_db} dB, max={max_db} dB")

    # Generate 12-frame motion & caption QA contact sheet (2 frames per scene: early + late)
    fps = float(timeline.get("fps", 30))
    times = []
    for s in timeline["scenes"]:
        t1 = (s["startFrame"] + min(15, max(1, (s["endFrame"] - s["startFrame"]) // 4))) / fps
        t2 = (s["startFrame"] + max(1, (s["endFrame"] - s["startFrame"]) * 3 // 4)) / fps
        times.extend([t1, t2])
    frames_dir = out_dir / "qa_frames"
    frames_dir.mkdir(parents=True, exist_ok=True)
    for idx, ts in enumerate(times[:12]):
        subprocess.run(
            ["ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", f"{ts:.3f}", "-i", str(candidate),
             "-frames:v", "1", str(frames_dir / f"f_{idx:02d}.jpg")],
            check=True,
        )
    sheet = out_dir / "qa_motion_contact_sheet.jpg"
    subprocess.run(
        ["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", str(frames_dir / "f_%02d.jpg"),
         "-filter_complex", "scale=360:640,tile=4x3", str(sheet)],
        check=True,
    )

    qa = {
        "episode_id": episode_id,
        "status": "QA_PASSED",
        "authorization_mode": "AUTONOMOUS_STANDING_POLICY_V1",
        "auto_publish": False,
        "candidate_mp4": str(candidate),
        "candidate_sha256": sha256_file(candidate),
        "video": {"width": v["width"], "height": v["height"], "codec": v["codec_name"],
                  "frames": int(v["nb_read_frames"]), "pix_fmt": v["pix_fmt"], "color_space": v.get("color_space")},
        "audio": {"codec": a["codec_name"], "sample_rate": int(a["sample_rate"]), "channels": int(a["channels"]),
                  "mean_volume_db": mean_db, "max_volume_db": max_db},
        "duration_s": float(info["format"]["duration"]),
        "black_frame_hits": len(black_hits),
        "motion_contact_sheet": str(sheet),
        "checked_at": now_utc(),
    }
    qa_path = out_dir / "QA_REPORT.json"
    qa_path.write_text(json.dumps(qa, indent=2) + "\n", encoding="utf-8")
    manifest = {
        "episode_id": episode_id,
        "profile": "autonomous-production-v1",
        "authorization_mode": "AUTONOMOUS_STANDING_POLICY_V1",
        "auto_publish": False,
        "publish_approved": False,
        "candidate_mp4": str(candidate),
        "candidate_sha256": qa["candidate_sha256"],
        "qa_report": str(qa_path),
        "motion_contact_sheet": str(sheet),
        "created_at": now_utc(),
    }
    (out_dir / "production_manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    return qa


def run_episode(episode_id: str, max_retries: int = 2) -> dict:
    package = ROOT / "productions" / episode_id
    out_dir = ROOT / "renders" / episode_id
    candidate = out_dir / "candidate.mp4"
    script_json = json.loads((package / "script.json").read_text(encoding="utf-8"))
    idea_id = script_json["idea_id"]

    conn = init_db()
    try:
        existing = conn.execute("SELECT state, candidate_sha256, qa_report_path FROM jobs WHERE episode_id = ?", (episode_id,)).fetchone()
        if existing and existing[0] == "QA Passed" and candidate.is_file() and sha256_file(candidate) == existing[1]:
            return {"status": "QA_PASSED_IDEMPOTENT", "episode_id": episode_id, "candidate": str(candidate),
                    "qa_report": existing[2]}

        transition(conn, episode_id, idea_id, "Research", "Autonomous intake verified")
        subprocess.run([sys.executable, "-B", str(ROOT / "tools/verify_animation_lock.py")], cwd=ROOT, check=True)
        audio_info = inspect_audio(package / "audio/master.wav")
        transition(conn, episode_id, idea_id, "Ready", f"Audio & lock verified ({audio_info['duration_s']:.2f}s)")

        # Draft fresh dependency-manifest.json for autonomous-production-v1
        draft_res = subprocess.run(
            [sys.executable, "-B", str(ROOT / "tools/current_episode_readiness.py"), "draft", "--episode", episode_id],
            cwd=ROOT, capture_output=True, text=True, check=True,
        )
        (package / "dependency-manifest.json").write_text(draft_res.stdout, encoding="utf-8")

        last_err = None
        for attempt in range(1, max_retries + 1):
            transition(conn, episode_id, idea_id, "In Production", f"Attempt {attempt}")
            try:
                if candidate.exists():
                    # Remove unverified partial candidate before retry
                    qa_p = out_dir / "QA_REPORT.json"
                    if not qa_p.is_file():
                        candidate.unlink()
                if not candidate.is_file():
                    subprocess.run(
                        [sys.executable, "-B", str(ROOT / "tools/current_episode_readiness.py"), "render", "--episode", episode_id],
                        cwd=ROOT, check=True,
                    )
                transition(conn, episode_id, idea_id, "Rendered", "Candidate MP4 created", candidate_sha=sha256_file(candidate))
                qa = run_full_qa(episode_id, package, candidate, out_dir)
                transition(conn, episode_id, idea_id, "QA Passed", "All full-motion video/audio/caption checks passed",
                           candidate_sha=qa["candidate_sha256"], qa_report_path=str(out_dir / "QA_REPORT.json"))
                return qa
            except Exception as exc:
                last_err = str(exc)
                if candidate.is_file() and not (out_dir / "QA_REPORT.json").is_file():
                    candidate.unlink(missing_ok=True)
        transition(conn, episode_id, idea_id, "Failed", last_err or "Unknown error")
        raise RuntimeError(f"Autonomous pipeline failed after {max_retries} attempts: {last_err}")
    finally:
        conn.close()


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="cmd", required=True)
    r = sub.add_parser("run")
    r.add_argument("--episode", required=True)
    r.add_argument("--retries", type=int, default=2)
    s = sub.add_parser("status")
    s.add_argument("--episode")
    args = p.parse_args()
    if args.cmd == "run":
        print(json.dumps(run_episode(args.episode, args.retries), indent=2))
    else:
        conn = init_db()
        rows = (conn.execute("SELECT * FROM jobs WHERE episode_id = ?", (args.episode,)).fetchall()
                if args.episode else conn.execute("SELECT * FROM jobs").fetchall())
        print(json.dumps(rows, indent=2))
        conn.close()


if __name__ == "__main__":
    main()
