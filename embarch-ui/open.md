# embarch-ui: open

**Status:** active, 2026-09-13.

Unresolved only. Current truth: [spec.md](spec.md). Why: [decisions.md](decisions.md). The bench editor's: [open/bench.md](open/bench.md); trace and live-study checks: [open/trace.md](open/trace.md); making a bench live, its configs and a prompt naming one: [open/bench-live.md](open/bench-live.md).

- **A fresh `embarch setup` ships no `embarch-ui` binary.** The archive stays at three, so setup installs the UI's service only where the binary is already found ([`embarch-umbrella`](../embarch-umbrella/decisions/install.md) decision 14, never run on a real machine); the rest is the first-non-owner walk of the studies guide. **Trigger:** that walk.

- **The run dialog does not read a *stored* study's build spec.** It knows the step table's Build card and says so; a run-only file's spec is in the file, and the dialog names which case it is, not the wrong study's build. **Trigger:** running a saved study with a build spec from the Live Study tab and wanting to see what it will flash before it does. Decision 38.

- **A flash or a reset that fails mid-run has never been watched.** Only unit-tested are the two steps after a build failure — a `POST /flash` Core refuses, and a reset that does not take. Both would surface as a `failed` frame at phase `build` with a Core error in it, and neither has been seen. **Trigger:** unplug the DUT's probe between build finish and flash start, the cheap way to produce the first one.

- **A signal mismatch has nowhere durable to land**, so a declared-but-wrong signal shows up in the Topology tab or nowhere. Closed upstream as not-needed-yet; two-part trigger: half fired (declarable through this tab), half not (no wire, no bridge). Carried by the row's own carrier cell, not the alert list.

- **A reload no longer re-marks what a link named** (58); his call.

- **On the Atlas map a name wins over its "proposed" tag** (119, 129): at Z0 and Z1 a tile, group or block draws no tag, and in a narrow head past them the tag shrinks to a dot; the dashed outline and legend carry it, which bends the map design's "name with proposed" ([notes/atlas-stretch/02-map.md](../notes/atlas-stretch/02-map.md) §6.5). The owner's call whether it stands. **Trigger:** his review of a real map.

- **The configuration bar has no "All configurations" panel, no keys, and no configuration as a changed-since base** (127). `hardware.matrix` already serves the panel's two tables (reworks by revision, one row per computed configuration), but nothing draws them; the keys the design proposed for the bar are not bound; decision 123's picker lists atlases, not this atlas's configurations; and a floor-level tile shows no pip for a rework that touches it. **Trigger:** the owner's first use of the bar on a real atlas with reworks.

- **On the code plane two lenses and a change mark nothing** (129–135). The atlas serves Bench only and Unreached with their activities, cards and footprints, and the `changed` lens with added and renamed activities and threads; the tab lists the chips and draws no mark for any of them, and no browser drive turns one on. **Trigger:** the first look at the code plane that needs one.

- **A break says only that the move is missing.** `[` or `]` on a break pointer keeps the selection and hints "no … in the neighbour table"; the break's words (`vocab.break`) are not shown. **Trigger:** the binding plane drawn, where most breaks sit.

- **At the whole floor a strip's marks are 5 units wide** and read as a count rather than one tick per activity (the owner's first look at the code plane). **Trigger:** his call.
