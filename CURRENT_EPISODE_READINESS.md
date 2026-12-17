# PramaanKatha current-episode readiness

## Gate routing

The current route accepts an explicit `pk_` episode under `productions/<id>/` using either:
1. `locked-canvas-v1` — bound to an already registered timeline in `src/renderer/entry_daily_full_episodes.ts`, `scripts/render_daily_full_episodes.mjs`, and `renders/daily_full_episodes/stage.html`, with a local WAV; or
2. `episode-local-v1` — an **independently verified episode-local production** (`timeline.json` with `"profile": "episode-local-v1"`), containing `script.json`, `edit_timeline.json`, `stage.ts`, and `render.mjs` inside `productions/<id>/`, importing only declared locked modules from `src/renderer/` without modifying any of the 143 files in `ANIMATION_LOCK.json`.

Both profiles pass the exact same signed OpenSSH owner approval (`readiness-approval.json` + `.sig`), `ANIMATION_LOCK.json` verification, `esbuild` transitive dependency graph check, offline Python/Node security guards, core/distribution/growth/canvas/TypeScript checks, and WAV probe. For `episode-local-v1`, `check_historical_isolation` additionally proves **zero overlap** between unresolved historical assets in `review/cross-agent/CORE_MEDIA_CATALOG.json` and any declared episode dependency or `esbuild` transitive input. Both routes export only a local candidate to `renders/<id>/candidate.mp4` and leave provider and release approvals independent.

The original `verify_cross_agent.py` and catalog remain the historical integrity authority. Every current gate reports the historical path-set status separately (`BLOCKED_MISSING_PATHS` or `FULL_HISTORICAL_VERIFICATION_REQUIRED`). The current gate never hides or fabricates a historical audit pass.

## Manifest and provenance

The versioned [dependency manifest schema](review/cross-agent/current-episode-dependencies.schema.json) is enforced with the verifier's strict JSON parser. The classifier rejects duplicate keys, unsupported types, missing dependencies, files outside the supported graph, case collisions, redirected paths and hard-linked episode inputs. The profile derives its required files independently of the submitted manifest.

The episode package has these required files.

| Path | Purpose |
| --- | --- |
| `script.md` and `sources.md` | Reviewed script and source ledger |
| `evidence/intelligence-snapshot.json` and `evidence/intelligence-receipt.json` | Original pre-script snapshot and verified intelligence receipt |
| `provenance.json` | Brand and episode identity, intelligence evidence checksum, audio review, provider, sources, artwork and audio inputs |
| `timeline.json` | Registered animation ID, exact frame count and audio mode |
| `audio/master.wav` | Reviewed local final input for the existing render driver |
| `dependency-manifest.json`, `readiness-approval.json`, and `readiness-approval.json.sig` | Exact dependency inventory and separate signed owner authorization |

The provenance object contains exactly `project`, `episode`, `intelligence_ref`, `audio_review_ref`, `provider`, `sources`, `artwork` and `audio_sources`. Set `project` to `pramaankatha` and `intelligence_ref` to the verified receipt's `evidence_checksum`. Set `provider` to `local` for a local workflow or `elevenlabs` for an already acquired voice asset. Each array entry contains a relative `path` and its `evidence_ref`. Source evidence belongs under `evidence/`, reference artwork under `artwork/`, and local source audio under `audio/sources/`. Declare every supplemental file. The code-only stage does not load the artwork as image layers. Use `animation_id`, `frames` and `audio_mode` in the timeline. The audio mode may be `narrated` or `music-only`.

The manifest covers the entire episode dependency set, locked animation files and role skill files, the render entry and configuration, the installed Playwright tree, and resolved executable fingerprints for the supported route. The verifier checks the esbuild transitive graph and the engine's registered frame count independently. The installed browser and operating system remain trusted local runtime components. A path or checksum from the incident register blocks reuse, including a renamed copy. Episode files and in-scope holds use the recorded Windows volume and file IDs as well as bytes and SHA-256.

Before drafting, run the existing intelligence gate at its normal time. At readiness, the verifier revalidates the original approved selection at issuance and ties its evidence checksum to the reviewed package. It does not treat an experimental or newly generated snapshot as an approved receipt.

## Owner approval and operation

Production verification requires an administrator-controlled `C:\ProgramData\PramaanKatha\readiness-allowed-signers` trust file. It contains the owner's existing OpenSSH public key under the `pramaankatha-owner` principal. Both the directory and file must be administrator or SYSTEM owned, with write access limited to those principals. Keep the private key outside the workspace. The implementation did not enroll a production signer. The test signer was created only in disposable scratch.

From the `reel` root, prepare the package and generate its unsigned inventory. Review the bytes and save the draft as `productions/<id>/dependency-manifest.json` before collecting approvals.

```powershell
python -B tools/current_episode_readiness.py draft --episode pk_example
```

The owner reviews the actual manifest and signs the exact bytes of `readiness-approval.json` with the existing OpenSSH `-Y sign` command and namespace `pramaankatha-readiness-v1`. The receipt uses these exact fields.

| Field | Required value |
| --- | --- |
| `schema`, `project`, `episode` | `1`, `pramaankatha`, and the current package ID |
| `decision` | `APPROVED_FOR_LOCAL_RENDER` |
| `manifest_sha256` | SHA-256 of the exact saved manifest bytes |
| `expires_utc` | UTC ISO 8601 time ending in `Z` |
| `approvals` | Separate actual review references for `script_and_sources`, `rights`, `creative` and `technical` |
| `provider_authorization` | `null` for local inputs. For an existing ElevenLabs asset, an object containing `provider`, `scope: "existing_episode_audio"` and the original `authorization_ref`. |
| `release` | `SEPARATE_APPROVAL_REQUIRED`. Release is checked later against the actual output and existing destination approval. |

Changing a relevant asset, package identity, dependency or approval requires a fresh manifest review and signature. A signed receipt records approval for the local render only. Existing live voice, paid provider, staging and publication paths retain their original authority and guard checks.

```powershell
python -B tools/current_episode_readiness.py verify --episode pk_example
python -B tools/current_episode_readiness.py render --episode pk_example
```

Use `verify` for a read-only decision and `render` as the normal entry point once the package has been approved. The render action performs its own verification. A zero exit from `draft` only means an unsigned inventory was printed.

## Global safeguards and historical status

The current route retains static cross-agent contract checks, canonical and shared skill synchronization, the animation lock, actual Python and Node guard denials, core and distribution test suites, offline growth tests, the guarded Canvas encode and complete decode fixture, and the local TypeScript check. It probes the approved WAV and inspects the bound Canvas timeline without a provider call. Only the unrelated historical path-set gate is separated. The full historical verifier remains required for historical integrity work.

The historical verifier still reports `Original media paths changed`. The last full register audit recorded 11 missing catalog paths, nine missing hold paths, 12 distinct missing originals across both registers, and 12 content discrepancies. The current change edits neither register.

### Benchmark QA sheet restoration proposal

The exact staged copy is [benchmark_comparison_contact_sheet.png](D:/rec14-nmh9aeuk/p4/closeout-archive/benchmark_comparison_contact_sheet.png). It is 6,091,533 bytes and has SHA-256 `879f7e7aadeb459e820021b5f70a4e1c6e2e9a23e3ad92db6a2c650b47c40fdc`. The missing live target is `renders/batch_2026_11_21/benchmark_comparison_contact_sheet.png`. Its catalog identity is `13263182567387565110 / 844424930283934`, and it has no hold record.

The [individual proposal](D:/pkready14/BENCHMARK_SHEET_RESTORATION_PROPOSAL.json) records the exact source, original catalog row and preimage fingerprint. For a separately approved restoration, confirm the target is absent and unredirected and the current catalog still matches the proposal. Preserve its bytes, create the destination exclusively, verify size and SHA-256, and record the newly observed file ID. Stage a catalog transition that modifies only this row's identity, then apply it under the existing reviewed transition policy. This would reduce the missing catalog path count to ten. The other ten would still block the full historical verifier. The two Nabakalebara sheets and all other records remain flagged.

## Verification and rollback

Run the scoped offline acceptance suite from `reel`.

```powershell
python -B -m unittest discover -s tools/readiness_tests -v
```

The synthetic package stays under temporary scratch and has a separately signed approval. It runs the actual global verification suite and inspects a locked timeline, without creating a real episode or rendering a production output. The launcher tests exercise binding and fail-closed routing with the rendering call mocked. A production render remains pending a trusted owner signer and a real approved package for a supported timeline.

The post-routing run passed the signed fixture and 14 other cases. Two launcher tests initially failed because their mock context managers were malformed. After fixing the test harness, both passed on a targeted rerun. Combined coverage is **17 passing cases**. The signed fixture also ran the animation lock, shared skill synchronization, both guards, the existing core and distribution suites, offline growth, Canvas encode and decode, TypeScript and the actual bundle dependency check. Logs are `D:\pkready14\final-acceptance.log` and `D:\pkready14\routing-recheck.log`. A production CLI probe separately exited 2 with `Owner signer trust file is not enrolled` and reported 11 missing historical catalog paths.

To roll back, stop current-episode jobs. Compare live files to the applied version and preserve any subsequent user edits. Restore `reel/AGENTS.md` and `reel/scripts/managed_daily_render.py` from the distinct preimages in `D:\pkready14` after checking their hashes in `preimages.json`. The previous cross-agent and animation checks then govern all upcoming renders again. The new verifier, schema and tests can be archived separately with the closeout evidence. Existing production, historical receipts, restored audio, and the optimization checkpoints need no rollback.
