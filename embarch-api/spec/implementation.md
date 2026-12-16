# embarch-api: spec — implementation

**Status:** active, 2026-09-05.

Split verbatim out of [../spec.md](../spec.md) §§3-7 on 2026-09-29 under
[DOC-COMPACTION.md](../../DOC-COMPACTION.md) §2 (`tasks/api/083`) — `spec.md`'s
own natural seam, §§1-2 "what it is and what must always hold" vs this file's
"how it does it". Current truth: [../spec.md](../spec.md). Why: [../decisions.md](../decisions.md).

## 3. Build orchestration

**What a call may name, and what each project kind does with it, is [interfaces/config.md](../interfaces/config.md)** — `default_target`'s per-field narrowing, `snippets`' three-state `["none"]` ([decisions](../decisions/zephyr.md) 21), the build-directory naming. Two rules an agent must not invert: a `static` project **refuses** a selection it cannot honour rather than accepting and dropping it, on a call ([decisions](../decisions/zephyr.md) 51) and at config load for all five `zephyr-west`-only fields ([decisions](../decisions/zephyr.md) 20); and **it has exactly one target, itself** — the `[[projects.targets]]` menu nothing ever selected from is retired, refused at load ([decisions](../decisions/config-retirement.md) 53).

- **Working directory** for a `static` project is `source_path` joined with `build_cwd` if set, validated before spawning; `artifact_path` resolves against **that**, not `source_path` alone. Setting `build_cwd` is usually wrong ([decisions](../decisions/build.md) 5). A `zephyr-west` project's is per-target.
- **Capture** drains stdout/stderr in two concurrent tasks, as raw bytes not decoded text — draining one while the other fills its OS buffer hangs a child, and decoding per line rather than per stream means one non-UTF-8 byte costs one line, never the rest; a line needing lossy decoding is named in a summary marker, never silent ([decisions](../decisions/log-capture.md) 65).
- **The answer is the verdict, and the log stays on disk.** Both pipes also go to one untruncated log in read order, written beside `target.json` (or under the temp dir when no build directory is named); `build` answers with what that log says — warnings, the first error without its cascade, the linker's memory table, test cases — and `verbose` returns the truncated pipes instead ([decisions](../decisions/log-capture.md) 102, shape in [tools-build-flash.md](../interfaces/tools-build-flash.md)).
- **`build --each` builds every commit from that commit's own module**: a detached checkout inside the west workspace, substituted for the workspace's module with `-DEXTRA_ZEPHYR_MODULES`; the engineer's tree never moves ([decisions](../decisions/build.md) 104).
- **A named build variant has its own directory** and is rebuilt incrementally; it is wiped only when asked or when its `target.json` shows other variant settings ([decisions](../decisions/build.md) 103).
- **Truncation keeps the head *and* the tail** behind a marker naming how many bytes went and how many were kept at each end, **the cap bounding the retained total rather than each half** ([decisions](../decisions/log-capture.md) 18, numbers in §7). Under the cap, text is untouched and unmarked.
- **Timeout kills the whole process tree** — a process group on unix, a Job Object on Windows ([decisions](../decisions/build.md) 75). A killed/timed-out build is reported **distinctly** from a nonzero exit, so a hang isn't misread as a code problem.
- **A successful build queues the atlas's load of its folder** (`crates/embarch-firmware-build/src/atlas_load.rs`). When the source tree has an `embarch-atlas` atlas (`embarch/atlas/atlas.toml` in it or above it) and the build has a build directory, it starts `embarch-atlas --atlas-dir <atlas> load --build-dir <build dir>` detached, in its own process group, in the source tree, and returns; the verdict's `atlas` says `queued: ...` or `not started: <why>`. It never waits, never fails the build, and with no atlas there is no field; `EMBARCH_ATLAS_BIN` names another binary. The build an agent runs anyway is then the one that refreshes the atlas's devicetree and configuration facts ([embarch-atlas/design/freshness.md](../../history/archive/atlas/freshness.md)). Tested with a stub binary that records its arguments, a failing one, and a tree with no atlas.
- **One build in flight per lock key, across processes on one machine**, via an in-process mutex plus an OS advisory file lock in the temp dir ([decisions](../decisions/build.md) 91); a second caller waits and says another process holds the build. Separate from Core's hardware lock: guards two calls stomping one output directory, not USB contention.

## 4. Deployment and topology

**Moved verbatim to [deployment.md](deployment.md)** (2026-11-17, `tasks/api/161`): WSL2 + native-Windows Core, artifact transfer by topology class (Session 0), `base_url = "auto"`.

## 5. Modules

Two front-ends (`tools.rs` MCP, `cli.rs`) over one set of modules; the map is [interfaces/modules.md](../interfaces/modules.md). **Two** sibling crates under `crates/` are **workspace members** ([decisions](../decisions/tests.md) 56), so one `cargo test`/`cargo clippy --all-targets` at the repo root reaches both their tests: `embarch-core-client/` and, since 2026-09-18, `embarch-firmware-build/` — `config`/`zephyr`/`resolve`/`build`/`json_out`, lifted out of `src/` so `embarch-ui` can build a study's firmware through the same implementation ([decisions](../decisions/firmware-build-crate.md) 78). `embarch-ui` path-depends on both from outside that workspace — **a change there reaches a repo this one does not own.**

`main` spawns the entire tokio runtime — `block_on` included — **on a dedicated thread with a 512 MiB stack**, because `Builder::thread_stack_size` doesn't size the thread calling `block_on`, and no knob does ([decisions](../decisions/client-crate.md) 36).

## 6. Security

**Inbound is "whoever can spawn the process"** — MCP and CLI alike, no API key, bearer token or session at this layer. A deliberate simplification; [decisions/shape.md](../decisions/shape.md) carries what it costs.

**Outbound** is `EMBARCH_TOKEN`: config `token_env`, then `token`, then machine-wide token-file discovery. Full lifecycle: [embarch-token.md](../../embarch-token.md). Whichever value resolves is attached by **one funnel** in `embarch-core-client`, the only sender ([decisions](../decisions/client-crate-funnel.md) 55). **Always the agent's token**: Core holds a second, the person's, which the client can resolve (`TokenScope::Person`) for a surface that acts for the engineer, and no MCP tool or CLI verb selects it ([decisions](../decisions/client-crate.md) 109).

## 7. Constants

| Name | Value | Provenance |
|---|---|---|
| runtime thread stack | 512 MiB | [measured 2026-08-24] 64 MiB overflowed on a real GATT-heavy `StudyResult` |
| `FRESHNESS_CLOCK_GRACE` | 500 ms | [measured] WSL2 clock jitter put a child's mtime *before* the parent's pre-spawn timestamp; a real build takes seconds, so this can't mask a stale artifact |
| capture cap | 64 KB retained, first 16 KB + last 48 KB | [assumed] — no real Zephyr failure log measured here. Reasoning, and what would move it: [decisions](../decisions/log-capture.md) 18 |
| verdict caps | 10 quoted warnings, 240 B per quoted line, error block 20 lines / 3,000 B, 100 test lines | [assumed] — sized so a clean answer fits 2 KB and a failed one 6 KB; a replay's clean answer was 630 B [measured 2026-11-10] |
| default `build_timeout_secs` | 300 | [assumed] |
| default Core port | 4884 | — |
| log retention | 7 daily files, `api.log.<date>` | Core's scheme, so one reader covers both |

The logfile is **per-user**, not machine-wide — `/var/lib` is root-owned, this runs as the engineer ([decisions](../decisions/logging.md) 43).

## 8. Release

A `v*.*.*` tag runs `.github/workflows/release.yml` ([build](../decisions/build.md) 75 names it). `verify-version` gates a four-target `build` matrix (no `id-token` there), which uploads each archive as a workflow artifact; one `sign-and-publish` job (`environment: release`, `id-token: write`) downloads them, signs each with `cosign sign-blob --yes --bundle` (cosign 3.0.4 or later, pinned through `sigstore/cosign-installer`) and publishes asset and `<asset>.sigstore.json` together. Signing sits in `release.yml` itself, never a reusable workflow, so the certificate identity is this file at the tag. One owner approval of the `release` environment covers a release.

Check an asset (identity and issuer exact, not a pattern):

```
cosign verify-blob --bundle <asset>.sigstore.json \
  --certificate-identity https://github.com/gabrieltetar/embarch-api/.github/workflows/release.yml@refs/tags/<tag> \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  <asset>
```

**Not yet run**: the workflow was parsed as YAML only (`actionlint` was not installed) and no tag has produced a signed release; the first one is the test.
