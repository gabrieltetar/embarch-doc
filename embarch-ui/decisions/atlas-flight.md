# embarch-ui decisions: work in flight over the Atlas tab's map

**Status:** active, 2026-12-08.

What the tab draws of the work on the firmware repository's unmerged branches, from the file `embarch-atlas` writes for it ([embarch-atlas/design/work-in-flight.md](../../history/archive/atlas/work-in-flight.md)). Decision 52 stands: the tab draws what the atlas wrote and decides nothing.

Index: [../decisions.md](../decisions.md). Current truth: [../spec/atlas-flight.md](../spec/atlas-flight.md).

### 136 — Work in flight is a hatched overlay the atlas lays, over a map that keeps its breaks

`GET /api/atlas/{id}/flight` serves `flight.json` byte for byte, `404` when the atlas has none, and without it the tab draws none of this. One hue with a diagonal hatch, never a line style alone: ghost modules in free cells of their feature's tile, or in the `map:flight-unassigned` strip below the floor; a corner mark on a built entity a branch changes; a hatched hop across a chain break, named after its branch, **with the build's break mark kept under it**. An `In flight` lens shows or hides it and says when the refs were read, on by default only when a branch closes a break; a selected entity's panel lists what is in flight on it, and `flight=<slug>` in a link turns the lens on and can focus a ghost. Positions, the lens's default and its count are the atlas's (52). Owner, 2026-12-06: a broken hop is answered "in flight on branch X", and the map keeps the break. *Rejected:* drawing the hop closed (the build does not have it); a dashed line alone, which already means a draft (119).
