# embarch-ui: the Atlas tab's rule check and hardware configurations

**Status:** active, 2026-12-08.

Split verbatim from [atlas-map.md](atlas-map.md), which holds the map they are drawn on and its schema-4 row. Why: [decisions/atlas-rule-check.md](../decisions/atlas-rule-check.md) (126–128). What the atlas writes: [embarch-atlas/design/rule-check.md](../../history/archive/atlas/rule-check.md) and [hardware-configs.md](../../history/archive/atlas/hardware-configs.md).

## The rule check

**The panel** (126) is `violations` as served. A counts chip beside the tab's counts, `E ▲ W ● I ○ · N fixed`, opens it, as does `#atlas?panel=violations` after the link's focus. It names the atlas, the hardware configuration and the build kind judged, with the firmware's configuration and a newer revision when there is one; then the counts, a chip per class (`map` off), and the live rows by severity then rule: a rule past ten rows is one line that opens on a click, an unmeasured rule says so, and each row holds its entity, summary, tier, `new` and `waiver lapsed` marks, the rework that would fix it, its evidence, settle text and commands to copy. The folds follow: **fixed by rework**, each row struck with its rework and "this build needs it" for a build dependency; waived, with the reason and date; excepted; not evaluated; firmware built for another configuration, outside the counts. A row's click focuses its entity and the panel stays. A tile carries `▲ N`, its live violations in the worst severity's colour, and `✓ N fixed`.

## Hardware configurations

**The bar** (127), under the breadcrumb in an atlas with configurations, is `hardware` as served: a revision menu per board, a switch per rework of the drawn revision (a draft tagged, one a later revision absorbed struck), the variant menu, the named configurations and units, the expression drawn and what it is: `primary`, `preview: drafts fix nothing`, or `not built for this firmware: built for <expr>`. A change resolves to an expression; a computed one's patch is fetched and applied to the primary `graph.json`, the camera and selection kept, and nothing moves; any other prints `not computed: embarch-atlas config build "<expr>"` and the map stays. A Link button copies `#atlas?atlas=<id>&cfg=<key12>`.

**Rework marks** (128): every operation of a rework of the drawn revision, where it acts (a dashed wire, two strokes across a cut pin, an `R` or `S` tag on a changed value or part, a cross on a part taken off, a ring on a part fitted, a pin for a note); on, drawn; off, ghosted under the `reworks` lens; a draft dashed. A mark's click opens the rework: its operations in words, what it touches, fixes and introduces, the units that carry it, a draft's confirm command; the map frames what it touches.
