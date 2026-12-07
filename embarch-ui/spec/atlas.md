# embarch-ui: the Atlas tab

**Status:** active, 2026-12-06.

Split from [tabs.md](tabs.md), which holds every tab's row. Why: [decisions/atlas-tab.md](../decisions/atlas-tab.md). Routes: [interfaces/atlas.md](../interfaces/atlas.md). What the atlas writes: [embarch-atlas/design/map.md](../../embarch-atlas/design/map.md).

## What it draws

The open project's atlas, from its `graph.json`, read-only (52): the tab lists atlases, serves files and renders cited pages into a cache (54), and **computes no position, membership, role sentence, roll-up, lens set or neighbour**. It opens on the atlas built at HEAD, else the newest; a picker changes it.

| `graph.json` | Drawn as |
|---|---|
| schema 1 | The layered stack (52): swimlanes tiltable to planes (`t`), one column per cluster, both boards in bands, a wire for the selection (53) |
| schema 2 | **The map** (118): the product cut into features, the feature plane above the schematic plane with the same footprints on both, three more planes greyed in the side elevation; zoom as altitude (product, feature, group, part); breadcrumb, core-sample strip, why panel; lenses `proposed`, `not-grouped`, `test-points` (hidden by default, 125); portals in the drawer row (124) |
| schema 3 | **The organized floor** (120): the map, opening on `map.home` with `f` stepping to the core; zones, tier tags, the origin, the chain ribbon with its breaks, peripheral blocks and the origin tile's faces, origin cards, drawer chips; the panel's purpose, story state and open questions; the moved notice; changed since (123) |
| any other | Not drawn: one sentence names the schema and asks for an update of embarch-ui (120) |

**A draft looks like a draft** (119): dotted a rule draft, dashed and tagged "proposed" an LLM draft, solid confirmed. A draft's panel prints its `confirm_cmd` with a copy button, and the product's panel every waiting one with a Copy all; a peripheral the engineer decided to disable prints its overlay line the same way, drawn dotted and struck. An enabled peripheral serving no feature is an amber warning pill whose panel opens on the warning and its question. A feature link the atlas marks `missing` is listed as missing, never dropped.

**Changed since** (123): the base `graph.json` was built against turns on the `changed` lens, ghosts at their tombstones, a changed rung atop the why panel and was → now badges on changed members; another atlas prints the `embarch-atlas join … --base …` command that would compare them.

## Keys

On a schema-3 map every move reads the atlas's neighbour table (122); a schema-2 map keeps Enter and Esc as containment.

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
| `u` | hide what is unconfirmed |
| `1`–`9` | a lens |
| `/` | search |
| `?` | the key list |

## A link into the tab

`#atlas?focus=<address>` (121), with optional `plane`, `mark`, `lens`, `trail`, `note` and `atlas`, any address of the atlas's map contract, aliases included; on schema 1, a node id or `net:<board>:<net>`. What the atlas does not hold leaves the tab as it is and says so in the note line above it.

## Verified

`tests/atlas_map.rs`; in headless Firefox `tests/browser/drive_atlas_map.py` (schema 2) and `drive_atlas_organizer.py` (schema 3, the key walk compared step by step with the table, changed since between two builds), on the invented PL-1 fixture as `embarch-atlas` builds it; and looked at on a real two-board map. Not measured: a second engineer reading a map.
