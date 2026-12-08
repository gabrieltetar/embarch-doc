# embarch-atlas: design, the map, the organizer and the firmware plane

**Status:** active, 2026-12-06. Split from [design.md](../design.md), which stays the index. The detail of every section is in the `embarch-atlas` repo's `DESIGN.md`, under the section this file names; the human surface is [embarch-ui decisions 52-54 and 118-123](../../embarch-ui/decisions/atlas-tab.md). What is still proposed: [the stretch proposal](../../embarch-atlas-stretch-proposal.md).

**The map cuts the product once into features, and that cut is the floor plan of every map plane**: a feature has one rectangle, the same on every plane, and each circuit group sits inside the feature it serves. Rules draft, an LLM names in a session, the engineer confirms, and every file says which hand wrote each claim. Every worked example is the invented PL-1 pocket pH logger (`tests/fixtures/pl1/`: 106 parts, 18 groups, 8 features, and an invented firmware compiled with the Zephyr SDK).

## Source planes and map planes

A **source plane** is one of the seven sources of truth of [the planes proposal](../../embarch-atlas-planes-proposal.md), each with its own version key. A **map plane** is one layer the map draws, in stack order: schematic (`sch`, from the hardware), features (`feat`, design), binding (`bind`, firmware), code (`code`, firmware), product (`prod`, design). The map took the word (owner, 2026-12-05). Schematic and features are drawn; the other three are stage 2. `graph.json` `planes[]` gives each map plane its source plane and state; only `feat` tracks one (`fresh`, `moved`, `not-read`), the rest say `not-tracked` until the atlas has per-plane staleness. A problem names the source-plane pair it compares.

## Three hands

Provenance is the atlas's own four classes, on every item **and** on every membership and link: `deterministic` (a rule, drawn dotted), `llm-unverified` (a draft, dashed and tagged "proposed"), `engineer-confirmed` and `engineer-declared` (solid). **The LLM never runs in the code**: a session reads a worklist (`groups`, `features`, `activity`, `story worklist`) and writes an answer file the matching `ingest` takes, refusing a claim with no cite. The engineer confirms by CLI or MCP (`declare-group`, `declare-feature`, `declare-activity`, `declare-story`, `story confirm`, `story answer`); every draft in `graph.json` carries the `confirm_cmd` that confirms it. An edit holds the field it edits and never confirms the item; only `--confirm` does. Nothing fills an unknown by guessing. `DESIGN.md`, "The map contract", "Merge on rebuild".

## Part roles and circuit groups

A **part role** says what one small part does for its anchor or net: one of 30 kinds, a sentence (`pull-up of U2 on CHG_STAT_N`), the rule in words and a schematic cite, in `boards/<label>/roles.json`, derived and rewritten whole. Anchors (ICs, connectors, transistors, crystals, thermistors, switches, antennas) take no role, except a crystal, a thermistor and a switch, which get `clock`, `temperature-sense` and `button`. A part no rule fits has none.

A **circuit group** is the parts of one board that do one job, `grp:<board>:<slug>`, in the engineer-owned `boards/<label>/groups.json`. The rules draft candidates (sheet first, hubs never merge, private nets join anchors, satellites follow their role, a test point joins its net's group, ports with a direction, repeats noted and never templated). A rebuild rewrites only `deterministic` items; an LLM-drafted or confirmed group is held. `--confirm` fingerprints each member (part number, value, fit, pin-to-net map), and a confirmed group whose member changed reads `confirmed-members-changed` until it is confirmed again. A renamed group keeps its old id as an alias; an emptied one is removed with `--drop`; auto-named nets are followed through `net_aliases.json`. Measured read-only on two private atlases: 94-100 % of parts grouped and 0-3 % of small parts with no role; on PL-1 the rules agree with the reference roles on 73 of 84 parts. `DESIGN.md`, "Part roles and candidate groups".

## Features, home and serves, the chain

A **feature** is what the product does, in the engineer's words, in `features.json` at the atlas root: kind `product`, or `commons` for what nobody asked for and everything needs (the power tree, the MCU core, debug); one sub-level; links to modules, devicetree nodes, requirements and externals, each with its provenance. Fewer than 5 or more than 12 top-level features is a warning. A group has at most one **home** feature and lists the others it **serves**, stored once on the group. A group with neither is **unassigned**; a part in no group is **not grouped**: two different states, each with its strip on the map.

**The chain** (`atlases/<id>/chain.json`, per build) runs from each group's ports to the MCU pins, their devicetree uses, the driver, the modules that call it or take its device, and nodes that name a reached node by phandle (two steps). A group whose chain reaches what exactly one feature lists is homed there by rule. **Rule-derived homes, serves, feature links and `missing` flags are facts of one build**, so they live in `chain.json` and never in the root files: building A, then B, then A leaves `groups.json`, `features.json` and `story.json` byte for byte. Measured on two private atlases before the reference step was added: the chain reached a driver for 10 of 24 and 33 of 60 groups, a calling module for 0 and 4. `DESIGN.md`, "Who writes the map files".

## The organizer: product story, tiers, origin

The **product story**, `story.json` beside `features.json`, says what the product is for: `purpose`, inputs, outputs, chains from the physical world to an output (stages, the `pivot` where a chain crosses the MCU, and `made_at`, the stage after which the result only travels), a tier per top-level feature, the engineer's answers and the sections declared history. Per product, claims and answers only (owner, 2026-12-05); only the story verbs write it, a `join` never does. Every claim cites a document and keeps its content key, so a confirmed claim whose source changed reads `confirmed-source-changed`.

A **tier** is one of eight, fixed and exhaustive (owner, 2026-12-05), asked in order with the first yes winning: `dormant`, `service`, `core` (a stage of a primary chain at or before `made_at`), `transport`, `interface`, `auxiliary`, `power`, `platform`. It belongs to a top-level feature; rules give hints for five and never write a tier; the core is never empty while the story has a primary chain.

**The question round** asks where the documents fail: gaps G1 to G12 and G17 (no purpose, no `made_at`, a feature with no tier or no hardware, a hop no stage pair has, an orphan group, a peripheral enabled for no feature, ...), at most seven a round, one sentence of fact, the recommendation first and "I don't know yet" last. An answer's key hashes document and board facts only, never a firmware fact, so it survives a build; `story answer --undo` restores the files. MCP `story_answer` is the one lookup that writes: an LLM agent relays its engineer's answers and never answers itself. `DESIGN.md`, "The product story", "The question round".

The **origin** is the MCU (owner, 2026-12-05): the top-left corner of its feature's tile, from which every map position is measured; an origin card stands in when the MCU's group is homed in a core feature or no group holds it. **The Hearth floor** is laid around it once one feature is core: the axis (core tiles with a stage before the pivot west of the origin, one row per chain, then the origin tile, the other core tiles and transport east), interface and auxiliary north, platform, power, service and dormant south, then the untiered row and the drawer of strips. A zone has slack, so a growth inside it moves nothing; the same tiers in any order give the same bytes. **An MCU peripheral is its feature's circuitry** (owner, 2026-12-05): each peripheral in use gets the features that reach it (devicetree reference, register access, API call, interrupt, reach, ...), a dedicated one's block in that feature's tile, a shared one's on the origin tile's edge, and every block a face on the origin tile. An enabled peripheral that serves no feature is a warning (`periph-no-purpose`); answering "No: disable it" records a decided change with its overlay line, and the atlas never writes in the firmware repository. The supply tree gives each group's `enables` edges. `DESIGN.md`, "The map layout", "Peripherals as circuitry".

## The neighbour table, and changed since

**The neighbour table**, `atlases/<id>/near.json`, written by `graph` after the layout and copied into `graph.json` `near`, gives every entity pointers along fixed moves: `up` and `down` (containment), `above` and `below` (the planes: a group to its MCU pins, a pin to its nodes, a node to its driver), `next` and `prev` (the flow), `beside` (peers), and `w e n s` (the nearest footprint). A pointer's mark is `?` for a draft, `!` for a problem, `Δ` for a change. The tab's keys and the `near` lookup read the same rows, so a person and an LLM agent move the same way. `DESIGN.md`, "The neighbour table".

**Changed since**: `atlases/<id>/changes.json` holds, by address, what changed against a base atlas (`--base`, else the newest older one): parts, nets, groups, homes moved with the chain link that vanished or appeared as the reason, feature and chain links, supplies, peripherals, hops, tile moves, and problems by a stable key; a different tool version is the first warning. `graph.json` carries it as `changes`, a `changed` lens, and `map.ghosts[]`: a **ghost** is a removed part or group drawn at its tombstone, the place `map_layout.json` keeps for five builds. `DESIGN.md`, "Changed since".

## The firmware plane: `flow.json` and activities

`atlases/<id>/flow.json` says what the firmware image holds, read from the build's ELF alone, by rule: entry points (threads, init entries, state-machine states, shell commands, interrupts, table callbacks, work and timer handlers), API calls closed through inlined wrappers to an exact device or a bounded set, kernel-object flows between writers and readers, reach classes (`product`, `bench-only`, `init-only`, `unreached`), declared periods ("declares 10 s", never "runs every 10 s"), what each state starts, and who touches each register block. No ELF, no file. **A path the image allows is not a path taken.** `chain.json` continues past the driver with four link kinds (`api`, `entry`, `msg`, `callback`) that never feed homes, feature links, hops or a moved home's reason, so a shared ADC moves no group.

An **activity**, `act:<slug>`, is one entry point, or the functions of one state, or every command under one shell root, with the path the image allows from it and a mechanical sentence the rules write. Its name is a product claim in `features.json` `activities[]`; whether a build has it is a per-atlas fact (`absent_claims`). Not-done findings run at `info`: `driver-bench-only` (G13), `state-starts-nothing` (G14), `handler-calls-nothing` (G15), `driver-unreached` (G16), and, with no gap, `api-ambiguous`, `object-no-reader`, `object-no-writer`, `activity-no-requirement` and `feature-no-activity`. `DESIGN.md`, "The flow file".

## Portals, supply tracing, variants

*Built on `feature/atlas-next-stretch-second`, the second product's branch, which merges into this one before landing.* A mated connector pair becomes two **portals** (`portal:<board>:<ref>`, `graph.json` `portals[]`): each side a tile leading to the far side, another board of the product or, for a stack of identical modules, another module of the same design; the neighbour table gains `across`, and a chain stage or hop may be a portal (owner's concept, 2026-12-06). Supply tracing proves a rail's source past a power inductor (a converter's output), from a connector on the net, from a gate-driven FET, and through a diode OR, a pass switch or a divider (`fed_from[]`); a bus several groups drive lists its `drivers[]` instead of crediting the first found, and a supply question offers candidate groups with a `feed` or `bus` answer. A feature carries `variant` when it is fitted on some builds only, and `elsewhere[]` when another target of the repository drives it and this build does not. `DESIGN.md`, "Portals" and "Supplies".

## The files

| File | Scope, owner | Written by |
|---|---|---|
| `boards/<label>/roles.json` | per board, derived | `join`, `groups rules` |
| `boards/<label>/groups.json` | per board, engineer | the rule merge, `groups ingest`, `declare-group`, the round's answers |
| `features.json` | product, engineer | `features ingest`, `activity ingest`, `declare-feature`, `declare-activity`, the round's answers |
| `story.json` | product, engineer | `story ingest`, `story answer`, `story confirm`, `declare-story` |
| `map_layout.json` | product, derived and kept | `graph`, for the atlas `current.json` names only |
| `atlases/<id>/chain.json` | one build | `join`: chain links, rule-derived homes, serves and links, supplies, peripherals |
| `atlases/<id>/flow.json` | one build | `join`, from the ELF |
| `atlases/<id>/organize.json` | one build | `join` and the story verbs: hops, tier hints, unused, checks, questions |
| `atlases/<id>/near.json` | one build | `graph`, after the layout |
| `atlases/<id>/changes.json` | one build | `join` or `graph`, against the base |
| `atlases/<id>/graph.json` | one build | `graph` at schema 3, then `join` at schema 4 ([rule-check.md](rule-check.md)): everything the tab draws |

A product claim and a build fact never share a file. Every file but `chain.json` and `map_layout.json` has a JSON Schema under the repo's `schemas/`.

## Addresses, the layout, and what agents read

**An address** is a kind prefix and the atlas's own key: `hw:`, `net:`, `pad:`, `pin:`, `periph:`, `code:`, `ext:`, `grp:`, `feat:`, `dt:`, `req:`, `prob:`, `trail:`, `act:`. `#atlas?focus=<address>` opens the tab on any of them; a `prob:` number is good for its own atlas only.

**`graph` computes every position**; the tab adds a footprint's origin to a relative one. A **footprint** is the one rectangle a feature or group has on every plane. Positions are kept across rebuilds (`map_layout.json`): firmware text sizes nothing, a part that grows moves itself and never its neighbours, and a footprint more than 25 % larger than its content shrinks once. Zoom levels Z0 to Z3 name the tokens each level draws, per tier on the first screen; lenses `proposed`, `not-grouped`, `test-points` and `changed` are computed here. Schema 2 added the map, schema 3 the organizer (story, tiers, zones, origin, the chain ribbon, the panel, `near`, `changes`), schema 4 the rule check and hardware configurations ([rule-check.md](rule-check.md)). `DESIGN.md`, "The map layout", "`graph.json` schema 2", "The organizer's contract".

**Thirty-five lookups**: the twenty-three before the map, then `group`, `feature`, `why`, `map_link`, then `near`, `product`, `chain`, `story_questions`, `story_answer`, then `activity`, `threads`, `flow`. A drafted name, purpose, home or link never prints without "(proposed, `<prov>`)". `map_link` writes the tab's link and the why ladder the engineer will see; a mismatch row carries its entity and a `#atlas?focus=` link. Coverage checks (`part-not-grouped`, `group-unassigned`, `feature-no-module`, ...) and the organizer's checks list at `info`. `MAP.md` opens its map section with what the product is for, then the features matrix and "What the firmware does", inside its 5K budget.

## Not built

The binding, code and product planes drawn, per-plane staleness and mentions of entities in design documents are in the stretch proposal. The questions G13 to G16 raise, the hop check over `api`, `msg` and `callback`, and `dormant-has-driver` are listed as not built in `DESIGN.md`, "The flow file".
