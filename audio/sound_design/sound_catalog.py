"""
sound_catalog.py - Local Sound Library Catalog & Deduplication Manager
Maintains the machine-readable catalog of all standard 48kHz audio recordings.
"""

import os
import json
import subprocess
from pathlib import Path
from typing import Dict, Any, List, Optional
try:
    from .license_validator import calculate_sha256
except ImportError:
    from license_validator import calculate_sha256

def inspect_audio_file(file_path: Path) -> Dict[str, Any]:
    """Inspects technical properties of an audio file using ffprobe and ffmpeg astats."""
    probe_cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_streams", "-show_format", str(file_path)
    ]
    res = subprocess.run(probe_cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8")
    info = json.loads(res.stdout) if res.stdout else {}
    
    stream = info.get("streams", [{}])[0]
    format_info = info.get("format", {})
    
    duration = float(format_info.get("duration", stream.get("duration", 0)))
    sample_rate = int(stream.get("sample_rate", 48000))
    channels = int(stream.get("channels", 2))
    
    # Measure integrated loudness and true peak with ffmpeg ebur128
    ebur_cmd = [
        "ffmpeg", "-i", str(file_path),
        "-filter_complex", "ebur128=peak=true",
        "-f", "null", "-"
    ]
    ebur_res = subprocess.run(ebur_cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8")
    
    lufs = -24.0
    true_peak = -6.0
    for line in ebur_res.stderr.splitlines():
        if "Integrated loudness:" in line:
            parts = line.split(":")
            if len(parts) > 1 and "LUFS" in parts[1]:
                try:
                    lufs = float(parts[1].replace("LUFS", "").strip())
                except ValueError:
                    pass
        elif "True peak:" in line:
            parts = line.split(":")
            if len(parts) > 1 and "dBTP" in parts[1]:
                try:
                    true_peak = float(parts[1].replace("dBTP", "").strip())
                except ValueError:
                    pass

    return {
        "duration_sec": round(duration, 3),
        "sample_rate": sample_rate,
        "channels": channels,
        "integrated_lufs": round(lufs, 1),
        "true_peak_dbtp": round(true_peak, 1)
    }

class SoundCatalog:
    """Manages sound_catalog.json for all audio recordings in library/."""
    
    def __init__(self, catalog_path: Path, library_root: Path):
        self.catalog_path = catalog_path
        self.library_root = library_root
        self.catalog: Dict[str, Any] = {
            "version": "1.0",
            "categories": {},
            "assets": {}
        }
        self.load()

    def load(self):
        if self.catalog_path.exists():
            try:
                with open(self.catalog_path, "r", encoding="utf-8") as f:
                    self.catalog = json.load(f)
            except Exception:
                pass

    def save(self):
        from datetime import datetime, timezone
        self.catalog["updated_at"] = datetime.now(timezone.utc).isoformat()
        with open(self.catalog_path, "w", encoding="utf-8") as f:
            json.dump(self.catalog, f, indent=2, ensure_ascii=False)

    def register_asset(
        self,
        asset_id: str,
        category: str,
        file_path: Path,
        description: str,
        tags: List[str],
        attack_ms: int = 15,
        default_gain_db: float = 0.0
    ) -> Dict[str, Any]:
        """Registers an asset in the catalog, ensuring deduplication by checksum."""
        sha = calculate_sha256(file_path)
        
        # Check for duplicate checksum
        for existing_id, item in self.catalog.get("assets", {}).items():
            if item.get("sha256") == sha and existing_id != asset_id:
                print(f"  [DEDUPLICATION] Asset {asset_id} identical to {existing_id}")
                return item
                
        metrics = inspect_audio_file(file_path)
        
        entry = {
            "asset_id": asset_id,
            "category": category,
            "filename": file_path.name,
            "relative_path": str(file_path.relative_to(self.library_root.parent)),
            "sha256": sha,
            "description": description,
            "tags": tags,
            "attack_ms": attack_ms,
            "default_gain_db": default_gain_db,
            "technical": metrics
        }
        
        self.catalog["assets"][asset_id] = entry
        if category not in self.catalog["categories"]:
            self.catalog["categories"][category] = []
        if asset_id not in self.catalog["categories"][category]:
            self.catalog["categories"][category].append(asset_id)
            
        self.save()
        return entry

    def get_asset(self, asset_id: str) -> Optional[Dict[str, Any]]:
        return self.catalog.get("assets", {}).get(asset_id)

    def find_by_category_and_tag(self, category: str, tag: str) -> List[Dict[str, Any]]:
        matches = []
        for a in self.catalog.get("assets", {}).values():
            if a.get("category") == category and tag in a.get("tags", []):
                matches.append(a)
        return matches
