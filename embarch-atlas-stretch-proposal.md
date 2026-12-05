# Proposal: the atlas's next Build stretch, trusted daily and drawn as a map

**Status:** proposal, 2026-12-04.

Spans `embarch-atlas`, `embarch-ui`, `embarch-core`, `embarch-dev-bench` and this repo. **Four to six weeks of Build: LLM agents use the atlas daily and trust it, it is reworked into planes, and it is drawn as a multi-plane map, the schematic at the bottom and circuit groups under the features they serve.** The owner's answers: [notes/atlas-stretch/](notes/atlas-stretch/README.md); evidence and full units: [01-scope.md](notes/atlas-stretch/01-scope.md); the map: [02-map.md](notes/atlas-stretch/02-map.md). Each row's **From** is its ID there (`U`, `D`, `B`, `E` scope, `S` map). It re-orders [the planes proposal](embarch-atlas-planes-proposal.md), not replaces it.

## Why

- **Trust before planes.** A second-look verdict never reaches what an agent reads, and the October review's 228 findings have no ledger at HEAD ([01 §2.4](notes/atlas-stretch/01-scope.md#24-what-stops-an-agent-trusting-it)). Every plane adds claims on unearned labels.
- **Use is real and unmeasured.** On one private project agents used the atlas on 16 of 24 session days and still did 42 % of the reads it covers by hand; its usage log cannot show this ([01 §7](notes/atlas-stretch/01-scope.md#7-used-daily-as-a-number)).
- **Of the planes proposal, only the measured write-back has landed.** The owner's pick, design × hardware, has not started, and its desk read is out of scope ([01 §2.1](notes/atlas-stretch/01-scope.md#21-the-planes-proposal-against-the-code)).
- **The map needs two entities no plane holds: circuit groups and features.** Today's columns are clusters named after part numbers, cutting across the designer's schematic sheets ([02 §1](notes/atlas-stretch/02-map.md#1-what-exists-today)).

## The map, in one paragraph

**Concept "One footprint"** ([02 §4](notes/atlas-stretch/02-map.md#4-three-concepts-in-depth)). The product is cut once into 5–12 features, and that cut is the floor plan of every map plane (schematic, feature, binding, code, product): the same screen position is the same feature on every plane. The feature plane sits directly above the schematic, each circuit group drawn as a small schematic under its feature. Zoom changes altitude (product → feature → group → part); a selection is a core sample through every plane, "what is this for" upward and "what implements this" downward. Rules draft groups and part roles, an LLM names them, the engineer confirms, and the map draws drafted and confirmed differently. The runners-up, lenses on one plane and path-first trails, survive as lenses and as the link format.

## The design decisions both agents reached separately

- **Circuit groups overlay the hardware source plane**: one engineer-owned file per board revision, never overwritten by a rebuild.
- **A feature is a design-plane entity**; its links to groups, modules, devicetree nodes and requirements are interaction records, stale by plane. **No eighth plane.**
- **An LLM drafts, the engineer confirms by CLI or MCP**; the tab shows the state and the command, so UI decision 52 stands.
- **A group with no path to a feature reads `unassigned`**; nothing guesses.

## The work

A unit is one repo, a worker's day or two; **(L)** splits before filing. Two atlas units at a time: 38 of its last 42 commits edit `DESIGN.md` (D1 eases this). Acceptance needs no hardware.

| ID | Repo | Delivers | Needs | From |
|---|---|---|---|---|
| **T1** | atlas | The review ledger brought to HEAD: each high and medium finding fixed, open or obsolete | — | U1 |
| **T2** | atlas | The second look keeps its readings and never confirms without a comparison | T1 | U2 |
| **T3** | atlas | `2nd=confirmed\|conflict\|unresolved` on every label an agent reads | T2 | U3 |
| **T4** | atlas | Provenance tied to a hash of the content it checked | T1 | U4 |
| **T5** | atlas | A usage row on every call: time, session, tool, staleness, result | — | U5 |
| **T6** | atlas | The replay harness counts bypasses per day | — | U6 |
| **T7** | atlas | `eval`: a golden question set per atlas; flags a wrong answer under a trusted label | T3 | U7 |
| **T8** | atlas | Skills declare `allowed-tools`; `init` installs the bump hook unless declined | Q12 | U8 |
| **P1** | atlas | One check registry with each check's planes; a rendered catalogue | — | U9 |
| **P2** | atlas | Per-plane staleness: a firmware commit no longer makes schematic answers stale | P1 | U10, S7 |
| **P3** | atlas | Mentions: entities matched as whole tokens in design documents; a `design` lookup | — | U11 |
| **P4** | atlas | Design notes: markdown under `sources/design/`, keyed by sha256 | P3 | U12 |
| **P5** | atlas | The single-member-net check and `design-vs-hardware`, proven on an invented fixture | P1, P3 | U13 |
| **P6** | atlas | Module skeletons: objects, states, devices, callers; a `module` lookup | — | U14 |
| **P7** | atlas | Platform check: a backport the pinned base already carries | P1 | U15 |
| **P8** | atlas | A public end-to-end example from synthetic fixtures, in CI | P5 | U16 |
| **P9** | doc | The atlas's terms in the glossary | Q2 | U32 |
| **H1** | atlas | An intake report: which reader each bench-board document needs | documents | U17 |
| **H2** | atlas | `cad` becomes an ingest source (Altium projects) | H1 | U18 |
| **H3** | atlas | A netlist-export reader for the one format H1 shows is needed | H1 | U19 |
| **H4** | core | The call log carries the board's `hardware_id` | — | U20 |
| **H5** | atlas | Units keyed by MCU unique ID; the measured receipt names its unit | H4, H6 | U21 |
| **H6** | atlas | Board revisions, each netlist kept apart **(L)** | P2 | U22 |
| **H7** | atlas | Rework overlays, drafted then confirmed; cut and wire first | H6 | U23 |
| **H8** | atlas | Entity measurements shown; tests on Core's real call-log shape | H4 | U24 |
| **H9** | dev-bench | The bench firmware wired for an atlas: targets, documents, golden questions | Q8, Q9, P4 | U25, S14 |
| **G1** | atlas | Part roles by rule ("pull-up on `I2C_SDA`") | — | S1 |
| **G2** | atlas | Candidate circuit groups by rule: sheet, anchor, private nets; stable IDs; a `group` lookup | — | U26, S2 |
| **G3** | atlas | Groups named by an LLM in a session, confirmed with `declare-group` | G2 | U27, S3, S4 |
| **G4** | atlas | Features drafted, mapped by rule and mentions, confirmed with `declare-feature` | P3, G2, P6 | U28, S3, S4 |
| **G5** | atlas | `graph.json` schema 2, a published JSON Schema: groups, features, roll-ups, footprints, levels | G3, G4, D2 | U29, S6 |
| **G6** | atlas | `feature`, `group` and `why` for agents; a feature table in `MAP.md` | G4 | U31, S5 |
| **G7** | atlas | `map_link`: an address per entity; mismatch rows link to the map | G5 | S8 |
| **G8** | atlas | Coverage checks at `info`: part in no group, feature with no module | G4 | S13 |
| **V1** | ui | The Atlas tab reads schema 1 and 2, no visual change | G5, D3 | U30 |
| **V2** | ui | Schematic and feature planes, altitude zoom, breadcrumb, why panel, provenance **(L)** | V1 | S9 |
| **V3** | ui | `#atlas?focus=…` opens the tab on one entity | V2, Q5 | S10 |
| **V4** | ui | The side elevation, with each plane's version and staleness | V2, P2 | S11 |
| **V5** | ui | Lenses: proposed, not grouped, test points | V2 | S12 |

### Debt, in parallel

| ID | Repo | Fix | Unblocks |
|---|---|---|---|
| **D1** | atlas, doc | The atlas's query surface, CLI and layout into `embarch-atlas/interfaces.md`, dated decisions into `decisions.md` | Every atlas unit |
| **D2** | atlas, ui, api | A JSON Schema for `graph.json`, and a call-log fixture `embarch-api` exports | H8, G5, V1–V5 |
| **D3** | ui, dev-bench | CI on push: the UI's tests and headless browser runs; dev-bench's `native_sim` twister | H9, V1–V5 |
| **D4** | core, api | A push workflow: `cargo test` on Linux, `cargo check` for Windows | H4; bench days lost to compile errors |
| **D5** | atlas, dev-bench | One scripted `build` and `join` on the bench firmware's real west workspaces | H9, B8 |

### Bench days (the owner)

About five days, on the bench's own boards ([01 §4.6](notes/atlas-stretch/01-scope.md#46-bench-checks-the-owner-12-days-a-week)).

| ID | What | Validates |
|---|---|---|
| **B1** | Read each board's hardware ID through Core, idle and running | H4, H5 |
| **B2** | `reg_read` then `write_back` against the real Core; check the receipt against the call log | H8 |
| **B3, B5, B8** | 20 `pins.md` rows per board: measure continuity with the multimeter, unpowered | H1–H3 |
| **B4** | Jumpers as a unit's configuration: what holds reset, fitted and removed | H5, H7 |
| **B6** | A shield IC's register against its datasheet, end to end | H5, H8 |
| **B7** | Ten golden answers per board only the board can settle | T7, E1 |
| **B9** | Confirm one board's drafted groups and features against the board in hand | G3, G4 (S15) |

### Order

| Week | Atlas slot 1 | Atlas slot 2 | Other repos | Bench |
|---|---|---|---|---|
| 1 | T1, T5 | P1, P3 | D1, D3, H4 | B1; documents supplied |
| 2 | T2, T6 | P2, P4, H1 | D2, D4, H9 | — |
| 3 | T3, T7 | P5, H2 or H3, G1, G2 | D5 | B2, B3 |
| 4 | T4, G3 | H6, G4 | V1 | B4, B5 |
| 5 | H5, H8 | G5, G6, H7 | V2 | B6, B9 |
| 6 | T8, P6 | G7, G8, P7, P8 | V3, V4, V5, P9 | B7, B8; exit measurement |

**Merge note.** The map pulls the G units forward so the tab has data by week 5; week 6 is over-full, hence the cut line.

**Cut line if the stretch runs short.** Must: T1–T3, T5–T7, P1–P3, P5, H1 with H2 or H3, H9, G1–G6, V1–V3, D1–D3. Everything else waits.

### Exit criteria, measured over the last two weeks

| ID | Criterion | Target | Today |
|---|---|---|---|
| **E1** | Golden-set answers correct, on the bench-board atlas and one private atlas | ≥ 95 %, and 0 wrong under a trusted label | not measurable |
| **E2** | Bypass rate | ≤ 15 % | 42 % |
| **E3** | Lookups fresh for the planes they read | ≥ 90 % | unknown; both atlases stale |
| **E4** | Hardware-file sessions that use the atlas | ≥ 90 % | 67 % of all session days |
| **E5** | Map fed: anchors grouped, ≥ 80 % of groups confirmed, graph valid | all | none |

## Not this stretch

Map stages 2–3 ([02 §8.2](notes/atlas-stretch/02-map.md#82-staged-path)); module-card prose and range replay; external interfaces; anything reading Linear or Slack; the full design move; Espressif boards; a headless agent eval; the three outcomes not picked ([01 §9](notes/atlas-stretch/01-scope.md#9-the-outcomes-the-owner-did-not-pick)).

## Open questions

Recommendation first. The map defaults M1–M7 stand unless struck.

| ID | Question | Recommendation |
|---|---|---|
| **Q1** | Which map concept? | **One footprint**, with the lens concept's lenses and the trail concept's link format |
| **Q2** | "Plane" is a source of truth in the planes proposal and a layer in the map. Which keeps the word? | The map; the seven become **source planes** |
| **Q3** | Do the design decisions both agents reached (above) stand? | Yes, all four |
| **Q4** | Draw groups and features nobody has confirmed yet? | Yes: dotted for rules, dashed "proposed" for LLM drafts, a toggle |
| **Q5** | May a link open the Atlas tab on one entity? An earlier note said no; UI decision 58 gave three other tabs one | Yes; a link is only an address |
| **Q6** | Which bench board first? Scope: the Nucleo with its PD shields (shields as boards). Map: the Nordic DK the bench runs today | **Whichever board's files the atlas reads with no new reader (H1 decides)**; Espressif is out |
| **Q7** | Does the tab work (V1–V5) belong in this stretch? | Yes, to the cut line: without the picture, nobody can review the groups by eye |
| **Q8** | What of the bench-board atlas goes in a public repo? | Configuration, document list with sha256, golden questions; PDFs and the built atlas stay local |
| **Q9** | Who builds the bench-board atlases? Their output is local, not a landable branch | The owner's session, per board; the fleet gets code units only |
| **Q10** | May the design plane read commit messages from git this stretch? | No; they arrive with module cards |
| **Q11** | How is a multimeter reading recorded, with no Core receipt? | Engineer-declared, with instrument and date, never `measured` |
| **Q12** | Should `init` install the atlas's bump hook by default? | Yes, with a flag to decline and a `status` line when absent |
| **Q13** | Are a dev kit's jumpers part of a unit's configuration, modelled like a rework? | Yes |
| **Q14** | Are E1's and E2's targets right? | Yes as a first bar; revisit after the first `eval` run |
| **Q15** | May E2 and E4 also be measured on a private client repo's sessions, numbers only? | Yes; the bench repo alone is too thin a sample |
| **Q16** | Spend a worker-day on T1's ledger before any trust fix? | Yes; else T2–T4 are sized from a ledger 145 commits old |

| ID | Map default |
|---|---|
| **M1** | The feature plane sits directly above the schematic; every hardware-to-firmware link passes through a feature |
| **M2** | A group is drawn once, in its home feature, and lists the other features it serves |
| **M3** | The main view is one plane from above, the stack as a side elevation; tilt only orients |
| **M4** | Test points are small dots in their net's group, labelled only under the test-points lens |
| **M5** | Devicetree nodes are addressable, shown as labels on the binding plane, no plane of their own |
| **M6** | Louvain clusters stay as a hint for the draft and stop being drawn |
| **M7** | 5–12 top-level features, one sub-level, and a warning past that |

**Fold:** each accepted piece moves into the atlas's and the UI's docs and is deleted here with its notes; surviving units go to Linear Backlog.
