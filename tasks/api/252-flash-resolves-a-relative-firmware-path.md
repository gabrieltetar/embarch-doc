# 252 — `flash` resolves a relative firmware path before it calls Core

**State:** done — relative firmware path made absolute in CLI and MCP flash and flash-dev-bench; hardware check owed
**Source:** EMB-656 — flash with a relative --firmware-path fails: Core resolves it in its own cwd
**Issue:** EMB-656
**Scope:** api
**Hardware:** verify-only
**Owner:** no

## What

`embarch-api flash <project> --firmware-path images/test.hex`, run from the
project's `source_path`, sends the path as typed; Core resolves it in its own
working directory and the flash tool reports the file missing (`Error: Firmware
does not exist images/test.hex`, under a 500). The absolute path flashes.

When this is done a relative `--firmware-path` is resolved against the
caller's working directory before the request leaves the CLI, or the CLI exits
non-zero before calling Core with a message naming the path. The MCP `flash`
tool's `firmware_path` behaves the same way. Check `flash-dev-bench`'s
`--firmware-path` (`src/cli.rs`, `src/dev_bench.rs`) for the same defect and
treat it the same way if it has it.

Where Core runs on Windows and the CLI under WSL, a resolved Linux path may
still need the translation the CLI already applies to other paths it sends
Core; reuse that if it exists rather than adding a second one, and say in
the decision which case you could not exercise.

## Why now

The owner hit it flashing a test image from a project directory; a relative
path is the first thing anyone types.

## Done when

- [x] `flash` with a relative `--firmware-path` sends Core the file the path
      names from the caller's working directory, or exits non-zero before the
      call with a message naming the path; a unit test pins the chosen
      behaviour.
- [x] The MCP `flash` tool's `firmware_path` behaves the same; `flash-dev-bench`
      checked and fixed or stated unaffected.
- [x] Hardware-verification debt written: one real `flash` with a relative path
      on a bench board.
- [x] Gate green (`gate.md`); decision, `spec.md`/`interfaces.md` where the CLI
      or MCP contract changed; `changelog.d/` fragment.

## Hardware-verification debt

On a bench board, from a project's `source_path`, run
`embarch-api flash <project> --firmware-path <relative>/test.hex` (and once
`flash-dev-bench --firmware-path <relative>` on the dev bench) against a `Local`
Core, and confirm it flashes instead of `Firmware does not exist`. Also once
against a WSL-host Core. Not run here: no Core call allowed.
