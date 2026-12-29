# embarch-ui decisions: The Atlas tab

**Status:** active, 2026-12-29.

What the open project's hardware atlas looks like to the engineer. The floor map the tab opened with, and everything drawn on it, is retired below; git holds the full entries.

Index: [../decisions.md](../decisions.md). Current truth: [../spec/atlas.md](../spec/atlas.md).

### 140 — The tab asks the agent's six lookups and draws the replies; the floor map is gone

Owner, 2026-12-29, agreeing that the map goes at the switch to 1.0. The tab asks `embarch-atlas serve --data` what an agent asks and draws the reply: read-only, no Core call, nothing written in the project, no walk, count or label of its own. The design, and what was dropped with it: [embarch-atlas/UI_design.md](../../embarch-atlas/UI_design.md). *Why:* the 1.0 atlas holds no positions, tiers or neighbour table, and a tab with a data file of its own could tell the engineer something else than the agent.

**A link of the old map still opens.** Chats and reports hold `#atlas?focus=<address>`. The tab looks the thing up in the atlas's names, under the kind's name of today (`hw` is `part`, `dt` is `node`, `code` is `unit`, `api` is `symb`, `cfg` is `sym`), and asks `about` it. An address the atlas does not hold opens the overview with a sentence; the map's other parameters open the overview. *Rejected:* passing the old address on unchecked, which would show "not covered" for a thing the atlas has under another name; keeping the map behind a button, a second truth to maintain.

### 52 — An SVG stack map that draws a file the atlas writes, and decides nothing (retired 2026-12-29, see decision 140)

Drew `graph.json` as swimlanes in one SVG. That it is read-only, makes no Core call and decides nothing stands, in 140.

### 53 — Every part is a generic schematic symbol, its pins labelled with the net and the firmware's name (retired 2026-12-29, see decision 140)

Every part a symbol, its pins labelled with the net and the firmware's name.

### 54 — Citation tiers open the source; a page is rendered on first request (retired 2026-12-29, see decision 140)

A cite opened a card, a section, a page or the PDF. A page is still rendered with `pdftoppm` when asked for, now to a pipe: the cache under the atlas is gone.

### 118 — A file with a `map` is drawn as one footprint: one plane from above, the stack beside it (retired 2026-12-29, see decision 140)

One plane from above, the stack beside it, zoom as altitude.

### 119 — A draft is drawn as a draft, with the command that confirms it; the tab never runs it (retired 2026-12-29, see decision 140)

A draft dashed, its confirm command printed. That the tab never confirms stands, in 140.

### 120 — A schema-3 atlas opens on its organized floor; an unknown schema is refused (retired 2026-12-29, see decision 140)

Opened on the organizer's floor and refused a schema it did not know.

### 121 — `#atlas?focus=<address>` opens the tab on one entity (retired 2026-12-29, see decision 140)

Opened the map on one address. The links still work, onto the lookups: 140.

### 122 — Every move reads the neighbour table (retired 2026-12-29, see decision 140)

Every key read the atlas's neighbour table.

### 123 — "Changed since" draws what `join` found; the tab compares no two graphs (retired 2026-12-29, see decision 140)

Changed entities and ghosts from `graph.json`'s own comparison.

### 124 — A mated connector pair is drawn as two portals (retired 2026-12-29, see decision 140)

Each side of a mated connector pair as a tile leading to the other.

### 125 — Test points hidden by default; a build gap and a variant say so on the tile (retired 2026-12-29, see decision 140)

A lens showed the test points; a feature of another build said so.

### 126 — The rule check's panel draws the served ledger, and a fixed finding is never hidden (retired 2026-12-29, see decision 140)

The served violations as a panel, a fixed finding never hidden. The Findings view shows 1.0's, `fixed` among them.

### 127 — A configuration is a served patch applied in the browser; the tab computes none and runs no atlas command (retired 2026-12-29, see decision 140)

A served patch applied to the map, an uncomputed one printing its command.

### 128 — A rework is drawn where each operation acts, from marks the atlas serves (retired 2026-12-29, see decision 140)

A mark at each operation of a rework.

### 129 — The first screen names before it tags (retired 2026-12-29, see decision 140)

Names drawn before tags at the whole floor.

### 130 — Hiding what is unconfirmed dims it (retired 2026-12-29, see decision 140)

Drafts dimmed, not removed.

### 131 — A peripheral block is named after its devicetree node, cut at 24 characters (retired 2026-12-29, see decision 140)

The node's label and class in place of the vendor's instance name.

### 132 — The code plane is drawn by a planes registry, and the tab still opens on the feature plane (retired 2026-12-29, see decision 140)

One registry entry a firmware plane; the map opened on the features.

### 133 — The firmware strip is one row (retired 2026-12-29, see decision 140)

One strip row a feature, whatever the firmware.

### 134 — The origin's roster lists the firmware's own objects (retired 2026-12-29, see decision 140)

Threads and kernel objects of the firmware's own tree on the origin's panel.

### 135 — A driver card starts below its group's head (retired 2026-12-29, see decision 140)

Placed so that the group's name stays readable.

### 136 — Work in flight is a hatched overlay the atlas lays, over a map that keeps its breaks (retired 2026-12-29, see decision 140)

`flight.json` drawn hatched over the map's breaks.

### 137 — The platform is a row, a panel and a banner drawn from backend fields only (retired 2026-12-29, see decision 140)

`platform.row`, the panel and the platform-moved banner as served.

### 138 — A platform preview is selected like a configuration, and its candidate run is drawn dashed (retired 2026-12-29, see decision 140)

A served patch, its candidate run dashed.

### 139 — The tab walks nothing: a selection lights the walks the atlas served, and an edge takes its predicate's style (retired 2026-12-29, see decision 140)

The walks of `graph.json` lit, none worked out in the browser. That stands for the lookups' walks, in 140.
