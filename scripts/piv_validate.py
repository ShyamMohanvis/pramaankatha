"""
piv_validate.py - Unified Reproducible Validation Suite for Reel Studio
Executes real engineering validation gates:
1. TypeScript build/type-check (tsc)
2. Python distribution tests (unittest)
3. Code-only renderer verification (verify_code_only_renderer.mjs)
4. Audio manifest & alignment integrity (verify_audio_manifest.py)
5. Technical Video QC (verify_video_qc.py)
6. Distribution approval safety (governance checks)
7. Creative review status check

Outputs clear verdict:
- PASS
- FAIL
- INCOMPLETE
- CREATIVE_REVIEW_REQUIRED
"""

import os
import sys
import json
import subprocess
from pathlib import Path
from datetime import datetime, timezone

REEL_ROOT = Path(r"D:\Video maker\reel")
STATUS_FILE = REEL_ROOT / "daily_batch_status.json"

def run_step(step_id: str, title: str, cmd: list, cwd: Path = REEL_ROOT.parent):
    print(f"\n--- Gate {step_id}: {title} ---")
    print(f"Command: {' '.join(str(c) for c in cmd)}")
    
    start_time = datetime.now(timezone.utc)
    try:
        res = subprocess.run(
            cmd,
            cwd=str(cwd),
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace"
        )
        elapsed = (datetime.now(timezone.utc) - start_time).total_seconds()
        passed = (res.returncode == 0)
        
        status_label = "PASS" if passed else "FAIL"
        print(f"Result: [{status_label}] (exit {res.returncode}, {elapsed:.2f}s)")
        if not passed:
            print("STDOUT:")
            print(res.stdout[-1500:] if len(res.stdout) > 1500 else res.stdout)
            print("STDERR:")
            print(res.stderr[-1500:] if len(res.stderr) > 1500 else res.stderr)
            
        return {
            "id": step_id,
            "title": title,
            "command": " ".join(str(c) for c in cmd),
            "exit_code": res.returncode,
            "passed": passed,
            "elapsed_sec": elapsed,
            "stdout_tail": res.stdout[-500:] if res.stdout else "",
            "stderr_tail": res.stderr[-500:] if res.stderr else ""
        }
    except FileNotFoundError as e:
        print(f"Result: [INCOMPLETE] Tool not found: {e}")
        return {
            "id": step_id,
            "title": title,
            "command": " ".join(str(c) for c in cmd),
            "exit_code": -1,
            "passed": False,
            "elapsed_sec": 0,
            "error": str(e)
        }

def check_governance():
    print(f"\n--- Gate G1: Distribution Approval Safety ---")
    if not STATUS_FILE.exists():
        print(f"Result: [INCOMPLETE] Missing status file {STATUS_FILE}")
        return False, "INCOMPLETE", "Missing daily_batch_status.json"
        
    with open(STATUS_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)
        
    gov = data.get("governance", {})
    auto_pub = gov.get("auto_publish", True)
    pub_appr = gov.get("publish_approved", True)
    
    # Invariant: auto_publish must be false
    if auto_pub is not False:
        print("Result: [FAIL] auto_publish invariant violated! Must be strictly False.")
        return False, "FAIL", "auto_publish is True or missing"
        
    print(f"  [PASS] auto_publish is strictly False")
    print(f"  [PASS] publish_approved is {pub_appr} (Application-level permission locked)")
    
    creative = gov.get("creative_approval", "PENDING")
    print(f"  Creative Approval status: {creative}")
    
    return True, creative, gov

def main():
    print("============================================================")
    print("REEL STUDIO — PIV-VALIDATE (ENGINEERING GATES RUNNER)")
    print(f"Timestamp: {datetime.now(timezone.utc).isoformat()}")
    print("============================================================")
    
    npx_cmd = "npx.cmd" if sys.platform == "win32" else "npx"
    
    gates = [
        ("TS_CHECK", "TypeScript Type Check & Compiler Validation",
         [npx_cmd, "tsc", "-p", str(REEL_ROOT / "tsconfig.json")]),
        
        ("DIST_TESTS", "Python Distribution & Governance Unit Tests",
         [sys.executable, "-m", "unittest", "discover", "-s", str(REEL_ROOT / "distribution" / "tests"), "-t", str(REEL_ROOT)]),
        
        ("CODE_ONLY", "Runtime & Static Code-Only Renderer Verification",
         ["node", str(REEL_ROOT / "scripts" / "verify_code_only_renderer.mjs")]),
        
        ("AUDIO_MANIFEST", "Audio Manifest & Measured Alignment Integrity",
         [sys.executable, str(REEL_ROOT / "scripts" / "verify_audio_manifest.py")]),

        ("SCENE_COVERAGE", "Cinematography, Scene Coverage & Slideshow Prevention",
         [sys.executable, str(REEL_ROOT / "scripts" / "verify_scene_coverage.py")]),
         
        ("VIDEO_QC", "Technical Video Quality & Rendered Frame Validation",
         [sys.executable, str(REEL_ROOT / "scripts" / "verify_video_qc.py")]),
    ]
    
    results = []
    any_failed = False
    any_incomplete = False
    
    for gid, title, cmd in gates:
        res = run_step(gid, title, cmd)
        results.append(res)
        if res.get("exit_code") == -1:
            any_incomplete = True
        elif not res.get("passed"):
            any_failed = True
            
    gov_ok, creative_status, gov_details = check_governance()
    if not gov_ok:
        any_failed = True
        
    print("\n============================================================")
    print("FINAL VALIDATION SUMMARY")
    print("============================================================")
    for r in results:
        status = "PASS" if r.get("passed") else ("INCOMPLETE" if r.get("exit_code") == -1 else "FAIL")
        print(f"[{status:<10}] {r['id']:<15} (exit {r.get('exit_code')}) - {r['title']}")
        
    print(f"[{'PASS' if gov_ok else 'FAIL':<10}] {'GOVERNANCE':<15} - Distribution safety invariant checks")
    
    # Verdict determination
    if any_incomplete:
        verdict = "INCOMPLETE"
    elif any_failed:
        verdict = "FAIL"
    elif creative_status != "APPROVED":
        verdict = "CREATIVE_REVIEW_REQUIRED"
    else:
        verdict = "PASS"
        
    print(f"\nOVERALL VERDICT: >>> {verdict} <<<")
    print("============================================================")
    
    # Save report
    report_file = REEL_ROOT / "validation_report.json"
    report_data = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "verdict": verdict,
        "creative_status": creative_status,
        "gates": results,
        "governance": gov_details if gov_ok else None
    }
    with open(report_file, "w", encoding="utf-8") as f:
        json.dump(report_data, f, indent=2)
    print(f"Detailed validation report written to: {report_file}")
    
    # Exit code: 0 if PASS or CREATIVE_REVIEW_REQUIRED (technical pass), 1 if FAIL, 2 if INCOMPLETE
    if verdict in ("PASS", "CREATIVE_REVIEW_REQUIRED"):
        sys.exit(0)
    elif verdict == "INCOMPLETE":
        sys.exit(2)
    else:
        sys.exit(1)

if __name__ == "__main__":
    main()
