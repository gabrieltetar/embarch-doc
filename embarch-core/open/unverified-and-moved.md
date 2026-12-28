# embarch-core open: unverified, and moved elsewhere

**Status:** active, 2026-12-28. Moved out of [../open.md](../open.md) verbatim by `tasks/core/135` (the compaction of `tasks/core/133`). Current truth: [../spec.md](../spec.md).

## Unverified diagnoses

- **Whether probe-rs writes killed the nRF54L15 is evidence, not proof** (decision 36): a J-Link erase-and-program recovered the board, but a full reprogram may have cleared something else.

- **A slope trigger's level B did not hold once** (decision 176): the first slope `arm` on the bench scope read `BLEVel` back equal to `ALEVel` (3 V, sent 1 V) though the order A, B, A converges by the guide's rules; four later arms set both. Unknown whether the mode switch, the window type (`:TRIGger:SLOPe:WINDow`, read TB then TA) or the starting levels did it. `arm` now reads every trigger setting back, re-sends once and refuses to arm when a level still differs (decision 176), so it is caught, not fixed. Settles with a few `arm` calls from varied starting levels: how often the re-send is needed says whether it is a dropped command or a clamp.

## Moved elsewhere, not resolved

- **Discarding a signal port's buffered input on open is not sufficient; the defence is now `embarch-ui`'s** (decision 30). A capture began with **18 stale records** seconds off — those bytes sit inside the USB-UART bridge, past an OS-level purge. Fix built as `embarch-ui` decision 19; unresolved is that it has never met the real prefix ([embarch-ui/open.md](../../embarch-ui/open.md)).

