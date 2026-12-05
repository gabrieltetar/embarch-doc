# The multi-plane firmware map: design exploration

**Status:** draft, 2026-12-04. A design exploration by a Claude Fable **map** agent: written concepts only; nothing is built.
**Reads with:** [README](README.md) (the interview answers) and [the proposal](../../embarch-atlas-stretch-proposal.md), which merges this file with [01-scope.md](01-scope.md).
**Public-safe.** Every worked example uses one invented board, the *PL-1 pocket pH logger* (§0.1). What was read in the two real client atlases stays outside this repo; the body carries only anonymous counts ("the large atlas", "the small atlas").
**IDs.** This file's IDs are its own; [the proposal](../../embarch-atlas-stretch-proposal.md)'s strike sheet maps each to its merged ID. Every proposed item has a number (`C` concept, `S` stretch item, `L` later item, `Q` question). Strike with ✓/✕.
**Marks:** *[read]* = read in a file, cited; *[computed]* = arithmetic on values read; *[inferred]* = my reasoning, not checked; *[proposed]* = design, nothing exists.

---

## 0. The answer in one screen

**Recommendation: concept A, "One footprint".** The product is cut once into 5–12 **features**, and that one cut is the floor plan of **every** map plane. The schematic plane at the bottom holds each **circuit group** as a small schematic, placed under the feature it serves. The feature plane sits directly above it, as the owner described. The firmware and product planes stack above, each divided by the same footprints, so the same screen position means the same feature on every plane. Zoom changes altitude (product → feature → group → part), and a selection is a **core sample**: one vertical cut through all planes that answers "what is this for" upward and "what implements this" downward.

Three things make it work, and all three are backend work before they are UI work:

1. **Circuit groups and features become atlas entities** with a purpose sentence, a provenance class and cites. An LLM drafts them, the engineer confirms them in a session, and the map draws drafted and confirmed differently (§6).
2. **Every part gets a role** by rule ("pull-up on `I2C_SDA`", "shunt of the sense amplifier"), which is most of "what is each piece for" and needs no LLM (§6.2).
3. **Every entity gets an address**, so an LLM agent can end an answer with a link that opens the map on the spot (§5).

Runners-up: **B, "One board, many lenses"** (cheaper, one plane only, firmware structure is not spatial) and **C, "Trails"** (path-first, best for agents, no at-a-glance view). The recommendation takes B's lenses for the planes that are evidence and C's trails as the link format. Trade-offs: §8.1.

### 0.1 The invented board used in every example

*PL-1 pocket pH logger* (invented): one board, 143 parts, an STM32WB55 BLE MCU (`U1`), a single-cell charger, an op-amp front end for a pH probe, an SPI flash.

| Feature | Circuit groups under it (schematic plane) | Firmware above it |
|---|---|---|
| **pH measurement** | probe input buffer (`U3A`), gain and anti-alias filter (`U3B`), 2.5 V reference (`U5`) | `app/ph_logger`, `lib/ph_cal`, `drivers/adc_afe` |
| **Charging** | charger (`U2`), **charge-current sense amplifier (`U4`, an op-amp, with shunt `R17`)**, USB-C input and protection (`J1`, `D2`) | `app/power_mgr`, `drivers/charger`, `drivers/isense` |
| **BLE link** | antenna matching network (`L3`, `C31`, `C32`, `ANT1`) | `app/ble_svc`, Zephyr `bluetooth` |
| **Log storage** | SPI flash (`U6`) | `lib/logstore`, Zephyr `spi_nor` |
| *Commons:* power tree | 3.3 V LDO (`U7`), battery connector (`J2`) | Zephyr `regulator_fixed` |
| *Commons:* MCU core | MCU decoupling and reset (`U1`), 32 MHz crystal (`Y1`), 32.768 kHz crystal (`Y2`) | SoC drivers |
| *Commons:* debug | SWD header (`J3`), test points | — |

The owner's own example is in this table on purpose: **two op-amp circuits, `U3` and `U4`, are the same kind of circuit and sit under different features**, because the map groups by purpose and not by part type.

---

## 1. What exists today

### 1.1 What the Atlas tab draws

- **One file, one renderer.** `embarch-atlas`'s `graph.py` writes `graph.json` (schema 1); `embarch-ui`'s `assets/atlas.js` (1,161 lines) draws it as one SVG and decides nothing *[read: `embarch-ui/assets/atlas.js:1-8`, UI decision 52]*.
- **Six layers**, served as vocabulary: External, App, Middleware, Drivers, SoC peripherals + pins, Components + signals *[read: `embarch-atlas/src/embarch_atlas/graph.py:39-46`]*. Flat swimlanes, tiltable to stacked planes with one parameter *[read: `atlas.js:348-355`]*.
- **Columns are "feature areas" from Louvain clustering** over modules, pins, peripherals and anchor parts; a column runs through every layer *[read: `graph.py:1170-1260`, `DESIGN.md` "The whole-atlas graph"]*.
- **A column's label is its drivers, else its modules, else two part numbers**: "a fact about the graph, not a name for a feature" *[read: `graph.py:1263-1295`, `DESIGN.md:769-771`]*.
- **Small parts are satellites of one anchor** (an IC, connector or transistor): the anchor they share a signal net with, else the nearest on the same schematic page *[read: `graph.py:1114-1161`]*. Each part node carries `of` (its anchor), `sheet` (its schematic sheet's name) and `box` (its extent on the PDF page) *[read: a part node in a built `graph.json`]*.
- **Every part is a generic symbol** with pin names inside, net and firmware name outside; wires are drawn only for the selection *[read: UI decision 53]*.
- **A selection is a chain** up and down the layers that stops at hubs *[read: `atlas.js:515-543`]*. Problems (`M<n>` mismatches, `U<n>` unverified) are walked with `n`/`p`; a cite opens card → section → page → PDF *[read: UI decision 54, `atlas.js:1128-1134`]*.
- **Search** covers node labels, part numbers, values, functions and nets, by substring *[read: `atlas.js:1078-1107`]*.

### 1.2 What is in a real atlas

Two built atlases were read; exact figures and names stay outside this repo.

| Entity | Large atlas (two boards) | Small atlas (two boards) | On the map today |
|---|---|---|---|
| Parts | ~790 | ~160 | Drawn, every one |
| … of which anchors (IC, connector, transistor) | ~120 | ~40 | Anchor with satellites under it |
| … of which test points | ~315 (**40 %**) | 8 | Drawn at the same weight as any part |
| Nets | ~365, of which 25 rails or grounds | ~140 | Labels; a wire only on selection |
| Nets the MCU drives or reads | ~120 | not counted | Net label carries port and DT use |
| MCU pins | 94 | 20 | Nodes |
| Peripherals | 25 | 52 | Nodes (hubs) |
| Devicetree nodes | 177 | 150 | **Not entities.** A label on an edge |
| Modules (app, middleware, drivers, in-tree Zephyr) | 33 | 46 | Nodes; functions listed in the inspector |
| External systems | 7 | 7 | Nodes |
| Edges | 432 | 133 | Lines |
| Louvain clusters | 19 + hub column + "unclustered" | 12 + hub column + "unclustered" | Columns |
| Schematic sheets | 17 | 6 | **Not used.** A field on the part |
| Checks | 30 (1,854 of 1,894 items passed) | 11 (130 of 153) | A list in the overview panel |
| Problems | 8 mismatches + 7 unverified | 19 mismatches | Red and amber marks, walkable |
| Informational findings | 32 in 6 classes | 4 in 2 classes | A folded list |
| Requirement records (from the PRD) | 188 | 139 | **Not in `graph.json`** |
| Translated documents | 11 + 2 schematics | 27 + 2 schematics | A source list |

*[read: `counts`, `clusters`, `checks`, `problems`, `info`, `docs` of each `graph.json`; `dt.json`; `docs/*/records/requirement.jsonl`; counted with `jq`]*

### 1.3 Where it breaks down

| # | Breakdown | Evidence |
|---|---|---|
| B1 | **Nothing is readable between "everything" and "one part".** Fitted to a 1,600 px wide map, the large atlas's scene (10,398 world units wide) draws one pin pitch at about 1.5 px. Labels appear at a pitch of 11 px, which is zoom ≈ 1.1, where the view holds about 3 % of the components plane. There is no level in between that says what an area is | *[computed]* from `layout.scene_w`, `layout.depth.hw`, `layout.pitch` and `atlas.js:410-412`; not measured in a browser |
| B2 | **A column is named after part numbers.** 13 of 19 cluster labels in the large atlas are one or two MPNs. Nothing on the map says what an area is *for* | *[read]* `clusters[].label` |
| B3 | **The clusters cut across the designer's own grouping.** One schematic sheet's parts land in up to 6 clusters; one cluster holds parts from up to 6 sheets. The sheet name is a functional name written by the hardware designer and it is on every part | *[computed]* from `nodes[].sheet` × `nodes[].cluster` |
| B4 | **A large "unclustered" remainder**: 8 % of nodes in the large atlas, **26 %** in the small one, including 10 of 33 and 22 of 46 modules | *[read]* the `rest` cluster |
| B5 | **The hub column is a pile**: the MCU, the mated connectors and everything that fell to them, 109 parts in the large atlas | *[read]* `clusters[0]` |
| B6 | **Planes are not the same size.** The components plane is 3,460 units deep and each code plane 110, so the same x-range is the only thing that lines them up, and tilted the code planes are slivers (UI decision 53 names this) | *[read]* `layout.depth` |
| B7 | **No answer to "what is it for".** A node has a kind, a label and a chain. No role for a passive, no purpose for a group, no requirement link (hidden until a check exists, UI decision 52) | *[read]* `atlas.js:901-957`, decision 52 |
| B8 | **Test points drown the rest** in the large atlas (40 % of parts) | *[read]* `sym_kind` counts |
| B9 | **Stale is one flag for the whole atlas.** The planes proposal asks for staleness per plane; the tab has nowhere to show it | *[read]* planes proposal, "One join, plane-tagged" |
| B10 | **No address.** `#atlas` opens the tab and nothing else; an agent or a finding cannot point at a spot | *[read]* `embarch-doc/embarch-ui/spec.md:44`; decision 58 gives three other tabs a `?query` |
| B11 | **Repeated circuits are drawn N times** with nothing saying they are the same circuit. The large atlas has two sheets of 79 parts and 9 anchors each | *[computed]*; their part lists are not identical by my comparison, so a detector must tolerate small differences |

### 1.4 The grouping that exists, and what is missing

| Level | Exists today | Missing before groups and features can be drawn |
|---|---|---|
| Part → anchor | **Yes**: `of`, by shared signal net, else page distance | A **role** for the satellite ("why is this capacitor here") |
| Anchor → circuit group | **No.** One anchor is one group; an op-amp stage with a reference and a second op-amp is three | A group entity that holds several anchors, with **ports** (the nets that cross its boundary), a name and a purpose |
| Group → schematic sheet | **Half**: the sheet name is on each part and unused | Sheets used as the first cut; they are the designer's own functional grouping, at no cost |
| Group → feature | **No.** Louvain columns stand in for it and are named after parts | A feature entity, an assignment of each group to one, and who said so |
| Feature → firmware | **Half**: Louvain puts modules in columns; 30 % and 48 % of modules land in "unclustered" in the two atlases read | Modules, devicetree nodes and requirements assigned to the same features |
| Any of it → provenance | Edges carry `prov` (`engineer-declared`, `name-inferred`, `strap`) | `prov` and cites on every group, feature and membership |
| Any of it → staleness | Whole atlas only | A version key per plane and for the grouping itself |

---

## 2. Two readings the concepts rest on

### 2.1 Source planes and map planes are not the same thing *[inferred — Q1 asks the owner]*

The planes proposal's seven planes are **sources of truth**, each with a version key. The map's planes are **what is on the screen**. Reading the owner's words, the map stacks *things that exist* (circuits, features, code). A datasheet or a measurement is not a thing in the product; it is evidence about one. So:

| Source plane (proposal) | Where it shows on the map *[proposed]* |
|---|---|
| Hardware | The **schematic** map plane. Revisions, reworks and units are variants of that plane |
| Firmware | The **code** and **binding** map planes |
| Design | The **feature** plane (its backbone) and the **product** plane (requirements); mentions as a lens |
| External interfaces | Tiles on the **product** plane, both sides of the interface |
| Specifications | No plane. The cite tiers in the inspector (UI decision 54), and a coverage lens ("which parts have a translated datasheet") |
| Platform | A lens on the code plane (in-tree modules, patched files) |
| Measured | A lens: a badge on every entity that has a measured fact, and a unit picker |

### 2.2 Definitions *[proposed]*

- **Part role**: what one small part does for its anchor or net. Rule-derived. *Example:* `R17`, "shunt of the charge-current sense amplifier `U4`".
- **Circuit group**: a set of parts on one board that does one job and is drawn together. It has **ports**: the nets crossing its boundary, each with a direction where known. Every part is in exactly one group, or in "not grouped yet". *Example:* "charge-current sense amplifier" = `R17`, `U4`, `R18`–`R21`, `C22`; ports `VBAT_SENSE_P`, `VBAT_SENSE_N` in, `ICHG_SENSE` out.
- **Group template**: one circuit used N times (per port, per channel). Drawn once, stamped N times.
- **Feature**: something the product does, in the engineer's words, 5–12 at the top level. It owns groups, modules, devicetree nodes and requirements. *Example:* "Charging".
- **Commons**: features nobody asked for and everything needs: power tree, MCU core, debug. They replace the hub column.
- **Home and serves**: a group has one home feature, where it is drawn, and may **serve** others. *Example:* `Y1` (32 MHz crystal) is at home in *MCU core* and serves *BLE link*.

---

## 3. Wide exploration: twelve concepts

Each differs in its core idea. ★ marks the three developed in §4.

| # | Concept | Core idea, in one paragraph |
|---|---|---|
| C1 ★ | **One footprint** | Cut the product into features once and use that cut as the floor plan of every plane. The same screen position is the same feature whether you look at circuits, bindings, code or requirements, so changing plane never loses your place. The feature plane is the waist between hardware below and firmware above; every hardware-to-firmware link passes through a feature tile, so links are drawn as one bundle per feature and a link that crosses features stands out. |
| C2 ★ | **One board, many lenses** | Only one plane is ever drawn: the schematic, spread by feature. Every other plane is a **lens** that recolours and annotates that one picture: "driven by which driver", "which requirement", "stale", "measured", "has a datasheet". Nothing is stacked; the engineer keeps one spatial memory and switches questions. |
| C3 ★ | **Trails** | The unit is a path, not a place. A trail is an ordered chain from a requirement down to copper (or up), with one caption per hop. The map is a table of contents of features, each with its named trails ("charge-current measurement path"). Agents write trails as answers; the engineer replays them. |
| C4 | **Altitude only** | No stacking at all: planes are zoom levels of one nested picture (product → feature → group → part), like a street map. Firmware lives inside the feature box as a strip. Simple and fast, but hardware and firmware of a feature share one box and neither gets a real layout. |
| C5 | **Responsibility grid** | A table: one row per feature, one column per plane, each cell a count and a health colour. Click a cell to open it. It is the densest at-a-glance view possible and is not a map: nothing in it shows how things connect. |
| C6 | **Transit map** | Features are coloured lines, groups and modules are stations, and anything shared (the MCU, a rail, an I2C bus) is an interchange. It shows sharing better than any other concept and falls apart past about ten lines. |
| C7 | **Power and signal river** | The bottom plane is laid out by flow, left to right: sources, conversions, loads for power; sensor, conditioning, converter, MCU for signals. Features are stretches of the river. It matches how hardware engineers read a board, and needs pin directions the atlas only has where a datasheet gave them. |
| C8 | **Block diagram first** | Generate page one of the schematic: a system block diagram with a block per feature and an arrow per rail or bus between them. Each block opens downward into its groups. Designers already draw this page by hand; the atlas would draw it from the netlist and keep it true. |
| C9 | **The real board** | The bottom plane is the PCB as built, from placement data, with feature regions painted on it. The best view with a probe in hand, and the only one that answers "where is it physically". Needs layout data the atlas does not read today (it reads schematic pages only). |
| C10 | **Attention map** | Draw only what needs a decision: mismatches, unverified facts, stale planes, drafted groups waiting for a confirm. Everything else is grey context. A review tool, not an understanding tool. |
| C11 | **Behaviour plane** | A top plane of firmware states (from the state machine the atlas already reads) against features: which feature is active, which rail is on, in which state. Answers "when", which no other concept does, and depends on runtime facts the suite will not state without measurement. |
| C12 | **Two-pane cross-probe** | Schematic on the left, code on the right, linked selection, as EDA tools cross-probe a schematic and a layout. Familiar and cheap. It has no feature level, so it does not answer "what is it for". |

**How they combine.** C4's altitude is the zoom model of every other concept. C5 is C1 seen from very far and is worth keeping as C1's overview table. C8 is what C1's feature plane becomes when the links between tiles are drawn. C7 is a layout rule usable inside a group. C9, C10 and C11 are later planes or lenses on C1, not alternatives to it.

---

## 4. Three concepts in depth

### 4.1 A — One footprint (C1) — recommended

#### The stack

```
 PRODUCT    │ req "log pH every 10 s" │ req "charge from USB, ≤ 500 mA" │ phone app (BLE) │            │
 ───────────┼─────────────────────────┼─────────────────────────────────┼─────────────────┼────────────┤
 CODE  app  │ app/ph_logger           │ app/power_mgr                   │ app/ble_svc     │            │
       mw   │ lib/ph_cal              │                                 │ bluetooth       │ logging    │
       drv  │ drivers/adc_afe         │ drivers/charger  drivers/isense │                 │ gpio, clock│
 ───────────┼─────────────────────────┼─────────────────────────────────┼─────────────────┼────────────┤
 BINDING    │ ADC1_IN5·PA0            │ PB2 stat-gpios  ADC1_IN6·PA1    │ RF1             │ SWD, HSE   │
 ═══════════╪═════════════════════════╪═════════════════════════════════╪═════════════════╪════════════╡
 FEATURES   │   pH measurement        │   Charging                      │   BLE link      │  commons   │  ← waist
 ═══════════╪═════════════════════════╪═════════════════════════════════╪═════════════════╪════════════╡
 SCHEMATIC  │ [probe buffer U3A]      │ [charger U2]                    │ [antenna match] │ [LDO U7]   │
            │ [gain + filter U3B]     │ [charge-current sense amp U4]   │                 │ [MCU core] │
            │ [2.5 V reference U5]    │ [USB-C input J1]                │                 │ [SWD J3]   │
```

Five map planes, bottom to top. Today's six layers map onto them: `hw` → schematic; `soc` → binding; `drv`, `mw`, `app` → three bands of code; `ext` → product. **Features is the one new plane.**

#### Layout of each plane

| Plane | What is laid out | Rule *[proposed]* |
|---|---|---|
| **Schematic** | Features → groups → anchors → satellites | A feature's region is a rectangle sized by its parts. Inside it, one patch per group. **Inside a group, parts keep the relative placement the designer drew**, taken from the part boxes on the schematic page that `graph.json` already carries (`box`, `pages`). A group cut out of its page looks like the schematic the engineer knows: this is "the schematic, spread in area". A group with no page geometry falls back to today's anchor-and-satellites packing. Two boards are two bands, as today; a feature's region spans both bands |
| **Features** | One tile per feature, exactly over its region below | Tile shows: name, one-line purpose, provenance, counts of groups and modules, the health roll-up, and its links to other tiles (rails and buses between features: C8's block diagram) |
| **Binding** | The MCU pins, peripherals and devicetree labels each feature uses | Inside the feature's footprint, a short list. A shared peripheral (an I2C bus with parts in three features) is drawn once in commons and referenced from each user |
| **Code** | Modules, three bands | Inside the feature's footprint. The footprint is sized by the hardware, so a module's box has room for its card summary at feature zoom. B6's size mismatch becomes space for text |
| **Product** | Requirements, external systems, interface documents | Inside the footprint of the feature that owns them; a requirement no feature owns goes to a visible "not assigned" strip |

**Placement of features on the floor.** Commons in a central band; product features either side, ordered so that features sharing most nets are neighbours *[proposed]*. Positions are keyed by feature id and stored, so a feature keeps its place across rebuilds, as decision 52 already requires for parts.

#### What the screen looks like

```
┌────────────────────────────────────────────────────────────────────────────┬─────────────────────┐
│ PL-1 › Charging › charge-current sense amp › R17        [ / search ] [lens]│ WHY IS THIS HERE    │
├──────┬─────────────────────────────────────────────────────────────────────┤ R17 · 10 mΩ 1 %     │
│ PROD │                                                                     │ role  shunt of U4   │
│ CODE │        plan view of ONE plane (here: schematic, group zoom)         │       rule · sch p4 │
│ BIND │                                                                     │ group charge-current│
│ FEAT │   VBAT_SENSE_P ──[R17]── VBAT_SENSE_N                               │       sense amp     │
│▓SCH▓ │        │  R18      R19  │                                           │       confirmed GT  │
│      │        └──┤+ U4 ├──────┴── ICHG_SENSE ──▶ U1.PA1                    │ feat  Charging      │
│ hw:B │           ┤−    │                                                   │ req   "≤ 500 mA…"   │
│ moved│                                                                     │       prd p7        │
├──────┴─────────────────────────────────────────────────────────────────────┤ ✗ M3 DT 20 mΩ vs BOM│
│ core sample ▸ req ≤500 mA ▸ power_mgr ▸ isense ▸ ADC1_IN6·PA1 ▸ Charging ▸ sense amp ▸ R17      │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

- **Centre:** one plane in plan view, full size. The planes above and below are not drawn there, which is what keeps it readable.
- **Left, the elevation:** the stack seen from the side, one slab per plane. It is the plane switcher, and it is where each plane's version and staleness show (§4.1 "Staleness").
- **Right, the why panel:** the ladder for the selection (below).
- **Bottom, the core sample:** the selection's chain through every plane, one chip per plane, clickable.
- **Tilt (`t`)** stays as the orientation view: the five planes stacked, same footprints, one bundle of links per feature through the waist.

#### How planes stack and link

- **Registration.** Same x, y on every plane is the same feature. `[` and `]` step a plane down or up and the camera does not move.
- **Links pass through the waist.** At product and feature zoom, hardware-to-firmware links are one bundle per feature, not one line per net. The large atlas has ~170 net edges and ~50 call edges; bundled, that is one line per feature.
- **A cross-feature link is drawn on its own.** A driver in *Charging* reading a pin whose net lands in a *pH measurement* group is either a shared resource or a wiring surprise; either way the engineer wants to see it. *[inferred: how often this happens on a real board is not counted]*
- **Hubs stop being a column.** The MCU is a group in *MCU core*; its pins appear in the binding list of whichever feature uses them.

#### Zoom semantics: altitude

| Level | The screen holds | Labels shown | Budget *[proposed]* |
|---|---|---|---|
| Z0 Product | All feature tiles, links between them, health and staleness | Feature names, purpose lines, problem counts | ≤ 12 tiles + commons |
| Z1 Feature | One feature: its groups as blocks with ports (schematic plane), or its modules as cards (code plane) | Group names, purposes, port nets, module names | ≤ 15 blocks |
| Z2 Group | One group as a small schematic | Refdes, value, **role**, net names | ≤ 60 parts |
| Z3 Part | Pins | Pin name, net, firmware name, cites (today's near level, decision 53) | — |

Zoom is continuous; what is labelled switches at each level, and the breadcrumb always says where you are. **A level never shows more than its budget**: past it, the backend must split (a feature with 30 groups gets sub-features; a group with 150 parts is two groups).

#### Focus and navigation

| Key or gesture | Does |
|---|---|
| Click, or `Enter` | Descend into the thing under the pointer |
| `Esc`, or `Backspace` | Ascend one level |
| `[` `]` | Plane down, plane up, same place |
| Arrows | Next sibling at this level |
| `w` | Open the why panel on the selection |
| `n` `p` | Next, previous problem (exists) |
| `/` | Search (exists) |
| `t` | Tilt to the stacked view and back (exists) |
| `f` | Fit (exists) |
| Hover on a core-sample chip | Ghost that plane's part of the chain over the current plane |

#### Search

One box. A result line shows its breadcrumb (`Charging › sense amp › R17`) so the answer to "where is it" is in the result before any click.

| Typed | Finds |
|---|---|
| `R17`, `ICHG_SENSE`, `PA1`, `isense`, `adc1` | Entities by name, as today, plus devicetree labels and requirement ids |
| `shunt`, `pull-up`, `bootstrap`, `charger` | Entities by **role or purpose** words |
| `why R17` | Opens the why ladder directly |
| `on I2C1`, `uses PB9` | The set, marked on the map |
| `proposed`, `not grouped`, `stale`, `no datasheet` | The set, as a lens |

#### "Why is this here / what is it for"

The **why ladder**: a fixed set of rungs for any selection, each rung with its provenance and cite. A rung nobody has filled says so; it is never left blank and never guessed.

```
R17  10 mΩ 1 % 0805
 ├ role      shunt of the charge-current sense amplifier U4      rule: on both inputs of U4 · sch p4
 ├ group     charge-current sense amplifier                      engineer-confirmed 2026-12-10
 │           "turns charge current into 0–2.5 V for the MCU"     drafted by LLM, confirmed · U4 datasheet p1
 ├ feature   Charging                                            engineer-confirmed
 ├ needed by req "charge from USB at up to 500 mA"               prd p7 · llm-verified
 └ read by   drivers/isense → ADC1_IN6 (PA1) → ICHG_SENSE        deterministic (ELF, devicetree, netlist)
```

Downward, for a feature or a requirement, the same panel lists what implements it: modules, devicetree nodes, pins, groups.

#### Mismatches

- **Roll-up.** A problem marks its entities (today); the group and the feature holding them show the count. At Z0, "where is it broken" is a handful of numbers on tiles.
- **A cross-plane mismatch is a broken link in the core sample**, between the two planes that disagree, with both sides and both cites. The tool does not say which side is wrong (planes note 09). *Example:* devicetree `shunt-resistor-micro-ohms = <20000>` against BOM `R17` 10 mΩ.
- **Informational findings** are a lens, off by default.

#### Staleness, per plane

The elevation slab of each plane carries the version key and one of three states:

```
 PROD  prd@1.2            fresh
 CODE  a1b2c3d4e5f6       HEAD moved, 2 modules changed      ▒ hatched
 BIND  a1b2c3d4e5f6       HEAD moved                         ▒
 FEAT  features#9f3e      3 parts not grouped                ▒
 SCH   board rev A        rev B PDF in sources, not joined   ▒
```

- A moved plane is hatched on its slab. **Where the atlas knows which entities moved, only those are hatched in the plan view** (firmware: the changed modules, from the range between two commits). Where it cannot know until it re-reads (a new schematic PDF), the whole plane is hatched.
- A link between a fresh plane and a moved one is drawn dashed: the join that produced it predates the move.
- The grouping has its own staleness: parts in no group, a group whose members are gone, a feature with no group.

#### Scale

| Product | What changes |
|---|---|
| **Dev kit** (the bench's own boards) | Most of the board is unused by any one firmware. A **used / unused cut**: groups whose nets reach a devicetree-used pin are lit, the rest fold into one "on the board, not used by this firmware" tile. No PRD, so features are drafted from the firmware and the board's user guide |
| **Small product** (~150 parts) | Z0 and Z1 are nearly the same view; 4–6 features |
| **Two-board product** | Two bands on the schematic plane; a feature spans both; each mated connector is a "bridge" group in commons, and a net that crosses is one net on the map |
| **Large board** (thousands of parts, repeated channels) | Group templates: one drawing, N instances, each instance a small stamp with its own health. Sub-features, one level. The backend ships levels, so the browser draws only what the current level and view need (today it builds every node up front) |

### 4.2 B — One board, many lenses (C2)

```
┌───────────────────────── lens: [ driver ▾ ] ─────────────────────────────┐
│ ┌ pH measurement ──────────┐ ┌ Charging ───────────────────┐ ┌ commons ─┐│
│ │ [buffer U3A]   adc_afe   │ │ [charger U2]      charger   │ │ [LDO U7] ││
│ │ [gain U3B]     adc_afe   │ │ [sense amp U4]    isense ✗1 │ │ [MCU]    ││
│ │ [ref U5]       (none)    │ │ [USB-C J1]        (none)    │ │ [SWD J3] ││
│ └──────────────────────────┘ └─────────────────────────────┘ └──────────┘│
└───────────────────────────────────────────────────────────────────────────┘
   lenses:  driver · requirement · datasheet coverage · stale · measured · proposed · test points
```

- **Layout.** The schematic plane of A, alone. Features are labelled regions on it, not a plane.
- **Stack and link.** None. A lens paints each group with one answer from another plane: the driver that binds it, the requirement it serves, whether its datasheet is translated, whether it has a measured fact.
- **Zoom.** Z0–Z3 as in A.
- **Navigation.** One camera, one picture. Lens keys `1`–`9`.
- **Why.** The same why ladder in the side panel; the upward rungs are text, not places.
- **Mismatches and staleness.** A mismatch marks the group; staleness is a lens that hatches what moved. A plane with no entity on the board (a module with no hardware, a requirement about the phone app) has nowhere to be drawn and appears only in a list.
- **Scale.** Same as A's schematic plane.
- **Strength.** About half of A's backend work and a third of its UI work *[inferred]*; one spatial memory; no 3D.
- **Weakness.** It is a hardware map with firmware annotations. Firmware structure (who calls whom, which module owns the state machine) is not drawn anywhere, so "the whole system at a glance" is half met.

### 4.3 C — Trails (C3)

```
 Trail: charge-current measurement          drafted by an LLM agent 2026-12-11 · 7 hops · 1 problem
 ───────────────────────────────────────────────────────────────────────────────────────────────
 req ≤ 500 mA ─▶ app/power_mgr ─▶ drivers/isense ─▶ ADC1_IN6 · PA1 ─▶ ICHG_SENSE ─▶ U4 ─▶ R17
 prd p7          reads every 1 s    scales by shunt    devicetree         net           ×50    10 mΩ
                                    ✗ DT 20 mΩ vs BOM 10 mΩ
```

- **Layout.** A list of features; under each, its trails. A trail is a horizontal strip, top of the stack on the left, copper on the right, one caption per hop.
- **Stack and link.** A trail *is* the link; the planes are the hop types.
- **Zoom.** A hop expands in place: a group hop opens the group's small schematic; a module hop opens its functions.
- **Navigation.** Next and previous trail; branch at a hop to every other trail through it ("what else touches `PA1`").
- **Search.** Finds entities, then lists the trails through them.
- **Why.** A trail to the top is the why; a trail to the bottom is the how.
- **Mismatches and staleness.** A problem sits on the hop between the two sides that disagree; a hop on a moved plane is hatched, and so is every trail through it.
- **Scale.** Scales with the number of questions asked, not with board size. A board nobody asked about has no trails.
- **Strength.** The cheapest to draw, the natural output of an agent's answer, and exact about the one thing asked.
- **Weakness.** No at-a-glance view and no sense of place. Which trails exist is someone's choice, so coverage is uneven.

### 4.4 Side by side

| | A — One footprint | B — Lenses | C — Trails |
|---|---|---|---|
| Whole system at a glance | **Yes**, Z0 | Hardware yes, firmware no | No |
| "What is this for" | Why ladder, and the place itself | Why ladder | The trail |
| Firmware structure visible | Yes, its own plane | No | Along a trail only |
| Evidence planes (specs, measured, platform) | Lenses and cites | Lenses | Captions |
| Agent can point at a spot | Yes | Yes | Yes, natively |
| New backend data | Groups, features, roles, footprints for five planes, per-plane stamp | Groups, features, roles, one footprint | Groups, features, roles, trail records |
| New UI work | Largest | Smallest map change | Smallest overall |
| Fails when | Features are badly cut: every plane inherits the bad cut | The question is about firmware | Nobody wrote the trail |

---

## 5. Humans and LLM agents on the same map

**Standing rule kept:** the tab and the agent never talk to each other; both read the same atlas (the owner's earlier "independent reader" answer). A link is an address, not a channel.

### 5.1 An agent points the engineer at a spot *[proposed]*

1. **Every entity has a stable id.** Parts, modules and nets already have native ids in `graph.json` (`hw:<board>:<refdes>`, `code:<root>:<path>`, `<board>:<net>`) *[read]*. New: `grp:<slug>`, `feat:<slug>`, `dt:<label>`, `req:<rid>`, and problems by their id (`M3`).
2. **A link is a fragment**, in the form decision 58 already gave three other tabs: `#atlas?focus=grp:charge-sense&plane=sch&mark=hw:main:R17&trail=req:charge-500ma,code:fw:drivers/isense,dt:isense,hw:main:R17&note=DT+20+m%CE%A9+vs+BOM+10+m%CE%A9`. Parameters are taken off the address after reading and the mark stays until the reader clicks, as decision 58 specifies.
3. **A lookup writes the link**, so an agent never builds one by hand: `map_link(entities, note)` checks every id against the atlas the link names, returns the URL and **the same neighbourhood as text** (the core sample and why ladder), so the agent sees what the engineer will see.
4. **Every finding carries its link**: each row of the mismatch report and each line of a findings file ends with one. A finding without a place makes the reader search.
5. **A link names its atlas.** Opened against a newer atlas, the tab says so in one notice line and marks what still exists.

### 5.2 The engineer points the agent at a spot *[proposed]*

A **copy reference** control on any selection puts a short block on the clipboard for pasting into a session:

```
@atlas core@a1b2c3d4e5f6 grp:charge-sense (Charging › charge-current sense amplifier)
parts R17 U4 R18-R21 C22 · ports VBAT_SENSE_P VBAT_SENSE_N ICHG_SENSE · read by drivers/isense via PA1
```

The tab writes nothing and calls nothing; the agent resolves the id with a lookup.

### 5.3 What the map gives an agent that the lookups do not

The lookups answer one question at a time *[read: `DESIGN.md` "The whole-atlas graph"]*. The map's data model adds:

| # | Gain | Why the lookups cannot give it today |
|---|---|---|
| 1 | **Orientation in one read.** A feature table (feature → groups → modules, ~1–2K tokens) loaded with `MAP.md` | `MAP.md` lists pins and documents, not what anything is for |
| 2 | **Roles.** "`R12` is the pull-up on `I2C_SDA`" without a net trace and a guess | No lookup names a passive's role |
| 3 | **Blast radius.** "Changing `PB9` touches which features" before the edit | `pin_trace` follows one pin to one far end |
| 4 | **A shared name for a place.** The engineer says "the sense amp" and it resolves to `grp:charge-sense` | Agents and engineers have only refdes and file paths in common |
| 5 | **Where the atlas is weak.** Features with no translated datasheet, unverified facts or drafted groupings: the agent knows where to hedge | Coverage is per document, not per feature |
| 6 | **What agents look up.** The usage log the atlas already keeps, rolled up per feature: an attention lens for the engineer, and a list of features no agent has ever asked about | The log is read today only to rank what to translate or re-check next |
| 7 | **Answers that stay.** An agent's chain of evidence saved as a trail the engineer can replay | An answer lives in a chat and is gone |

`graph.json` stays what `DESIGN.md` says it is, read "by nothing that decides anything": agents get groups and features through lookups over the same source files, never by parsing the graph.

---

## 6. Where groups and features come from

**The rule to keep:** the tab draws what the atlas wrote (decision 52), and the suite never states an inference as fact. So the tab forms nothing, and the atlas labels everything it formed with who formed it.

### 6.1 Three hands, in order *[proposed]*

```mermaid
flowchart LR
  A["Rules (free, every join)<br/>roles, candidate groups,<br/>feature hints"] -->|prov: deterministic| B["LLM draft (on demand, in a session)<br/>merge and split, name, purpose,<br/>feature list, assignments"]
  B -->|prov: llm-unverified| C["Engineer review (session or CLI)<br/>confirm, rename, move, strike"]
  C -->|prov: engineer-confirmed| D["groups.json and features.json<br/>engineer-owned, never overwritten"]
  D --> E["join → graph.json → the map"]
  A -.->|drawn dotted| E
  B -.->|drawn dashed, 'proposed'| E
```

The provenance classes are the atlas's own; no new one is needed *[read: `deterministic`, `llm-unverified`, `engineer-declared` in records and edges; `engineer-confirmed` in planes note 02]*.

### 6.2 What the rules can do alone

| # | Rule | Gives | Input that already exists |
|---|---|---|---|
| R1 | **Schematic sheet** | The first cut of groups, with the designer's own title | `sheet` on every part *[read]* |
| R2 | Anchor and satellites | The second cut, inside a sheet | `of` *[read]* |
| R3 | Anchors joined by a signal net private to them | Several anchors in one group (two op-amp stages and their reference) | Netlist *[read]* |
| R4 | Frames and titles drawn on the page | A group boundary and a name where the designer drew a box | Page geometry and the page text layer exist; **whether frames can be read from them is not checked** |
| R5 | Same anchor part numbers and the same net-name pattern on two sheets or blocks | Group templates | Netlist *[read]*; tolerance to small differences needed (B11) |
| R6 | **Part roles** from topology and pin function: pull-up, pull-down, series, decoupling, divider, shunt, bootstrap, strap, ESD, test point | "What is this part for", with a cite to the netlist and, where a pin record names the pin's function, to the datasheet | Netlist, rail flags, pin records *[read]* |
| R7 | Driver directory and devicetree binding class (`charger`, `fuel_gauge`, `sensor`) | A feature hint for a group bound to that driver | `bind` edges, module paths *[read]* |
| R8 | PRD outline and requirement records | Candidate feature names with page cites | `toc`, `requirement` records *[read]* |
| R9 | Louvain clusters (today's columns) | A hint for which modules go with which groups | `clusters` *[read]* |

**With rules alone the map already has groups** (dotted, named after sheets and anchors). That is the day-zero state: useful before any LLM read or any confirmation.

### 6.3 What the LLM drafts

- **Per sheet, one read** *[proposed]*: the candidate groups with their members and roles, the sheet title, the head of each anchor's part card. It returns merges and splits, a name and a one-sentence purpose per group, each with a cite (a schematic page, a datasheet's typical-application page).
- **Per product, one read**: the PRD outline, the module list, the driver classes, the group list. It returns 5–12 features with purposes and cites, the commons, and each group's and module's home.
- **Rules that carry over unchanged**: on demand in a session, never in the hook or on a timer; frozen on the content hash of its inputs; a failed draft is kept and marked, not deleted *[read: planes notes 01 and 10]*.
- **Cost is not measured.** The large atlas would take about 17 sheet reads and one product read *[computed from its sheet count]*; token cost unknown until the first run.

### 6.4 How the engineer confirms

- **In a session, as a struck list**, the way the owner already cuts proposals: one table per sheet, each row a drafted group with ✓ / ✕ / rename / move. Then one table of features.
- **Verbs**, by analogy with `declare-pin-name` and `declare-interface` *[proposed names]*: `declare-group`, `declare-feature`, each with `--confirm`.
- **The files are engineer-owned** and never overwritten by a re-run, like `pin_names.json` and the interfaces in `system.json` *[read: planes note 02]*.
- **The tab stays read-only.** It shows drafted items dashed with the word "proposed", and offers the review command to copy (Q3).

### 6.5 Provenance on the map

| Class | Outline | Label | In the why ladder |
|---|---|---|---|
| `deterministic` (a rule) | Dotted, thin | Sheet or anchor name, plain | "rule: same sheet, shares `ICHG_SENSE`" |
| `llm-unverified` (drafted) | **Dashed** | Name with "proposed" | "drafted by LLM 2026-12-09, not confirmed" + cite |
| `engineer-confirmed` | Solid | Name | "confirmed <date>" + the cite the draft carried |

A drafted purpose sentence is never shown without its "proposed" tag, on the map, in a lookup's answer or in `MAP.md`.

### 6.6 When the sources move

- **A new part** (new schematic revision): a rule proposes its group (same sheet, shares a signal net); it is drawn dashed in that group and counted under "not grouped yet" until confirmed.
- **A removed part** leaves its group; a group left empty is reported, not deleted.
- **A new module** is "not assigned" on the code plane until a feature takes it.
- **Ids are slugs fixed at confirmation**, so a rename changes the label and no link breaks.

### 6.7 Where this sits in the planes *[proposed — Q2]*

- **Groups and roles are an overlay of the hardware plane**, per board, beside pin names and (later) reworks: `boards/<label>/groups.json`.
- **Features are the backbone of the design plane**: `features.json`, shared by the product. A requirement, a design document section and, later, an issue all hang off a feature. The design plane today has only requirement records and no index; this gives it one.
- **Both have a version key** (their content hash) in the stamp, so staleness can say "grouping: 6 parts not grouped since board rev B".

---

## 7. What the atlas backend must produce for concept A

Numbered so each can be struck. `graph.json` moves to schema 2; today's fields stay.

| # | Output | Shape *[proposed]* |
|---|---|---|
| D1 | **Part roles** | On each part: `role {kind, of, net, prov, cite}` |
| D2 | **Groups** | `groups[]`: `id, board, label, purpose, members[], anchors[], ports[{net, dir}], template, instance, home, serves[], prov, basis[], cites[], status` |
| D3 | **Features** | `features[]`: `id, label, purpose, kind (product or commons), parent, groups[], modules[], dt[], requirements[], externals[], prov, cites[]` |
| D4 | **Membership provenance** | `prov` on every group→feature, module→feature and part→group assignment, not only on the container |
| D5 | **Registered footprints** | Per feature and per group: one rectangle, valid on every plane; per plane, each entity's position inside it. Keyed by id, stored, stable across rebuilds |
| D6 | **Group inner layout** | Per group: `layout: page` (relative positions from the schematic page boxes) or `packed` (today's packing) |
| D7 | **Levels** | Per level Z0–Z3: what is drawn and labelled, so the browser draws by level and view |
| D8 | **Roll-ups** | Per group and feature: counts of mismatches, unverified, informational, drafted, not grouped |
| D9 | **Links between features** | Rails, buses and signal nets crossing two features, bundled, with the nets listed |
| D10 | **Devicetree nodes and requirements as addressable entities** | `dt:<label>`, `req:<rid>`, with their feature. Devicetree stays off the planes as a layer (the owner's earlier answer); a node is a label on the binding plane with an id |
| D11 | **Per-plane stamp** | `planes[]`: `id, key, state (fresh, moved, not read), moved[] (entity ids, where known), reason` |
| D12 | **Trails** | `trails[]`: `id, title, hops[{entity, caption, cite}], prov, created` |
| D13 | **Lookups** | `feature <name>`, `group <name or refdes>`, `why <entity>`, `map_link`; a feature table in `MAP.md` |
| D14 | **Coverage checks**, at `info` | A group no driver binds; a feature with circuits and no module; a feature with a requirement and no circuit; a firmware-relevant requirement no feature owns; a part in no group; a link that crosses features |
| D15 | **The draft procedure** | A step in `atlas-build` and `atlas-update`: rules, then the two LLM reads on demand, then the review tables |

---

## 8. Recommendation

### 8.1 A, with B's lenses and C's trails

| Against | A wins on | A loses on |
|---|---|---|
| **B (lenses)** | Firmware gets a place, so the whole system is on the map, which is the owner's stated aim | More backend (footprints on five planes) and the largest UI change. A bad feature cut hurts every plane, not one |
| **C (trails)** | An at-a-glance view and a sense of place; coverage does not depend on who asked what | Cost. C alone could ship in a fraction of the time and would already serve agents |
| **Today's tab** | Named purpose, a readable middle level, per-plane staleness, links | Louvain needs no engineer; A needs a confirm pass before it reads as fact |

**Why not B first and A later:** B's data (groups, features, roles, the schematic footprint) is the first half of A's. The staged path below builds exactly that half first, so stopping after stage 1 leaves B, not a dead end.

### 8.2 Staged path

**Stage 1 — in the 4–6 week stretch.** Outcome: the map answers "what is this for" on the schematic and feature planes, with provenance, and an agent can link to a spot. *Sizes are my estimate in fleet tasks, not measured.*

| # | Item | Repo | Trade-off |
|---|---|---|---|
| S1 | Part roles by rule (D1) | atlas | Cheapest "what is it for"; wrong roles on unusual topologies need a visible `prov` |
| S2 | Candidate groups by rule: sheet, anchor, private nets (D2, R1–R3) | atlas | A map with no LLM and no confirm; sheet quality varies by designer |
| S3 | `groups.json`, `features.json`, `declare-group`, `declare-feature`, `--confirm` (D3, D4) | atlas | Engineer-owned files; one more thing to keep current |
| S4 | The draft procedure and its review tables (D15, R7–R9) | atlas skills | LLM cost unmeasured until the first run |
| S5 | Lookups `feature`, `group`, `why`, and the feature table in `MAP.md` (D13) | atlas | Serves the stretch's first success measure (agents use the atlas daily) even if the UI slips |
| S6 | `graph.json` schema 2: groups, features, roll-ups, footprints for the schematic and feature planes, levels (D5, D7, D8) | atlas | Breaks the tab until S9 lands; ship both behind the schema number |
| S7 | Per-plane stamp (D11) | atlas | Depends on the planes rework's plane tags, which **scope** is sizing |
| S8 | `map_link`, and a link on every mismatch row (D13) | atlas | Needs S10 to be useful |
| S9 | Tab: schematic and feature planes with altitude zoom Z0–Z3, breadcrumb, why panel, provenance outlines; flat only | ui | The largest item; the old layer view stays until this is at parity |
| S10 | Tab: `#atlas?focus=…` (decision 58's pattern) | ui | Small |
| S11 | Tab: the elevation, with per-plane version and staleness | ui | Shows only what S7 delivers |
| S12 | Tab: lenses "proposed", "not grouped", "test points" | ui | Small once S9 exists |
| S13 | Coverage checks at `info` (D14) | atlas | Noisy until features are confirmed |
| S14 | The public example: one of the bench's own dev kits, with rule-derived groups and drafted features, in the public repo | atlas | Proves the second product on public documents; a dev kit has no PRD |
| S15 | Owner, about one bench day: confirm the draft for one bench board against the board in hand, and note where the grouping was wrong | owner | The only ground truth for "is the cut right" |

**Cut line if the stretch runs short:** S1–S6, S9, S10. That is concept B's data with A's two lowest planes.

**Stage 2 — next.** Outcome: the whole stack.

| # | Item | Trade-off |
|---|---|---|
| L1 | Binding, code and product planes on the registered footprints; the core sample across all five | Needs modules assigned to features with few left over |
| L2 | Group inner layout from schematic page geometry (D6) | Reads as the real schematic; a group spanning two pages needs stitching |
| L3 | Links between features and the cross-feature link (D9) | The block diagram for free; noisy if commons are cut badly |
| L4 | Group templates (R5) | Needed for large boards only |
| L5 | Trails: records, the trail strip, agents saving an answer as a trail (D12) | Needs a rule for when a trail goes stale |
| L6 | Tilted stack with bundled links | Orientation only; the plan view does the work |

**Stage 3 — later.** Each stands alone.

| # | Item | Waits on |
|---|---|---|
| L7 | Lenses for the evidence planes: measured, platform, design mentions, datasheet coverage, agent attention | Those planes landing in the atlas |
| L8 | Hardware variants on the schematic plane: revision, rework set, unit | Hardware plane work (planes note 02) |
| L9 | Two atlases compared on the map | Stable positions (D5) |
| L10 | The real board as a plane (C9) | A placement reader |
| L11 | The behaviour plane (C11) | Measured state facts |
| L12 | Confirming a draft from the tab | The owner lifting read-only (Q3) |
| L13 | A frame-and-title reader for schematic pages (R4) | A check that frames are recoverable |

---

## 9. Open questions for the owner

Each is self-contained. My recommendation is first.

| # | Question | Options | Recommendation |
|---|---|---|---|
| Q1 | The planes proposal uses "plane" for a **source of truth** (specifications, hardware, firmware, platform, design, external interfaces, measured). Your map stacks schematic, feature and "more planes above". Is the map meant to stack those same seven, or the things that exist in the product? | (a) Map planes are their own list: schematic, features, binding, code, product; datasheets, measurements and platform show as lenses and cites. (b) The map stacks the seven source planes plus features | **(a).** A datasheet is evidence about a part, not a place. Seven-plus planes is too many to hold at once |
| Q2 | Where do features and circuit groups live in the atlas's data? | (a) Groups as an overlay of the hardware plane; features as the backbone of the design plane. (b) An eighth plane, "purpose", holding both. (c) UI-only data in `graph.json` | **(a).** No new plane, and the design plane gets the index it lacks. (c) would hide them from agents |
| Q3 | The Atlas tab is read-only today. Where does the engineer confirm a drafted group or feature? | (a) In a session or the CLI only; the tab shows "proposed" and a command to copy. (b) Confirm, rename and move in the tab | **(a) for this stretch.** (b) is the better ergonomics later, and it ends "the tab decides nothing" |
| Q4 | Should the map draw groups and features nobody has confirmed yet? | (a) Yes, dotted for rules and dashed with "proposed" for LLM drafts, with a toggle. (b) No, confirmed only | **(a).** Otherwise a new atlas opens on an empty map, and the review has nothing to look at |
| Q5 | May a link open the Atlas tab on a specific spot (`#atlas?focus=…`)? An earlier note for this tab said no deep links, and that the tab and the agent never talk. Decision 58 has since given three other tabs such links | (a) Yes; the tab and the agent still never talk, a link is only an address. (b) No | **(a).** Without it an agent's finding makes you search |
| Q6 | You placed the feature plane directly above the schematic. Firmware then sits above features, so every hardware-to-firmware link passes through a feature tile. Alternative: features on top, as the summary of everything | (a) Features directly above the schematic, as the waist. (b) Features on top | **(a)**, as you described: links bundle per feature and a link that crosses features stands out |
| Q7 | Can one circuit group belong to several features? | (a) One home feature where it is drawn, plus "serves" links to others. (b) Exactly one. (c) Drawn once per feature | **(a).** A crystal or a regulator serves several features and should be drawn once |
| Q8 | Is the main view one plane in plan view with the stack shown at the side, or the tilted 3D stack? | (a) Plan view of one plane plus a side elevation; tilt kept as an orientation key. (b) Tilted stack as the main view | **(a).** Text stays readable and nothing hides behind another plane |
| Q9 | Test points were 40 % of the parts in one real atlas. How are they drawn? | (a) Small dots inside the group of their net, labelled only under a "test points" lens. (b) Full size, as today. (c) Hidden | **(a).** They matter at the bench and nowhere else |
| Q10 | You decided earlier that the devicetree is not a layer. A devicetree node still needs an id to be linked to and searched | (a) Addressable entity, shown as a label on the binding plane, no plane of its own. (b) Its own plane. (c) Edge label only, as today | **(a)** |
| Q11 | Louvain clusters are today's columns. Once features exist? | (a) Keep them as a hint for the draft, stop drawing them. (b) Keep drawing them where no feature exists. (c) Remove | **(a)**; (b) only as the fallback for an atlas with no grouping file at all |
| Q12 | How many features, how deep? | (a) 5–12 at the top, one level of sub-features, enforced as a warning. (b) No limit | **(a).** Past twelve tiles the glance is gone |
| Q13 | Which board proves this on public documents? | (a) The bench's current Nordic dev kit (dev-bench boards decision 43) with the dev-bench firmware. (b) A NUCLEO board. (c) Both | **(a) first**: it is the bench today; features come from the firmware and the user guide since there is no PRD |
| Q14 | Does the stretch include the tab work (S9–S12), or only the data and lookups (S1–S8, S13–S15)? | (a) Both, with the cut line at S1–S6, S9, S10. (b) Data and lookups now, tab next stretch | **(a).** The data without the picture cannot be reviewed by eye, and the review is what makes it true |
