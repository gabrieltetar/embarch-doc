# study-designer: history

**Status:** active, 2026-09-02. Assembled from `changelog.d/` fragments by `scripts/build_changelog.py`; newest window first. Capped at 20 KB: over that, whole windows roll off the end, oldest first — never the newest, so a single over-cap window stays and says so — into [archive/](archive/).

## 2026-12

### Added
- embarch-study-designer gains `plot_ticks` (`pdf-text`), ported from embarch-api: one tick algorithm for the plot helper and `verify` ([hil-pdf.md](../embarch-study-designer/interfaces/hil-pdf.md)).

### Changed
- The analog start header gains samples_per_block under the magic EAH2 (77 bytes); EAH1 still decodes, and start_header_len reads the length from the magic (decision 114).
- Study-designer's open.md now cites the dev-bench decisions recording the bench radio and the provisional PPK2 pick.
- Compacted study-designer hil-pdf.md out of reserve (11,190 to 10,964 B); the footer rule is marked built in embarch-api.
- study-designer spec.md compacted out of reserve: the retired FFI note and a history clause dropped, the HIL index tightened; every built half keeps its feature and link.
- Study-designer CI now runs the tests behind hil-test, hil-image, verdicts and pdf-text, and fails on a feature with no test cell.
- Study-designer open list: the divergence bullet now cites embarch-ui decision 68 and asks only for a real-repo sighting.
- study-designer README's module table now lists all 37 modules in src/, with feature gates and decisions.

### Fixed
- The shared plot_ticks refuses a range whose tick texts would overflow u64 (OutOfRange) instead of panicking or wrapping; see hil-pdf.md.
- Study-designer seals decision 17 and versioning decision 12 now say the FFI surface was retired 2026-11-10.
## 2026-11

### Added
- Added `hil_test::study_hash`, the one hash of a premade study over its canonical JSON; `check_test` is unchanged and refuses a mismatch only from study-designer/100: decision 113.
- study-designer: `judge_run`, `judge_test`, `skip` turn a test's records into its verdict, one function for Core and `verify` (decision 112).
- study-designer: `hil_expand::expand` turns a test selection into the resolved `run.json` plus a selection record, behind `hil-test` ([decision 111](../embarch-study-designer/decisions/hil-tests.md)).
- The shared crate's `hil_check::check_test` refuses a HIL test at definition and returns every refusal; `energises` is public (decision 110, EMB-354).
- HIL test, suite manifest and plan types, a canonical (RFC 8785) definition hash and a derived-test diff, behind `hil-test` ([hil-tests](../embarch-study-designer/interfaces/hil-tests.md)).
- A host step may read one number from its reply (`parse`, `parse_step_number`), and a prompt says its kind (`setup`, `action`, `observation`, `clearance`); decision 108, host v25.
- A study's GattNotify tap no step subscribes to is refused by Study::validate_stream_subscriptions (UnsubscribedTapError), opt-in; see decision 55.
- HIL image segments, identity (SHA-256 of their canonical JSON) and bench-firmware.json shape, host-only feature `hil-image`: [hil-image.md](../embarch-study-designer/interfaces/hil-image.md).
- study-designer: `pdf-text` feature, a PDF text extractor and the number grammar for verify's check 4 ([hil-pdf.md](../embarch-study-designer/interfaces/hil-pdf.md))
- A study declares the measurements Core is to compute when it ends (`Study.measurements`), refused at validation when Core could not; host schema 22: deploy Core, embarch-api and embarch-ui together.
- embarch-study-designer decisions 95-98: HIL verdict rules (verdicts, guard band, width check, roll-up) behind feature `verdicts`; new reason `observation_unanswered`.
- study-designer: built-in HIL reducers (count, rate, min, max, mean, percentile, interval, value at a marker), versioned by behaviour, feature `reducers`; decisions 92-94.

### Changed
- `hil_check::check_test` refuses a host study that does not hash to the test's `study.hash` (`Rule::StudyHashMismatch`, study-designer decision 113).
- Split a Study's export and check out of hil-run.md into hil-study-export.md, verbatim; hil-run.md leaves reserve.
- study-designer: the image-segment reader checks a segment's end address; one past u64::MAX is an ImageError, not a panic (EMB-399).
- study-designer: hil-pdf footer band 8 to 16 mm, measured on one Typst 0.15.1 A4 page (embarch-api 123)
- Split study-designer decision 41 (vendor GATT identities) out of decisions/gatt.md into decisions/vendor-identities.md; trimmed two types.md paragraphs.
- study-designer: a one-shot monitor step inside an open monitor window is refused by build_study and Study::validate_monitor_windows (decision 89)

### Fixed
- The image-segment reader errors, not panics, on an ELF whose offsets overflow; the bench-firmware JSON types refuse unknown keys ([hil-image](../embarch-study-designer/interfaces/hil-image.md)).
- study-designer: `GattTranscriptEntry::att_status` doc comment names its per-kind meanings (ATT error, properties byte, HCI disconnect reason) instead of calling it always an ATT error code.

### Removed
- The `ffi` feature, `src/ffi.rs` and its CI cell are gone: dev-bench firmware links no Rust; decisions 7, 23, 64.

### Decided
- HIL file shapes fixed in one doc group: verdicts, measurements.json, run.json, Study export, PDF number grammar. [hil-shapes](../embarch-study-designer/interfaces/hil-shapes.md)
- Decision 74's open HTTP question is closed by embarch-core decision 108: the route renames to `dev_bench_version`, the wire does not.
## 2026-10

### Added
- study-designer: protocol_divergence() says per protocol a saved study carries whether the .eap still resolves it unchanged, changed or gone (decision 87).
- Host studies can `Repeat` steps (count or values, `{value}`) and declare `LineCount` views over a tap; counts are shown, never compared (decision 86).
- Study-designer gained the host-run study types (HostStudy with teardown, Exchange/Prompt/Instrument/Wait); JSON only, not yet accepted by Core (decision 80).

### Changed
- Study-designer decision 81 no longer claims a "0 of 0" print; the crate prints nothing, consumers say "no records found".
- `HOST_TYPE_SCHEMA_VERSION` is 20: Core now accepts a `HostStudy`, so an `embarch-api` built at 20 refuses a Core still at 19. Deploy Core first.

### Fixed
- Eap divergence reports a pure reordering under the part that moved (source, frame, session variable, state), not under state; see decision 87.
- The GATT extractor strips C comments first: a commented-out service or `#define` no longer counts as live or ambiguous ([decision 85](../embarch-study-designer/decisions/gatt-extract-scan.md)).
- The .eap parser now refuses an out-of-range on_timeout/retry, a float write width and a repeat naming no struct, with the line (study-designer decision 84).
- The `alloc`-only test cell compiles again: host_study's tests import `alloc::vec`, so CI's `cargo test --features alloc` step is green.
- A Notify or Indicate row now carries its row timeout as the wait budget, and a 0 budget is refused (decision 83); it used to time out at once.
- `OutpostManifest` now reads the schema-2 `devices` and `functions` tables, so GPIO trace rows are named in Core's CSV as in the reference decoder (study-designer decision 82).
- Sample CSV rows blank a step name with a comma, quote or line break; build_study refuses one; an empty record-check magic is refused and zero records is never all_verified.

## 2026-09

### Added
- A firmware repo's `embarch/protocols/*.eap` files are scanned, resolved and written through `eap_repo`, and a `RunProtocol` row names one; `build_study` derives what a study carries from its rows.
- A study can declare the DUT firmware it builds for itself and the outpost trace mode it needs (decision 77).
- Three advisory dev-bench capacities, plus `protocols_wire_len` to measure the one that mirrors no crate constant.
- study-designer: interfaces/types.md now states Uuid's raw-array Serialize form and where hyphenated text is produced/consumed.
- `BleAddress`'s doc comment now states display order, most-significant first, for both kinds — [interfaces/types.md](../embarch-study-designer/interfaces/types.md).
- First CI for the suite's most depended-on crate: six feature cells per push, the narrow two as `cargo build` since `cargo test` cannot see them ([64](../embarch-study-designer/decisions/ci.md)).

### Changed
- decisions/gatt-extract.md squeezed 12,288 -> 11,053 B, out of reserve; no argument dropped.
- `spec.md` §4 ("What a study carries") split verbatim to `spec/carriage.md`; sections renumbered 4-6.
- `decisions/declares.md` split out of reserve: decision 77 moved verbatim to new `decisions/builds.md`.
- The .eap protocol constants split into interfaces/eap-limits.md; decision 71 moved to decisions/payload-meaning.md.
- study-designer/065: README.md/test.yml/.eap fixtures citation sweep, 55 checked, 0 wrong, 0 false; whole-repo grep now clean, chain done.
- src/merged_actions.rs citation sweep: 8 checked, 1 wrong number fixed (39->41), 0 false sentences.
- `src/sample.rs` citation-swept: 20 checked (7 + 13 singular-wrap re-checks), 0 wrong numbers, 1 false sentence fixed (rx_utc_ms resync).
- decoder.rs citation sweep: 9 checked, 0 wrong, 0 false (3rd true zero); found continuation-grep misses singular wraps. File 061.
- outpost.rs's 8 decision citations swept (comment-only): 1 wrong number (embarch-core 30 -> 38) fixed, 0 false sentences.
- study-designer/057: citation sweep of gatt.rs, 14 checked, 0 wrong numbers, 0 false sentences; file 058
- study-designer/052: citation sweep of bounded.rs, 25 checked, 0 wrong numbers, 0 false sentences; file 053
- `interfaces/types.md`'s `Results` section moved verbatim to `interfaces/result-types.md`, out of reserve.
- study-designer: `spec.md` §7 host/no_std sizes repointed at decision 63, which already carried them verbatim.
- `decisions/registry.md` hot/cold compacted, 11.8K to 10.1K; `spec.md` now names the custom-action registry.
- embarch-study-designer decisions compacted, 175 KB to 154 KB across 24 files.
- study-designer capacity constants moved to interfaces/limits.md, where a reference belongs.
- `embarch-study-designer`'s 232 KB became spec.md, open.md, five `interfaces/` files and sixteen `decisions/<mission>.md` — 175 KB, all 62 decision numbers intact, no file over 12.2 KB.

### Fixed
- A `#define`d properties macro with two definitions under a `#if` resolves to the union of its branches, named in the scan report, instead of blanking the whole table (decision 78).
- outside-src citation sweep (tools/, tests/, .cargo): 27 checked, 3 wrong numbers fixed, 0 false sentences.
- src/ citation sweep closed: 516 instances checked chain-wide, 22 wrong numbers, 7 false sentences; this unit fixed 4 same-shape 57->56 mislabels in gatt_names.rs/vendor.rs.
- registry.rs citation sweep: 9 checked, 0 wrong numbers, 1 false sentence (StreamCapture wrongly attributed to decision 35, repointed to 39).
- study-designer/056: citation sweep of eap_parse.rs, 13 checked, 1 wrong number (cross-repo->same-repo 59) fixed, 0 false sentences; file 057
- study-designer/055: citation sweep of crc.rs, 14 checked, 0 wrong numbers, 1 false sentence; file 056
- study-designer/054: citation sweep of ffi.rs, 16 checked, 0 wrong numbers, 1 false sentence, 2 unlabelled cross-repo cites fixed; file 055
- `.cargo/config.toml`'s stale 107/107 test count fixed to today's measured 125/125; `src/eap.rs` swept, 21 citations checked, 1 wrong number (operand-form count), 0 false sentences.
- study-designer/051: citation sweep of limits.rs and result.rs, 2 wrong decision numbers fixed, file 052
- `src/streams.rs` citation sweep: one `embarch-outpost decision 9` cite that had dropped its label four lines past the last one, fixed.
- protocol.rs's 32 decision-citation lines swept (comment-only): 1 wrong number fixed (seal-ordering rule misattributed 39->17), 0 false sentences.
- study_builder.rs's 38 decision citations swept (comment-only): 3 wrong numbers fixed (delay_before_ms->42; one embarch-api-mislabelled cite->26; vendor no-schema-bump->41), 0 false sentences.
- `src/lib.rs`'s 41 decision citations checked; two wrong numbers fixed (v12's security_level/pair miscredited to decision 50/51, now 44/50).
- gatt_extract.rs's 36 decision citations swept (comment-only): 3 wrong numbers, 2 false sentences, 0 unlabelled cross-repo cites.
- study.rs's 52 decision citations swept (comment-only): 3 wrong numbers, 1 unlabelled cross-repo cite fixed, 0 false sentences.
- study-designer: `schema_version.rs`'s history swept; one bare `decision 29` was actually `embarch-dev-bench`'s, now labelled.
- `essd_study_decode_full`'s doc comment cited decision 19 for its `steps_crc` check; decision 17 is the one that describes it.
- Forty `§N` citations into the dead 2026-09-02 `design.md` split repointed at live files/decisions or dropped; none changed what a doc says.
- study.rs, result.rs and limits.rs doc comments no longer state removed post-hoc validation as current; citations now point at decision 19's real-time half and decision 48.
- study-designer's own doc comments (README, result.rs, limits.rs) now cite interfaces/result-types.md, not the file 038 moved that content out of.
- `taps.md`/`types.md` now show `StreamRef`'s fourth field, `records`; taps.md no longer says it was refused.
- `interfaces/limits.md` was missing `MAX_BUILD_ID_LEN` (128, `OutpostHeader`'s two build-ID fields); row added.
- `spec.md` §4 now states the real seal order (steps/streams grouped, then protocols); `record_checks` added to both field tables.
- `limits.rs`: `MAX_RECORD_MAGIC_LEN`/`MAX_DECODERS_PER_STUDY` doc comments were spliced together; restored to their own constants.
- `interfaces/limits.md` now lists `MAX_RECORD_MAGIC_LEN`/`MAX_BAD_RECORDS_REPORTED`; a full pass found no further gap.
- `Sample::rx_utc_ms` is bench uptime, not UTC; three contracts claiming a resync no firmware performs are corrected. [Decision 72](../embarch-study-designer/decisions/versioning.md).
- `render_layout` now refuses `repeat` (count_from), `bitpack`, `crc32` and `fixed` by name instead of a silent gap or, for `fixed`, a flat integer.
- study-designer: `open.md`'s power-profiling bullet no longer cites decision 24 (a wire message); no decision records the front-end pick, so it cites none.
- study-designer's README Layout table now lists every module in `src/`, matching the code.
- study-designer: README's Layout/Features sections match Cargo.toml/src/ again, not decision 48's removed `core-validation`.
- study-designer swept all remaining stale `design.md`/`§N.N` citations from `src/`, `Cargo.toml`, `tests/`, `tools/` and its `README.md` (`tasks/study-designer/018`).
- `.eap` source and session-variable errors now report their own declaration line instead of the first `state`'s.
- `MAX_DISCOVERED_SERVICES` row and `src/limits.rs` doc comment now cite decision 57 (3 services, not 2) instead of a stale two-file bounded read.
- `interfaces/limits.md` now lists all 44 `src/limits.rs` constants and fixes two DUT sizing notes it had wrong (2 services, not 3; Sensor Data Service at 7, not Device Management at 8).
- `validate` now refuses two fields of one action sharing a `name` (decision 69).
- `schema_version.rs`'s ten `design.md §3 decision N` citations now use `decision N`/`<repo> decision N`.
- Five stale/broken rustdoc intra-doc links fixed; `cargo doc` stays out of the gate (decision 68).
- Two registry fields covering the same payload byte are refused, and only a `Write` action may carry fields at all (decisions/registry.md 67).
- An over-long registered-action payload says so instead of reporting a step count, and a field's byte range is bounded at registry-validate time (decisions/registry.md 66).
- Two registered actions sharing a name are now refused on load and on save, as duplicate struct layouts already were ([decision 35](../embarch-study-designer/decisions.md)).
- `cargo test --features alloc` did not compile; two tests now use `String::from`, per crate convention.
- `cargo test` no longer aborts: the crate sets a 64 MiB harness stack for the allocator-free shape it tests (decision 63).
- A rustdoc link and two comments still named the retired `MAX_GATT_ACTIVITY_RECORDS`; all three now read as history, and the open question is closed.

### Removed
- `Study.gatt`/`DeclaredGatt` withdrawn from docs as current truth; decision 45 restated as designed-but-unbuilt.

### Decided
- `decisions/declares.md` split: decision 45 (GATT, designed-never-built) moved verbatim to `decisions/declared-gatt.md`, out of reserve.
- Decision 74: `firmware_version` is the bench's build on `HelloAck` and the DUT's on `Requirements`/`Provenance`. Names stay; every reader is told whose build it is.
- Decision 45's GATT table stays designed-but-unbuilt, now on a named trigger; open.md's duplicate bullet struck.
- Every question in `open.md` re-checked against `spec.md`/`decisions.md`: none answered, none struck; the 91.1% size debt stays parked at 2026-10-04.
- This crate does not release: no tags, no version-reading consumer, no artifact — decision 65, with the guard that binds the first `release.yml`.
