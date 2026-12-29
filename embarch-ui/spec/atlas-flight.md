# embarch-ui: the Atlas tab's work in flight

**Status:** active, 2026-12-12.

Split verbatim from [atlas-map.md](atlas-map.md), which keeps what the tab draws and its keys. Why: [decisions/atlas-flight.md](../decisions/atlas-flight.md) (136). Its link parameter `flight=`: [atlas-map.md](atlas-map.md#a-link-into-the-tab). Tested in `tests/browser/drive_atlas_flight.py`, listed with the rest in [atlas-map.md](atlas-map.md#verified).

## Work in flight

**What the firmware repository's unmerged branches add, drawn over the map from `flight.json`** (136), which the atlas reads from local refs and lays ([embarch-atlas/design/work-in-flight.md](../../history/archive/atlas/work-in-flight.md)); with no file, nothing of it is drawn. One hue with a diagonal hatch: ghost modules in free cells of their feature's tile, `+n` where the tile has no cell left, those with no feature in the `in flight, no feature` strip below the floor, each with its branch chip (`main +n` for work on the trunk not built) and `off by default` for a gated module; a corner mark on a built entity a branch changes; a hatched hop across a chain break a branch would close, named after it, over the break mark the build keeps. Every tooltip names the branch and its tip and says "not in the built commit", or "on the trunk, not built". The `In flight` lens hides or shows it all, says when the refs were read, and is on by default only when a branch closes a break. A selected entity's panel gains an In flight section: the same caveat, then the in-flight rows the atlas wrote for it, each branch or ghost with what it changes.
