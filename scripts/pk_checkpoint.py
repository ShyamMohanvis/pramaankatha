#!/usr/bin/env python3
"""Persistent Job Checkpointing & Crash Recovery for PramaanKatha."""

from __future__ import annotations

import datetime as dt
import hashlib
import json
import os
import subprocess
from pathlib import Path
from typing import Any

REPO_ROOT = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
DEFAULT_CHECKPOINT_DIR = REPO_ROOT / ".pk-checkpoints"

VALID_STAGES = (
    "research",
    "script",
    "storyboard",
    "voice",
    "audio",
    "rendering",
    "composition",
    "qa",
    "completed",
)


def _git_commit(root: Path = REPO_ROOT) -> str:
    p = subprocess.run(["git", "rev-parse", "HEAD"], cwd=str(root), capture_output=True, text=True, check=False)
    return p.stdout.strip() if p.returncode == 0 else "unknown"


def _sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


class CheckpointManager:
    def __init__(self, job_id: str, checkpoint_dir: Path = DEFAULT_CHECKPOINT_DIR) -> None:
        self.job_id = job_id
        self.checkpoint_dir = checkpoint_dir
        self.checkpoint_dir.mkdir(parents=True, exist_ok=True)
        self.path = self.checkpoint_dir / f"{job_id}.json"

    def init_or_load(self, all_scenes: list[str], input_hashes: dict[str, str] | None = None) -> dict[str, Any]:
        if self.path.is_file():
            return self.load()
        state: dict[str, Any] = {
            "schema_version": 2,
            "job_id": self.job_id,
            "repo_commit": _git_commit(),
            "current_stage": "research",
            "completed_scenes": [],
            "pending_scenes": list(all_scenes),
            "input_hashes": input_hashes or {},
            "output_hashes": {},
            "cache_keys": {},
            "artifact_locations": {},
            "resource_usage": {},
            "errors": [],
            "recovery_instructions": f"./pk repair --out renders/{self.job_id}.mp4",
            "updated_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        }
        self._atomic_save(state)
        return state

    def load(self) -> dict[str, Any]:
        if not self.path.is_file():
            raise FileNotFoundError(f"Checkpoint not found: {self.path}")
        try:
            data = json.loads(self.path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            quarantine = self.path.with_suffix(".corrupt.json")
            self.path.replace(quarantine)
            raise ValueError(f"Corrupted checkpoint quarantined to {quarantine}: {exc}") from exc
        for req in ("job_id", "current_stage", "completed_scenes", "pending_scenes"):
            if req not in data:
                raise ValueError(f"Invalid checkpoint schema: missing {req}")
        return data

    def verify_artifacts(self) -> list[str]:
        data = self.load()
        missing: list[str] = []
        for label, loc in data.get("artifact_locations", {}).items():
            p = Path(loc)
            if not p.is_file():
                missing.append(f"{label}:{loc}")
        return missing

    def update_stage(
        self,
        stage: str,
        *,
        completed_scene: str | None = None,
        cache_key: str | None = None,
        artifact_label: str | None = None,
        artifact_path: Path | None = None,
        resource_usage: dict[str, Any] | None = None,
        error: str | None = None,
    ) -> dict[str, Any]:
        state = self.load()
        state["current_stage"] = stage
        if completed_scene:
            if completed_scene not in state["completed_scenes"]:
                state["completed_scenes"].append(completed_scene)
            if completed_scene in state["pending_scenes"]:
                state["pending_scenes"].remove(completed_scene)
        if completed_scene and cache_key:
            state["cache_keys"][completed_scene] = cache_key
        if artifact_label and artifact_path and artifact_path.is_file():
            state["artifact_locations"][artifact_label] = str(artifact_path)
            state["output_hashes"][artifact_label] = _sha256_file(artifact_path)
        if resource_usage:
            state["resource_usage"].update(resource_usage)
        if error:
            state["errors"].append({"ts": dt.datetime.now(dt.timezone.utc).isoformat(), "error": error})
        state["updated_at"] = dt.datetime.now(dt.timezone.utc).isoformat()
        self._atomic_save(state)
        return state

    def _atomic_save(self, state: dict[str, Any]) -> None:
        tmp = self.path.with_suffix(".tmp")
        tmp.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
        tmp.replace(self.path)
