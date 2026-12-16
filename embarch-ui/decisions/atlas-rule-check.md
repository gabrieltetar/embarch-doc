# embarch-ui decisions: the Atlas tab's rule check and hardware configurations

**Status:** active, 2026-12-07.

What the tab draws from a `graph.json` of schema 4: the atlas's rule check ([embarch-atlas/design/rule-check.md](../../history/archive/atlas/rule-check.md)) and its hardware configurations ([hardware-configs.md](../../history/archive/atlas/hardware-configs.md)). Split by mission from [atlas-tab.md](atlas-tab.md), whose decisions stand here, 52 first: the tab draws what the atlas wrote and decides nothing.

Index: [../decisions.md](../decisions.md). Current truth: [../spec/atlas-rule-check.md](../spec/atlas-rule-check.md).

### 126 — The rule check's panel draws the served ledger, and a fixed finding is never hidden

Owner, 2026-12-06: the atlas should work "Like a DRC check in Altium". The panel is `violations` as served: the build and hardware configuration judged, the counts, the live rows by severity then rule (the `map` class off, a rule past ten rows one line, an unmeasured rule marked), each row's evidence, settle text and commands to copy, then the folds. The counts chip (`E ▲ W ● I ○ · N fixed`) or `#atlas?panel=violations` opens it; a row's click focuses its entity and the panel stays; a tile badges its footprint's `viol`. **Fixed is its own fold and its own badge, never hidden** (owner, 2026-12-07: "What about a 'fixed' status. The Atlas should differentiate a system that worked from the start and one that got work done"): each row struck, with its rework. *Rejected:* a resolved finding shown silenced or gone, the two words the owner was offered; switching rules in the tab (`atlas.toml` holds them, and the tab writes nothing).

### 127 — A configuration is a served patch applied in the browser; the tab computes none and runs no atlas command

Owner, 2026-12-06: "The EE reworks should silence warnings once added to the atlas (we can toggle on and off in the UI, navigate between all variants and reworks)". A bar under the breadcrumb, from `hardware`: a revision menu per board, a switch per rework of the drawn revision, the variant menu, the named configurations and units, and what the view is. A switch resolves to an expression, finds its computed configuration, fetches its `overlay.json` and patches the primary `graph.json`, keeping the camera: positions are the primary's, so nothing moves. **A combination the atlas did not compute prints `embarch-atlas config build "<expr>"`**, and the map stays. *Rejected:* the UI server computing it on a click (owner's gate answer, 2026-12-07: "No for now"; it would be the first atlas command the UI server runs, against 52).

### 128 — A rework is drawn where each operation acts, from marks the atlas serves

`map.marks[]` gives each operation of every rework of the drawn revision its kind, state and points: a dashed wire between the parts it joins, two strokes across a cut pin, a tag on a changed value or part number, a cross on a part taken off, a ring on a part fitted, a pin for a note. A rework that is on is drawn, one that is off ghosted under the `reworks` lens, a draft dashed in the proposed colour (119). A rework is an address: a mark's click or `#atlas?focus=rw:<board>:<slug>` opens its operations, what it touches, fixes and introduces, its units and a draft's confirm command. *Rejected:* routing a rework's wire in the tab (118: the atlas serves every position).
