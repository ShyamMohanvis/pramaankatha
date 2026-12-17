"""
license_validator.py - License and Rights Verification Module
Enforces strict commercial viability, attribution compliance, and SHA-256 integrity.
"""

import hashlib
import json
from pathlib import Path
from typing import Dict, Any, Tuple, Optional

# Approved license classes for commercial social distribution
APPROVED_COMMERCIAL_LICENSES = {
    "cc0": {"commercial": True, "attribution_required": False, "name": "Creative Commons Zero 1.0 (Public Domain)"},
    "pdm": {"commercial": True, "attribution_required": False, "name": "Public Domain Mark"},
    "cc0-1.0": {"commercial": True, "attribution_required": False, "name": "Creative Commons Zero 1.0 Universal"},
    "by": {"commercial": True, "attribution_required": True, "name": "Creative Commons Attribution (CC BY)"},
    "by-3.0": {"commercial": True, "attribution_required": True, "name": "Creative Commons Attribution 3.0"},
    "by-4.0": {"commercial": True, "attribution_required": True, "name": "Creative Commons Attribution 4.0 International"},
    "by-sa": {"commercial": True, "attribution_required": True, "name": "Creative Commons Attribution-ShareAlike (CC BY-SA)"},
    "by-sa-4.0": {"commercial": True, "attribution_required": True, "name": "Creative Commons Attribution-ShareAlike 4.0"},
    "openverse_cc0": {"commercial": True, "attribution_required": False, "name": "Openverse CC0"},
}

DISALLOWED_LICENSES = {
    "by-nc", "by-nc-sa", "by-nc-nd", "nc", "all-rights-reserved", "unknown", "by-nd"
}

def calculate_sha256(file_path: Path) -> str:
    """Calculates SHA-256 checksum of an audio asset."""
    h = hashlib.sha256()
    with open(file_path, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()

def validate_license(license_code: str) -> Tuple[bool, str, bool]:
    """
    Validates a license code.
    Returns: (is_approved, normalized_name, attribution_required)
    """
    code_norm = license_code.strip().lower().replace("_", "-")
    
    if code_norm in DISALLOWED_LICENSES or "-nc" in code_norm:
        return False, f"REJECTED: Non-commercial or restrictive license ({license_code})", False
        
    for k, info in APPROVED_COMMERCIAL_LICENSES.items():
        if code_norm == k or code_norm.startswith(k):
            return True, info["name"], info["attribution_required"]
            
    return False, f"REJECTED: Unverified license type ({license_code})", False

def generate_attribution(
    title: str,
    creator: str,
    source_url: str,
    license_name: str
) -> str:
    """Generates standard legal attribution string."""
    return f"'{title}' by {creator} ({source_url}), licensed under {license_name}."

class LicenseManifest:
    """Manages the cumulative license_manifest.json for the project."""
    
    def __init__(self, manifest_path: Path):
        self.manifest_path = manifest_path
        self.data: Dict[str, Any] = {"version": "1.0", "updated_at": "", "records": {}}
        self.load()

    def load(self):
        if self.manifest_path.exists():
            try:
                with open(self.manifest_path, "r", encoding="utf-8") as f:
                    self.data = json.load(f)
            except Exception:
                pass

    def save(self):
        from datetime import datetime, timezone
        self.data["updated_at"] = datetime.now(timezone.utc).isoformat()
        with open(self.manifest_path, "w", encoding="utf-8") as f:
            json.dump(self.data, f, indent=2, ensure_ascii=False)

    def record_asset(
        self,
        asset_id: str,
        file_path: Path,
        title: str,
        creator: str,
        source_page: str,
        download_url: str,
        license_code: str,
        category: str
    ) -> Dict[str, Any]:
        """Validates and registers an audio asset in the license manifest."""
        is_approved, license_desc, req_attr = validate_license(license_code)
        if not is_approved:
            raise ValueError(f"License validation failed for {asset_id}: {license_desc}")
            
        sha = calculate_sha256(file_path) if file_path.exists() else "PENDING_DOWNLOAD"
        attribution_text = generate_attribution(title, creator, source_page, license_desc) if req_attr else "None required (Public Domain / CC0)"
        
        record = {
            "asset_id": asset_id,
            "filename": file_path.name,
            "relative_path": str(file_path.relative_to(self.manifest_path.parent.parent.parent)),
            "sha256": sha,
            "title": title,
            "creator": creator,
            "source_page": source_page,
            "download_url": download_url,
            "license_code": license_code,
            "license_name": license_desc,
            "commercial_approved": True,
            "attribution_required": req_attr,
            "attribution_text": attribution_text,
            "category": category
        }
        
        self.data["records"][asset_id] = record
        self.save()
        return record
