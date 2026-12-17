"""Verify a signed PramaanKatha episode package for the locked Canvas route."""

import argparse
import datetime as dt
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import runpy
import shutil
import stat
import subprocess
import sys
import tempfile

from verify_cross_agent import static_checks


ROOT = Path(__file__).resolve().parents[1]
EPISODE = re.compile(r"pk_[a-z0-9][a-z0-9_]{1,78}\Z")
HEX = re.compile(r"[0-9a-f]{64}\Z")
PROFILE = "locked-canvas-v1"
EPISODE_LOCAL_PROFILE = "episode-local-v1"
AUTONOMOUS_PROFILE = "autonomous-production-v1"
SUPPORTED_PROFILES = {PROFILE, EPISODE_LOCAL_PROFILE, AUTONOMOUS_PROFILE}
CONTROLS = {"dependency-manifest.json", "readiness-approval.json", "readiness-approval.json.sig"}
INTELLIGENCE = "evidence/intelligence-receipt.json"
SNAPSHOT = "evidence/intelligence-snapshot.json"
PACKAGE_BASE = {"script.md", "sources.md", "provenance.json", "timeline.json", "audio/master.wav",
                INTELLIGENCE, SNAPSHOT}
EPISODE_LOCAL_BASE = PACKAGE_BASE | {"script.json", "edit_timeline.json", "stage.ts", "render.mjs"}
LOCAL_BUNDLED_PROFILES = {EPISODE_LOCAL_PROFILE, AUTONOMOUS_PROFILE}
ENTRY = "src/renderer/entry_daily_full_episodes.ts"
DRIVER = "scripts/render_daily_full_episodes.mjs"
STAGE = "renders/daily_full_episodes/stage.html"
POLICY_HASHES = {
    "ANIMATION_LOCK.json": "3df1f6d6489ad80ddf068ea2c9b616aa7f71a0c2efa0670b5cde3460351a0a59",
    DRIVER: "a40c2d5f9c126ca365d555da4f6144d7abcbf908db6816ea69c1b56c6d394f68",
    STAGE: "33ec39150991d629944a31defff952ca47d0d702cd774f7e35503eb7e48f84e4",
}
SKILLS = (
    "pramaankatha-story-research", "pramaankatha-music-director", "pramaankatha-reference-motion",
    "pramaankatha-visual-qa", "pramaankatha-sound-qa", "pramaankatha-release-gate",
    "pramaankatha-self-improving", "pramaankatha-self-repairing", "pramaankatha-research",
)
PRINCIPAL = "pramaankatha-owner"
NAMESPACE = "pramaankatha-readiness-v1"
TRUST = Path("C:/ProgramData/PramaanKatha/readiness-allowed-signers")
SSH = Path("C:/Windows/System32/OpenSSH/ssh-keygen.exe")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha_file(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def strict_json(data):
    def pairs(items):
        result = {}
        for key, value in items:
            require(key not in result, f"Repeated JSON key: {key}")
            result[key] = value
        return result

    def bad_number(value):
        raise ValueError(f"Invalid JSON number: {value}")

    return json.loads(data, object_pairs_hook=pairs, parse_constant=bad_number)


def keys(doc, expected, name):
    require(isinstance(doc, dict) and set(doc) == set(expected), f"Unknown or incomplete {name}")


def text(value):
    return isinstance(value, str) and bool(value.strip())


def relative(name):
    require(isinstance(name, str) and name and "\\" not in name and ":" not in name,
            f"Cross-brand or non-local dependency: {name!r}")
    path = PurePosixPath(name)
    require(not path.is_absolute() and str(path) == name and all(
        re.fullmatch(r"[A-Za-z0-9_@.+-]+", part) and part not in (".", "..") and not part.endswith(".")
        for part in path.parts
    ) and not any(re.fullmatch(r"(?i)(con|prn|aux|nul|com[1-9]|lpt[1-9])", part.split(".")[0])
                  for part in path.parts),
            f"Unsafe dependency path: {name}")
    return path


def inspected(path, *, directory=False, allow_hardlinks=False):
    for component in (path, *path.parents):
        meta = component.lstat()
        require(not stat.S_ISLNK(meta.st_mode) and not getattr(meta, "st_file_attributes", 0) & 0x400,
                f"Redirected dependency: {component}")
    meta = path.lstat()
    require((stat.S_ISDIR if directory else stat.S_ISREG)(meta.st_mode), f"Unexpected file type: {path}")
    if not directory and not allow_hardlinks:
        require(meta.st_nlink == 1, f"Hard-linked dependency: {path}")
    return meta


def stable(meta):
    return meta.st_dev, meta.st_ino, meta.st_size, meta.st_mtime_ns, meta.st_ctime_ns


def files_in(root):
    inspected(root, directory=True)
    result = {}
    pending = [root]
    while pending:
        for path in pending.pop().iterdir():
            info = path.lstat()
            require(not stat.S_ISLNK(info.st_mode) and not getattr(info, "st_file_attributes", 0) & 0x400,
                    f"Redirected dependency: {path}")
            if stat.S_ISDIR(info.st_mode):
                pending.append(path)
            else:
                result[path.relative_to(root).as_posix()] = path
    return result


def read_required(path):
    inspected(path)
    return strict_json(path.read_bytes())


def package_dependencies(package, episode):
    """The runtime consumes one WAV, one data timeline, and the fixed Canvas bundle.

    Review attachments are data files referenced by provenance. There are no
    episode scripts, plug-ins, markup, remotely resolved inputs, or file globs.
    """
    inventory = files_in(package)
    provenance = read_required(package / "provenance.json")
    keys(provenance, ("project", "episode", "intelligence_ref", "audio_review_ref", "provider",
                      "sources", "artwork", "audio_sources"), "provenance document")
    require(provenance["project"] == "pramaankatha" and provenance["episode"] == episode,
            "Cross-brand or wrong-episode provenance")
    require(all(text(provenance[key]) for key in ("intelligence_ref", "audio_review_ref")),
            "Unresolved intelligence or audio provenance")
    require(provenance["provider"] in ("local", "elevenlabs"), "Unknown provider provenance")
    timeline = read_required(package / "timeline.json")
    profile = timeline.get("profile", PROFILE)
    require(profile in SUPPORTED_PROFILES, f"Unsupported timeline profile: {profile!r}")
    expected = set(EPISODE_LOCAL_BASE if profile in LOCAL_BUNDLED_PROFILES else PACKAGE_BASE)
    if profile in LOCAL_BUNDLED_PROFILES:
        keys(timeline, ("profile", "animation_id", "frames", "audio_mode"), "timeline")
    else:
        keys(timeline, ("animation_id", "frames", "audio_mode"), "timeline")
    require(isinstance(timeline["animation_id"], str) and re.fullmatch(r"[a-z0-9_]+", timeline["animation_id"])
            and type(timeline["frames"]) is int and timeline["frames"] > 0
            and timeline["audio_mode"] in ("narrated", "music-only"), "Invalid Canvas timeline")
    for key, prefix, suffixes in (
        ("sources", "evidence/", {".txt", ".md", ".pdf", ".json"}),
        ("artwork", "artwork/", {".png", ".jpg", ".jpeg", ".webp"}),
        ("audio_sources", "audio/sources/", {".wav", ".flac", ".mp3"}),
    ):
        entries = provenance[key]
        require(isinstance(entries, list) and (entries or key != "sources"), f"Missing {key} provenance")
        for entry in entries:
            keys(entry, ("path", "evidence_ref"), "source or rights record")
            path = relative(entry["path"])
            require(entry["path"].startswith(prefix) and path.suffix.lower() in suffixes
                    and text(entry["evidence_ref"]) and entry["path"] not in expected,
                    f"Unknown or unresolved {key} dependency: {path}")
            expected.add(entry["path"])
    actual = set(inventory) - CONTROLS
    require(not expected - actual, f"Missing episode dependencies: {sorted(expected - actual)}")
    require(not actual - expected, f"Undeclared episode dependencies: {sorted(actual - expected)}")
    return {f"episode/{name}": inventory[name] for name in sorted(expected)}, provenance, timeline


def ssh_verify(trust, approval_bytes, signature):
    for file in (trust, signature):
        inspected(file)
    inspected(SSH, allow_hardlinks=True)
    process = subprocess.run(
        [str(SSH), "-Y", "verify", "-f", str(trust), "-I", PRINCIPAL, "-n", NAMESPACE,
         "-s", str(signature)],
        input=approval_bytes, capture_output=True, timeout=15,
    )
    require(process.returncode == 0, "Approval signature did not verify against the owner trust file")


def check_owner_store():
    require(TRUST.is_file(), "Owner signer trust file is not enrolled")
    inspected(TRUST)
    powershell = Path("C:/Windows/System32/WindowsPowerShell/v1.0/powershell.exe")
    commands = """
      $ErrorActionPreference = 'Stop'
      $admin = @('S-1-5-18', 'S-1-5-32-544')
      $p = 'C:/ProgramData/PramaanKatha/readiness-allowed-signers'
      foreach ($item in @($p, (Split-Path -Parent $p))) {
        $acl = Get-Acl -LiteralPath $item
        if ($acl.GetOwner([System.Security.Principal.SecurityIdentifier]).Value -notin $admin) { exit 1 }
        foreach ($rule in $acl.GetAccessRules($true, $true, [System.Security.Principal.SecurityIdentifier])) {
          if ($rule.AccessControlType -eq 'Allow' -and ($rule.FileSystemRights -band 852310) -and $rule.IdentityReference.Value -notin $admin) { exit 1 }
        }
      }
    """
    result = subprocess.run([str(powershell), "-NoProfile", "-NonInteractive", "-Command", commands],
                            capture_output=True, timeout=15)
    require(result.returncode == 0, "Owner signer store is not administrator-controlled")


def approval_checks(approval, manifest_bytes, episode, provider, now):
    keys(approval, ("schema", "project", "episode", "decision", "manifest_sha256", "expires_utc",
                    "approvals", "provider_authorization", "release"), "approval receipt")
    require(type(approval["schema"]) is int and approval["schema"] == 1
            and approval["project"] == "pramaankatha" and approval["episode"] == episode
            and approval["decision"] == "APPROVED_FOR_LOCAL_RENDER",
            "Wrong approval scope")
    require(approval["manifest_sha256"] == hashlib.sha256(manifest_bytes).hexdigest(),
            "Approval receipt no longer matches the manifest")
    require(isinstance(approval["expires_utc"], str) and approval["expires_utc"].endswith("Z"),
            "Missing UTC approval expiry")
    require(now < dt.datetime.fromisoformat(approval["expires_utc"]), "Approval receipt expired")
    approvals = approval["approvals"]
    require(isinstance(approvals, dict), "Missing approvals")
    for name in ("script_and_sources", "rights", "creative", "technical"):
        require(text(approvals.get(name)), f"Missing {name} approval")
    keys(approvals, ("script_and_sources", "rights", "creative", "technical"), "stage approvals")
    if provider == "local":
        require(approval["provider_authorization"] is None, "Unexpected provider permission")
    else:
        entry = approval["provider_authorization"]
        require(isinstance(entry, dict) and entry.get("provider") == provider
                and entry.get("scope") == "existing_episode_audio" and text(entry.get("authorization_ref")),
                "Missing provider authorization for the existing audio")
        keys(entry, ("provider", "scope", "authorization_ref"), "provider authorization")
    require(approval["release"] == "SEPARATE_APPROVAL_REQUIRED",
            "Release must be approved independently against the actual output")


def read_approved(package, episode, trust, now):
    file = package / "dependency-manifest.json"
    inspected(file)
    raw = file.read_bytes()
    manifest = strict_json(raw)
    keys(manifest, ("schema", "project", "episode", "profile", "dependencies"), "dependency manifest")
    dependencies, provenance, timeline = package_dependencies(package, episode)
    expected_profile = timeline.get("profile", PROFILE)
    require(type(manifest["schema"]) is int and manifest["schema"] == 1
            and manifest["project"] == "pramaankatha" and manifest["episode"] == episode
            and manifest["profile"] == expected_profile and expected_profile in SUPPORTED_PROFILES,
            "Unsupported profile, episode or brand")
    receipt = package / "readiness-approval.json"
    signature = package / "readiness-approval.json.sig"
    inspected(receipt)
    approval_bytes = receipt.read_bytes()
    approval = strict_json(approval_bytes)
    ssh_verify(trust, approval_bytes, signature)
    approval_checks(approval, raw, episode, provenance["provider"], now)
    return manifest, dependencies, timeline


def dependency_checks(declared, discovered, incidents, holds, workspace=None):
    require(isinstance(declared, dict), "Missing dependency inventory")
    require(not set(discovered) - set(declared),
            f"Undeclared dependencies: {sorted(set(discovered) - set(declared))[:8]}")
    require(not set(declared) - set(discovered),
            f"Unknown dependencies: {sorted(set(declared) - set(discovered))[:8]}")
    require(len({name.casefold() for name in declared}) == len(declared), "Case-colliding dependencies")
    flagged = {row["path"].casefold() for row in incidents}
    flagged_bytes = {row["observed_sha256"] for row in incidents}
    snapshots = {}
    for name, path in sorted(discovered.items()):
        relative(name)
        row = declared[name]
        options = {"allow_hardlinks": name.startswith("runtime/")}
        meta = inspected(path, **options)
        before = stable(meta)
        digest = sha_file(path)
        require(stable(inspected(path, **options)) == before, f"Dependency changed while hashing: {name}")
        key = path.relative_to(workspace).as_posix() if workspace and path.is_relative_to(workspace) else name
        require(key.casefold() not in flagged and digest not in flagged_bytes,
                f"Unresolved incident dependency: {name}")
        expected_identity = name.startswith("episode/") or key in holds
        keys(row, ("sha256", "bytes", "identity") if expected_identity else ("sha256", "bytes"), name)
        require(isinstance(row["sha256"], str) and HEX.fullmatch(row["sha256"])
                and type(row["bytes"]) is int and (digest, meta.st_size) == (row["sha256"], row["bytes"]),
                f"Changed dependency hash or size: {name}")
        if expected_identity:
            value = row["identity"]
            require(isinstance(value, list) and len(value) == 2 and all(type(x) is int and x > 0 for x in value)
                    and value == [meta.st_dev, meta.st_ino], f"Changed dependency identity: {name}")
        if key in holds:
            hold = holds[key]
            require((hold["file_id"], hold["sha256"], hold["size"]) == (meta.st_ino, digest, meta.st_size),
                    f"Current input does not match its dependency hold: {name}")
        snapshots[path] = before
    return snapshots


def check_pins(root):
    for name, expected in POLICY_HASHES.items():
        path = root / name
        inspected(path)
        require(sha_file(path) == expected, f"Locked animation or Canvas route changed: {name}")


def runtime_paths(root):
    from scripts.managed_daily_render import find_esbuild

    paths = {"esbuild": Path(find_esbuild()).resolve(strict=True),
             "chrome": Path("C:/Program Files/Google/Chrome/Application/chrome.exe"),
             "ssh-keygen": SSH, "python": Path(sys.executable).resolve(strict=True)}
    for name in ("node", "ffmpeg", "ffprobe"):
        command = shutil.which(name)
        require(command, f"Required runtime unavailable: {name}")
        paths[name] = Path(command).resolve(strict=True)
    return paths


def global_dependencies(root, runtime):
    scope = read_required(root / "review/cross-agent/PROJECT_SCOPE.json")
    identity = inspected(root, directory=True)
    require(scope["project"] == "pramaankatha" and Path(scope["root"]) == root
            and [scope["volume"], scope["file_id"]] == [identity.st_dev, identity.st_ino],
            "Project scope or Windows root identity differs")
    brand = read_required(root / "distribution/config/channels.json")
    require(brand["preferred_handle"] == "@pramaankatha", "Cross-brand channel configuration")
    lock = read_required(root / "ANIMATION_LOCK.json")["manifest"]["files"]
    required = {
        "AGENTS.md", "CLAUDE.md", "PRAMAANKATHA_MASTER_RULEBOOK.md", "ANIMATION_LOCK.json",
        "review/cross-agent/PROJECT_SCOPE.json", "distribution/config/channels.json",
        "review/skill-learning/MIRROR_ALLOWLIST.json", "tsconfig.json",
        DRIVER, STAGE, ENTRY, "scripts/managed_daily_render.py",
        "tools/current_episode_readiness.py", "tools/verify_animation_lock.py", "tools/verify_media_offline.py",
        "tools/verification_guard/sitecustomize.py", "tools/verification_guard/offline.cjs",
        "tools/deny_node_network.cjs", *lock,
    }
    result = {f"pk/{name}": root / relative(name) for name in required}
    for skill in SKILLS:
        name = f".agents/skills/{skill}/SKILL.md"
        result[f"pk/{name}"] = root / name
        directory = root / ".agents" / "skills" / skill / "references"
        if directory.exists():
            for path in files_in(directory).values():
                result[f"pk/{path.relative_to(root).as_posix()}"] = path
    research = root / ".agents/skills/pramaankatha-research"
    for path in (research / "brand.json", *files_in(research / "scripts").values()):
        if "__pycache__" not in path.parts:
            result[f"pk/{path.relative_to(root).as_posix()}"] = path
    shared = root.parent
    for name in ("package.json", "package-lock.json", "core-baseline/operations.py",
                 "core-baseline/incident-inputs.json", "core-baseline/dependency-holds.json"):
        result[f"workspace/{name}"] = shared / name
    path = ".agents/skills/video-storage-manager/scripts"
    for file in files_in(shared / path).values():
        if "__pycache__" not in file.parts:
            result[f"workspace/{file.relative_to(shared).as_posix()}"] = file
    playwright = shared / "node_modules/playwright-core"
    for name, file in files_in(playwright).items():
        result[f"playwright/{name}"] = file
    result.update({f"runtime/{key}": file for key, file in runtime.items()})
    return result


def guarded(command, root, env, label, timeout=180):
    result = subprocess.run(command, cwd=root, env=env, capture_output=True, timeout=timeout)
    require(result.returncode == 0, f"Global check failed: {label} (exit {result.returncode})")
    return result.stdout


def check_intelligence(root, package, now):
    # Revalidate the reviewed selection at issuance. The existing pre-script
    # gate owns freshness at scripting time, independently of render approval.
    sys.path.insert(0, str(root / ".agents/skills/pramaankatha-research/scripts"))
    try:
        from pk_intelligence import timestamp, verify_receipt
    finally:
        sys.path.pop(0)
    receipt = read_required(package / INTELLIGENCE)
    issued = timestamp(receipt["issued_at"])
    require(issued <= now and receipt.get("mode") == "intelligence_verified",
            "Missing verified non-experiment intelligence receipt")
    verified = verify_receipt(receipt, read_required(package / SNAPSHOT), issued, receipt["request"])
    provenance = read_required(package / "provenance.json")
    require(provenance["intelligence_ref"] == verified["evidence_checksum"],
            "Intelligence provenance does not bind the approved receipt")


def check_historical_isolation(root, dependencies, bundle_inputs):
    """Prove unresolved historical catalog assets are not consumed by this episode."""
    catalog = read_required(root / "review/cross-agent/CORE_MEDIA_CATALOG.json")
    unresolved = set()
    for row in catalog["media"]:
        rel = relative(row["path"]).as_posix()
        target = root / rel
        if not target.is_file():
            unresolved.add(rel)
        elif row.get("sha256") and sha_file(target) != row["sha256"]:
            unresolved.add(rel)
    dep_rels = {path.relative_to(root).as_posix() for path in dependencies.values()
                if path.is_relative_to(root)}
    overlap_deps = sorted(unresolved & dep_rels)
    overlap_inputs = sorted(unresolved & set(bundle_inputs))
    require(not overlap_deps and not overlap_inputs,
            f"Episode consumes unresolved historical assets: {overlap_deps or overlap_inputs}")
    return {"status": "PASS", "unresolved_historical_count": len(unresolved), "episode_overlap": 0}


def global_checks(root, runtime, dependencies, timeline, episode=None, package=None):
    profile = timeline.get("profile", PROFILE)
    ops = root.parent / "core-baseline/operations.py"
    with tempfile.TemporaryDirectory(prefix="pkr-", dir=root.drive + "/") as temporary:
        scratch = Path(temporary)
        env = runpy.run_path(str(ops))["offline_env"](scratch)
        env["PYTHONPATH"] = str(root / "tools/verification_guard")
        for name in ("NODE_PATH", "PYTHONSTARTUP", "BASH_ENV", "ENV"):
            env.pop(name, None)
        py = [str(runtime["python"]), "-B"]
        node = [str(runtime["node"])]
        pkg_dir = Path(package) if package else (root / "productions" / episode if episode else root)
        entry_target = str(pkg_dir / "render.mjs") if (profile in LOCAL_BUNDLED_PROFILES and pkg_dir.is_relative_to(root)) else "scripts/render_daily_full_episodes.mjs"
        module_probe = f"""const p=require('node:path');
          const found=require.resolve('playwright-core/package.json',{{
            paths:[p.dirname(p.resolve({json.dumps(entry_target)}))]}});
          process.stdout.write(found);"""
        selected = guarded(node + ["-e", module_probe], root, env, "Playwright resolution")
        require(Path(os.fsdecode(selected)).resolve() == root.parent / "node_modules/playwright-core/package.json",
                "Undeclared Playwright dependency")
        audio = guarded([str(runtime["ffprobe"]), "-v", "error", "-f", "wav", "-select_streams", "a:0",
                         "-show_entries", "stream=duration,channels", "-of", "json",
                         str(dependencies["episode/audio/master.wav"])], root, env, "episode audio probe")
        stream = strict_json(audio)["streams"]
        require(len(stream) == 1 and float(stream[0]["duration"]) > 0 and stream[0]["channels"] > 0,
                "Invalid bound WAV input")
        checks = {
            "python_guard": py + ["-c",
                "import os,socket,pathlib; assert os.getenv('VIDEO_RESET_GUARD_ACTIVE')=='1'; "
                "exec('try:\\n socket.getaddrinfo(\"fixture.invalid\",443)\\nexcept PermissionError: pass"
                "\\nelse: raise SystemExit(1)\\ntry:\\n pathlib.Path(\"AGENTS.md\").open(\"ab\")"
                "\\nexcept PermissionError: pass\\nelse: raise SystemExit(2)')"],
            "node_guard": node + ["-e",
                "const a=require('node:assert/strict');a.equal(process.env.VIDEO_RESET_NODE_GUARD,'1');"
                "a.throws(()=>require('node:net').connect(443,'fixture.invalid'));"
                "a.throws(()=>require('node:fs').appendFileSync('AGENTS.md',''));"],
            "animation_lock": py + ["tools/verify_animation_lock.py"],
            "shared_skill_sync": py + [str(ops), "sync"],
            "core_and_security": py + ["-m", "unittest", "discover", "-s", "tests", "-q"],
            "distribution": py + ["-m", "unittest", "discover", "-s", "distribution/tests", "-t", ".", "-q"],
            "growth": py + ["tools/verify_growth_offline.py"],
            "canvas": py + ["tools/verify_media_offline.py"],
        }
        tsc = shutil.which("tsc.cmd") or shutil.which("tsc")
        require(tsc, "Local TypeScript compiler required")
        checks["typescript"] = [tsc, "--noEmit", "--pretty", "false", "-p", "tsconfig.json"]
        verified = {"static": static_checks()}
        for label, command in checks.items():
            guarded(command, root, env, label)
            verified[label] = "PASS"
        bundle_entry = str(pkg_dir / "stage.ts") if profile in LOCAL_BUNDLED_PROFILES else ENTRY
        bundle = scratch / "daily_full_bundle.js"
        metadata = scratch / "imports.json"
        guarded([str(runtime["esbuild"]), bundle_entry, "--bundle", "--format=iife", "--platform=browser",
                 f"--outfile={bundle}", f"--metafile={metadata}"], root, env, "Canvas bundle graph")
        meta = read_required(metadata)
        ep_rel_prefix = (pkg_dir.relative_to(root).as_posix() + "/") if pkg_dir.is_relative_to(root) else (pkg_dir.name + "/")
        ep_abs_prefix = pkg_dir.resolve().as_posix().rstrip("/") + "/"
        for name in meta["inputs"]:
            if profile in LOCAL_BUNDLED_PROFILES and (name.startswith(ep_rel_prefix) or (root / name).resolve().as_posix().startswith(ep_abs_prefix) or Path(name).name == "stage.ts"):
                rel_name = name[len(ep_rel_prefix):] if name.startswith(ep_rel_prefix) else Path(name).name
                require("episode/" + rel_name in dependencies, f"Undeclared episode-local Canvas dependency: {name}")
            else:
                require("pk/" + name in dependencies, f"Undeclared transitive Canvas dependency: {name}")
        require(all(not item["imports"] for item in meta["outputs"].values()),
                "Canvas bundle retains an unresolved runtime import")
        if profile in LOCAL_BUNDLED_PROFILES:
            verified["historical_isolation"] = check_historical_isolation(root, dependencies, meta["inputs"])
        else:
            # Inspect the registered timeline inside the exact bundled browser stage.
            shutil.copyfile(root / STAGE, scratch / "stage.html")
            stage_probe = """
            const [launcher, browserFile, stageFile, id] = process.argv.slice(1);
            const {chromium} = require(require.resolve('playwright-core',{paths:[launcher]}));
            (async()=> {
              const browser = await chromium.launch({executablePath:browserFile,
                args:['--disable-background-networking','--disable-component-update']});
              try {
                const context = await browser.newContext({offline:true});
                const page = await context.newPage();
                await page.route(/^https?:/, route=>route.abort());
                await page.goto(require('node:url').pathToFileURL(stageFile).href);
                const frames = await page.evaluate(id => window.EPISODE_TIMELINES?.[id]?.totalFrames,id);
                process.stdout.write(JSON.stringify(frames ?? null));
              } finally { await browser.close(); }
            })().catch(()=>{process.exitCode=1});
            """
            output = guarded(node + ["-e", stage_probe, str(root / "scripts"), str(runtime["chrome"]),
                                     str(scratch / "stage.html"), timeline["animation_id"]],
                             root, env, "registered Canvas timeline", timeout=35)
            require(strict_json(output) == timeline["frames"], "Unknown Canvas timeline or unapproved frame count")
        verified["transitive_canvas_inputs"] = len(meta["inputs"])
        return verified


def history_status(root):
    catalog = read_required(root / "review/cross-agent/CORE_MEDIA_CATALOG.json")
    absent = [row["path"] for row in catalog["media"] if not (root / relative(row["path"])).is_file()]
    return {"status": "BLOCKED_MISSING_PATHS" if absent else "FULL_HISTORICAL_VERIFICATION_REQUIRED",
            "missing_paths": absent, "verifier": "tools/verify_cross_agent.py"}


def draft(root, package, episode):
    local, _, timeline = package_dependencies(package, episode)
    profile = timeline.get("profile", PROFILE)
    discovered = {**local, **global_dependencies(root, runtime_paths(root))}
    holds = {row["path"] for row in read_required(root.parent / "core-baseline/dependency-holds.json")}
    rows = {}
    for name, path in sorted(discovered.items()):
        info = inspected(path, allow_hardlinks=name.startswith("runtime/"))
        row = {"sha256": sha_file(path), "bytes": info.st_size}
        if name.startswith("episode/") or (
            path.is_relative_to(root.parent) and path.relative_to(root.parent).as_posix() in holds
        ):
            row["identity"] = [info.st_dev, info.st_ino]
        rows[name] = row
    return {"schema": 1, "project": "pramaankatha", "episode": episode, "profile": profile,
            "dependencies": rows}


def check_autonomous_voice_rights(package, provenance):
    """Enforce locked ElevenLabs-only voiceover with zero offline/local TTS fallback."""
    provider = provenance["provider"]
    require(provider == "elevenlabs",
            f"ElevenLabs voiceover is locked (no fallback permitted; got provider={provider!r})")
    audio_ref = provenance["audio_review_ref"].lower()
    require("testing_only" not in audio_ref and "unverified" not in audio_ref,
            "ElevenLabs audio lacks verified commercial clearance")


def verify_autonomous(root, package, episode):
    """Verify an autonomous-production-v1 episode without manual SSH signing."""
    require(EPISODE.fullmatch(episode), "Choose an explicit current pk_ episode ID")
    now = dt.datetime.now(dt.timezone.utc)
    local, provenance, timeline = package_dependencies(package, episode)
    require(timeline.get("profile") == AUTONOMOUS_PROFILE, "Expected autonomous-production-v1 timeline")
    check_autonomous_voice_rights(package, provenance)
    runtime = runtime_paths(root)
    discovered = {**local, **global_dependencies(root, runtime)}
    manifest_path = package / "dependency-manifest.json"
    if manifest_path.is_file():
        inspected(manifest_path)
        manifest = strict_json(manifest_path.read_bytes())
        require(manifest.get("profile") == AUTONOMOUS_PROFILE and manifest.get("episode") == episode,
                "Stale dependency-manifest.json profile or episode")
    else:
        manifest = draft(root, package, episode)
        manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    ops = root.parent / "core-baseline"
    incidents = read_required(ops / "incident-inputs.json")
    holds = {row["path"]: row for row in read_required(ops / "dependency-holds.json")}
    snapshots = dependency_checks(manifest["dependencies"], discovered, incidents, holds, root.parent)
    check_intelligence(root, package, now)
    checks = global_checks(root, runtime, discovered, timeline, episode=episode, package=package)

    def confirm_current():
        require(all(stable(inspected(path, allow_hardlinks=path in runtime.values())) == info
                    for path, info in snapshots.items()),
                "A verified input changed after readiness")
        require(package_dependencies(package, episode)[0] == local, "Episode dependency inventory changed")
        require(runtime_paths(root) == runtime, "Selected render runtime changed")

    confirm_current()
    bindings = {"driver": f"productions/{episode}/render.mjs", "stage": f"productions/{episode}/stage.ts",
                **timeline, "audio": f"productions/{episode}/audio/master.wav"}
    report = {"status": "READY_FOR_BOUND_LOCAL_RENDER", "episode": episode, "profile": AUTONOMOUS_PROFILE,
              "authorization_mode": "AUTONOMOUS_STANDING_POLICY_V1",
              "manifest_sha256": sha_file(manifest_path), "checks": checks,
              "bindings": bindings, "release": "SEPARATE_APPROVAL_REQUIRED"}
    return report, confirm_current


def verify_episode(root, package, episode, trust):
    require(EPISODE.fullmatch(episode), "Choose an explicit current pk_ episode ID")
    now = dt.datetime.now(dt.timezone.utc)
    controls = {package / name: stable(inspected(package / name)) for name in CONTROLS}
    controls[trust] = stable(inspected(trust))
    manifest, local, timeline = read_approved(package, episode, trust, now)
    profile = timeline.get("profile", PROFILE)
    check_pins(root)
    runtime = runtime_paths(root)
    discovered = {**local, **global_dependencies(root, runtime)}
    ops = root.parent / "core-baseline"
    incidents = read_required(ops / "incident-inputs.json")
    holds = {row["path"]: row for row in read_required(ops / "dependency-holds.json")}
    snapshots = dependency_checks(manifest["dependencies"], discovered, incidents, holds, root.parent)
    check_intelligence(root, package, now)
    checks = global_checks(root, runtime, discovered, timeline, episode=episode, package=package)

    def confirm_current():
        require(all(stable(inspected(path, allow_hardlinks=path in runtime.values())) == info
                    for path, info in {**snapshots, **controls}.items()),
                "A verified input changed after readiness")
        require(package_dependencies(package, episode)[0] == local, "Episode dependency inventory changed")
        require(runtime_paths(root) == runtime, "Selected render runtime changed")
        receipt = read_required(package / "readiness-approval.json")
        require(dt.datetime.now(dt.timezone.utc) < dt.datetime.fromisoformat(receipt["expires_utc"]),
                "Approval receipt expired")

    confirm_current()
    bindings = ({"driver": f"productions/{episode}/render.mjs", "stage": f"productions/{episode}/stage.ts",
                 **timeline, "audio": f"productions/{episode}/audio/master.wav"}
                if profile in LOCAL_BUNDLED_PROFILES
                else {"driver": DRIVER, "stage": STAGE, **timeline,
                      "audio": f"productions/{episode}/audio/master.wav"})
    report = {"status": "READY_FOR_BOUND_LOCAL_RENDER", "episode": episode, "profile": profile,
              "manifest_sha256": sha_file(package / "dependency-manifest.json"), "checks": checks,
              "bindings": bindings,
              "release": "SEPARATE_APPROVAL_REQUIRED"}
    return report, confirm_current


def verify_live(episode):
    require(EPISODE.fullmatch(episode), "Choose an explicit current pk_ episode ID")
    package = ROOT / "productions" / episode
    timeline = read_required(package / "timeline.json")
    if timeline.get("profile") == AUTONOMOUS_PROFILE:
        return verify_autonomous(ROOT, package, episode)
    check_owner_store()
    return verify_episode(ROOT, package, episode, TRUST)


def render_live(episode):
    from scripts.managed_daily_render import _render_bound_episode, find_esbuild

    require(not any(os.environ.get(key) for key in ("NODE_OPTIONS", "NODE_PATH", "VIDEO_STORAGE_ROOT")),
            "Current-episode rendering requires the normal local runtime without environment overrides")
    report, confirm_current = verify_live(episode)
    binding = report["bindings"]
    parent = ROOT / "renders" / episode
    target = parent / "candidate.mp4"
    inspected(parent.parent, directory=True)
    if os.path.lexists(parent):
        inspected(parent, directory=True)
    require(not os.path.lexists(target), "Candidate already exists; retain it for review")

    def before_export():
        confirm_current()
        if os.path.lexists(parent):
            inspected(parent, directory=True)
        require(not os.path.lexists(target), "Candidate appeared during rendering")

    before_export()
    if report.get("profile") in LOCAL_BUNDLED_PROFILES:
        parent.mkdir(parents=True, exist_ok=True)
        bundle = parent / "stage.js"
        subprocess.run([str(find_esbuild()), str(ROOT / binding["stage"]), "--bundle", "--format=iife",
                        "--platform=browser", f"--outfile={bundle}"], cwd=ROOT, check=True)
        before_export()
        node = shutil.which("node")
        require(node, "Node.js required for episode-local render")
        subprocess.run([node, str(ROOT / binding["driver"]), episode, str(target), "--stage", str(bundle)],
                       cwd=ROOT, check=True)
        rendered = target
    else:
        rendered = _render_bound_episode(binding["animation_id"], ROOT / binding["audio"], target,
                                         binding["frames"], before_export=before_export)
    return {**report, "status": "LOCAL_CANDIDATE_RENDERED", "candidate": str(rendered)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("verify", "draft", "render"), nargs="?", default="verify")
    parser.add_argument("--episode", required=True)
    args = parser.parse_args()
    if args.action == "draft":
        try:
            require(EPISODE.fullmatch(args.episode), "Choose an explicit current pk_ episode ID")
            print(json.dumps(draft(ROOT, ROOT / "productions" / args.episode, args.episode), indent=2))
            return 0
        except (OSError, ValueError, KeyError, TypeError, RuntimeError) as error:
            parser.exit(2, f"Draft unavailable: {error}\n")
    # History is reported independently even when readiness stops early.
    try:
        history = history_status(ROOT)
    except (OSError, ValueError, KeyError, TypeError) as error:
        history = {"status": "UNVERIFIED", "reason": str(error), "verifier": "tools/verify_cross_agent.py"}
    try:
        if args.action == "render":
            result = render_live(args.episode)
        else:
            result, _ = verify_live(args.episode)
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError, RuntimeError) as error:
        result = {"status": "BLOCKED", "episode": args.episode, "reason": str(error)}
    print(json.dumps({**result, "historical_integrity": history}, indent=2))
    return 2 if result["status"] == "BLOCKED" else 0


if __name__ == "__main__":
    sys.path.insert(0, str(ROOT))
    sys.exit(main())
