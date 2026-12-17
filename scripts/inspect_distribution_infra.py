"""
inspect_distribution_infra.py
Safely scans D:\my-animation and D:\Video maker for distribution scripts,
social profiles, Chrome MCP configuration, publishing manifests, and logs.
Zero secret leakage.
"""

import os
import json
from pathlib import Path

def inspect_social_profiles():
    print("=== SOCIAL PROFILES INVENTORY ===")
    p = Path("D:/my-animation/_archive/studio_cleanup_archive_20261119/my-animation/website/data/social_profiles.json")
    if p.exists():
        data = json.loads(p.read_text(encoding="utf-8"))
        for prof in data.get("profiles", []):
            print(f"- Platform: {prof.get('platform')}")
            print(f"  Handle: {prof.get('handle')}")
            print(f"  URL: {prof.get('canonical_url')}")
            print(f"  Status: {prof.get('verified_status')}")
            print(f"  Active Public: {prof.get('active_public')}")

def inspect_channel_rulebook():
    print("\n=== CHANNEL RULEBOOK / STANDARDS ===")
    rulebook = Path("D:/my-animation/_archive/studio_cleanup_archive_20261119/archive/backups/pre_instagram_seo_2026-11-12/CHANNEL_RULEBOOK.md")
    if rulebook.exists():
        lines = rulebook.read_text(encoding="utf-8").splitlines()
        for line in lines[:30]:
            print(line)

def inspect_distribution_matrix():
    print("\n=== DISTRIBUTION MATRIX / CALENDAR ===")
    p = Path("D:/my-animation/_archive/studio_cleanup_archive_20261119/my-animation/output/distribution/FOUR_MASTER_SIXTEEN_UPLOAD_MATRIX.json")
    if p.exists():
        data = json.loads(p.read_text(encoding="utf-8"))
        print(f"Keys in matrix: {list(data.keys()) if isinstance(data, dict) else len(data)}")
        if isinstance(data, dict):
            for k in list(data.keys())[:5]:
                print(f"  {k}: {type(data[k])}")

def inspect_publishing_scripts():
    print("\n=== EXISTING PUBLISHING SCRIPTS ===")
    scripts_found = []
    for root in [Path("D:/my-animation"), Path("D:/Video maker")]:
        for p in root.rglob("*.py"):
            if any(k in p.name.lower() for k in ["publish", "upload", "distribut", "social", "youtube", "instagram", "chrome"]):
                if not any(ign in str(p) for ign in ["node_modules", ".git", "__pycache__"]):
                    scripts_found.append(p)
        for p in root.rglob("*.mjs"):
            if any(k in p.name.lower() for k in ["publish", "upload", "distribut", "social", "youtube", "instagram", "chrome"]):
                if not any(ign in str(p) for ign in ["node_modules", ".git", "__pycache__"]):
                    scripts_found.append(p)
        for p in root.rglob("*.js"):
            if any(k in p.name.lower() for k in ["publish", "upload", "distribut", "social", "youtube", "instagram", "chrome"]):
                if not any(ign in str(p) for ign in ["node_modules", ".git", "__pycache__"]):
                    scripts_found.append(p)
                    
    for s in sorted(set(scripts_found)):
        print(f"- {s}")

if __name__ == "__main__":
    inspect_social_profiles()
    inspect_channel_rulebook()
    inspect_distribution_matrix()
    inspect_publishing_scripts()
