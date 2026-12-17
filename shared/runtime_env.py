"""Dynamic runtime environment & Muse AI resource inspector."""

from __future__ import annotations

import json
import os
import platform
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any

from shared.fonts import get_font_report


def _read_first_existing(paths: list[Path]) -> str | None:
    for p in paths:
        try:
            if p.is_file():
                return p.read_text(encoding="utf-8", errors="ignore").strip()
        except OSError:
            pass
    return None


def detect_cgroup_cpu_quota() -> float | None:
    """Return effective CPU cores from Linux cgroup v2 or v1, or None."""
    v2 = _read_first_existing([Path("/sys/fs/cgroup/cpu.max")])
    if v2:
        parts = v2.split()
        if len(parts) == 2 and parts[0] != "max":
            try:
                quota, period = int(parts[0]), int(parts[1])
                if period > 0:
                    return round(quota / period, 2)
            except ValueError:
                pass
    quota_s = _read_first_existing([Path("/sys/fs/cgroup/cpu/cpu.cfs_quota_us")])
    period_s = _read_first_existing([Path("/sys/fs/cgroup/cpu/cpu.cfs_period_us")])
    if quota_s and period_s:
        try:
            q, p = int(quota_s), int(period_s)
            if q > 0 and p > 0:
                return round(q / p, 2)
        except ValueError:
            pass
    return None


def detect_memory_info() -> dict[str, float | None]:
    """Detect total/available RAM and cgroup memory limit in GiB."""
    avail_gb: float | None = None
    total_gb: float | None = None
    meminfo = Path("/proc/meminfo")
    if meminfo.is_file():
        for line in meminfo.read_text(encoding="utf-8", errors="ignore").splitlines():
            if line.startswith("MemTotal:"):
                total_gb = round(int(line.split()[1]) / (1024 * 1024), 2)
            elif line.startswith("MemAvailable:"):
                avail_gb = round(int(line.split()[1]) / (1024 * 1024), 2)
    elif os.name == "nt":
        try:
            import ctypes

            class MEMORYSTATUSEX(ctypes.Structure):
                _fields_ = [
                    ("dwLength", ctypes.c_ulong),
                    ("dwMemoryLoad", ctypes.c_ulong),
                    ("ullTotalPhys", ctypes.c_ulonglong),
                    ("ullAvailPhys", ctypes.c_ulonglong),
                    ("ullTotalPageFile", ctypes.c_ulonglong),
                    ("ullAvailPageFile", ctypes.c_ulonglong),
                    ("ullTotalVirtual", ctypes.c_ulonglong),
                    ("ullAvailVirtual", ctypes.c_ulonglong),
                    ("sullAvailExtendedVirtual", ctypes.c_ulonglong),
                ]

            stat = MEMORYSTATUSEX()
            stat.dwLength = ctypes.sizeof(stat)
            if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(stat)):
                total_gb = round(stat.ullTotalPhys / (1024**3), 2)
                avail_gb = round(stat.ullAvailPhys / (1024**3), 2)
        except Exception:
            pass

    cgroup_limit_gb: float | None = None
    raw_lim = _read_first_existing([
        Path("/sys/fs/cgroup/memory.max"),
        Path("/sys/fs/cgroup/memory/memory.limit_in_bytes"),
    ])
    if raw_lim and raw_lim != "max":
        try:
            val = int(raw_lim)
            if val < (1 << 50):  # ignore huge sentinel values
                cgroup_limit_gb = round(val / (1024**3), 2)
        except ValueError:
            pass

    return {
        "ram_total_gb": total_gb,
        "ram_available_gb": avail_gb,
        "cgroup_memory_limit_gb": cgroup_limit_gb,
    }


def find_browser(repo_root: Path) -> str | None:
    """Locate Chromium/Chrome executable across Linux, Windows, and Playwright caches."""
    candidates: list[str | None] = [
        os.environ.get("CHROME_PATH"),
        os.environ.get("CHROMIUM_PATH"),
        shutil.which("google-chrome"),
        shutil.which("chromium"),
        shutil.which("chromium-browser"),
        shutil.which("chrome"),
        shutil.which("msedge"),
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
        "C:/Program Files/Google/Chrome/Application/chrome.exe",
        "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    ]
    pw_roots = [
        Path(os.environ["PLAYWRIGHT_BROWSERS_PATH"]) if os.environ.get("PLAYWRIGHT_BROWSERS_PATH") else None,
        repo_root / ".cache" / "ms-playwright",
        Path.home() / ".cache" / "ms-playwright",
        Path("/root/.cache/ms-playwright"),
        Path(os.environ.get("LOCALAPPDATA", "")) / "ms-playwright" if os.environ.get("LOCALAPPDATA") else None,
    ]
    for pw_root in pw_roots:
        if not pw_root:
            continue
        try:
            if not pw_root.is_dir():
                continue
            dirs = sorted(pw_root.iterdir(), reverse=True)
        except OSError:
            continue
        for d in dirs:
            if d.name.startswith("chromium") or d.name.startswith("chromium_headless_shell"):
                for exe in (
                    d / "chrome-linux" / "chrome",
                    d / "chrome-linux64" / "chrome",
                    d / "chrome-headless-shell-linux64" / "chrome-headless-shell",
                    d / "chrome-win64" / "chrome.exe",
                    d / "chrome-headless-shell-win64" / "chrome-headless-shell.exe",
                ):
                    try:
                        if exe.is_file():
                            candidates.append(str(exe))
                    except OSError:
                        pass
    for c in candidates:
        if c:
            try:
                if Path(c).is_file():
                    return str(c)
            except OSError:
                pass
    return None


def recommend_concurrency(cpu_count: int | None, cgroup_quota: float | None, mem_avail_gb: float | None) -> int:
    """Select safe worker concurrency (1 or 2) based on CPU quota and available RAM."""
    effective_cpus = cgroup_quota if cgroup_quota is not None else float(cpu_count or 1)
    if mem_avail_gb is not None and mem_avail_gb < 2.5:
        return 1
    if effective_cpus < 1.8:
        return 1
    return 2


def inspect_environment(repo_root: Path) -> dict[str, Any]:
    disk = shutil.disk_usage(repo_root)
    cpu_count = os.cpu_count()
    cgroup_cpu = detect_cgroup_cpu_quota()
    mem = detect_memory_info()
    ffmpeg_bin = shutil.which("ffmpeg")
    ffprobe_bin = shutil.which("ffprobe")
    node_bin = shutil.which("node")
    npm_bin = shutil.which("npm")
    browser_bin = find_browser(repo_root)
    gpu_present = shutil.which("nvidia-smi") is not None

    node_ver = None
    if node_bin:
        p = subprocess.run([node_bin, "--version"], capture_output=True, text=True, check=False)
        node_ver = p.stdout.strip() if p.returncode == 0 else None

    writable = os.access(repo_root, os.W_OK)
    fonts = get_font_report()
    rec_conc = recommend_concurrency(cpu_count, cgroup_cpu, mem["ram_available_gb"])

    missing_critical: list[str] = []
    if not ffmpeg_bin:
        missing_critical.append("ffmpeg")
    if not ffprobe_bin:
        missing_critical.append("ffprobe")
    if not node_bin:
        missing_critical.append("node")
    if not browser_bin:
        missing_critical.append("chromium")

    return {
        "repo_root": str(repo_root),
        "platform": platform.platform(),
        "arch": platform.machine(),
        "python": sys.version.split()[0],
        "node": node_ver,
        "cpu_count": cpu_count,
        "cgroup_cpu_quota": cgroup_cpu,
        **mem,
        "disk_free_gb": round(disk.free / (1024**3), 2),
        "gpu_present": gpu_present,
        "workspace_writable": writable,
        "ffmpeg": ffmpeg_bin,
        "ffprobe": ffprobe_bin,
        "chromium": browser_bin,
        "fonts": fonts,
        "recommended_concurrency": rec_conc,
        "missing_critical": missing_critical,
        "ok": len(missing_critical) == 0 and writable,
    }


if __name__ == "__main__":
    root = Path(os.environ.get("PRAMAANKATHA_ROOT", Path(__file__).resolve().parent.parent))
    print(json.dumps(inspect_environment(root), indent=2))
