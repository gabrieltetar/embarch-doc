# api: history

**Status:** active, 2026-09-02. Assembled from `changelog.d/` fragments by `scripts/build_changelog.py`; newest window first. Capped at 20 KB: over that, whole windows roll off the end, oldest first — never the newest, so a single over-cap window stays and says so — into [archive/](archive/).

## 2026-12

### Added
- `embarch-api discard-study` and the `discard_study` tool delete a finished study's captures; `--as-person discard-study` is the person's act for a run Core refuses the agent (decision 159).
- Test-run `verify` checks a resumed pair's earlier runs, and publish shows Core's refusal for a pair's earlier run without a restore.
- Core client gains discard_study and study_log (the person's surface until EMB-605); decision 157.
- person mirror fills the person's embarch/ from Core's definitions, results, call log and the agent's outbox ([decision 155](../embarch-api/decisions/person-mirror-command.md)).
- Added `embarch-api person statement [--container yes|no]`: the person states or clears where the agent runs, from a terminal ([tools-person](../embarch-api/interfaces/tools-person.md)).
- embarch-api decision 153: in the agent container the client finds Core, its token and fingerprint from mounts, flashes bytes, refuses a person scope ([decisions](../embarch-api/decisions.md)).

### Changed
- dev-bench-link and dev_bench_link clear a declared link serial or interface (--clear-serial, --clear-interface; EMB-641).
- export-audio reads an EAH2 or EAH1 start header, and refuses an EAH2 one whose samples per block differ from the study's layout, naming both (study-designer decision 114).
- flash and build-and-flash (CLI, MCP) on an nRF54L add next_step "reset" and say the target is left halted; other chips unchanged (decision 164).
- open.md: PATH-preflight item removed (doctor check 7 answers it); serial_log item cites capture tools; dead compact-task pointer replaced.
- Open: embarch-api/open.md's bench-verification bullet now covers every item, test-plan and Test-run tools included.
- Compacted embarch-api/open.md out of reserve (3,976 to 3,873 B); every open item and decision reference kept.
- Open list: a Test run's step targets are recorded by Core since 155; only older rows and a real Core's row remain open (api 149).
- The pinned HIL guide copy in embarch-api takes the linkless container sentence from suite/hil-guide.md (api/247).
- The pinned `guide hil` text takes the suite guide's container sentence; its agent-guide link is relative and does not resolve in a printout (decision 108).
- Compacted the study tools and subcommands interface: two restated validation and tap-note clauses dropped, nothing behavioural changed.
- verify recomputes the container attestation label and attestation.statement; the report's first page and appendix print the statement (api decision 162).
- flash-dev-bench flashes each image of a sysbuild build in domains.yaml's flash_order (MCUboot, then the signed app); see embarch-api decision 161.
- `build-dev-bench` and `build_dev_bench` build each board into `build/<board>/`, so changing `[dev_bench] board` needs no hand step: [decision 160](../embarch-api/decisions/dev-bench.md).
- One implementation: report_pdf re-exports the shared crate's plot_ticks and drops its own copy; the Typst-equality test runs against it (decision 110).
- A swept Test run is restored from the earlier zip through Core's restore route and republished as revision 2 (embarch-api decision 156).
- `verify` reads the repo's `embarch/core-fingerprint` (attested only in a container); `status` names the container statement (decision 154).

### Fixed
- Relative --firmware-path on flash and flash-dev-bench (CLI and MCP) is resolved against the caller's working directory before Core is called.
- - `bundle` reads a Partition Manager build's MCUboot and application ranges from `partitions.yml`, falling back to `zephyr.dts`.
- A build variant added to embarch.toml during an MCP session builds without a restart; an unknown-variant refusal names the config file it read ([config](../embarch-api/interfaces/config.md)).

### Removed
- `mem_read` drops `halted`; its text line reads Core's `found`, and an answer without it says so ([decision 83](../embarch-api/decisions/failure-reporting.md)).

### Decided
- Decision 162 now states Core writes no observed.statement into a Test run's record (core decision 170), so verify takes the absent-key path.
## 2026-11

### Added
- `embarch-api person call-log-quota <size>` raises the call log's quota with the person's token after a typed `yes`; `call-log` now prints `size_bytes` and `quota_bytes` (api decision 141).
- A new MCP tool and CLI verb, resume_test / resume-test, prepare a new Test run of an interrupted run's pending tests through Core's resume route; the go stays the engineer's (decision 148).
- A Test report prints each limit's decision rule, `w` and `U`, and `verify` rebuilds those fields from `run.json` (decision 147).
- `verify` checks a Test run's zip: every verdict recomputed through the shared crate, report-data rebuilt, both exports regenerated (decision 146).
- embarch-api: a Test run's zip carries a JUnit XML and an OCP T&V JSON Lines export mapped from its verdicts; a skip for a gap is `<error type="not_verified">` (decision 145).
- `publish` takes a Test run id: one zip over every study run's files and a PDF by requirement; the exports, verify and a resumed pair wait (decision 144).
- embarch-api person (confirm, go, answer, unit, name) acts for the engineer from a terminal with the person's token after a typed yes; no MCP tool (embarch-api decision 141).
- Client StatusResponse carries Core's mode and keyid (api decision 139).
- api: declare_instrument carries an instrument's metrology and calibration (a certificate file sent as its SHA-256); a re-declare keeps what is stored (decision 138)
- The client's PendingPrompt and answer carry a Test run prompt's kind, observation, switched_on and answer value; see [decision 137](../embarch-api/decisions/client-crate-types.md).
- api: CoreClient::test_run_go carries the person's go for the UI; the go ban narrows to the agent's MCP and CLI sources (decision 135).
- api: run_test prepares a Test run and never starts it; test_status reads it; answer_prompt explains a 403. See embarch-api/decisions/test-run.md
- The core client has pending_confirmations, confirmation_card and confirm for Core's confirmation routes, for the UI's card; no MCP tool or CLI subcommand.
- embarch-api adds cancel_study and cancel-study, which stop a running host or device study through Core's cancel route (EMB-487).
- `test_propose` and `test_plan` (and CLI twins) send a test, capability or hook to Core to confirm and keep plans and custom suites under `embarch/tests/` (decision 134).
- embarch-api person_writer is the confined writer for the person's embarch/ folder: fixed kinds and names, no link followed, atomic ([decision 132](../embarch-api/decisions/person-mirror.md)).
- embarch-api list-studies lists Core's retained studies newest first with each tap's encoding and a flat encoding_kind (EMB-405).
- A shared fixture, `embarch-api/tests/fixtures/live-log/`, pins the five rules both live-log writers follow; a Rust test runs every case ([live-log](../embarch-api/interfaces/live-log.md)).
- `declare_instrument` and `declare_signal` (and their verbs) take `safe_off`; a re-declare that omits it keeps the stored one. [decision 97](../embarch-api/decisions/instruments.md)
- Each call that reaches a lease-gated route appends a line to the firmware repo's embarch/live/ log, citing Core's call-log entry; call_log reads entries back (EMB-255).
- `study_measurements` tool and `study-measurements` subcommand read a finished run's measurements.json before publish, naming Core's four refusals; see embarch-api/interfaces/studies.md.
- `embarch-api core-key` prints Core's public key and fingerprint after checking its signature over a fresh nonce; the HIL guide's Study step 6 uses it (EMB-247).
- verify checks 4, 6 and 9: the PDF's numbers, report-data recomputed, report.typ's syntax tree; publish refuses by the same whitelist.
- `embarch-api verify <zip> --public-key <hex>` checks a published Study zip offline: signatures, manifest, measurements, labels, exports, run log (decisions 118 to 121).
- publish lists every number in the prose and report.typ, names each prose block's author, and writes -r2 from the earlier zip ([decisions](../embarch-api/decisions/publish-revisions.md) 115-117).
- `publish <run id>` (tool and subcommand) writes a finished Study run as one zip: PDF, Core's signed files, both exports, sources. [interfaces](../embarch-api/interfaces/publish.md)
- `run_study` sends Core the project checkout's commit, dirty state and `west` version as build claims, none without a git checkout; [decision 111](../embarch-api/decisions/build-claims.md).
- embarch-api renders a report's `report.typ` to PDF offline, Typst built in, lilaq embedded, root confined to the staged files ([decision 110](../embarch-api/decisions/report-pdf.md)).
- embarch-core-client resolves the agent or the person token by scope; MCP and CLI send only the agent token ([decisions](../embarch-api/decisions/client-crate.md) 109).
- Serve the HIL guide: embarch-api guide hil [live|study|test] prints the text embedded in the binary; an embarch-hil skill points at it (decision 108).
- api: `bundle` verb and MCP tool package a build as a hex, README of flash commands and zip for a bench engineer; see interfaces/tools-bundle.md.
- build --each <base>..<tip> builds every commit in every variant from its own module sources, with --same-tree-as ([decisions](../embarch-api/decisions.md) 104).
- build answers with a verdict (warnings, first error, FLASH/RAM, log_path) and builds named variants in their own directories ([decisions](../embarch-api/decisions.md) 102, 103).

### Changed
- Split decisions 137, 139 and 150 out of embarch-api's client-crate.md into client-crate-types.md, verbatim; client-crate.md is out of the size reserve ([decisions](../embarch-api/decisions.md)).
- Decision 49's hello drift test now holds the client's hello type to Core's `HelloAckInfo`; hardware-selection no longer calls the two unchecked.
- `verify` reads a Test run report's attestation by its signed record's `observed.release`, as for a Study, and its appendix prints Core mode and Release (decision 124).
- embarch-core-client takes LoadAnswer and LEASE_GATED from embarch-core-wire; StudyEvent and the hello stay lenient, drift-tested against it (decision 49).
- `verify` check 6 reads a report's attestation by the signed record's `release` key: Core mode and release instead of `core_attested` ([decision 124](../embarch-api/decisions/verify-report.md)).
- Finding embarch.toml is one function in embarch-core-client (explicit path, EMBARCH_API_CONFIG, walk up); the API uses it. See api decision 152.
- Core-client token discovery takes the machine data directory from embarch-topology; an unset ProgramData now errors by name instead of falling back to C:\ProgramData.
- embarch-core-client's /status exposes host_type_schema_version, read from either key (api decision 150).
- Compacted api spec.md: publish appendix and verify check list moved verbatim to their interface files.
- `verify` judges a refused Exchange step under the `target` Core recorded on its row; a row without one is still read both ways (decision 149).
- The client's `PromptPending` event carries a Test run prompt's kind as `prompt_kind`, read without polling the study (137); `embarch-ui`'s test literal names `prompt_kind: None`.
- `test_show`, `test_pending` and `test_add` read Core's run log and replace `ledger_*`; `run_study` no longer takes `test` (decision 142).
- verify check 2 now recomputes Exchange step outcomes and step-time numbers from the recorded replies and fails naming the step or measurement.
- embarch-api test-propose fills and checks a test's study hash with the crate's `study_hash`, not the study file's bytes ([decision 136](../embarch-api/decisions/test-plans.md)).
- Core's no-measurements refusal is read by its 422 status or `code`, never its wording; the tool no longer says a host study has none ([studies](../embarch-api/interfaces/studies.md)).
- embarch-api: test_propose and test_plan write the repo's test files through the person writer, which refuses links and hard-linked targets (decision 132).
- The client sends Core's token only after a verified challenge, picked by the core-fingerprint beside the token file; `status` shows the mode (api decision 133).
- Compacted embarch-api open.md out of reserve by moving two debts verbatim into open/ files.
- api: the HIL guide's Words entry for Study now names the glossary row as its definition (EMB-317).
- The embedded HIL guide sends the DUT census to `dev-bench.log`: `fail_reason` is capped and names only advertisers that sent a name (EMB-402).
- The embarch-api README no longer counts tools or endpoints and its getting-started follows the user guide (embarch init).
- The live log's contract now states the file name's zone, `sent`'s form per writer, `core_calls` on a failed call and a writer's added fields (`outcome`).
- Check 6 recomputes report-data.json's observed.call_log (head, range, count) from the signed record, and the appendix prints it; a zip from a Core before core/148 fails check 6.
- `verify` check 8 now recomputes a zip's call-log segment against the signed record's range; no segment still reads "no call log".
- A lease Core released after 30 idle minutes now drops this process's token and refuses the next hardware call until `lease_take`; see [lease tools](../embarch-api/interfaces/tools-lease.md).
- Split the verify section of interfaces/publish.md into interfaces/verify.md, verbatim; publish.md leaves reserve (tasks/api/173).
- `publish` republishes a swept run by handing Core the earlier zip's own files back; with no earlier zip it refuses naming the file ([decision 126](../embarch-api/decisions/publish-revisions.md))
- Split embarch-api client-crate.md (decisions 55, 66) and config.md (zephyr-west selection) into topic files, verbatim; both out of reserve.
- Split embarch-api `spec/implementation.md` §4 (deployment and topology) verbatim into `spec/deployment.md`, clearing its size reserve.
- Release workflow signs every archive with cosign (keyless, `.sigstore.json` bundle beside each); see embarch-api/spec/implementation.md §8.
- A server running in a git worktree of the clone source_path is in builds that worktree, in a build dir of its own, or refuses naming both trees; decision 106.
- - embarch-api/open.md split: bench and toolchain verification debts moved verbatim to open/bench-verification.md (api/150).
- `dev_bench_hello` and `dev-bench-hello --json` carry `dev_bench_version`; `run_study` refuses a pinned bench version Core did not report (105).
- Windows tree kill on a timed-out build verified on Windows; decision 75 drops its unix-only qualifier ([decisions/build.md](../embarch-api/decisions/build.md)).

### Fixed
- A swept run's republish no longer PUTs `call-log-segment.jsonl` to Core's restore route, which refused it with 422 (EMB-288).
- Verdict memory is the first linker table, the application's on sysbuild, not MCUboot's; decision 128.
- Zephyr-west scan takes a board's CPU clusters from its SoC's soc.yml when board.yml names none ([decision 127](../embarch-api/decisions/zephyr-scan.md)).
- The bundle README's recover line now states only what core decision 32 measured and no longer says decision 36 maps it to the range erase.
- Bundle README now gives Core's range-erase nrfutil command, not ERASE_ALL, and says it is unconfirmed on a board.
- embarch-api tests name their scratch directories from a process-wide counter (support::unique_dir), not the nanosecond clock; two tests no longer share one.
- embarch-api tests: the binary-spawning tests strip `EMBARCH_REQUIRE_LEASE`, so `cargo test --manifest-path` from the suite root no longer fails 20 tests.
- lease_client tests no longer flake: two tests in one clock tick shared a scratch dir; a counter names it now (api task 151).

### Removed
- Removed the `instrument_exchange` tool and `instrument-exchange` subcommand; Core refuses that route, so an instrument is reached by a host study's `Instrument` step (EMB-257).

### Decided
- The desk's config dir, data dir, token path, port and base URL are one module in embarch-core-client; session_desk.rs uses it (151).
- embarch-api: an identity tool refused 403 on an attested Core names its `--as-person` command and the Topology tab ([143](../embarch-api/decisions/identity-acts.md)).
- Found and pinned in a test: an api build runs the config's source_path, not the session's worktree, so a worktree session builds the main clone; a known defect, bug EMB-181, not fixed here. See [spec](../embarch-api/spec.md).
