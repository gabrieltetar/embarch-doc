# embarch-ui: the Atlas tab's code plane

**Status:** active, 2026-12-08.

Split by mission from [atlas-map.md](atlas-map.md), which holds the map it is drawn on. Why: [decisions/atlas-code-plane.md](../decisions/atlas-code-plane.md) (129–135). What the atlas writes: [embarch-atlas/design/firmware-planes.md](../../history/archive/atlas/firmware-planes.md).

## What it draws

The code plane, from the fields `graph` writes when the atlas has a `flow.json`; `planes[]` says whether it is drawn. `assets/atlas-planes.js` is a registry with one entry per firmware plane, each with its build, layout, resolve, panel and highlight, and `atlas-map.js` holds no plane code beyond those calls (132). **On the binding, code and product planes the tab draws only the tokens `map.levels` names**, and a footprint of kind `strip` is never drawn as a tile or a block. Every word it prints for a reach class, a link kind, a trigger, a break or a hop is the atlas's (`vocab.reach`, `.via`, `.trigger`, `.break`, `.hop`), and every code-plane panel ends on `vocab.disclaimer`. The tab computes no order, count, character budget, position or route.

**The map opens on the feature plane** though the code plane is drawn; the Stack's Code slab, `[` and `]`, or a link's `plane` switch to it, and a switch redraws the panel (132).

| Zoom | Drawn |
|---|---|
| Z0, the whole floor | Each feature tile's firmware strip: one mark per activity, folded ones included, coloured by reach class; the count with its `!` marks; "≈ n calls not followed" where its modules hold calls the image does not follow. The lanes carry their hop marks, closed, break or not traced, each with its words on hover. A core tile also shows its groups and blocks |
| Z1, a feature | Each shown row with its trigger mark and short name, cut to `map.rows.code[].chars` with an ellipsis, side by side in the strip's one line (133); the "proposed" tag on a drafted name; "one of n" for a bounded call; the state machine as one row, "<machine> · n states · k start nothing"; "+n" on a row others fold into. Driver cards on their groups and blocks, below the group's name row (135), a block's name drawn at its top; "◈ n drivers" on a footprint that holds cards, "!" when one is bench only or unreached. Dashed links between two tiles where one writes a kernel object the other reads and no chain joins them |
| Z2 | A row adds its thread, declared rate and states; selecting a row draws its route to its cards |

**Panels.** An activity's: trigger and thread; its reach class in words ("reached from a product entry"); a declared rate as "declares"; one chip per exact API call naming its device, which lands on the device's card; bounded calls with their candidate devices; what it reaches "in no stated order", and its sinks; the states that start it; the rule's sentence. A card's, a thread's, a state machine's, a state's and an object's panels name what links to them. On this plane a feature tile's panel opens with the incomplete notice when its row has one, then "What the firmware does", row by row; with nothing selected the panel lists that for every top-level tile, by tier.

**The roster** (134) closes the origin tile's panel: the threads whose priority the image states, sorted, each basis on hover; "priority not read"; "Objects no one feature owns", the firmware's own, then "+ n in the SDK"; init in order; the coverage line.

**Selecting** a state highlights the rows it starts, a thread its activities, and hides nothing. A row, a mark and a card carry their reach class in their own colour. The lenses Bench only and Unreached stroke their activities' strip marks and rows, their cards and the cards' footprints in the warning colour, and dim every other card. Under **Changed since**, an added or renamed activity's mark and row are stroked, a renamed one's mark titled "renamed from …"; a removed activity stays as a struck mark in its strip; added, renamed and removed threads are marked in the origin's roster.

**Keys.** `[` and `]` read `below` and `above` here too, and `.` follows a `next` pointer across a chain hop nothing closes, which the atlas marks `⌿`. A break pointer (`[null, "<class>: <words>", "⌿"]`) lands nowhere: the selection stays, and the hint shows the break's mark and words, such as "⌿ no-device: reaches no device the image names".

## Verified

`tests/atlas_map.rs`, whose token guard holds every firmware-plane token to being drawn or one the registry draws; and `tests/browser/drive_atlas_planes.py` in headless Firefox on `tests/fixtures/atlas/pl1-code`, the invented PL-1 atlas with a code plane: it opens on the feature plane, a block shows its node's name, Z0 draws no row name and no text under 10 px, Z1 short names and cards, an activity's panel ends on the disclaimer, a selected row draws its route, the API chip lands on its card, a state highlights one row, the incomplete notice comes first, the roster and its SDK count, cards below heads, and nothing written. Looked at on two private products' atlases at Z0, Z1, Z2 and the origin's panel. Not measured: a second engineer reading the code plane.
