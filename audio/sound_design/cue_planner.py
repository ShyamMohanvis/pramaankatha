"""
cue_planner.py - Frame-Accurate Sound Cue Planner
Translates animation sound events into precisely aligned audio playback commands,
compensating for audio onset/attack delays and managing stereo panning and gain.
"""

import os
import json
from pathlib import Path
from typing import List, Dict, Any, Optional

REEL_ROOT = Path(r"D:\Video maker\reel")
SOUND_DESIGN_DIR = REEL_ROOT / "audio" / "sound_design"
LIBRARY_ROOT = SOUND_DESIGN_DIR / "library"

class CuePlanner:
    """Plans frame-accurate sound playback events from a sound_events manifest."""

    def __init__(self, sound_catalog: Dict[str, Any], fps: float = 30.0):
        self.sound_catalog = sound_catalog
        self.fps = fps

    def plan_cues_from_manifest(self, manifest_data: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        Translates sound events to frame-accurate audio cues.
        time_seconds = frame / fps - (attack_ms / 1000.0)
        """
        events = manifest_data.get("sound_events", [])
        cues = []
        
        for ev in events:
            sound_file_rel = ev.get("sound_file")
            if not sound_file_rel:
                continue
                
            sound_path = SOUND_DESIGN_DIR / sound_file_rel
            if not sound_path.exists():
                print(f"[WARN] Audio file missing: {sound_path}")
                continue
                
            frame = ev.get("frame", 0)
            nominal_time = frame / self.fps
            
            # Lookup attack onset compensation from catalog
            asset_id = sound_path.stem
            asset_meta = self.sound_catalog.get("assets", {}).get(asset_id, {})
            attack_ms = asset_meta.get("attack_ms", 15)
            
            # Compensate for attack delay so audible onset matches visual frame
            compensated_time = max(0.0, nominal_time - (attack_ms / 1000.0))
            
            gain_db = ev.get("gain_db", 0.0)
            pan = ev.get("pan", 0.0)
            duration_ms = ev.get("duration_ms", 1000)
            
            cues.append({
                "cue_id": ev.get("event_id"),
                "scene_id": ev.get("scene_id"),
                "frame": frame,
                "nominal_time_sec": round(nominal_time, 4),
                "start_time_sec": round(compensated_time, 4),
                "file_path": str(sound_path),
                "relative_path": sound_file_rel,
                "category": ev.get("type"),
                "object": ev.get("object"),
                "gain_db": gain_db,
                "pan": pan,
                "duration_sec": round(duration_ms / 1000.0, 3),
                "required": ev.get("required", True),
                "notes": ev.get("notes", "")
            })
            
        # Sort chronologically by start_time_sec
        cues.sort(key=lambda x: x["start_time_sec"])
        return cues
