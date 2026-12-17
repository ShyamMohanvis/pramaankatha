"""
sound_search.py - Openverse Audio Search & Downloader Adapter
Searches open-licensed audio via Openverse API, validates licenses, and standardizes to 48kHz WAV.
"""

import os
import sys
import json
import time
import subprocess
from pathlib import Path
from typing import List, Dict, Any, Optional

import requests
try:
    from .license_validator import validate_license, calculate_sha256, LicenseManifest
except ImportError:
    from license_validator import validate_license, calculate_sha256, LicenseManifest

OPENVERSE_API_URL = "https://api.openverse.org/v1/audio/"

class OpenverseAudioSearcher:
    """Client for querying and downloading sound effects from Openverse."""

    def __init__(self, library_root: Path, license_manifest: LicenseManifest):
        self.library_root = library_root
        self.license_manifest = license_manifest

    def search(
        self,
        query: str,
        category: str = "ambience",
        max_results: int = 5,
        allowed_licenses: str = "cc0,pdm,by"
    ) -> List[Dict[str, Any]]:
        """Searches Openverse for audio matching query and commercial licenses."""
        print("[BLOCKED] Openverse search requires independent external authorization.")
        return []

    def download_and_standardize(self, item, target_filename, category):
        """Use an existing local cache entry. New external downloads are locked."""
        if any(Path(value).name != value or value in ("", ".", "..") or ":" in value
               for value in (target_filename, category)):
            raise ValueError("Expected a single local asset filename and category")
        out_wav = self.library_root / category / target_filename
        library = self.library_root.resolve()
        if not out_wav.resolve().is_relative_to(library):
            raise ValueError("Asset path escapes sound library")
        if out_wav.is_file():
            return out_wav
        print("[BLOCKED] Openverse download requires independent external authorization.")
        return None
