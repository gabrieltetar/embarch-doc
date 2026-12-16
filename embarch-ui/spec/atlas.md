# embarch-ui: the Atlas tab

**Status:** active, 2026-12-06.

Split from [tabs.md](tabs.md), which holds every tab's row. Why: [decisions/atlas-tab.md](../decisions/atlas-tab.md), for schema 4 [decisions/atlas-rule-check.md](../decisions/atlas-rule-check.md), and for the first screen and the code plane [decisions/atlas-code-plane.md](../decisions/atlas-code-plane.md), for work in flight [decisions/atlas-flight.md](../decisions/atlas-flight.md), for the platform [decisions/atlas-platform.md](../decisions/atlas-platform.md), for the walks [decisions/atlas-walks.md](../decisions/atlas-walks.md). The code plane drawn: [atlas-code-plane.md](atlas-code-plane.md); the rule check and hardware configurations: [atlas-rule-check.md](atlas-rule-check.md); the platform and its previews: [atlas-platform.md](atlas-platform.md). Routes: [interfaces/atlas.md](../interfaces/atlas.md). What the atlas writes: [embarch-atlas/design/map.md](../../history/archive/atlas/map.md), [firmware-planes.md](../../history/archive/atlas/firmware-planes.md), [rule-check.md](../../history/archive/atlas/rule-check.md), [hardware-configs.md](../../history/archive/atlas/hardware-configs.md) and [platform.md](../../history/archive/atlas/platform.md).

## What it draws

The open project's atlas, from its `graph.json`, read-only (52): the tab lists atlases, serves files and renders cited pages into a cache (54), and **computes no position, membership, role sentence, roll-up, lens set, neighbour or walk**. It opens on the atlas built at HEAD, else the newest; a picker changes it.

**A selection lights the walks the atlas served** (139), from the `walks` section of `graph.json` as a view of its claims ([embarch-atlas/design/claims.md](../../history/archive/atlas/claims.md)): a node lights `chain[<id>]`, its nodes and edges, and a part the parts in `neighbours`; the inspector's chain rows and its one-net-away list read the same; a net's pins are `members`; the map's breadcrumb, levels and highlights read `path`, `part_path` and `related`. A node the section does not list lights only itself. An edge's class is `vocab.styles[<its predicate>]`, else `k-<kind>`. A configuration's or a platform preview's patch carries its own walks.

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

## The rule check and hardware configurations

Moved to [atlas-rule-check.md](atlas-rule-check.md): the violations panel and its counts chip, the configuration bar and rework marks (126–128).

## The platform

In [atlas-platform.md](atlas-platform.md): the MCU panel's platform row, the platform panel, the timeline strip, the platform-moved banner (137), and a platform preview chosen like a configuration, its candidate run dashed (138).

## Work in flight

Moved verbatim to [atlas-flight.md](atlas-flight.md): what the unmerged branches add, drawn hatched over the map from `flight.json`, its lens and the panel's In flight section (136).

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

`#atlas?focus=<address>` (121), with optional `plane`, `mark`, `lens`, `trail`, `note` and `atlas`, any address of the atlas's map contract, aliases included, `rw:<board>:<slug>` among them (128); on schema 1, a node id or `net:<board>:<net>`. `cfg=<key12>` opens that computed configuration first, also read as a configuration's id or an encoded expression (127); `panel=violations` opens the rule check's panel (126); `flight=<slug>` turns the In flight lens on, and a `focus` on a ghost's address frames it (136). What the atlas does not hold leaves the tab as it is and says so in the note line above it; so does a link whose `atlas=` names an atlas of another project, which focuses nothing (121).

## Verified

`tests/atlas_map.rs`, which also fails if a script walks the graph again and checks every fixture for a chain per node and a style per edge predicate; in headless Firefox `tests/browser/drive_atlas.py` (a selected part lights exactly the served walk, nodes and edges), `drive_atlas_map.py` (schema 2; the served path), `drive_atlas_organizer.py` (schema 3, the key walk compared step by step with the table, changed since between two builds), `drive_atlas_flight.py` (the overlay and its lens from a `flight.json`, a `flight=` link, and a link to another project's atlas that moves nothing) and `drive_atlas_rulecheck.py` (schema 4: the panel against the file's counts and folds, a switch that moves nothing and reopens what the rework fixed, an uncomputed combination, links, rework marks, and a network log holding only reads), on the invented PL-1 fixture as `embarch-atlas` builds it; and looked at on a real two-board map (schemas 2 and 3). Not measured: a second engineer reading a map.
