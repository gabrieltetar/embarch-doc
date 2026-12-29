# embarch-ui decisions: the Atlas tab's code plane and the floor under it

**Status:** active, 2026-12-08.

What the tab draws once the atlas lays the firmware planes ([embarch-atlas/design/firmware-planes.md](../../history/archive/atlas/firmware-planes.md)), and the first-screen rules set on the floor under them in the same pass ([map.md](../../history/archive/atlas/map.md)). Split by mission from [atlas-tab.md](atlas-tab.md), whose decisions stand here, 52 first: the tab draws what the atlas wrote and decides nothing.

Index: [../decisions.md](../decisions.md). Current truth: [../spec/atlas-map.md](../spec/atlas-map.md).

### 129 — The first screen names before it tags

At Z0 a feature's name is drawn first, on up to two lines. A top-level tile in a zone whose heading names its tier carries no tier tag, and on tiles, groups and blocks the "proposed" tag is not drawn at Z0 and Z1: the dashed outline and the legend say it there, and the panel keeps the tag. A group or sub-feature name that cannot show two-thirds of its letters is not drawn at Z0, and a face label only where its neighbours on the same edge stand 12 px apart, each edge otherwise summed up from `map.origin.sides[]`. *Why:* on a real product every name was cut while the tags kept their width. *Rejected:* that first screen, tags first and names cut.

### 130 — Hiding what is unconfirmed dims it

`u` dims every draft to a quarter and hides its label instead of removing it, so the map keeps its shape; a drafted origin tile's faces and side summaries are hidden, and lanes follow their chain's provenance. *Why:* a map that loses half its tiles is no longer a map, and the confirmed items stand out against the dimmed drafts. *Rejected:* removing the drafts.

### 131 — A peripheral block is named after its devicetree node, cut at 24 characters

A block shows the atlas's `name` for it, the node's first label and class (`i2c21 · I2C`), at most 24 characters on the map (owner, 2026-12-07: "1, cap"). The whole name is in the tooltip and the panel, where the vendor's name stands beside it; search finds the vendor's name. *Why:* the vendor's file names an instance that shares its address after one peripheral, so a block read "UARTE21" over an I2C controller; and a long class word had widened every block under one parent. *Rejected:* the vendor's instance name; the whole node name on the map.

### 132 — The code plane is drawn by a planes registry, and the tab still opens on the feature plane

`assets/atlas-planes.js` holds one entry per firmware plane, each with its build, layout, resolve, panel and highlight; `atlas-map.js` holds no plane code beyond those calls and builds an entry only for a plane `planes[]` says is drawn. The map opens on the feature plane though the code plane is drawn, and the Stack's Code slab switches to it. *Why:* the feature plane is the product's map and the code plane a layer under it; the binding and product planes come next, each one entry. *Rejected:* opening on the topmost drawn plane, which would have opened every atlas with an ELF on its code.

### 133 — The firmware strip is one row

Every feature tile has one strip row under its head, never sized by firmware text. Its shown rows sit side by side in that line, three at most, each cut to its own budget from `map.rows.code`. Owner, 2026-12-07: "1, cap", choosing between three, two and one row, which grew PL-1's fresh floor by 20, 13 and 6 %. *Why:* the floor must not grow with the firmware, the layout's rule that firmware text sizes nothing. *Rejected:* three rows, the planned count; two.

### 134 — The origin's roster lists the firmware's own objects

The origin tile's panel on the code plane is `map.roster`: the threads whose priority the image states, sorted, each basis on hover; "priority not read"; the kernel objects no one feature owns, only those the firmware's own tree defines, with "+ n in the SDK" for the rest; init in order; the coverage line. Owner, 2026-12-07, picking after his first look at two products' code planes the offered option "list only the objects in the firmware's own tree": on a product with a BLE stack most of the list was the stack's own locks and work items. *Rejected:* every object no feature owns, the first build's list.

### 135 — A driver card starts below its group's head

A card sits under its group's name row, and on a peripheral block in its lower half, under the block's name, which the code plane draws at the block's top. Owner, 2026-12-07, picking after the same look the offered option "start cards below the group's head": at the feature zoom a group's name covered its card, both at the group's top-left corner. *Rejected:* a card at its footprint's top-left.
