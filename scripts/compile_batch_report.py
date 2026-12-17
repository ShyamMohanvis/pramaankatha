"""
compile_batch_report.py
Generates the comprehensive batch_report.json for batch_2026_11_21 across all 4 episodes:
1. reel_08_clay_elephant
2. reel_06_karna_daan
3. reel_05_neelkanth
4. reel_07_moon_disappears
"""

import json
from pathlib import Path
from datetime import datetime

ROOT_DIR = Path(r"D:\Video maker\reel")
RENDERS_DIR = ROOT_DIR / "renders"
BATCH_DIR = RENDERS_DIR / "batch_2026_11_21"
BATCH_DIR.mkdir(parents=True, exist_ok=True)

EPISODES = [
    "reel_08_clay_elephant",
    "reel_06_karna_daan",
    "reel_05_neelkanth",
    "reel_07_moon_disappears"
]

def compile_report():
    report = {
        "batch_id": "batch_2026_11_21",
        "timestamp": datetime.utcnow().isoformat() + "Z",
        "renderer": "TypeScript Canvas 2D Vector Geometry (Deterministic, 100% Code-Animated)",
        "governance": {
            "auto_publish": False,
            "publish_approved": False,
            "status": "AWAITING_HUMAN_CREATIVE_AND_EXECUTIVE_APPROVAL"
        },
        "episodes": {}
    }

    all_verified = True
    total_frames_rendered = 0

    for ep_id in EPISODES:
        ep_path = RENDERS_DIR / ep_id
        tech_qc_path = ep_path / "technical_qc_report.json"
        code_verif_path = ep_path / "runtime_code_only_verification.json"
        audio_sync_path = ep_path / "audio_sync_report.json"
        vis_qc_path = ep_path / "visual_qc_report.json"
        pub_path = ep_path / "publishing_package" / "package.json"

        tech_qc = json.loads(tech_qc_path.read_text(encoding="utf-8")) if tech_qc_path.exists() else None
        code_verif = json.loads(code_verif_path.read_text(encoding="utf-8")) if code_verif_path.exists() else None
        audio_sync = json.loads(audio_sync_path.read_text(encoding="utf-8")) if audio_sync_path.exists() else None
        vis_qc = json.loads(vis_qc_path.read_text(encoding="utf-8")) if vis_qc_path.exists() else None
        pub_pkg = json.loads(pub_path.read_text(encoding="utf-8")) if pub_path.exists() else None

        if not (tech_qc and code_verif and code_verif.get("code_only_verified")):
            all_verified = False

        frames = tech_qc.get("total_frames", 0) if tech_qc else 0
        total_frames_rendered += frames

        report["episodes"][ep_id] = {
            "master_mp4": str(ep_path / "episode_master.mp4"),
            "size_mb": tech_qc.get("size_mb") if tech_qc else None,
            "duration_seconds": tech_qc.get("duration_seconds") if tech_qc else None,
            "total_frames": frames,
            "fps": 30.0,
            "bt709_verified": tech_qc.get("bt709_verified") if tech_qc else False,
            "code_only_verified": code_verif.get("code_only_verified") if code_verif else False,
            "drawImage_count": code_verif.get("drawImage_calls", 0) if code_verif else None,
            "external_fetches": code_verif.get("network_fetches", 0) if code_verif else None,
            "audio_sync": audio_sync.get("sync_status") if audio_sync else None,
            "preview_clips": [
                str(ep_path / "preview_hook.mp4"),
                str(ep_path / "preview_hard_action.mp4"),
                str(ep_path / "preview_climax.mp4")
            ],
            "contact_sheets": [
                str(ep_path / "storyboard_contact_sheet.png"),
                str(ep_path / "rig_closeups_contact_sheet.png"),
                str(ep_path / "action_validation_contact_sheet.png")
            ],
            "publishing_package": pub_pkg
        }

    report["summary"] = {
        "total_episodes": len(EPISODES),
        "total_frames_rendered": total_frames_rendered,
        "all_code_only_verified": all_verified,
        "anti_cheating_audit_passed": all_verified
    }

    out_file = BATCH_DIR / "batch_report.json"
    out_file.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[OK] Saved batch report: {out_file}")

    artifact_dir = Path(r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5")
    if artifact_dir.exists():
        (artifact_dir / "batch_report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"[OK] Copied batch report to brain artifact directory")

if __name__ == "__main__":
    compile_report()
