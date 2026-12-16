# Proposal: the atlas's next Build stretch, trusted daily and drawn as a map

**Status:** proposal, 2026-12-04.

Spans `embarch-atlas`, `embarch-ui`, `embarch-core`, `embarch-dev-bench` and this repo. **Four to six weeks of Build: LLM agents use the atlas daily and trust it, it is reworked into planes, and it is drawn as a multi-plane map, the schematic at the bottom and circuit groups under the features they serve.** The owner's answers: [notes/atlas-stretch/](notes/atlas-stretch/README.md); evidence and full units: [01-scope.md](notes/atlas-stretch/01-scope.md); the map: [02-map.md](notes/atlas-stretch/02-map.md). Each row's **From** is its ID there (`U`, `D`, `B`, `E` scope, `S` map). It re-orders [the planes proposal](embarch-atlas-planes-proposal.md), not replaces it. **The map's first stage is built and documented**: circuit groups, features, the organizer and the firmware plane's backend in [embarch-atlas/design/map.md](history/archive/atlas/map.md), the tab in [embarch-ui decisions 118-123](embarch-ui/decisions/atlas-tab.md). **So are the rule check and hardware configurations**, in [embarch-atlas/design/rule-check.md](history/archive/atlas/rule-check.md) and [hardware-configs.md](history/archive/atlas/hardware-configs.md), the tab in [embarch-ui decisions 126-128](embarch-ui/decisions.md): they deliver P1 as the rule registry (each rule's `needs` is what it reads, not yet the planes proposal's source planes), H6 and H7, and H5's units as declared. P1, H6 and H7 are gone from the tables below, and a **Needs** cell naming one is met. **So is the code plane**, the first of map stage 2's firmware planes, in [embarch-atlas/design/firmware-planes.md](history/archive/atlas/firmware-planes.md) and [embarch-ui decisions 129-135](embarch-ui/decisions.md); the binding and product planes' data is in `graph.json` and not drawn. **So are the owner's additions of 2026-12-06, outside the tables below**: work in flight in [embarch-atlas/design/work-in-flight.md](history/archive/atlas/work-in-flight.md) and [embarch-ui decision 136](embarch-ui/decisions/atlas-flight.md); the card and the board side in [card.md](history/archive/atlas/card.md), shown by [embarch-chat decision 127](embarch-chat/decisions/readouts.md)'s preview chip; and the headless agent eval in [agent-eval.md](history/archive/atlas/agent-eval.md), whose first run gives E1 and E2 a number below. What follows stays proposed.

## Why

- **Trust before planes.** A second-look verdict never reaches what an agent reads, and the October review's 228 findings have no ledger at HEAD ([01 §2.4](notes/atlas-stretch/01-scope.md#24-what-stops-an-agent-trusting-it)). Every plane adds claims on unearned labels.
- **Use is real and unmeasured.** On one private project agents used the atlas on 16 of 24 session days and still did 42 % of the reads it covers by hand; its usage log cannot show this ([01 §7](notes/atlas-stretch/01-scope.md#7-used-daily-as-a-number)).
- **Of the planes proposal, only the measured write-back has landed.** The owner's pick, design × hardware, has not started, and its desk read is out of scope ([01 §2.1](notes/atlas-stretch/01-scope.md#21-the-planes-proposal-against-the-code)).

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
| **P2** | atlas | Per-plane staleness: a firmware commit no longer makes schematic answers stale | P1 | U10, S7 |
| **P3** | atlas | Mentions: entities matched as whole tokens in design documents; a `design` lookup; features mapped by mentions too | — | U11, U28 |
| **P4** | atlas | Design notes: markdown under `sources/design/`, keyed by sha256 | P3 | U12 |
| **P5** | atlas | The single-member-net check and `design-vs-hardware`, proven on an invented fixture | P1, P3 | U13 |
| **P6** | atlas | Module skeletons: files, Kconfig guards and callers per module; a `module` lookup; the bump marks a changed module behind (objects, states and devices: `flow.json`) | — | U14 |
| **P7** | atlas | Platform check: a backport the pinned base already carries; built as the rule `platform-patch-carried` ([design/platform.md](history/archive/atlas/platform.md)) | P1 | U15 |
| **P8** | atlas | A public end-to-end example from synthetic fixtures, in CI | P5 | U16 |
| **P9** | doc | The rest of the atlas's terms in the glossary: twins, second look, freeze and thaw, worklist, the provenance classes, mention, claim | — | U32 |
| **H1** | atlas | An intake report: which reader each bench-board document needs | documents | U17 |
| **H2** | atlas | `cad` becomes an ingest source (Altium projects) | H1 | U18 |
| **H3** | atlas | A netlist-export reader for the one format H1 shows is needed | H1 | U19 |
| **H4** | core | The call log carries the board's `hardware_id` | — | U20 |
| **H5** | atlas | Units keyed by the MCU unique ID Core reports, and a verb that declares one; the measured receipt names its unit | H4, H6 | U21 |
| **H8** | atlas | Entity measurements shown; tests on Core's real call-log shape | H4 | U24 |
| **H9** | dev-bench | The bench firmware wired for an atlas: targets, documents, golden questions | Q8, Q9, P4 | U25, S14 |
| **V4** | ui | The side elevation shows each plane's version and staleness | P2 | S11 |

### Debt, in parallel

| ID | Repo | Fix | Unblocks |
|---|---|---|---|
| **D1** | atlas, doc | The atlas's query surface, CLI and layout into `embarch-atlas/interfaces.md`, dated decisions into `decisions.md` | Every atlas unit |
| **D2** | atlas, api | A call-log fixture `embarch-api` exports | H8 |
| **D3** | ui, dev-bench | CI on push: the UI's tests and headless browser runs; dev-bench's `native_sim` twister | H9, V4 |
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
| **B9** | Confirm one board's drafted groups and features against the board in hand | The drafted map (S15) |

### Order

| Week | Atlas slot 1 | Atlas slot 2 | Other repos | Bench |
|---|---|---|---|---|
| 1 | T1, T5 | P3 | D1, D3, H4 | B1; documents supplied |
| 2 | T2, T6 | P2, P4, H1 | D2, D4, H9 | — |
| 3 | T3, T7 | P5, H2 or H3 | D5 | B2, B3 |
| 4 | T4 | — | — | B4, B5 |
| 5 | H5, H8 | — | — | B6, B9 |
| 6 | T8, P6 | P7, P8 | V4, P9 | B7, B8; exit measurement |

**Cut line if the stretch runs short.** Must: T1–T3, T5–T7, P2, P3, P5, H1 with H2 or H3, H9, D1–D3. Everything else waits.

### Exit criteria, measured over the last two weeks

| ID | Criterion | Target | Today |
|---|---|---|---|
| **E1** | Golden-set answers correct, on the bench-board atlas and one private atlas | ≥ 95 %, and 0 wrong under a trusted label | one private atlas, with the atlas: 92.0 % Sonnet, 95.4 % Opus; 7 and 3 wrong under a trusted label (agent eval, first run) |
| **E2** | Bypass rate | ≤ 15 % | 42 % over recorded session days; 15 % Sonnet and 19 % Opus in one-question eval sessions |
| **E3** | Lookups fresh for the planes they read | ≥ 90 % | unknown; both atlases stale |
| **E4** | Hardware-file sessions that use the atlas | ≥ 90 % | 67 % of all session days |
| **E5** | Map fed: anchors grouped, ≥ 80 % of groups confirmed, graph valid | all | rules group 94–100 % of parts on two private atlases; confirmation not measured |

## Not this stretch

Map stages 2–3 ([02 §8.2](notes/atlas-stretch/02-map.md#82-staged-path)) past the code plane: the binding and product planes drawn, the core sample across all five; module-card prose and range replay; external interfaces; anything reading Linear or Slack; the full design move; Espressif boards; the three outcomes not picked ([01 §9](notes/atlas-stretch/01-scope.md#9-the-outcomes-the-owner-did-not-pick)).

## Questions, answered

All recommendations and map defaults accepted (owner, 2026-12-05). Those the built map settled moved into its docs with it.

| ID | Question | Answer |
|---|---|---|
| **Q6** | Which bench board first? Scope: the Nucleo with its PD shields (shields as boards). Map: the Nordic DK the bench runs today | **Whichever board's files the atlas reads with no new reader (H1 decides)**; Espressif is out |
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
| **M5** | Devicetree nodes are shown as labels on the binding plane, no plane of their own |

**Fold:** each accepted piece moves into the atlas's and the UI's docs and is deleted here with its notes; surviving units go to Linear Backlog.
