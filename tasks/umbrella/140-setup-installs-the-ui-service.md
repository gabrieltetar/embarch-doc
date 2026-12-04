# 140 — `embarch setup` installs the UI's service the way it installs the desk's

**State:** done — setup installs and uninstalls the UI service, mocked tests; real-machine run is debt
**Source:** EMB-632 — embarch setup does not install the UI's service
**Issue:** EMB-632
**Scope:** umbrella
**Hardware:** verify-only
**Owner:** no

## What

Only a hand-run `embarch-ui service install` puts the UI's service on a
machine (`embarch-ui` decision 101). The owner's call (2026-12-04), copying
decision 58's desk steps:

- `setup` locates `embarch-ui` the way `locate_desk` finds the desk: an
  environment override, then `PATH`, then the install directory.
- It runs `embarch-ui service install` as a named setup step, and skips it,
  naming why, when the binary is not found.
- `setup --uninstall` reverses it the same way.
- The suite archive is unchanged: `SUITE_BINARIES` stays at three.

Code: `src/setup.rs` (the desk steps), `src/desk.rs` and `src/locate.rs`
(`locate_desk`, the pattern to copy), `src/install.rs` (`SUITE_BINARIES`,
untouched). Docs: amend decision 14 (`decisions/install.md`) to record it,
citing decision 58, and update `spec.md` and `spec/commands.md` where they list
setup's steps.

The two `embarch-ui/open.md` bullets this answers belong to `ui`, not to this
unit; `tasks/ui/149` updates them once this lands.

## Why now

A fresh machine has no UI after setup, and the studies guide's trace steps
need it.

## Done when

- [x] A test: with a fake `embarch-ui` on `PATH`, setup runs its
      `service install`; without one, the step is skipped and says why.
- [x] A test: `setup --uninstall` runs the UI's `service uninstall`.
- [x] Decision 14 records it; `spec.md` and `spec/commands.md` agree.
- [x] Gate green (`../../embarch-fleet/gate.md`); `changelog.d/` fragment; a
      `features.d/umbrella-140-*` row if the feature table lists setup's steps.
- [x] Hardware debt written here: on a machine with `embarch-ui` installed,
      `embarch setup` leaves `embarch-ui.service` enabled and running, and
      `embarch setup --uninstall` removes it.

## Hardware debt

Unverified: on a machine with `embarch-ui` installed (not run, nothing touched the real machine), `embarch setup` leaves `embarch-ui.service` enabled and running, and `embarch setup --uninstall` removes it. Also unverified: `EMBARCH_UI_BIN` / `PATH` / install-directory location on a real install.
