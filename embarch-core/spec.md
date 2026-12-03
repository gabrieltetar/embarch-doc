# embarch-core: spec

**Status:** active, 2026-09-02.

What is true now. Why: [decisions.md](decisions.md). Unresolved: [open.md](open.md). HTTP surface **and the on-disk result layout**: [interfaces.md](interfaces.md).

## 1. What it is

The OS-level service that owns the debug probe (flash/reset), the DUT's USB bootloader (bootload, decision 77), the DUT serial console, and the `embarch-dev-bench` serial link. It is the lowest layer in EmbArch and has no idea `embarch-api` or Claude Code exist. It exposes a bearer-token-authed HTTP API and holds the hardware connections so nothing else fights over a USB port.

It is **not**: aware of projects, toolchains, or build commands (it takes a bare `chip`/`firmware_path`/`format` per call); a build system — it never invokes `west` or `arduino-cli`, `embarch-api` sequences check → build → flash → submit, and decision 36 is the one exception, where Core *delegates* to a vendor flasher; or multi-tenant (one process, one hardware connection, one shared token).

```
embarch-api --HTTP+Bearer--> embarch-core --probe-rs/serialport--> DUT hardware
                                  ^  |
                                  |  +--serial, COBS-framed postcard--> embarch-dev-bench
                                  |  +--serial, read-only-------------> a DUT signal wire (outpost)
                     embarch-core CLI (same machine)
```

Reached two ways — over HTTP by `embarch-api`, and by its own CLI (`run`/`install`/`uninstall`/`start`/`stop`/`update`/`detect-dev-bench`/`chip-list`/`flash-backend`/`logs`/`dev-bench-logs`). Both converge on the same modules and the same `hw_lock`; there is no separate "CLI mode" code path.

## 2. Invariants

- **Every route requires `Authorization: Bearer <token>`**, with one exception, `POST /auth/challenge` (`signing.rs`, decision 110), which signs a fixed frame so a client can check which Core answers before it sends a token — and "every" is asserted mechanically: the test sweep derives its route list from `build_router`'s own source, so a route added to `build_router` without an auth case fails the build rather than shipping open (decision 42; `signing.rs`'s router is outside that sweep). Two secrets (decision 109), exact-string compared in `auth_middleware`: the **agent's**, from `EMBARCH_TOKEN` and otherwise the machine-wide `token` file, and the **person's**, from `EMBARCH_PERSON_TOKEN` and otherwise `person-token` beside it, both generated and persisted on first startup. Either authenticates; the match travels as a `Scope` request extension (`token_store.rs`); **one route refuses by it, the discard of a run's captures** (decision 112), and the signed run record carries it ([open.md](open.md)). No finer identity and no TLS; full lifecycle, threat model and known gaps: [embarch-token.md](../embarch-token.md). **Signing, the run log, publish, restore and the measurements read-back** (decisions 110, 111, 113, 116 to 121, 122): [spec/signing.md](spec/signing.md).
- **One `hw_lock` serialises all hardware access**, held for the whole handler body. **A second caller waits up to 500 ms for the first to finish; past that it is refused `503` naming the route holding the lock** (decision 14, built `tasks/core/013`) rather than queueing silently and indefinitely — an unbounded wait is indistinguishable from Core being unresponsive, which is the failure decision 14 exists to rule out. A separate `study_lock` serialises studies and `GET /dev-bench/hello`'s handshake, and the dev-bench identity gate takes `hw_lock`; a signal tap's read-only port takes neither, but registers the port it holds so `/bootload` refuses it by name.
- **Every blocking hardware call runs in `tokio::task::spawn_blocking`.** `probe-rs` and `serialport` are synchronous.
- **Probe attach is per-call, never held open.** Open, attach, operate, drop.
- **A background capture holds its own port, never `hw_lock`** (decision 92): `/signals/{name}/capture` records one declared signal while flash, reset and other signals' exchanges run; an exchange on the captured signal goes through its open handle.
- **A live bench lease gates every hardware route** (decision 93): without its token in `X-Embarch-Lease` a request is `409` naming holder, purpose, start and expiry; with none live, nothing changes. Expiry is lazy; the lease is in memory. A lease with no hardware call for 30 min is released too, whatever client renews it (decision 123). While a lease or a study is live Core keeps the declared signal and instrument ports open and every serial use borrows them, so a second Core cannot open them; the signed record lists them (decision 130). While a study runs, every gated route but its cancel is `409` naming the study, even with the lease's token (decision 95).
- **Every call to a lease-gated route is chained into `call-log.jsonl`**, a refused one too (`call_log.rs`, decision 122): Core's calls only, not hardware reached without Core. A run's signed record names the range of entries made while it ran, and a publish carries that segment (decision 111, 116).
- **Identity fails closed.** Before touching hardware, the resolved probe's serial must be enrolled and its live hardware ID must match what was recorded. Unenrolled or mismatched blocks the operation; never a guess. **A dev bench whose control link is native USB is the exception for a study**: its probe is not asked for, and the handshake compares the board's self-reported ID with the recorded one (decision 169).
- **Ambiguity fails loudly.** More than one probe with no `probe_serial`, or more than one dev-bench port candidate, is a named error listing every candidate — never a silent pick.
- **Raw bytes are written before any decode is attempted.** A failed decode costs a rendering, never a capture.
- **A refusal renders nothing rather than guessing.** A manifest that does not verify costs the *names* in a trace, not the trace; an unverifiable time join stamps nothing.
- **Core keeps a persisted record of what it flashed, not of what the chip holds** (`flashed-images.jsonl` beside the run log, re-read at start so `last_images` survives a restart, decision 93). It is history: an old entry is what Core flashed, and a readback answers what the chip holds, so it is not the write-ahead state this suite forbids. A manifest binding still lives only as long as the study that made it.
- **`GET /status` says which build answered.** `core_version` is compiled in from `CARGO_PKG_VERSION`, so a caller learns the deployed binary's version **over HTTP** without running it. Consumers **warn** on a skew, never refuse (decision 13). There is no hand-bumped `contract_version` beside it.
- **Errors are plain text on every non-2xx except `POST /validate`**, so outside that one route an error's *kind* is only its HTTP status. `/validate` renders a `TopologyMismatch` as JSON with a `kind` field on both its `409` and its `503` (decision 59); details: [interfaces.md](interfaces.md). The designed `{code, message, cause}` body for every route is deferred as cross-repo work (decision 12).
- **Default bind is `127.0.0.1`.** Widening is `embarch-umbrella setup`'s job, per detected topology.

## 3. Deployment

**An installed, autostarting OS service is the normal deployment** — if Core is up at boot, `embarch-api` always finds it running. `install --service` registers only a binary `installed-release.json` lists, under Core's own account ([decision 157](decisions/platform.md)); a source build runs as a development Core (`run`, or `embarch deploy-core`).

**Two stores, and Core says which** ([decision 129](decisions/auth.md)). `run --service` keeps `signing-key`, `public-key`, both logs and the identity store in `<data dir>/store/`, which only the elevated install creates (a missing one fails the start); the token pair and `study_results/` stay in the data dir. `run --store <dir>` keeps all of it, tokens, results and logs included, in `<dir>`, made if missing. Neither flag is the one-folder layout, unchanged. `GET /status` and the challenge answer carry `mode` (`service` or `development`) and `keyid`.

Platforms, self-elevation and the SCM start rule: [spec/deployment.md](spec/deployment.md).

### Release assets

Every archive is Sigstore-signed in CI; the signing job, what is built and the `cosign verify-blob` command: [spec/deployment.md](spec/deployment.md#release-assets).

## 4. Modules

The module table is in [interfaces/modules.md](interfaces/modules.md): one row per source file and what it owns.

Board identity, enrollment, hardware-ID readback and dev-bench port detection are **not here**: they live in `embarch-topology`, which Core calls as `embarch_topology::hardware`. **The identity gate is chip-aware** (decision 89): `flash`, `reset` and memory reads pass the requested chip, and a probe enrolled for another chip is refused `409 chip-mismatch` before it is opened.

## 5. Constants and knobs

[interfaces/constants.md](interfaces/constants.md): every value with its `[measured]`/`[assumed]` tag and provenance, and the on-disk path convention (`%ProgramData%\embarch\` on Windows, `/var/lib/embarch/` elsewhere). Split out of this file on 2026-09-09 (`tasks/core/030`).
