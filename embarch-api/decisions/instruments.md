# embarch-api decisions: Bench instruments

**Status:** active, 2026-12-28.

Decision 97: the tools and subcommands over [embarch-core decision 104](../../embarch-core/decisions/instruments.md)'s routes, for an instrument [embarch-topology decision 49](../../embarch-topology/decisions/instruments.md) declares. Phase 2 of [embarch-host-study-proposal.md](../../embarch-host-study-proposal.md), landed as `tasks/suite/049`.

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md). Tools: [../interfaces/tools-instruments.md](../interfaces/tools-instruments.md).

### 97 — Three instrument tools, a measured preset, and an instrument reached only by a study step

**`declare_instrument`, `list_instruments`, `remove_instrument`**, each a tool and a subcommand of the same name, and three `CoreClient` methods (`declare_instrument`, `instruments`, `remove_instrument`) reading and returning topology's own wire types, so nothing is mirrored. A body-less `404` from any of them names a Core older than decision 104, as the bootload routes do.

**A preset carries the line facts the field measured; it is not a model database.** `preset: "et54"` fills an ET54-series electronic load's: 9600 baud, LF out (the load ignores CR alone), CR LF back, 200 ms between commands, `Rexecu success` / `Rexecu err`. Every explicit field overrides it, and Core stores the explicit values, so a preset never has to be resolved again. Without one, `baud` is required and the terminators default to LF and CR LF. Terminators are named `lf`, `cr` or `crlf` on both surfaces: a JSON or shell string carrying a literal `\n` would otherwise reach an instrument as two characters. A second preset is added when a second instrument has been measured, not before.

**`safe_off` is carried by `declare_instrument` and `declare_signal`, and a re-declare keeps the stored one (amended 2026-11-24, EMB-334, `tasks/api/187`).** Topology decision 49 gave `Instrument.safe_off: Vec<String>` and `SignalLink.safe_off: Option<String>`; the tools take `safe_off` (a list of commands, one per line; a single line) and pass it through as the topology type holds it. A declaration without one is listed, not refused. Core's `PUT /instruments` and `POST /signals` replace by name, so a call that sent nothing would silently drop a line declared by another path. **The rule: omitted keeps the stored value, an explicit empty list (instrument) or empty string (signal) clears it.** The tool reads the stored row first (`GET /instruments`, `GET /signals`) and copies its `safe_off` over; a read that fails stops the declare rather than dropping the line. The subcommands take `--safe-off` (repeatable on `declare-instrument`) and `--clear-safe-off` (instrument), or `--safe-off ""` (signal). A given `safe_off` skips the read. The `et54` preset carries none: its off command is not on disk (`tasks/api/188`).

**There is no `instrument_exchange` tool, subcommand or `CoreClient` method (amended 2026-11-23, EMB-257).** The first cut had one, an error when a query got no whole line or a set was `refused` or `unacknowledged`. Core now refuses the route to every caller, `409`, naming a host study's `Instrument` step as the way in (embarch-core decision 104, `tasks/core/142`), so the tool could only fail. `run_host_study`'s description says an instrument is reached by that step; the step's own result carries the reply and ack.

### 138 — `declare_instrument` carries metrology and calibration, and a re-declare keeps what is stored

**Core takes an instrument's metrology and calibration** (`suite/063`, [embarch-topology decision 51](../../embarch-topology/decisions/instruments.md)); until now this crate sent `metrology: []` and no calibration, so nothing could declare the `U`, resolution and range a Test's limit needs. Both surfaces take them in topology's own shape, sent as given. The tool: `metrology` (a list of `{quantity, unit, resolution, U, k, basis, range: {min, max}}`, `basis` one of `datasheet`, `certificate`, `declared`), `calibration` (`{serial, certificate_ref, due, certificate?}`) and `clear_calibration`. The subcommand: `--metrology '<json>'` (repeatable), `--calibration '<json>'`, `--clear-metrology`, `--clear-calibration`; the JSON is the tool's, so the two cannot drift. `certificate` is a path: the file is read here and only its SHA-256 (lower-case hex) is sent; the file stays with the person.

**Refused before Core is called**, by topology's own `Instrument::check`, which names the field: a `due` that is not a real `yyyy-mm-dd` date, a negative or non-finite `U` or resolution, `k` not above zero, a range whose `min` is not below its `max`, an unknown `basis`, an unreadable certificate file. This crate adds no second validator.

**Omitted keeps the stored value, as `safe_off` does (decision 97):** `PUT /instruments` replaces by name, so a re-declare that sent no metrology would erase what another path declared. The declaration reads `GET /instruments` unless all three of `safe_off`, `metrology` and `calibration` are given; `metrology: []` / `--clear-metrology` and `clear_calibration` / `--clear-calibration` drop them.

**The tool's text says what each value decides:** `U` and resolution decide whether a limit can be judged at all, a calibration past its due date makes a verdict inconclusive, and on a Core that is not attested a value the agent declares reads "declared by the agent" (the text tells the agent to declare only what a datasheet or certificate gives). The client crate re-exports `Metrology`, `MetrologyBasis`, `MeasuringRange` and `Calibration`: additive.

**Not verified:** against a mock Core and in unit tests only; no Core with decision 51 has been given a declaration from here, and what Core stamps on a measurement was not read back.

**Not verified:** run only against a mock Core and in unit tests; no Core with decision 104 is deployed and no instrument has been declared.

### 165 — Five analyzer tools, each with its own subcommand, over Core's PD analyzer routes

**`analyzer_version`, `analyzer_read`, `analyzer_capture_start`, `analyzer_capture_read`, `analyzer_capture_stop`**, and the CLI's `analyzer-version`, `analyzer-read`, `analyzer-capture-start`, `analyzer-capture-read` and `analyzer-capture-stop <name>`, over [embarch-core decision 172](../../embarch-core/decisions/usbpd-analyzer.md)'s routes (2026-12-27). A capture's rows come back as Core sends them (JSON objects); `csv` (CLI `--csv`) turns the scope rows into one `i,t_us,rx_ms,vbus_mv,ibus_ma,cc1_mv,cc2_mv` text and asks Core for scope rows only, because a second of scope is 1,000 rows and an agent pays for every brace. The CLI prints one JSON line per row on stdout and the capture's summary on stderr, `--json` the whole answer. `declare_instrument` and `declare-instrument` take `protocol` (`scpi`, the default, or `usbpd-analyzer`): an analyzer needs no baud and refuses a preset, whose facts are a serial line's.

**One subcommand per tool, by the same name**, as [tools.md](../interfaces/tools.md)'s one-table premise and its parity test (`tests/tool_subcommand_parity.rs`) ask of every tool; an `analyzer` group with five actions was tried first and is not a documented asymmetry. The tools sit in their own router (`tools/analyzer.rs`) merged into the server's, so `tools.rs` changes by a few lines, and the parity test reads that file beside `tools.rs`. The read tools keep no state: the caller passes `next_offset` back as `after`, as `capture_read` does.

**Checked on the bench through the CLI only** (2026-12-27), run on the Windows host because a dev Core on a new executable is not reachable from WSL through the host firewall; the MCP tools were not driven live.

### 167 — Seven scope tools and subcommands; a usbtmc declaration; the files are written where the API runs

**`scope_identify`, `scope_measure`, `scope_arm`, `scope_wait`, `scope_waveform`, `scope_screenshot`, `scope_query`**, each a tool and a kebab-case subcommand, over [embarch-core decision 175](../../embarch-core/decisions/scope.md)'s one route through one `CoreClient::scope_call(name, action, body, waits_ms)`. The client's request timeout is the action's own wait plus 30 s, so a 300 s `wait` is not cut short by `status_timeout_secs`. A body-less `404` names a Core older than decision 175.

**`scope_waveform` and `scope_screenshot` write a file on the machine the API runs on** (`out`; a screenshot's extension becomes `.png`) and answer the path with the preambles or the byte count, never the samples: a screen's CSV in a tool result would spend a session's context on numbers it reads better from a file. The CLI's `scope-arm` takes `--chan CHANNEL:VOLTS_PER_DIV[:OFFSET_V]` repeated, as the script it replaces did.

**`armed: false` and `triggered: false` are failures on both surfaces**, though Core answers them `200`: the caller asked for a trigger, and an exit code or a tool error is where a script and an agent look for whether it came.

**`declare_instrument` takes `usbtmc` in the `protocol` parameter decision 165 added.** A protocol that is not `scpi` refuses `baud`, `write_terminator` and `read_terminator` before Core is called, as it already refused a preset, and a re-declare that changes protocol does not carry the stored `safe_off` over.

### 168 — `scope_run`, `scope_stop`, and `scope_arm`'s slope and pulse triggers and channel attenuation, passed through for Core to check

**Two tools and subcommands, `scope_run` and `scope_stop`, and `scope_arm`'s new options** over [embarch-core decisions 176 to 178](../../embarch-core/decisions/scope-setup.md): flat tool parameters (`trigger_type`, `when`, `lower_s`, `upper_s`, `level_a_v`, `level_b_v`, `holdoff_s`, `noise_reject`, `trigger_coupling`), each channel's `attenuation`, `coupling` and `bw_limit`, and `slope` and `level_v` optional, so a decision 167 call still works. The CLI's `--chan` grows `,attenuation=10,coupling=dc,bw_limit=20M` after `CHANNEL[:VOLTS_PER_DIV[:OFFSET_V]]`. Names are lowercased and the ranges left to Core, so one place holds them. No `polarity`: the scope has no SCPI command for a slope or pulse trigger's (embarch-core decision 176). An edge body carries no `type`, so a Core older than decision 176 still parses it. `running: false` and `stopped: false` are failures, as `armed: false` is; `triggered: true` says the trigger already fired. `scope_identify` prints each channel's attenuation and scale.
