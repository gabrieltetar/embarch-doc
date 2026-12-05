# Scope: the next Build stretch, the atlas reworked into planes

**Status:** draft, 2026-12-04. Written by a Claude Fable scope agent from the owner's 2026-12-04 interview ([README](README.md)); merged into [the proposal](../../embarch-atlas-stretch-proposal.md). Every example is invented. Evidence drawn from client atlases stays outside this repo; where this file says "local evidence", it points there.

**IDs.** This file's IDs are its own; [the proposal](../../embarch-atlas-stretch-proposal.md)'s strike sheet maps each to its merged ID. Every proposed item has an ID: `U1`–`U32` fleet units, `D1`–`D5` debt, `B1`–`B8` bench checks, `Q1`–`Q14` questions. Strike by ID. Dependencies are listed per unit, so striking one shows what falls with it.

**Marks.** `[read]` = read in the named file. `[measured]` = counted today with the command or file named. `[inferred]` = my conclusion, not checked by running anything.

---

## 1. The five things to know first

1. **One proposal step has landed since 2026-11-15, and it is not the owner's pick.** The measured write-back (proposal step 2) is built. Design × hardware (step 1), plane tags, revisions, reworks, units, module cards, external interfaces, platform and the doc move are all absent from the code (§2.1).
2. **Trust is the weaker of the two success criteria.** A second-look verdict never reaches a label an agent reads: no lookup or rendered file imports `secondlook` [read: only `graph.py`, `mismatch.py`, `update.py`, `freeze.py`, `vote.py`, `check.py`, `cli.py` do]. The 2026-10-05 review ranked this first, and nobody has recorded which of its 228 findings are closed.
3. **Use is real but unmeasurable by the atlas itself.** On one private project LLM agents called the atlas on 16 of 24 active days, and still did by hand 42 % of the reads the atlas has a lookup for [measured, §7]. The atlas's own `usage.jsonl` cannot show this: 5 of 23 lookups write a row, and no row has a time or a session [read: `query.py:445-543`].
4. **Both built atlases are stale and neither has the bump hook** [measured, local evidence]. The hook is opt-in [read: `DESIGN.md:1351`]. Staleness is all-or-nothing, so one application commit marks every schematic answer stale.
5. **The map needs two things no plane holds: circuit groups and features.** `graph.json` already carries a draft of both in one object, `clusters`, which the design itself calls "a fact about the graph, not a name for a feature" [read: `DESIGN.md:771`]. §5 says where each belongs and how an engineer confirms an LLM's draft.

---

## 2. Where the atlas really stands

### 2.1 The planes proposal against the code

`embarch-atlas` has 42 commits since 2026-11-15 [measured: `git log --since=2026-11-15`]. Status of each proposal step:

| Proposal step | State | Evidence |
|---|---|---|
| 1. Design × hardware (the owner's pick) | **Not started** | No hit for `mention`, `design-vs-hardware` or a single-member-net check in `src/` [measured: grep]. `DESIGN.md:1134` names `design-vs-hardware` only to say the measured check is a different one |
| 2. Measured write-back | **Landed** | `measured.py`, `measuredview.py`, `studyfact.py`, MCP `write_back`; commits `b7f894a`, `74048d8`, `2fdddb3`. Facts are shown beside the claim in `register`, `find_fact`, `part_card`; class `measured-vs-datasheet` at `check` [read: `DESIGN.md:1100-1137`] |
| 3. Plane tags, per-plane staleness, check catalogue | **Not started** | No check registry [measured: grep `registry`, 0 hits]. Staleness is per atlas [read: `stale.py:1-9`] |
| 4. Revisions, reworks, units, netlist-export reader | **Not started; one precursor** | `cad` reads an Altium project and `board-diff` compares it with the PDF netlist (commits `b7edc78`, `3718836`), as a cross-check that "writes no atlas state" [read: `DESIGN.md:788`]. No `rework`, no `units` |
| 5. Module cards with range replay | **Not started** | 0 hits for `module card` |
| 6. External interfaces, platform, Slack | **Not started; one precursor** | `shell_commands` reads an image's shell commands from its ELF (commits `ec7b3a6`, `4676e84`, `902f144`): the firmware side of one interface kind |
| 7. Design moved into embarch-doc's four files | **Not started, and receding** | `DESIGN.md` was 1,292 lines on 2026-11-15 [read: `notes/atlas/12-navigation.md`] and is 1,682 today [measured: `wc -l`] |
| Any time: glossary terms, README "Before you start", public end-to-end example | **None landed** | Glossary has no `second look`, `twins`, `worklist` or `plane` [measured: grep, 0]. README has no such block. `tests/fixtures/` holds one fixture, `zephyr_usb_c` |

**What the measured step still lacks** (all [read] unless marked):

- **The receipt names no unit.** It holds `role`, `probe_serial`, `chip` (`measured.py:256`). Core's call-log `BoardInfo` has the same three fields and no hardware ID (`embarch-core/src/call_log.rs:174-177`). `embarch-api` does print `hardware_id` on enroll and validate (`embarch-api/src/cli.rs:1709`, `:1834`). So the unit ID exists at the client, and is missing from the one record a measurement cites.
- **Never run against a real Core.** "The write-back is verified against a fake `embarch-api` only" (`DESIGN.md:1137`).
- **A measurement of an entity is invisible.** "A measurement of an `entity` bears on no record, so no lookup shows it" (`DESIGN.md:1128`). A measured net voltage therefore shows nowhere.

**What landed outside the proposal**, all of it agent ergonomics: the lookups grew from 17 to 23 (`net_find`, `parts`, `rc_timing`, `decode`, `shell_commands`, `schematic_text`), plus `refs`, `pdf pages`, a shared datasheet library, and a worktree session finding the main clone's atlas (commit `c63849c`). The fleet has been improving the daily surface, not the planes.

### 2.2 What an LLM agent gets today

| Door | What | Evidence |
|---|---|---|
| Always in context | `MAP.md`, imported by `<fw>/CLAUDE.local.md`; a `> **Stale:**` first line when behind | `DESIGN.md:529-552` |
| MCP server, `alwaysLoad` | 23 read-only lookups, each paged with `offset`, each starting with a `src:` line that carries `stale=` | `mcp_server.py:53-234`, `DESIGN.md:582` |
| MCP, when Core answers | `reg_read`, `reg_read_clear`, `reg_read_bank`, `live_stacks`, `core_state`, `shell`, `shell_run`, `write_back` | `mcp_server.py:247-343` |
| CLI | `embarch-atlas q <verb>`: the same functions | `DESIGN.md:668` |
| Files | cards, sections, `facts.txt`, `pins.md`, `checks.md`: "files stay the primary door" | `DESIGN.md:669` |
| Skill | `atlas-use`: MAP → card → section → page, cite everything, respect provenance | `skills/atlas-use/SKILL.md` |

By question type the lookups cover: documents (`part_card`, `doc_toc`, `doc_section`, `find_fact`, `find_text`, `register`, `applies`, `transitions`, `decode`), schematic (`pin_trace`, `net_trace`, `net_find`, `parts`, `schematic_text`, `rc_timing`), build (`config`, `dt_node`, `footprint`, `stacks`, `code`, `states`, `shell_commands`), and the cross-check (`mismatch_report`).

**No lookup answers "what is this circuit for" or "what does this module do".** That is the map's question too (§5).

### 2.3 What stops daily use

| # | Blocker | Evidence |
|---|---|---|
| a | **The atlas goes stale within days and stays stale.** The hook is opt-in; neither built atlas has it | `DESIGN.md:1351` [read]: "in field use nobody did for twelve days while the branches moved about 100 commits". No `bump/` folder in either built atlas [measured] |
| b | **Stale is whole-atlas.** A commit that touches no build input still marks every schematic and datasheet answer stale | `stale.py:1-9` [read]. The review proposed "hard stale only when the diff touches a build input" (P2-02, `review/FINDINGS.md:44`); not built [inferred from grep: no `soft` in `stale.py`] |
| c | **Agents still read PDFs, netlists and `.config` by hand** for about four in ten reads the atlas covers | §7 baseline [measured] |
| d | **A schematic that is not an Altium Smart PDF gives no netlist.** `schematic` exits and asks for a re-export | `smartpdf.py:76-82` [read]. Blocks every board whose vendor PDF has no net bookmarks, which is the second product's first risk (§6) |
| e | **Nothing measures use.** `usage.jsonl` has no time, session or atlas ID, and only `doc_section`, `find_fact`, `find_text`, `part_card` and `register` write to it | `query.py:445`, `:527`, `:537`, `:543` [read]; 1,182 rows with exactly those five tools in one built atlas [measured] |
| f | **Two MCU families.** The pin decode knows STM32-style and Nordic port names | `join.py:730` [read]; 0 hits for `esp32`, `espressif`, `riscv` in `src/` [measured] |
| g | **Skills may abort outside auto mode.** No skill declares `allowed-tools` | grep, 0 hits in `skills/*/SKILL.md` [measured]; review finding V8-01 |

### 2.4 What stops an agent trusting it

| # | Blocker | Evidence |
|---|---|---|
| a | **Second-look verdicts never reach the agent** (review cluster C11). A fact the second look found in conflict is still served under its first label, which `atlas-use` says "can be used directly" | `query.py` and `render.py` do not import `secondlook` [measured: grep]; `SKILL.md` "Respect provenance" |
| b | **The second look can confirm without comparing** (C02). `compare_one` still treats a reading with no `found` key as found | `secondlook.py:868` [read]. Whether the cache now keeps the reading is not checked |
| c | **`llm-verified` may rest on a quote alone** (C01). Partly fixed: check U now matches the unit as a token (commit "Check U: unit found as a token", 2026-11-09). The `prov`-tied-to-content hash is absent | grep `prov_hash`, `content_hash`: 0 hits [measured] |
| d | **No answer-correctness number exists.** The replay harness measures saved calls for two patterns only, and "the first run against a real project is owed" | `DESIGN.md:1385-1389` [read]. Review R10-07: "nothing measures whether an agent answers better with the atlas" |
| e | **No run on real vendor documents or a real west build in the test suite** | `review/FINDINGS.md` §6 items 1-2 [read]; `tests/fixtures/` is synthetic plus one upstream sample |
| f | **The review's ledger is stale.** 228 distinct findings at HEAD `e27cd46`; 145 commits since [measured]; no file says which are closed | `review/FINDINGS.md:3-9` |

**The built atlases do find real things** (local evidence): driver constants against register maps, SVD against the reference manual, a datasheet contradicting itself. The trust gap is in the labels, not in the yield.

---

## 3. The planes proposal, adapted to today's answers

### 3.1 Step 1 without the desk: design × hardware from the sources folder

**Variant 1′.** The design plane reads **files in the project's sources folder only**. Everything deterministic in the proposal's step 1 survives; everything live goes.

| Piece | Proposal step 1 | Variant 1′ |
|---|---|---|
| Sources | Linear issues, PR discussions, commit messages, design documents | Design documents only: PRD, architecture and design PDFs, meeting-notes files, and **design notes**: a markdown or text file the engineer drops in `sources/design/` (an issue's text pasted by hand counts) |
| Version key | `updatedAt` per issue, commit, sha256 | **sha256 for every source** |
| Mention matching | Over the desk's whole index | Over the page text `inventory` already caches. Same matcher, same whole-token rule |
| Single-member-net check | Yes | Yes, unchanged |
| `design-vs-hardware` class | Yes | Yes, unchanged |
| Synthetic fixture | A bus left unconnected | Same idea, invented: a design note names `FAN_TACH`; the netlist puts it on test point `TP9` alone |
| Claims by an LLM, on demand | Yes | Yes, over the mentioned passages of those files |
| "An LLM picks which issues belong" | Yes | **Dropped.** Every file in `sources/design/` belongs |
| Desk route, Slack connector, Slack-to-Linear draft | Yes | **Dropped** |

**What is lost, plainly:**

1. **Issues and PR threads are not read.** A decision that lives only in an issue is invisible unless someone pastes it into a file. The proposal's worked example had the bus in both a Linear issue and the design document, so step 2 of that example still catches it; a case that lives only in an issue is missed.
2. **No freshness signal for the design.** A live read knows an issue changed. A file is as current as the day it was dropped. The atlas can show each design file's date and hash; it cannot know the real design moved on.
3. **Rework sources shrink.** A rework is usually described in an issue. Its draft now needs a file as its cite.
4. **The "why" behind firmware changes stays out** until commit messages are read (Q3).
5. **Slack-only knowledge stays in Slack.**

**What is gained:** one version-key type, no network, no credentials, and every test runs on fixtures. The matcher takes `(source id, text, version key)`, so a desk source plugs in later with no rewrite [inferred].

### 3.2 Steps 2–7, re-ordered

| New order | Was | What | Why here |
|---|---|---|---|
| **0** | not in the proposal | **The trust and use floor**: honest second look, verdicts on every label, a usage log, an eval | Success is defined as "agents trust it". Every plane adds claims on top of labels that are not yet earned (§2.4 a-c). Cheapest moment to fix: before the claim count grows |
| **1′** | 1 | **Design × hardware from the sources folder** | The owner's pick, kept first among the planes. Its mention matcher is reused by the feature mapping (§5.3), so the map needs it too |
| **2** | 3 | **Check registry, plane tags, per-plane staleness, check catalogue** | Moved up. Per-plane staleness removes daily-use blocker §2.3 b. Every later unit adds a check that must declare its planes; tagging 30 checks is cheaper than tagging 45. The map needs the plane vocabulary in `graph.json` |
| **3** | 4 | **Hardware: netlist intake first, then units, revisions, reworks** | Intake gates the second product (§2.3 d). Units are the owner's bench work. Revisions before reworks, because a rework is a delta on a revision. Group membership (§5.2) is keyed on the revision |
| **4** | not in the proposal | **Circuit groups and features** | The map's backend. After 1′ (mentions) and after revisions exist; the deterministic group draft can start earlier |
| **5** | 2 | **Measured: what is left** | The step itself landed. Left: the unit in the receipt, entity measurements shown, one real-Core run. Folded into the units work and a bench day |
| **6** | 5 | **Module cards: the deterministic skeleton only** | "What each piece is for" is the map's question about code. The skeleton (objects, states, devices, callers) is free and testable. The LLM prose and range replay wait: their cost on a real repo is unmeasured [read: `notes/atlas/03-firmware.md` Open] |
| **7** | 6 | **Platform: one deterministic check** (a backport the base already carries). **External interfaces: deferred. Slack: out** | The backport check is small and the public bench firmware carries west patches to prove it on. External interfaces need a defining document; the bench boards have none that is not EmbArch's own. Slack is desk work |
| **8** | 7 | **Design moved into embarch-doc** | The full move still comes last. Its `interfaces.md` and rendered check catalogue move up into the debt track (D1), because `DESIGN.md` is the file every atlas worker reads and nearly every commit edits |

---

## 4. The plan for the stretch

**Shape.** 32 fleet units, 5 debt items, 8 bench checks. Each unit is one repo, one branch, a worker's day or two unless marked **L** (three or more; split before filing).

**The constraint that sets the pace** [measured: `git log --since=2026-11-15 -- <file>`]: 38 of the atlas's last 42 commits edit `DESIGN.md`, 10 edit `mcp_server.py`, 7 edit `query.py`. Two atlas units in flight will usually collide on one of those files. Plan for **two atlas units at a time**, the rest of each leg in other repos. D1 loosens this.

**A unit's acceptance check runs with no hardware:** `pytest -q` in `embarch-atlas`, `cargo test` elsewhere, on synthetic or public fixtures.

### 4.1 Track T: trust and use (new order 0)

| ID | Repo | Delivers | Acceptance (no hardware) | Needs | Trade-off |
|---|---|---|---|---|---|
| **U1** | atlas | **The review ledger brought to HEAD**: `review/STATUS.md`, one row per high and medium finding (122): fixed with its commit, open with `path:line`, or obsolete | The file exists; every one of the 16 high IDs has a verdict backed by a test name or a code cite; a script checks no ID is missing | — | A day of reading that ships no feature, and every later T unit is sized from it |
| **U2** | atlas | **The second look keeps its readings and never confirms without a comparison** (C02) | A reading with no comparable field gives `unresolved`; the cache entry holds the reader's values; verdicts re-derive from stored readings with no LLM call; a mutation test fails any loosened compare | U1 | Verdicts frozen without a reading re-queue once: one paid second look per built atlas |
| **U3** | atlas | **Verdicts on every label an agent reads** (C11): `2nd=confirmed\|conflict\|unresolved` on `facts.txt` lines, `find_fact`, `register`, `part_card`; a pass line with its denominator; an `atlas-use` rule that `2nd=conflict` needs the page | A fixture fact with a conflict verdict shows `2nd=conflict` in all four; the skill-text test passes | U2 | Every fact line grows by one field |
| **U4** | atlas | **The open highs of C01 that U1 finds**: the `prov` label tied to a hash of the content it checked, served as unverified on a mismatch | Editing a record after `doc check` makes its label read unverified; mutation floors cover the text path | U1 | Capped at what U1 lists; anything larger becomes its own issue |
| **U5** | atlas | **A usage log that can measure use**: every lookup and live tool appends time, a per-server-start session key, tool, door (`mcp`/`cli`), atlas ID, stale reasons, result class (`hit`/`empty`/`error`/`no-atlas`). `embarch-atlas usage report` prints numbers only | A test walks the tool list and fails for one that writes no row; the report on a synthetic log gives days used, lookups per day, stale share, empty share | — | About 150 bytes a call. The log stays write-only for answers |
| **U6** | atlas | **The replay harness counts bypasses**: patterns for by-hand PDF text extraction, by-hand reads of `netlist.json`/`bom.json`, and greps of `.config`/`zephyr.dts`; `--report use` gives, per day, atlas lookups against bypasses | Synthetic transcripts give the expected table; no project string is printed | — | Regex patterns undercount unusual shell forms; the number is a floor |
| **U7** | atlas | **`eval`: a golden question set per atlas.** A question names one lookup call, the value expected and the cite expected. Verdicts: `correct`, `wrong`, `no-answer`, `stale-answer`, and the flag **wrong under a trusted label**. Deterministic, no LLM | The synthetic project's set passes in CI; a planted wrong fact is reported as wrong under a trusted label | U3 | Lookup-level only: it does not prove an agent asks the right question (§7) |
| **U8** | atlas | **First contact**: skills declare `allowed-tools`; `init` keeps an existing `AGENTS.md` loaded; `init` installs the bump hook unless told not to, and `status` says when none is installed | Tests on a scratch repo for each | Q7 | A hook in a repo the engineer did not ask for; one flag turns it off |

### 4.2 Track P: planes (new orders 1′, 2, 6, 7)

| ID | Repo | Delivers | Acceptance (no hardware) | Needs | Trade-off |
|---|---|---|---|---|---|
| **U9** | atlas | **The check registry**: one table in code with each check's letter or class, planes read, severity, module. `embarch-atlas checks --catalogue` renders it | Every class `mismatch.py` can raise and every `doc check` letter is in the registry, or the test fails; the catalogue matches a golden file | — | Touches every check's declaration once |
| **U10** | atlas | **Per-plane staleness**: the stamp records each plane's version key; `src:` and the MAP name the plane that moved; a lookup that reads only hardware and specifications is not stale when only the firmware moved | Fixture: a commit touching one `.c` file leaves `net_trace` with no `stale=` and gives `config` one; a changed schematic PDF does the reverse | U9 | Each lookup must declare the planes it reads; a wrong declaration hides real staleness |
| **U11** | atlas | **Mentions** (1′): an entity index (nets with aliases, board-qualified refdes, MPNs, devicetree labels, Kconfig symbols, MCU pins, requirement IDs) matched as whole tokens against design documents' page text; `design/mentions.jsonl`, `prov: deterministic`; a `design <entity>` lookup | Fixture: a design PDF naming a net gives one mention with page and quoted line; `FAN_TACH_N` does not match `FAN_TACH`; near-misses are listed as `near`, never matched | — | Whole-token matching misses a bus that prose names once and the schematic splits by side. The `near` list is the data for that rule |
| **U12** | atlas | **Design notes as a kind**: markdown and text files under `sources/design/`, keyed by sha256, listed in the MAP with each file's date | A markdown note is inventoried, searched by U11 and cited as `<doc> L<line>` | U11 | A hand-pasted issue goes out of date silently; the MAP shows its date |
| **U13** | atlas | **The single-member-net check and `design-vs-hardware`**: a named net with one member or test points only is `info`; mentioned by a design source it is `check`; a mentioned entity the hardware lacks is `check`. In `checks.md`, `mismatch_report` (the no-atlas mode too) and `graph.json` problems | The `FAN_TACH` fixture is caught, citing the note's line and the netlist; a deliberate single-pin net stays `info` | U9, U11 | Noise on boards with many deliberate single-pin nets, hence `info` until mentioned |
| **U14** | atlas | **Module skeletons**: per module its files, `*_DEFINE` objects, SMF tables, devices used, shell commands, Kconfig guards, and callers and callees by module; a `module` lookup; the bump marks a changed module behind | On the `zephyr_usb_c` fixture the lookup lists the port-controller module's states and devices; editing one file marks one module behind | — | No prose: it says what a module contains, not what it is for. The LLM card is a later stretch |
| **U15** | atlas | **Platform, first check**: a backport in `patches.yml` whose `merge-commit` is an ancestor of the module's pinned revision is reported as due for deletion | A synthetic west workspace of two git repos, one patch absorbed and one not | U9 | One check does not make a plane; it proves the registry takes a new plane |
| **U16** | atlas | **A public end-to-end example**: one command builds a whole atlas from synthetic public fixtures, including the `FAN_TACH` case, and CI runs it | `embarch-atlas example build <dir>` exits 0 and writes MAP, checks and graph; CI job green | U13 | Synthetic documents only; the real public example is the bench boards (§6) |

### 4.3 Track H: hardware plane and the second product (new orders 3, 5)

| ID | Repo | Delivers | Acceptance (no hardware) | Needs | Trade-off |
|---|---|---|---|---|---|
| **U17** | atlas | **An intake report for the bench boards' documents**: run `inventory` and `schematic` on each supplied file and record which ladder rung reads it, which parts lack a datasheet, and which `cad` assumptions a real `.SchDoc` breaks | A table in the task result: per schematic, `netlist read` / `no net bookmarks` / `CAD project present`; `missing.md` ranked | The owner's documents (§6.3) | Gates U18 against U19; a day spent before any intake code |
| **U18** | atlas | **`cad` becomes an ingest source** (ladder rung 1): `schematic --cad <project>` writes `netlist.json` and `bom.json` with `method: cad` | The synthetic SchDoc project gives a netlist that `board-diff` finds equal to the PDF-built one. On a vendor's public Altium project, if U17 found one, the nine `ASSUMED` readings are each confirmed or fixed | U17 | Altium only. Useless for a vendor that publishes PDFs alone |
| **U19** | atlas | **A netlist-export reader** (decided item 9 of `notes/atlas/12-navigation.md`) for the one text format U17 shows the bench boards need | A fixture netlist in that format gives the same `netlist.json` shape, pins named, parts with MPN where the format carries one | U17 | One format. Which one is unknown until the files are on disk (Q4) |
| **U20** | core | **The call-log entry's `board` carries `hardware_id`** when the board is enrolled | Unit test on the call-log middleware; a shared fixture file the atlas reads (as `d0b5ca5` did for the live log) | — | A signed-record field is added; old entries read as "unit unknown" |
| **U21** | atlas | **Units**: `units.json` keyed by the MCU unique ID Core reports, each with its board revision, its reworks and its jumper or solder-bridge settings; `declare-unit`; the measured receipt records the unit; a measurement from a unit whose set differs from the target's is shown as "measured on different hardware" | Fixture call-log with a hardware ID gives a receipt naming the unit; a unit with another rework set gets the flag; an entry with no ID reads "unit unknown", never dropped | U20, U22 | The ID is the MCU's: a module swap makes a new unit |
| **U22** | atlas | **Board revisions** **(L)**: `[[boards]]` may declare several revisions of one label, each netlist kept apart; the target declares its revisions; the stamp records them; a title-block revision is read with `atlas.toml` overriding | Fixture with two revisions: each lookup says which revision answered; an existing atlas folder reads as one unnamed revision with no migration step | U10 | Touches every reader of `boards/<label>/`. Split into "layout and stamp" and "lookups" before filing |
| **U23** | atlas | **Rework overlays**: `boards/<label>/reworks.json`, `declare-rework` (draft, then `--confirm`), merged netlist marks each changed pin with its rework; a new revision reports each old rework as absorbed or still needed | Fixture: a cut and a wire change `net_trace`; a drafted rework is listed as proposed and not merged; revision B absorbs one of revision A's two | U22 | Five operation kinds (cut, wire, swap, fit, DNP) to get right in one unit; ship cut and wire first if it grows |
| **U24** | atlas | **Measured, the remainder**: an entity measurement is shown by `net_trace`, `pin_trace`, `parts` and `dt_node`; the write-back's tests run on the shared call-log fixture from `embarch-api`, not a hand-made fake | A measured net value appears under that net in `net_trace`; the fixture test fails if Core's shape changes | U20 | — |
| **U25** | dev-bench | **The bench firmware repo wired for an atlas**: `atlas.toml` with the targets (the PD partner on its Nucleo with each shield, the bench app on each DK), the document list with sha256, EmbArch's own bench specs linked as design notes, a golden question file | `embarch-atlas init --check` passes; `inventory` reports every listed document found or missing by name | Q5, Q6, U12 | The built atlas stays local; only config and lists are committed |

### 4.4 Track M: what the map needs (new order 4)

| ID | Repo | Delivers | Acceptance (no hardware) | Needs | Trade-off |
|---|---|---|---|---|---|
| **U26** | atlas | **Circuit groups, the deterministic draft**: per board revision, groups proposed from each anchor part with its satellites, merged across anchors that share a non-rail signal net with few members on one sheet; each group's internal nets and boundary nets; IDs stable across rebuilds; a `group` lookup by ID, refdes or net | Fixture board with an invented thermistor bridge amplifier: the op-amp, its four gain resistors and the bridge form one group; a decoupling capacitor stays with its IC; a rebuild keeps every ID | — | A heuristic. It will split or merge wrongly; U27's confirm step is what makes a group true |
| **U27** | atlas | **Groups named and confirmed**: an LLM step in a session writes each group's name and one-line purpose with cites, `llm-unverified`, frozen on the member set and the documents' keys; `declare-group` confirms, renames, merges, splits or moves a part; `groups.json` is engineer-owned like `pin_names.json` | Schema and `doc check` rules apply to the purpose text; a confirmed group survives a rebuild; a group whose members changed reads `confirmed, members changed` | U26 | LLM cost per board, once. Unmeasured until the first real board |
| **U28** | atlas | **Features**: `features.json`, engineer-owned. A draft list from design documents' requirement and heading text and from module names; each feature mapped to groups, modules, devicetree nodes and requirements by the deterministic chain (group boundary net → MCU pin → devicetree node → driver → calling module) and by U11's mentions; `declare-feature`; a `feature` lookup | Fixture: the invented feature "tank heater" maps to its group, its driver and its module, each link with its evidence; a group no feature reaches is listed `unassigned`, never guessed | U11, U26, U14 | A group can serve several features; one is marked `primary` for layout and the rest `shared` |
| **U29** | atlas | **`graph.json` schema 2, with a published JSON Schema**: `groups`, `features`, each node's `group`, each group's `serves`, the plane vocabulary, per-item provenance and confirm state, problems rolled up per group and per feature. `clusters` stays for one release | `schemas/graph.schema.json` validates the fixture graph; a golden graph; the fixture is exported for the UI's tests | U27, U28, D2 | The exact fields the map draws are the map design's call; this unit ships the data and the merge adjusts names |
| **U30** | ui | **The Atlas tab reads schema 2 and schema 1** with no visual change, and tests against the atlas's exported fixture | Headless browser test loads both fixtures; a schema-2 graph draws as today | U29, D3 | No new drawing here: the map's implementation units come from the map design |
| **U31** | atlas | **`group` and `feature` in the agent surface**: MCP tools, `atlas-use` rows ("what is this circuit for", "what would a change to this node touch"), MAP section listing features with their groups | The tool-list tests pass; the skill names both lookups | U28 | Two more always-loaded tools: about 300 tokens a session [inferred] |
| **U32** | doc | **The atlas's terms in the suite glossary**: twins, second look, freeze and thaw, worklist, the provenance classes, plane, mention, claim, group, feature, unit, rework overlay | `scripts/check-docs.py` green | Q1 | — |

### 4.5 Order by week

Six weeks; week 6 is slack and measurement. "∥" marks units in other repos that run beside the two atlas slots.

| Week | Atlas slot 1 | Atlas slot 2 | ∥ Other repos | Bench (§4.6) |
|---|---|---|---|---|
| 1 | U1, U5 | U9, U11 | D1 (doc), D3 (ui, dev-bench), U20 (core) | **B1**. The owner supplies documents (§6.3) |
| 2 | U2, U6 | U10, U12, U17 | D2 (atlas+ui), D4 (core, api), U25 (dev-bench) | — |
| 3 | U3, U7 | U13, U18 or U19, U26 | D5 | **B2**, **B3** |
| 4 | U4, U8 | U22 (two parts), U27 | — | **B4**, **B5** |
| 5 | U21, U24 | U23, U28, U14 | U30 (ui), U32 (doc) | **B6**, **B7** |
| 6 | U29, U31 | U16, U15 | map implementation units | **B8**; exit measurement (§7) |

### 4.6 Bench checks (the owner, 1–2 days a week)

Each names its board, what is checked or measured, and the unit it validates. Boards are the bench's own. None needs a new part.

| ID | Board | What is checked or measured | Validates | About |
|---|---|---|---|---|
| **B1** | Every bench board: NUCLEO-G0B1RE, nRF54L15 DK, nRF52840 DK | Read each board's hardware ID through Core (`validate`), twice, once with the firmware idle. Record the IDs as the fixture for U20 and U21. The topology docs record a G0 reading all zeros in Sleep [read: `embarch-topology/decisions/validation.md`], so the idle read is the point | U20, U21 | 1 hour |
| **B2** | NUCLEO-G0B1RE with the dual-role PD shield | One `reg_read` of an MCU register, then `write_back`, against the real Core. Check the record's receipt against `GET /call-log`: same sequence numbers, same hash, same board. Closes "verified against a fake only" | The landed write-back; U24 | 2 hours |
| **B3** | NUCLEO-G0B1RE with each PD shield | **The atlas against the board.** Take 20 rows of `pins.md` (MCU pin → net → far-end part pin). Board unpowered, measure continuity with the multimeter from the header pin to the far-end pin. Count rows that agree | U18 or U19 (intake), the join | Half a day |
| **B4** | NUCLEO-G0B1RE with the sink PD shield | **Jumpers as unit configuration.** Declare the unit with its jumper settings. Ask `net_trace` what holds the MCU's reset net with the reset jumper fitted and removed. Then fit and remove it and observe whether the shell answers. The bench docs already record that one fitted jumper holds the MCU in reset [read: `tasks/dev-bench/038-pd-bench-shell-contract.md`] | U21, U23 (fit and DNP operations) | 2 hours |
| **B5** | nRF54L15 DK | Same 20-row continuity check. Plus one golden question whose answer the bench learned the hard way: which of the DK's two virtual COM ports carries the console UART [read: `embarch-dev-bench/decisions/boards.md` decision 43]. The atlas must answer it from the schematic | Intake on a second vendor; U7's golden set | Half a day |
| **B6** | NUCLEO-G0B1RE with the dual-role PD shield | **Measured against a datasheet, end to end.** `reg_read` a register of the shield's port-protection IC over I2C, write it back, and read `mismatch_report`: the reset value agrees with the datasheet record or raises `measured-vs-datasheet` | U21, U24, the measured plane | 2 hours |
| **B7** | All three | **Golden answers only a board can settle**: 10 per board (which LED is on which pin and its polarity, which button, which header pin carries which UART). The owner marks each `eval` answer right or wrong at the board | U7, exit criterion E1 | Half a day |
| **B8** | nRF52840 DK | The 20-row check on the third board, and the bench app's atlas built under sysbuild with MCUboot: the atlas must pick the application image | Third board; the sysbuild path | Half a day |

Total: about four bench days, inside 1–2 days a week over six weeks. A client board check is kept with the local evidence.

---

## 5. What the map needs from the atlas

### 5.1 Two words that collide

The proposal's **plane** is "where a fact comes from", and its notes say outright: "Not a graph layer" [read: `notes/atlas/README.md` Vocabulary]. The owner's map stacks **planes** that are views: a schematic plane, a feature plane above it. A feature is not a source of truth with its own documents; a schematic plane is the hardware source drawn. So the two uses agree for the bottom of the map and part ways above it. Q1 asks which word each keeps.

### 5.2 Circuit groups belong to the hardware plane

| Question | Answer |
|---|---|
| What is a group | A set of parts on one board revision that implement one function together: an op-amp, its gain network and the sensor it reads. Plus its **internal nets** and its **boundary nets** (what enters and leaves) |
| Which plane | **Hardware.** Membership is a fact about the schematic. Version key: board revision and rework set |
| Where it lives | `boards/<label>/groups.json`, engineer-owned, beside `pin_names.json` and the future `reworks.json`. Not inside a per-commit atlas: a firmware commit must not disturb a confirmed group |
| What exists today | `graph.py` assigns each small part to one anchor (`of`) and runs Louvain over modules, pins, peripherals and anchors to make `clusters` [read: `DESIGN.md:762-771`]. A cluster mixes code and parts, is recomputed on every build, and is labelled after drivers, else modules, else part numbers |
| Why clusters are not groups | On the one real graph most cluster labels are pairs of part numbers, one cluster holds about a sixth of all nodes, and a "rest" bucket holds dozens [measured, local evidence]. A cluster has no provenance and nothing an engineer can confirm |
| Stable ID | The board-qualified refdes of the group's primary anchor, for example `grp:A:U12`. A part keeps its group across rebuilds unless the engineer moves it |

### 5.3 Features are a design-plane entity, and the mapping is an interaction

**A feature is what the product does** ("tank heating", "level sensing"): a statement of intent, so its home is the design plane. Its sources are the design documents in the sources folder; where none names it, the engineer declares it.

**The mapping is not a plane.** It ties a design entity to hardware entities (groups), firmware entities (modules, devicetree nodes) and specification entities (requirements). In the proposal's terms that is an **interaction record**: the join writes it, each link declares the planes it read, and it goes stale by plane.

| Link | How it is drafted | Provenance at birth |
|---|---|---|
| group → MCU pin | The group's boundary nets, through the netlist | `deterministic` |
| MCU pin → devicetree node → driver | `pins.json`, already built | `deterministic` |
| driver → modules that call it | The call graph from the ELF, already in `graph.json` | `deterministic` |
| feature → requirement | The design document's own requirement IDs and headings | `deterministic` when the ID is printed, else `llm-unverified` |
| feature → group or module by name | U11's mentions: a design passage about the feature names a net, a part or a module | `deterministic` for the mention; the claim that the passage is about this feature is `llm-unverified` |
| feature name and one-line purpose | An LLM step in a session, cited to the design passage | `llm-unverified` |

**A group with no path to any feature is `unassigned`.** It is drawn and listed as such. The tool never guesses a feature to make the map look complete.

**Shared circuits.** A regulator serves every feature. Each group carries `serves: [{feature, role}]` with one `primary` and any number of `shared`. Power, clocks and debug are ordinary features the engineer may declare; the backend ships no built-in list.

### 5.4 How an engineer confirms an LLM's draft

The pattern is the atlas's own, from `declare-pin-name` and `declare-interface`:

1. **Draft.** The session writes the group's name and purpose, or the feature link, as `llm-unverified`, with its cites.
2. **Show.** `checks.md`, the `group` and `feature` lookups and `graph.json` carry the state: `proposed`, `confirmed`, or `confirmed, members changed`.
3. **Confirm.** `declare-group --confirm <id>` or `declare-feature --confirm <id>` makes it `engineer-confirmed`. Rename, merge, split and move-a-part are the same verb with other flags.
4. **Keep.** A confirmed item is never overwritten by a rebuild. When the schematic revision changes a member, the item is flagged and kept.
5. **In the map.** The tab shows the state and, for a proposed item, the command that confirms it. Whether the tab may write the confirmation itself changes decision 52 ("decides nothing") and is Q10.

### 5.5 What `graph.json` must carry (schema 2, U29)

- `groups[]`: id, board, revision, name, purpose, members, anchors, internal nets, boundary nets with the far group or MCU pin, `serves`, provenance, confirm state, cites, worst problem status.
- `features[]`: id, name, purpose, source cite, provenance, confirm state, groups, modules, devicetree nodes, requirements, worst problem status.
- On each node: `group`. On each module node: `features`.
- `planes`: the vocabulary of source planes, and each problem's plane pair, so the map can say "design × hardware".
- A published JSON Schema, so the UI and the map design work from a contract (D2).
- `clusters` and `layout` stay for one release. Whether the backend still computes positions for the new map is the map design's call.

**For agents the same data is two lookups** (U31): `group <refdes|net>` answers "what is this circuit for and what does it touch", and `feature <name>` answers "everything I must read before changing this". One backend serves both success criteria.

---

## 6. The second product: the bench's own boards

### 6.1 Why it is the right proof

- **Its documents are public**, so the atlas's first real end-to-end example can be shown.
- **It has a daily user already.** `embarch-dev-bench` is live firmware (15 commits since 2026-11-15 [measured]) that fleet workers and the owner's sessions edit. An atlas there is used by LLM agents writing overlays and drivers from day one, which is the success criterion.
- **Its design plane is EmbArch's own docs.** `embarch-doc/embarch-dev-bench/spec.md`, `spec/pd-bench.md`, `spec/analog.md` and `decisions/*.md` are public markdown that name boards, pins and connectors. With U12 they are design notes; no export is needed.
- **Its bench history is a ready golden set.** Decisions record board facts learned by failure (which virtual COM port, which USB-C port carries the console, which jumper holds reset) [read: `embarch-dev-bench/decisions/boards.md`, `tasks/dev-bench/038`].

### 6.2 What an atlas of them needs

| Need | State | Unit |
|---|---|---|
| A netlist from a vendor schematic | **Unknown, the first risk.** `schematic` reads only Altium Smart PDFs with net bookmarks. Whether a vendor's published PDF has them cannot be known before the file is on disk | U17, then U18 or U19 |
| Targets across three build shapes | The PD partner on a Nucleo with a shield (`-DSHIELD=`), the bench app on the nRF54L15 DK under NCS sysbuild, the bench app on the nRF52840 DK with MCUboot. The review noted no real west build had been run (`review/FINDINGS.md` §6.1); a multi-image fix landed 2026-11-06 | D5, B8 |
| Shields as boards | A shield is a second board mated to the Nucleo's headers: the atlas's `declare-interface` case | U25 |
| A dev kit's on-board debugger | A second MCU on the board (the interface MCU). `[mcu] ref` already names which MCU is the target [read: commit "missing: [mcu] ref names the MCU"] | U25 |
| Jumpers and solder bridges | A dev kit's configuration is its jumpers. Modelled as a unit's fit and DNP settings | U21, U23, Q9 |
| Board versions | Each DK has a printed version; the vendor's hardware files are per version | U22 |
| Espressif | No pin decode, no fixture, a RISC-V core | Out this stretch (Q4) |

### 6.3 Documents the owner must supply

**Nothing was fetched.** Titles and numbers are from the repos where cited, otherwise from memory; the column says which. Take the board version from each board's sticker and download the matching files. A document number marked "memory" must be confirmed on the vendor's page before the file is trusted.

**NUCLEO-G0B1RE**

| # | Document | Source of the name |
|---|---|---|
| 1 | Board schematic, **MB1360** (the Nucleo-64 board the G0B1RE is built on), the revision on the sticker | memory |
| 2 | MB1360 **board design project files** (the Altium project), if ST publishes them for this revision | memory; decides U18 |
| 3 | MB1360 **bill of materials** | memory |
| 4 | **UM2324**, "STM32 Nucleo-64 boards (MB1360)" user manual | memory |
| 5 | **DS13560**, STM32G0B1xB/xC/xE datasheet | memory |
| 6 | **RM0444**, STM32G0x1 reference manual | memory |
| 7 | **ES0548**, STM32G0B1xB/xC/xE device errata | memory, least sure |
| 8 | **`STM32G0B1.svd`**, from ST's STM32G0 SVD package or a local STM32CubeIDE install | memory |
| 9 | Datasheets of the on-board regulators and protection parts on the MCU's paths | ranked by `missing.md` after U17; not nameable before the BOM is read |

**X-NUCLEO-SNK1M1 (sink shield)**

| # | Document | Source of the name |
|---|---|---|
| 10 | Shield schematic and bill of materials | memory |
| 11 | **UM2773**, getting started with the X-NUCLEO-SNK1M1 | memory |
| 12 | **TCPP01-M12** datasheet (the port-protection IC) | part number read in `embarch-doc`; datasheet number not known |

**X-NUCLEO-DRP1M1 (dual-role shield)**

| # | Document | Source of the name |
|---|---|---|
| 13 | Shield schematic and bill of materials | memory |
| 14 | **UM2891**, the shield's user manual | read: `embarch-doc/embarch-ui/open/bench.md` cites "UM2891 Fig. 9" |
| 15 | **TCPP03-M20** datasheet | part number read: `embarch-dev-bench/decisions/pd-bench.md` |

**nRF54L15 DK**

| # | Document | Source of the name |
|---|---|---|
| 16 | **"nRF54L15 DK Hardware files"** (board PCA10156: schematic PDF, bill of materials, layout, and the CAD sources if included), the version on the sticker | memory |
| 17 | **"nRF54L15, nRF54L10, nRF54L05 Datasheet"**, current version. It carries the register descriptions, so it is also the reference manual | memory |
| 18 | **nRF54L15 errata** for the IC revision on the DK | memory |
| 19 | The external flash's datasheet, **MX25R6435F** if the schematic confirms that part | memory |
| — | SVD: `nrf54l15_application.svd`, already in the workspace's `hal_nordic` | nothing to supply |

**nRF52840 DK**

| # | Document | Source of the name |
|---|---|---|
| 20 | **"nRF52840 DK Hardware files"** (board PCA10056), the version on the sticker | memory |
| 21 | **"nRF52840 Product Specification"**, current version | memory |
| 22 | **nRF52840 errata** for the IC revision on the DK | memory |
| 23 | The external flash's datasheet (same part as 19 if the schematic agrees) | memory |
| — | SVD: `nrf52840.svd`, in `hal_nordic` | nothing to supply |

**Standards, for the PD partner (optional this stretch)**

| # | Document | Source of the name |
|---|---|---|
| 24 | **USB Power Delivery Specification R3.2 V1.2** | read: atlas commit `69bf11f` checks a decode against it |
| 25 | **USB Type-C Cable and Connector Specification**, current release | memory |

**ESP32-C5-DevKitC-1 (only if Q4 keeps it):** the DevKitC-1 schematic PDF, the "ESP32-C5-WROOM-1 & WROOM-1U Datasheet", the "ESP32-C5 Series Datasheet", the "ESP32-C5 Technical Reference Manual", the SoC errata, `esp32c5.svd`, and the USB-UART bridge's datasheet as the schematic names it. All from memory.

**Design-plane sources:** none to supply. EmbArch's own bench specs and decisions (§6.1).

---

## 7. "Used daily" as a number

### 7.1 Baseline, measured today

From one private project's recorded sessions, 2026-11-04 to 2026-12-04 (method: tool calls counted in the transcripts; U6 makes this a command):

| Measure | Value |
|---|---|
| Days with any session | 24 |
| Days with at least one atlas lookup | 16 (67 %) |
| Atlas lookups (MCP and CLI) | 284, in 21 sessions |
| By-hand reads the atlas has a lookup for (PDF text extraction, `netlist.json`/`bom.json`, greps of `.config`/`zephyr.dts`) | 204 |
| **Bypass rate** = by-hand ÷ (by-hand + lookups) | **42 %** |
| Most-used lookups | `find_fact` 66, `find_text` 32, `net_trace` 21, `pin_trace` 17, `parts` 15 |
| Answer correctness | **Not measurable today** |

Limits: the patterns are regexes and miss unusual shell forms; "days with any session" includes days with no hardware question, so 67 % understates. The first private project shows the other failure: 12 lookups on 3 days, then none, with its atlas stale.

### 7.2 Exit criteria

**Headline: E1 and E2. The stretch has met "used daily and trusted" when both hold over its last two weeks.**

| ID | Criterion | Target | Baseline | Measured by |
|---|---|---|---|---|
| **E1** | **Answer correctness** on a golden set of at least 60 questions per atlas, on the bench-board atlas and one private atlas | **≥ 95 % correct, and 0 wrong under a trusted label** | none | `embarch-atlas eval` (U7); 30 of the bench-board answers confirmed at the board (B7) |
| **E2** | **Bypass rate** in repos that have an atlas | **≤ 15 %** | 42 % | `scripts/replay.py --report use` (U6), numbers only |
| **E3** | **Fresh answers**: lookups answered with no `stale=` for the planes they read | **≥ 90 %** | unknown; both built atlases are stale | `embarch-atlas usage report` (U5, U10) |
| **E4** | **Use on hardware days**: days with a session that edits a devicetree, overlay or driver file and also has at least one atlas lookup | **≥ 90 %** | 67 % of all session days | U6 |
| **E5** | **The map is fed**: on the bench-board atlas every anchor part is in a group, ≥ 80 % of groups are engineer-confirmed, every feature has at least one group or module, and the graph validates against schema 2 | all four | none | `eval` plus schema validation (U29) |

**Why this pair.** E1 is trust: it counts the one event that destroys it, a wrong answer under a label the skill says to use directly. E2 is use: an agent that trusts the atlas stops reading PDFs by hand. E2 needs no cooperation from the agent, so it cannot be gamed by calling a lookup and ignoring it.

**What E1 does not prove:** that an agent asks the right question, or reads the answer correctly. A headless agent run over the same questions would, and it is outside this stretch (Q13).

---

## 8. The debt track

Five items, ranked by how much Build they slow.

| ID | Debt | Evidence | Repo | Fix | Build work it unblocks |
|---|---|---|---|---|---|
| **D1** | **The atlas's whole contract is one 1,682-line file in the code repo that nearly every commit edits** | 38 of 42 commits since 2026-11-15 touch `DESIGN.md` [measured]; 1,292 → 1,682 lines in 19 days [read + measured]; `embarch-atlas/CLAUDE.md` tells every worker to read it first | atlas, doc | Move the query surface, CLI and on-disk layout into `embarch-doc/embarch-atlas/interfaces.md` and the dated owner decisions into `decisions.md` now; the rest moves at the stretch's end (proposal step 7) | Every atlas unit: a shorter read, and two workers stop colliding on one file. Raises the two-slot limit of §4 |
| **D2** | **The atlas has no contract with its two neighbours** | `schemas/` holds only `record.schema.json` [measured]: `graph.json` is `schema: 1` with no schema file, read by `embarch-ui/assets/atlas.js` (1,161 lines). The write-back reads Core's call-log shape "from `embarch-core`'s source" and is tested against a fake (`DESIGN.md:1137`) | atlas, ui, api | A JSON Schema for `graph.json` with a fixture both repos test; a shared call-log fixture exported by `embarch-api`, as commit `d0b5ca5` did for the live log | U24, U29, U30, every map unit |
| **D3** | **`embarch-ui` and `embarch-dev-bench` have no CI** | No `.github/workflows/` in either [measured]. The UI is where the map lands; dev-bench is the second product's firmware | ui, dev-bench | UI: `cargo test` and the headless browser tests on push. dev-bench: the `native_sim` twister run on push | U25, U30, every map unit: a worker's "green" means something |
| **D4** | **Nothing compiles Core or the API on a branch push, and the Windows build of landed code is owed again and again** | `embarch-core` and `embarch-api` have only `release.yml`, triggered by a tag [read]. The live supervisor log names "the native Windows build of Core" as an unpaid hardware debt in 11 entries, and 44 of its 105 entries carry some unpaid hardware or deploy debt [measured: grep] | core, api | A push workflow: `cargo test` on Linux and `cargo check` for the Windows target | U20, and every bench day: the owner's Core runs as a Windows service, so a compile error found at the bench costs bench time |
| **D5** | **The atlas has never built against a real west workspace in a test** | `review/FINDINGS.md` §6.1 [read]: "The tests use a fake `west`"; it estimated half a day to settle | atlas, dev-bench | One scripted `build` + `join` on the bench firmware's two workspaces (vanilla Zephyr and NCS sysbuild), no documents needed, run by a worker with no hardware | U25, B8, and the second product as a whole |

**Considered and left out:** the atlas's flat 61-module package (a move touches every import and every branch in flight; the notes already defer it), and `notes/goals/03-status.md` never checked against the repos (true, but it slows no Build unit).

---

## 9. The outcomes the owner did not pick

**A HIL test with a verdict on hardware. Against pulling it in.** The atlas work does not change the case. The one link is already built: a measured fact can come from a published Test zip and is verified on use (commit `2fdddb3`). The gap is the Test runner in Core and the API, which is none of this stretch's repos' atlas work, and the owner's bench days are reserved for the atlas. B7's board-confirmed golden answers are the nearest thing this stretch has to a verdict, and they stay inside the atlas.

**A signed verifiable report. Against, with one free observation.** The atlas already runs `embarch-api verify` each time it uses a zip-backed fact and prints "unverified" with the reason until a signed zip and a Core public key exist [read: `DESIGN.md:1109-1117`]. So the first signed Study zip, whenever the HIL work produces it, lights up atlas code that is already there. Nothing to schedule here.

**The trace on one timeline with a second stream. Against.** The atlas work does not touch it. `embarch-outpost` has one commit since 2026-11-15 [measured]. The one future link, naming a trace's functions through the atlas's code index and module skeletons (U14), needs no work now.

---

## 10. Open questions for the owner

Each is self-contained. My recommendation comes first.

| ID | Question | Recommendation | Other options |
|---|---|---|---|
| **Q1** | The planes proposal uses "plane" for a source of truth (specifications, hardware, firmware, platform, design, external interfaces, measured). Your map uses "plane" for a stacked view (schematic at the bottom, feature above). A feature is a view, not a source. Which keeps the word? | **The map keeps "plane"**, because it is the word users will see. The seven become **"source planes"** in the docs and the glossary | Keep "plane" for the seven and call the map's stack "levels"; or use "plane" for both and accept the overlap |
| **Q2** | Where does a feature live in the data model? | **A feature is an entity of the design plane; its links to circuit groups and modules are interaction records the join writes** (§5.3). No eighth plane | An eighth "features" plane with its own file and version key: simpler to explain, but it has no source documents of its own |
| **Q3** | With no desk, may the design plane read commit messages from git this stretch? Your answer said "only documents in the sources folder" | **No, not this stretch.** They arrive with module cards, which need them anyway | Yes: git needs no desk, and it restores some of the lost "why" for about one extra unit |
| **Q4** | Which bench boards get an atlas this stretch? | **NUCLEO-G0B1RE with both PD shields first, the nRF54L15 DK second, the nRF52840 DK third. The ESP32-C5 board is out**: the atlas has no Espressif pin decode and no RISC-V fixture. The PD analyser is an instrument, not a board | Add the ESP32-C5: a third MCU family, about three more units and a new SVD and manual path |
| **Q5** | What of the bench-board atlas may be committed to a public repo? Vendor PDFs are public but not ours to redistribute, and a distilled card is derived from them | **Commit the configuration, the document list with each sha256, and the golden questions. Keep PDFs and the built atlas local**, as every atlas is today | Also commit distilled cards and the netlist, after a look at each vendor's terms: a far better public example, with a licensing risk I cannot assess without reading those terms |
| **Q6** | Who builds the bench-board atlases? The output is local and git-excluded, so it is not a branch a fleet worker can land | **Your interactive session runs the three atlas skills once per board; the fleet gets only code units** | A dedicated worker whose deliverable is a report of what the build found: needs a rule the fleet protocol does not have |
| **Q7** | Should `init` install the bump hook by default? It is opt-in today, and neither built atlas has it | **Yes, with `--no-hook` to decline and a `status` line when absent** | Keep opt-in and only add the `status` line |
| **Q8** | A multimeter reading has no Core call behind it, so it cannot be a `measured` fact (those need Core's receipt). How is a hand measurement recorded? | **As an engineer-declared answer carrying the instrument and the date, shown beside the claim, never called `measured`** | A new provenance class `measured-by-hand`: clearer on the map, one more class for every agent rule to handle |
| **Q9** | Are a dev kit's jumpers and solder bridges part of a unit's configuration, modelled with the same fit and DNP operations as a rework? | **Yes.** It gives the rework overlay a real board to prove itself on without soldering (B4) | Model only true reworks; jumpers stay prose in the bench docs |
| **Q10** | How does an engineer confirm an LLM-drafted group or feature? UI decision 52 says the Atlas tab "decides nothing" and writes nothing | **A CLI verb and MCP tool this stretch; the tab shows the state and prints the command** | The tab writes the confirmation: better ergonomics for the map, and it amends decision 52 |
| **Q11** | Are the exit thresholds right: 95 % correct with zero wrong under a trusted label (E1), and a bypass rate of 15 % or less against today's 42 % (E2)? | **Yes as a first bar; revisit after the first `eval` run gives a real number** | Set E1 only after the baseline run |
| **Q12** | May the use numbers (E2, E4) also be measured on a private client repo's recorded sessions, printing numbers only? | **Yes.** The bench repo alone has too few hardware-question days to be a fair sample | Bench repo only: fully public, statistically thin |
| **Q13** | Should a headless agent run over the golden questions be added, to measure whether an agent asks and reads correctly, not only whether the lookup answers correctly? | **Not this stretch.** It needs headless sessions, a cost budget and a judge. File it for the next | Add it in week 6 as one unit if E1 passes early |
| **Q14** | U1 spends a worker-day re-checking the October review's 122 high and medium findings before any fix. Do it? | **Yes.** Without it, U2–U4 are sized from a ledger 145 commits old | Skip it and fix only what §2.4 lists; risk: paying for work already done, or missing an open high |
