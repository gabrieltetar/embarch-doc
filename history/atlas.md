# atlas: history

**Status:** active, 2026-10-29. Assembled from `changelog.d/` fragments by `scripts/build_changelog.py`; newest window first. Capped at 20 KB: over that, whole windows roll off the end, oldest first — never the newest, so a single over-cap window stays and says so — into [archive/](archive/).

## 2026-12

### Added
- - `embarch-atlas live write-back --via study|test --zip` writes a fact from a published zip, verified with `embarch-api verify` each time it is shown; atlas `DESIGN.md` "Live".

### Fixed
- Atlas live reads name the core's halt from Core's `found` field, not the removed `halted`; an answer with neither says the halt state is unknown (EMB-312).
## 2026-11

### Added
- embarch-atlas refs lists every section, Kconfig symbol and devicetree node in one read (--json); read-only, for the chat linker (EMB-404).
- Atlas lookups show a live measured value beside the datasheet claim it bears on; a disagreement is a `measured-vs-datasheet` finding in the mismatch report.
- Atlas `live write-back` / MCP `write_back` writes a live finding as a `measured` fact, its receipt read from Core's call-log entries and its image named; another build is flagged, never refused.
- Atlas live tools append a decoded line (answer plus every Core call-log entry) to the live log embarch-api writes; see [design](../embarch-atlas/design.md).
- Atlas: a module datasheet's pin records may carry a SoC `port`, which gives an unnamed pad its port and DT use in pins.md (design.md).
- embarch-atlas's Maxim template reads a single B7..B0 bit-column register map with no per-register headings as 8-bit registers; a column span vs [m:n] mismatch is reported (EMB-34).
- embarch-atlas: `doc regparse --template maxim` also reads `Name Register (0x..)` headings with one summary table carrying DEFAULT; a row or heading missing its twin is a conflict (EMB-34).
- embarch-atlas: `mcu rm-outline` reads a single-root outline's chapters and `mcu vote` parses Nordic-style register pages (synthetic fixtures only; real-datasheet run owed). See DESIGN.md.
- atlas: `board-diff` diffs an Altium project's parts and pin nets against a PDF-built atlas's netlist; a renamed net is name-only; exit 1 on a difference (EMB-88)
- Atlas: `embarch-atlas cad` reads an Altium project's SchDoc sources into parts, pin nets and variant not-fitted parts, read-only; synthetic fixtures only ([design](../embarch-atlas/design.md)).
- Atlas `derive strain-budget <file>`: section modulus, strain, deflection, bridge output, noise-limited resolution from loads and geometry, each (derived) with its formula; no atlas read (atlas/081).
- Atlas `q shell-commands` and MCP `shell_commands`: the shell commands an image has, with argument counts and help, read from its ELF; stale-flagged when the ELF changes (atlas/080).
- Atlas `q rc_timing` and MCP `rc_timing`: worst-case time for a series R and C node to cross the receiving pin's guaranteed VIH or VIL, each input cited or named assumed (atlas/079).
- Atlas `q decode` and MCP `decode`: a command-then-read part's raw reply as status bits, count and value; below-minimum counts stay negative, unclamped (atlas/078).
- embarch-atlas gains `fetch-text <url|file>`: a page or PDF as plain text, and a bot challenge or rate limit reported as blocked, never printed as content. No new dependency.
- embarch-atlas pdf pages renders pages of any PDF, scanned or not, to PNGs for the image Read tool, with tile grids, point crops and a per-page text-layer report.
- q parts <board> <ref>... and an MCP tool return MPN, value, tolerance, rating, DNP and pin nets; schematic parses tolerance and rating into bom.json (EMB-180).
- The atlas gains a nineteenth lookup, `net_find`: every net matching a name pattern across all boards with its pins (CLI `q net-find`, read-only MCP tool).
- `schematic_text` (CLI `q schematic-text`, MCP): search schematic PDF page text, each hit with board, file, page, sheet; see embarch-atlas DESIGN.md.
- Atlas schematic ingest recovers a module's rotated pad names from the PDF text layer, marked text-layer; unpairable pads go to issues.md (EMB-89).
- atlas: `[project] library` names a shared datasheet folder read beside sources; `doc prep` and `schematic` keep a sha256 copy of each file they read ([design](../embarch-atlas/design.md)).
- A session in a git worktree of an atlas-equipped repo now resolves the main clone's atlas (CLI, MCP, `atlas-use` skill); an explicit `--atlas-dir` still wins.
- scripts/replay.py in embarch-atlas replays recorded shell calls through the lookup that replaces them and prints a numbers-only before/after table; not a verb (reads private transcripts).
- `embarch-atlas schematic` now writes boards/<label>/issues.md (kind, net, sheet, page per extractor issue), prints its path, and MAP.md links it.
- `code` and `states` look up a C symbol or an SMF table in the sources a build compiled, and `code vs=` diffs it between two builds (embarch-atlas `DESIGN.md`, Query surface).
- Atlas reads a standard's applicability tables and state machines as records (checks L, E): `applies` and `transitions` lookups. See embarch-atlas DESIGN.md.
- atlas join checks the build's devicetree and Kconfig against a standard's requirements (fw_check), each failure a config-vs-standard candidate citing page and line (DESIGN.md).
- Atlas: a `standard` document kind, `doc sections` (a worklist with --add/--why and --suggest from lookups), check W on modality, and the card's section list. embarch-atlas DESIGN.md.
- Atlas: `hook install <target>` bumps the atlas after HEAD moves; a stopped or failed bump says why on the stale line and src:; `second-look queue --used`. embarch-atlas DESIGN.md.
- Atlas `config` takes several names or `*` patterns, one line each; `config` and `dt_node` take `vs=<build dir | pinned>` and list only the differences, both sides and their sources.
- Atlas: a target can state no_board = true, so an atlas is built from the schematic and datasheets before any Zephyr board exists; build-dependent outputs are named absent.
- Atlas: declare-pin-name records names for pins the schematic PDF left unnamed (pin_names.json overlay); every pin name carries its source; schematic reports the pins still unnamed.
- `part_card` (board MPN, refs and nets) and `mismatch_report` (checks needing no build; the rest under Not run) answer from netlists, BOM and coverage before the first atlas; DESIGN.md.
- Live `reg_read` of a banked register on a paged part: a `bus` `bank_select` field, and `allow_bank_select` (CLI, MCP `reg_read_bank`) selects the bank, reads, restores the previous page; DESIGN.md.
- embarch-atlas gains `declare-interface`: it records an engineer-declared board-to-board mating (rule or pin map, note) in boards/system.json, and refuses refs and rules the atlas cannot read.
- embarch-atlas register records take an optional `bank`; check G, codecheck RegMap and `live` read `REG@bank` key on (bank, addr). A register with no bank behaves as before. See DESIGN.md.
- embarch-atlas record schema gains a `variant` kind: one record per orderable part, with `mpn` and `options`; it validates, renders in facts.txt and the datasheet procedure says when to write one.
- embarch-atlas init now writes a placeholder MAP.md saying no atlas is built yet and naming /atlas-translate-docs then /atlas-build; the first join replaces it.
- The atlas renderer reads `Note N: text` footnotes beside `24.` and `(1)`: listed under the table and in the Note column of citing rows.

### Changed
- atlas design.md moved its datasheet-library and cad sections verbatim to design/library-and-cad.md, out of the size reserve.
- atlas live-log writer drops its lease-free verb list and is tested against embarch-api's shared fixture (EMB-319).
- Atlas design.md head now says what the doc is today: source of truth for its sections, repo public, research/ still raw intake.
- The datasheet procedure writes a module pad table's SoC port as each pad record's port; see embarch-atlas/design.md.
- Atlas live tools take an optional lease_token, so a session holding the bench lease can use shell and reg_read; a 409 lease refusal reads as did not run.
- The atlas-use skill and MAP.md now show that `q config` takes several symbols and `*` patterns in one call, and `--vs pinned` for differences.
- Atlas check L now verifies the applicability level sits in the record's role column by word x-positions, like check K; rows it cannot place are reported not checkable.
- Atlas check K holds a record to the side-by-side MIN/TYP/MAX group its cond names when headers carry a condition; unmatched falls back to agreement with a warning (atlas/063).
- Atlas `fw` follows the linked git worktree a session runs in (`status` names it; `build` keeps the repo basename); `EMBARCH_ATLAS_FW` overrides. See embarch-atlas DESIGN.md.
- A `pin` record can state its `package`; `bindings.json` `packages` declares the board part's, and an undeclared two-pinout pin is reported `pin-package-ambiguous`, not first-match; DESIGN.md.
- The atlas-use skill now knows the no-atlas placeholder MAP: step 1 says no atlas is built, names /atlas-translate-docs then /atlas-build, and stops; a test keeps skill and placeholder aligned.
- atlas doc check fails a record or prose cite of a page outside 1..pages, naming the unit and the page (P:).
- atlas check K reads two side-by-side MIN/TYP/MAX groups per header and a lone TYP column; a table it cannot read stays a K warning, not a disagree (atlas 046).
- atlas join now has a synthetic Nordic-project test (P0.xx/P1.xx netlist, Nordic dt.json) asserting the pin map's DT column and a non-zero pin-check count.

### Fixed
- The atlas's live-log line reads the image hash from Core's last_images, takes board in embarch-api's order and writes no line when Core is down (atlas/104).
- atlas shell_commands: Zephyr 4.4 structured help decodes to text, and section-added sets (`kernel`) list their subcommands; non-text help is empty.
- pins.md: a module pad the symbol leaves unnamed takes its port from a port-named net, else says why it has none (EMB-237).
- Net trace reads the pin names of the package a board part is fitted with, inferred from pin names or count, and says when it cannot tell (EMB-236).
- `doc regparse --template ti` reads width-prefixed binary resets (`2b10`), `[Reset = 0x11]` and `[Reset = X]`; before, a layout printing them got no reset and no conflicts (EMB-33, atlas DESIGN.md).
- embarch-atlas's USB PD PDO decode checked against USB PD R3.2 V1.2: sink EPR AVS gets max_w, SPR AVS currents are ma_9_15v/ma_15_20v, a fixed PDO above 5 V leaves the vSafe5V flags None (DESIGN.md).
- embarch-atlas `q stacks` now lists a driver's per-instance thread stacks (`<name>_stack_<N>`) and counts them in its total.
- atlas: `checks.md` lists netted pads left without a pin name (`pad-without-name`) and DT pins no pad resolves to (`dt-pin-unresolved`), so a skipped pin check no longer reads as passing.
- atlas: doc freeze no longer counts a cite of another document (other-doc p.7) as a page of the citing document; a change to that page no longer thaws the unit.
- `embarch-atlas doc freeze` counts only pages inside the document, and warns on a unit citing a page outside 1..pages instead of counting it.
- A page-one `REV. A` / `DOC NO. 001` header now gives the manifest and doc.json their rev and number, and `doc check` says "K did not run" when no table has a MIN/TYP/MAX header (atlas 049).
- A part named only on page 2 or later of another part's datasheet is now proposed, not covered: part tokens and the `exact` rung read the title and page 1 (see DESIGN.md Covered, proposed, missing).
- Atlas inventory: an "Application Report" is an appnote, and a user's guide titled as a reference manual is typed reference-manual (DESIGN.md Kinds).
- Nets that meet through the same off-sheet port are one board net in `netlist.json` (aliases kept); an unpartnered port goes to issues (DESIGN.md).
- A page cite naming another document (`other-doc p.7`, a conflict row's Sources) is checked against that document's page by `doc check` M, not this one's.
- A `missing --kind` or `--confirm reference-manual` override now also rewrites the kind in an already-prepped document's doc.json (EMB-31).
- Check S no longer flags a `×`-joined dimension cell (`1.5 × 2.0`) as packed values; `1.0 2.0` is still flagged (EMB-37).
- Check U finds a unit on the cited page as a token, not a substring, and no longer reads a CamelCase symbol like LoadReg as an inductance.
- Check M no longer reads a parenthesised step marker `(1)`, `(2)` as a number to anchor; `(5 V)` still counts.
- Atlas reads `- 0.3` as -0.3 and `1,000` / `12 000` as one number in checks N, C, M and K; `355 505` stays two columns.
- codecheck keeps a hex-addressed *_OFFSET/*_OFS register define as a register; only a decimal or expression bit offset is encoding, so its address is still compared.
- second-look reads high-impedance, hi-z and high-Z as a floating strap, open-drain as no pin state, and drops a negated state, so wording no longer freezes a false conflict.
- A named build dir (config --build, dt_node) picks its sysbuild image by the atlas's app, as atlas build does; no more error on a tree without a domains.yaml default.
- Atlas: a proposed DT-limit mapping must match the property's quantity and role, else it is listed as mapping uncertain, not compared (EMB-53).
- `second-look compare` no longer calls agreeing strap readings a conflict over wording: strap conditions compare by pin state, and the reader states only the pin state.
- `codecheck` no longer reads `*_OFFSET` / `*_OFS` defines as register addresses, so masks stop being tied to a phantom register by position.
- codecheck reads only the driver sources the build compiled plus their quoted includes, and skips `*_UA`/`*_MV`/`*_MAX_*`/`*_STEP_*` constants as register addresses (atlas 030).
- Atlas build directory is keyed on the build arguments too, so changing a target's extra_args (sysbuild or not) no longer fails in CMake on a stale cache.
- atlas `join` decodes devicetree pin use on Nordic nRF (psels, nordic,nrf-gpio), folds nrfx-only nodes out of dt-no-driver, and says when a family has no decoder: [design](../embarch-atlas/design.md)
- atlas build pins a multi-image sysbuild atlas to the application image, picked by domains.yaml default, else the app directory name.

### Decided
- Atlas transport is settled as its own MCP server (`embarch-atlas mcp`); see embarch-atlas/design.md, Transport.
- atlas: "never fetches" narrowed to the document pipeline; fetch-text stays as a standalone research verb outside it (EMB-208).
- Atlas: a session may invoke the skills that build or update an atlas (disable-model-invocation dropped, owner 2026-11-10). embarch-atlas DESIGN.md "The skills".
## 2026-10

### Added
- atlas: `missing --answer` records supplied / not-needed / generic-card answers in answers.toml; net_trace walks through answered parts, missing.md ranks open ones by walks stopped (DESIGN.md).
- `embarch-atlas live core-state` / `core_state`: DHCSR and ICSR by bit name, PC samples, PC and LR as functions and lines, named only when the flash matches the ELF; else refused.
- atlas: find_text searches a document's page text layer; each hit cites its page and section and says if it is distilled (DESIGN.md Query surface).
- Every atlas lookup's `src:` line now carries `stale=<reasons> (HEAD <sha>)` when the atlas is behind HEAD; the MAP's RM chapters follow `join`; `mcp` runs `status` at start.
- Atlas config and dt_node: a Kconfig symbol and why it has its value, a DT node with each property's source line; pinned build or a named build dir (read only).
- Atlas footprint and stacks: flash/RAM vs the DT flash, SRAM and code partition, top contributors or a diff between builds; thread stacks with their defining line.
- Atlas net_trace: any net, part pin or part on any board, its power feed walked upstream from datasheet pin `flow`, enables to their MCU port, datasheets still needed.
- Atlas: `update` bumps an atlas by its diff only; second-look verdicts keyed on the fields the look checks, so unrelated edits keep them.
- Atlas: live `live_stacks`: thread stack peaks on the board joined to stack symbol and option, after a flash-vs-ELF check.
- Atlas: live `reg_read` decodes an MCU register or peripheral read on the board; read-to-clear registers refused.
- Atlas: live `shell` and external `reg_read` over the board shell; new `bus` record (byte order, address windows).

### Changed
- Live `shell` uses the signal `[live] consoles` maps from the image's chosen shell UART; unconfirmed, it skips a console that returns no byte. See embarch-atlas DESIGN.md "The live shell".
- atlas: `reg_read` reads the RCC enable bit with the peripheral and says "clock off" instead of decoding zeros as reset values, or says the clock is unknown (DESIGN.md Live).
- Atlas: a bump's second look batches facts whose checked fields changed, and compares cond, condition and width; see DESIGN.md Caching.
- atlas: the live shell tells a silent console, a lost port and an empty success (with its retval) apart, never resends after a write, and the CLI exits non-zero on failure (DESIGN.md Live).
- atlas live: shell runs only [live] read_only commands, new shell_run and reg_read_clear carry no readOnlyHint; reg_read refuses allow_clear (embarch-atlas DESIGN.md MCP server)
- Atlas queries: find_fact shows the best 10 hits above 0.4x the top, names unmatched terms, narrows to a part the query names; register joins MSB/LSB pairs; doc_toc under= takes a title word.

### Fixed
- atlas shell: only a Core that says echo_seen false lets a silent console fall through to the next; an older Core, silent, is the answer on every console. DESIGN.md states the echo-on assumption.
- atlas reg_read: the clock-gate word no longer tips a read past its limits into refusal (reads without it, says clock unknown); only RCC *ENR registers (not SMENR/LPENR) can name the gate.
- atlas: a declared board with no netlist is a stale reason, MAP line and join log; config quotes a failed Kconfig extraction and `kconfig-extract` recovers it without a rebuild (DESIGN.md).
- atlas: every lookup takes offset (function, q --offset, MCP), so a cut answer's next= can always be followed; a test walks TOOLS (DESIGN.md Query surface).
- Atlas lookups: part_card board="all", register by CMSIS member name, undistilled sections answer with the next call, and src lines carry the PDF path. See embarch-atlas DESIGN.md.
- Atlas `reg_read` on an external part: a missing I2C shell says "build CONFIG_I2C_SHELL=y", and a clear-on-read sentence naming another register guards that one, quoting the sentence.
- Atlas: a W1C field no longer guards its register against reg_read; an SVD reset is null where resetValue or resetMask leaves bits undefined, and vote and the decode skip them.
- Atlas: save_records writes a non-object record-file line back as it was; doc check reports it as V: by file and line.
- doc check validates the schema first: a record of the wrong shape gets a V: line and stays llm-unverified instead of crashing the run.
- atlas live reg_read refuses words from a chip that is not the atlas MCU; live_stacks says console and probe are different boards, not "another build" (DESIGN.md Live).
- Atlas: find_fact also searches distilled prose (kind=prose); procedures make take-backs and silent wrong reads quirks and must-notes rule records.
- Atlas: second-look verdicts carried under the checked-field key now count as current instead of being re-queued.

### Removed
- research/06-ui-concept.md folded into embarch-ui decisions 52-54 and deleted.
## 2026-09

### Added
- First atlas UI concept: an embarch-ui tab drawing a layered stack map; owner answers held, backend needs listed (research/06).
- Landscape survey toward resuming atlas: research/ intake, 5 notes; a Zephyr build computes ~85% of config+HW binding, the join does not exist anywhere.
