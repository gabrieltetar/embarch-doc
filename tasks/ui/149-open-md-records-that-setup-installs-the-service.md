# 149 — The UI's open questions record that setup installs its service

**State:** done — open.md bullets rewritten as settled fact; decision 101 and spec point at umbrella 14
**Source:** EMB-632 — embarch setup does not install the UI's service
**Issue:** EMB-632
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`embarch-ui/open.md` carries two bullets this issue answers: nothing installs
`embarch-ui.service` but a hand-run `embarch-ui service install`, and whether
`embarch-ui` belongs in the suite release archive is undecided. The owner's
call (2026-12-04): `embarch setup` locates `embarch-ui` and runs its
`service install` (and its uninstall on `setup --uninstall`), and the suite
archive stays at three binaries. `tasks/umbrella/140` builds that and records
it in `embarch-umbrella` decision 14.

When this is done, neither bullet is listed as open: each either goes or is
rewritten as the settled fact with a pointer to umbrella decision 14, and
decision 101 (`decisions/launcher.md`), if it still says only a hand-run
install puts the service on a machine, says setup does it too.

## Why now

Second step of EMB-632, after the umbrella code lands.

## Done when

- [x] `embarch-ui/open.md` no longer lists either bullet as open.
- [x] Decision 101 and `spec.md` agree with umbrella decision 14 as landed.
- [x] Gate green (`../../embarch-fleet/gate.md`); `changelog.d/` fragment.
