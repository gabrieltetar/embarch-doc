# 111 — a measured fact can come from a published Study or Test, verified each time it is used

**State:** done — via study|test write-back from a zip, verified on use with embarch-api verify; core_public_key setting added
**Source:** Linear EMB-462; `notes/hil/05-live.md` ("Writing a finding back"); `embarch-atlas/DESIGN.md` ("Live"); `embarch-atlas/design.md`.
**Issue:** EMB-462
**Scope:** atlas
**Hardware:** none
**Owner:** no

## What

`src/embarch_atlas/measured.py` fixes `VIA = "live"`, and `DESIGN.md` says `study` and `test` wait for the attested phase, whose fingerprint file their check needs. `api/234` landed that half: `embarch-api verify <zip>` with no `--attested-fingerprint` now reads `embarch/core-fingerprint` itself, attested in container mode and "fingerprint not protected here" outside it (`embarch-api` decision 154).

- **Write-back** takes `--via study|test --zip <path>` beside today's live form. It records the zip's SHA-256, its run id, and the run-log entry that holds its manifest hash, read from the zip's run-log segment. The fact's value must be a measurement the zip's `measurements.json` holds, by name; a name the zip lacks is refused and nothing is written.
- **On use** (`measuredview.py`'s `register`, `find_fact`, `part_card`), each `via: study|test` fact runs `embarch-api verify <zip>` and shows "verified, attested", "verified, fingerprint not protected here", or "unverified" with the reason (zip absent, a check failed). No verify result is stored.
- **Container mode** is the read-only mount `/etc/embarch-agent/container.toml`, as `embarch-api`'s `container::detect` reads it.
- Amend `embarch-atlas/DESIGN.md` ("Live", the measured record) and `embarch-doc/embarch-atlas/design.md`.

## Done when

- [x] A fixture zip and a measurement it holds write a `via: study` fact; a name the zip lacks is refused, nothing written.
- [x] With a stub `embarch-api`, a passing verify shows "verified, attested" in container mode and "fingerprint not protected here" outside it.
- [x] A missing zip and a failing verify each show "unverified" with the reason.
- [x] `DESIGN.md` no longer says `study` and `test` wait.
- [x] Gate green (`../../embarch-fleet/gate.md`, the Python bullet), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

No atlas doc is in reserve. The worktree has its own venv and the `.atlas-local` link beside it; do not use the main checkout's `.venv`. `embarch-api` is read-only to you: call its `verify` binary (a stub in tests), never edit it; if it lacks something the atlas needs, say so in your report. Branch `agent/atlas/097-…` and tasks `atlas/097`–`099` are parked on the owner's word and unrelated; leave them alone. If your work pushes a file into reserve, file `tasks/atlas/<NNN>-compact-atlas.md` in the same commit.
