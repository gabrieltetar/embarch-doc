# 133 — The elevated install writes every `core-fingerprint` copy, and a refresh rewrites them

**State:** done — install-core writes every core-fingerprint copy; fingerprints --refresh rewrites them (decision 74); hardware debt recorded
**Source:** Linear EMB-449; `notes/hil/12-prevention.md` ("The root of trust"); `notes/hil/14-implementation-plan.md`; `embarch-umbrella` decisions 69, 70 and 72.
**Issue:** EMB-449
**Scope:** umbrella
**Hardware:** verify-only
**Owner:** no

## What

`install-core`'s generated scripts (decisions 69 on Windows, 70 on Linux; `src/install_core_win.rs`, `src/install_core_linux.rs`) write `core-fingerprint` beside the token files and nowhere else. `notes/hil/12-prevention.md` puts two more copies under the same elevated step: in the container topology, where the token file is never mounted, a copy in the container's definition folder (mounted read-only, and `embarch-api` there checks Core's challenge against it), and `embarch/core-fingerprint` in each firmware repo `embarch init` registered. A repo registered later gets its copy through an elevated step, and a new key rewrites every copy. No code writes either copy today.

When this is done:

- **The scripts take the list.** The unelevated half of `install-core` reads umbrella's state (`src/state.rs` `registered_repos`) and the container definition folders, and passes them into the generated script, the way the Windows half already passes the engineer's identity.
- **On Windows**, after `core-fingerprint` is written, each copy is written with Administrators and SYSTEM write and Users read. **A repo inside a WSL distro** is written by a Linux-side step with `sudo install -m 0644 -o root`, because a file an elevated Windows process writes through `\\wsl.localhost` lands as the distro's default user. Verify that claim as far as the code and docs allow and say what you found; it is stated from memory in the issue.
- **On Linux**, each copy with `sudo install -m 0644 -o root`.
- **`embarch fingerprints --refresh`**: an elevated step (self-elevating on Windows as `core start` does; `sudo` on Linux) that rewrites every copy from the host-side `core-fingerprint`; run unelevated it refuses and prints the one line to run. `init` prints that line for a repo registered after an attested install.
- A copy whose folder is gone is skipped and named, and the script still succeeds. A new key rewrites every copy, since the install always runs the copy step.
- The decision is recorded in `embarch-umbrella`'s decisions.

## Why now

`embarch-api`'s challenge inside the container, `verify`'s default and the atlas's study and test facts all read these copies (`notes/hil/14-implementation-plan.md`), and the owner's first run in the container topology needs them.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01).
- `embarch-umbrella/open.md` is in reserve (4,553 of 5,120 B), and its compaction `tasks/umbrella/127` is parked on `In flux: yes` because `install-core` keeps gaining halves, which this unit is. **If you edit `open.md`, compact it as part of this unit** until it is out of reserve (at or under 3,919 B), keeping `tasks/umbrella/127`'s `Must not delete:` list intact: every hardware-debt line that names a check still to run (checks 13, 15, 17, 5, the desk steps, `install-core`'s debts). If that takes it out of reserve, say so in your report; the supervisor closes 127 at the fold. Do not edit 127 yourself.
- `embarch-umbrella` decisions over or near their limit: `install-core-platforms` 72 (117 B over), `agent-runtime` 67 (420 B over), `agent-container` 62 (61 B over); `decisions/install-core-platforms.md` is 51 B short of reserve. Do not grow 69, 70 or 72 or that file; put the new decision in `decisions/install.md` or `install-core.md`, where there is room, and say where.
- Windows-gated code must type-check for `x86_64-pc-windows-msvc` (`embarch-dev-workflow.md` §4); if that target cannot be checked in the worktree, say so in your report rather than skipping silently.

## Done when

- [x] The generated scripts are golden-tested with two registered repos, one of them inside WSL, and one container folder, each copy written once.
- [x] `fingerprints --refresh` run unelevated refuses and prints the line; with a fake elevation it rewrites each copy.
- [x] A missing folder is skipped and named, and the script still succeeds.
- [x] Windows-gated code type-checks for `x86_64-pc-windows-msvc` (in a throwaway crate: `aws-lc-sys` blocks the whole crate from Linux; `install_core.rs`'s own `windows_half` edit is the one part not type-checked).
- [x] A hardware-verification debt is left for the owner's first container-topology run: each copy present with the stated owner and mode on Windows, in WSL and on Linux.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Hardware-verification debt

Owner's first container-topology run: `install-core`, then `embarch fingerprints --refresh`; each of `<repo>/embarch/core-fingerprint` and the container definition folder's copy exists and equals the host file, with Administrators and SYSTEM full and Users read on Windows, `root` `0644` in a WSL repo (`ls -l`) and on Linux; unelevated on Linux `--refresh` refuses and prints its line. Recorded in `embarch-umbrella/open.md`.
