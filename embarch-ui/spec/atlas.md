# embarch-ui: the Atlas tab

**Status:** active, 2026-12-06.

Split from [tabs.md](tabs.md), which holds every tab's row. Why: [decisions/atlas-tab.md](../decisions/atlas-tab.md), for schema 4 [decisions/atlas-rule-check.md](../decisions/atlas-rule-check.md), and for the first screen and the code plane [decisions/atlas-code-plane.md](../decisions/atlas-code-plane.md). The code plane drawn: [atlas-code-plane.md](atlas-code-plane.md). Routes: [interfaces/atlas.md](../interfaces/atlas.md). What the atlas writes: [embarch-atlas/design/map.md](../../embarch-atlas/design/map.md), [firmware-planes.md](../../embarch-atlas/design/firmware-planes.md), [rule-check.md](../../embarch-atlas/design/rule-check.md) and [hardware-configs.md](../../embarch-atlas/design/hardware-configs.md).

## What it draws

The open project's atlas, from its `graph.json`, read-only (52): the tab lists atlases, serves files and renders cited pages into a cache (54), and **computes no position, membership, role sentence, roll-up, lens set or neighbour**. It opens on the atlas built at HEAD, else the newest; a picker changes it.

| `graph.json` | Drawn as |
|---|---|
| schema 1 | The layered stack (52): swimlanes tiltable to planes (`t`), one column per cluster, both boards in bands, a wire for the selection (53) |
| schema 2 | **The map** (118): the product cut into features, the feature plane above the schematic plane with the same footprints on both, three more planes greyed in the side elevation; zoom as altitude (product, feature, group, part); breadcrumb, core-sample strip, why panel; lenses `proposed`, `not-grouped`, `test-points` (hidden by default, 125); portals in the drawer row (124) |
| schema 3 | **The organized floor** (120): the map, opening on `map.home` with `f` stepping to the core; zones, tier tags, the origin, the chain ribbon with its breaks, peripheral blocks and the origin tile's faces, origin cards, drawer chips; the panel's purpose, story state and open questions; the moved notice; changed since (123) |
| schema 4 | **The rule check and hardware configurations** (126–128), over schema 3's floor: the violations panel and its counts chip, a badge per tile, the lenses `violations`, `firmware-coverage`, `fixed` and `reworks`; in an atlas with configurations, the configuration bar and rework marks |
| any other | Not drawn: one sentence names the schema and asks for an update of embarch-ui (120) |

On schema 3 or 4, **the code plane** is drawn when `planes[]` says so (129–135, [atlas-code-plane.md](atlas-code-plane.md)).

**The first screen names before it tags** (129): a feature's name first, on up to two lines; no tier tag on a tile whose zone heading names its tier; no "proposed" tag on a tile, group or block at Z0 and Z1, where the dashed outline and the legend say it; a group or sub-feature name that cannot show two-thirds of its letters left out at Z0. A tile whose groups are not drawn shows its purpose in their room. A face label is drawn only 12 px from its neighbours on the edge, else the edge's summary, its count and up to three names. A block name cut short keeps its instance number (`GPIOTE·20`), else ends in an ellipsis, else is not drawn; its tooltip and panel hold the whole name, and `map:idle`'s list its idle peripherals. Lane marks are fixed-size plates with their short names, never overlapping. `u` dims drafts to a quarter instead of removing them (130). The legend lists what the view draws, with the keys as an overlay; under 1500 px of window the Stack folds to a 44 px rail that opens on hover and the inspector is 320 px. Hovering a panel card outlines its tile, and the product's panel tells the signal path, one line per primary chain.

**A draft looks like a draft** (119): dotted a rule draft, dashed and tagged "proposed" an LLM draft, solid confirmed. A draft's panel prints its `confirm_cmd` with a copy button, and the product's panel every waiting one with a Copy all; a peripheral the engineer decided to disable prints its overlay line the same way, drawn dotted and struck. An enabled peripheral serving no feature is an amber warning pill whose panel opens on the warning and its question. A feature link the atlas marks `missing` is listed as missing, never dropped.

**Changed since** (123): the base `graph.json` was built against turns on the `changed` lens, ghosts at their tombstones, a changed rung atop the why panel and was → now badges on changed members; another atlas prints the `embarch-atlas join … --base …` command that would compare them.

## The rule check

**The panel** (126) is `violations` as served. A counts chip beside the tab's counts, `E ▲ W ● I ○ · N fixed`, opens it, as does `#atlas?panel=violations` after the link's focus. It names the atlas, the hardware configuration and the build kind judged, with the firmware's configuration and a newer revision when there is one; then the counts, a chip per class (`map` off), and the live rows by severity then rule: a rule past ten rows is one line that opens on a click, an unmeasured rule says so, and each row holds its entity, summary, tier, `new` and `waiver lapsed` marks, the rework that would fix it, its evidence, settle text and commands to copy. The folds follow: **fixed by rework**, each row struck with its rework and "this build needs it" for a build dependency; waived, with the reason and date; excepted; not evaluated; firmware built for another configuration, outside the counts. A row's click focuses its entity and the panel stays. A tile carries `▲ N`, its live violations in the worst severity's colour, and `✓ N fixed`.

## Hardware configurations

**The bar** (127), under the breadcrumb in an atlas with configurations, is `hardware` as served: a revision menu per board, a switch per rework of the drawn revision (a draft tagged, one a later revision absorbed struck), the variant menu, the named configurations and units, the expression drawn and what it is: `primary`, `preview: drafts fix nothing`, or `not built for this firmware: built for <expr>`. A change resolves to an expression; a computed one's patch is fetched and applied to the primary `graph.json`, the camera and selection kept, and nothing moves; any other prints `not computed: embarch-atlas config build "<expr>"` and the map stays. A Link button copies `#atlas?atlas=<id>&cfg=<key12>`.

**Rework marks** (128): every operation of a rework of the drawn revision, where it acts (a dashed wire, two strokes across a cut pin, an `R` or `S` tag on a changed value or part, a cross on a part taken off, a ring on a part fitted, a pin for a note); on, drawn; off, ghosted under the `reworks` lens; a draft dashed. A mark's click opens the rework: its operations in words, what it touches, fixes and introduces, the units that carry it, a draft's confirm command; the map frames what it touches.

## Keys

On a schema-3 map every move reads the atlas's neighbour table (122); a schema-2 map keeps Enter and Esc as containment. Only Enter and a click zoom: the arrows, `.`, `,`, `b` and `a` keep the zoom and pan only to bring the target into view. Esc never traps: with no container it returns home, and an Esc after an Enter that switched the plane switches it back.

| Key | Move |
|---|---|
| click, Enter | in: the first member (`down`) |
| Esc, Backspace | out: the container (`up`) |
| `[` `]` | the same thing a plane down, up (`below`, `above`) |
| arrows | west, east, north, south on the map (`w e n s`) |
| `.` `,` | next, previous along the flow (`next`, `prev`) |
| `b` | a peer (`beside`) |
| `f` | home, then the core (schema 3); fit (schema 1 and 2) |
| `w` | the why panel |
| `n` `p` | next, previous problem |
| `u` | dim what is unconfirmed (130) |
| `1`–`9` | a lens |
| `/` | search |
| `?` | the key list |

## A link into the tab

`#atlas?focus=<address>` (121), with optional `plane`, `mark`, `lens`, `trail`, `note` and `atlas`, any address of the atlas's map contract, aliases included, `rw:<board>:<slug>` among them (128); on schema 1, a node id or `net:<board>:<net>`. `cfg=<key12>` opens that computed configuration first, also read as a configuration's id or an encoded expression (127); `panel=violations` opens the rule check's panel (126). What the atlas does not hold leaves the tab as it is and says so in the note line above it.

## Verified

`tests/atlas_map.rs`; in headless Firefox `tests/browser/drive_atlas_map.py` (schema 2), `drive_atlas_organizer.py` (schema 3, the key walk compared step by step with the table, changed since between two builds) and `drive_atlas_rulecheck.py` (schema 4: the panel against the file's counts and folds, a switch that moves nothing and reopens what the rework fixed, an uncomputed combination, links, rework marks, and a network log holding only reads), on the invented PL-1 fixture as `embarch-atlas` builds it; and looked at on a real two-board map (schemas 2 and 3). Not measured: a second engineer reading a map.
