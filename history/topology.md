# topology: history

**Status:** active, 2026-09-02. Assembled from `changelog.d/` fragments by `scripts/build_changelog.py`; newest window first. Capped at 20 KB: over that, whole windows roll off the end, oldest first — never the newest, so a single over-cap window stays and says so — into [archive/](archive/).

## 2026-12

### Added
- topology CI now tests and lints the `software,wire` feature set embarch-core-client, embarch-ui and embarch-umbrella build (topology/078).

### Changed
- The declared-serial and declared-interface NotFound messages name the clear: embarch-api dev-bench-link --clear-serial/--clear-interface, or set-dev-bench-link offline (topology 27).
- The embarch-topology README now describes all four features (`software`, `hardware`, `wire`, `bin`), the `software,wire` dependency line and its test run.

### Fixed
- Declared-link serial/interface NotFound messages re-declare via dev-bench-link and say Core has no clear yet.
- Core-served topology errors name UI, embarch-api and MCP fixes, not CLI subcommands Core's guard refuses (topology 075).
## 2026-11

### Added
- Topology: one public `machine_data_dir(class)` resolver plus WSL2 env-var and path helpers; an unset ProgramData is an error, never a silent literal (decision 52).
- A declared instrument can carry its metrology (resolution, `U`, `k`, basis, range) and its calibration, checked field by field ([decision 51](../embarch-topology/decisions/instruments.md)).
- Topology: an instrument's and a signal's optional safe_off line(s) are declared and checked (decision 49).
- embarch-topology's release.yml signs every archive keylessly with cosign in one `sign` job and uploads a .sigstore.json bundle beside each ([spec](../embarch-topology/spec.md)).

### Changed
- topology CLI refuses every store write while a Core service is registered (stopped or on another bind), not only when one answers: decision 28, amended.
- The topology crate's identity-store folder is set once by the linking process via set_data_dir; the default path is unchanged (decision 23).
- Topology spec: the validation section moved verbatim to spec/validation.md; spec.md is out of reserve.
## 2026-10

### Added
- A bench board: enrolled with no role (`NO_ROLE`), keyed by its probe, retracted by `remove_by_probe` (decision 41).
- Topology: a direct host-to-dut or bidirectional signal is writable by Core, and a signal declares its own baud (decision 37).
- Validation gains halts: how many times the identity gate halted the core, so Core stops inferring it by chip prefix.
- A direct signal route can declare its USB interface, so a device with several serial ports under one serial resolves to that port instead of being refused (decision 46; suite/052).
- Probe moved to a board of another chip family is refused by name before any attach (validate_serial_for_chip, topology decision 44); Core wiring filed.

### Changed
- Topology: `min_interval_ms` doc now says Core paces from the end of the previous exchange (reply read), not one write; Core's `pace_left` comment still says "last write".
- Topology: decisions 37/40 and 41/16 moved verbatim to links-direct.md and enrollment-bench.md; both files out of reserve.
- topology: a direct signal whose declared USB serial matches several ports is refused as SignalAmbiguous, never guessed (decision 46).
- Decision 36 (a DUT's bootload ports) moved verbatim to topology decisions/bootload-ports.md; link-declares.md out of reserve.
- Topology CLI guard probes the port named by --core-port; enroll takes bench boards, unenroll takes --probe-serial (topology decision 45).

### Fixed
- Topology: a direct signal's missing port names the visible ports instead of dev-bench link advice.
- Topology: an ID whose words are all the same (zeros, ones, or one stale bus value) is retried once, then a failed read, never a board mismatch (decision 38).
- Topology: attaching to an ARMv6 STM32 never read-modify-writes a running target's RCC or DBGMCU; the ID read falls back to a halted read (decision 39).
- Fixed the wire-only build (Upserted re-export gated on hardware) and added hardware::enroll_reporting returning (EnrolledBoard, Upserted); wire-only build named a gate item.
- A probe moving roles now reports the vacated role and keeps its board type; store writes are temp-file-and-rename, never partial. embarch-topology decisions 42, 43.
## 2026-09

### Added
- A DUT's two bootload ports — application and bootloader USB identities — declared in their own enrollment table; an overlapping pair is refused. Decision 36.
- STM32G0 hardware-ID readback (96-bit `UID_BASE` triple), so an STM32 board can be enrolled and pass the identity gate.
- `Alert` and `DetectedPort` gain `PartialEq`, plus a `wire`-only test module so the deserialization contract is exercised without `hardware`.
- A `wire` feature carrying the hardware wire types without `probe-rs` or `serialport`, so a consumer that cannot link a probe can name the types Core serves instead of mirroring them (decision 31).
- spec.md states what a caller may hold across calls (per-operation only, no cache) — decision 29.
- `validate()` adds `validated_at_utc_ms` alongside the enrolled record's own `confirmed_at_utc_ms` (decision 26).

### Changed
- A role can hold a board type with no probe: the probe half of an enrolment row is optional, and `set_role_board` writes the other half without attaching.
- Roles close to dut/dev-bench on the write path, a board's `name` is its own field, and `remove_by_role` retracts one.
- `spec.md`'s "Storage and roles" moved verbatim to `spec/storage-and-roles.md`, paying its reserve debt.
- `validate_known_timed`'s five mid-attach failures now `raise`/log too, not just not-attached/mismatch — decision 34.
- Decisions 20 and 21 compacted under the 4,096 B per-decision cap; nothing cut duplicates or thins the safety claims.
- Decision 25 (chip classifier) compacted 7,818 B -> 4,001 B, under the 4 KB per-decision cap; not split, see `tasks/topology/047`.
- embarch-topology/spec.md compacted from 9,110 B to 9,001 B, closing the last 70 B out of reserve.
- embarch-topology/spec.md compacted from 9,825 B to 9,110 B, back under its 90% reserve line.
- spec.md now names select_probe as this crate's, and the three observable behaviours a caller sees.
- Decisions 32/33 split from `embarch-topology/decisions/crate.md` to `decisions/probe-selection.md`; crate.md out of reserve.
- `decisions/crate.md` split into `decisions/crate.md` + `decisions/consumer-boundary.md`; `spec.md` squeezed. Both out of reserve.
- `EnrolledBoard::hardware_id` now carries the probe-read doc comment `embarch-core` decision 56 owed on this route.
- `decisions/validation.md` split: decision 25 (the chip classifier) moved verbatim into new `decisions/validation-classifier.md`, out of reserve.
- embarch-topology/spec.md compacted 9195B -> 8726B (85.2% of cap), no facts lost, task/topology/024.
- Topology decision 25 and `classify_chip`'s doc comment no longer claim `embarch-core` stops at nRF54L; core decision 49 matches `nrf54h` too. The two matchers stay separate on purpose.
- embarch-topology's CLI enroll/validate/set-dev-bench-link now refuse when a Core answers (decision 28); local-bootstrap unchanged.
- Decision 23 split from `decisions/crate.md` into `decisions/storage.md`; crate.md 11,474 -> 7,782 B.
- `spec.md` compacted out of reserve; `decisions/validation.md` split verbatim, decision 26 moving to `decisions/validate-timing.md`.
- `embarch-topology/open.md` compacted 5016->3669 B, dropping three items already answered elsewhere.
- crate.md's qualification now says embarch-umbrella/src/token.rs was closed by umbrella/036, not live.
- Decision 21 moved verbatim to its own mission file, [decisions/validation.md](../embarch-topology/decisions/validation.md); spec.md compacted 10,239 -> 8,913 B.
- Compacted topology `open.md` and `spec.md`; two settled bullets moved into decisions 18 and new decision 22.
- Dev-bench link resolution measured live with two probes: `link_port_interface` is load-bearing, `guessed_among` is not — [spec.md](../embarch-topology/spec.md).
- embarch-topology compacted to spec/decisions/open, 77 KB to 46 KB across 8 files; design.md deleted.

### Fixed
- `validate.rs`'s doc comments no longer claim a probe-open failure raises a `TopologyMismatch` or logs an alert — it raises neither; only "not attached" and a hardware-ID mismatch do.
- `spec.md`/decisions no longer overclaim: identity gate's equality shortcut, role-uniqueness cardinality limit, and the alert log's write-only status are now stated.
- `hardware_id.rs`'s header now cites `embarch-core` decision 22 for the move, not topology's own decisions 2, 4.
- `validate.rs`'s header now cites `embarch-core` decision 22 for `board_gate.rs`'s move, not topology's own decision 2.
- topology's wrapped-citation census: 9 lines/12 instances, 2 wrong numbers fixed (1 also missing its cross-repo label), 0 false.
- Cargo.toml:48's `bin` feature comment no longer claims a UI binary; it's CLI-only, decision 5.
- topology's plural-citation census re-run; validate.rs's stale "own CLI/UI" claim fixed, UI retired 2026-08-24.
- topology's Cargo.toml/bin/main.rs/README.md: 21 citation instances checked (18 census + 3 found), 2 wrong numbers fixed, 1 false sentence fixed.
- Decision 21's JTAG-vs-self-report match again names both reproduction timestamps, restoring its "three times" count.
- embarch-topology src/ citation sweep: 103 lines read, 3 false sentences fixed (stale decision-32/core-055 closure), 1 mislabel.
- Four dead citations in `embarch-topology`'s own source comments re-derived and fixed, none renumbered.
- `hardware_id.rs:429`'s bare `decision 35` (embarch-core's, not topology's) now reads `embarch-core` decision 35.
- topology's port.rs rustdoc named `espressif-vid-match` as a reachable `detected_by` value and "three recognized" gate VIDs; the gate admits only two.
- fixed: `hardware_id.rs` rustdoc now names both declared self-report arms (esp32c5, Nordic), not just the first.
- `spec.md`/`decisions/validate-timing.md`: `validated_at_utc_ms` is on Core's `/validate` wire now.
- `open.md`'s bullet on caller-side mirrors no longer cites `tasks/topology/020`, which is done.
- `NotFound` names which rule emptied dev-bench's candidate list, leads with the split-host possibility on 0 visible ports, and a declared link serial/interface can be cleared.
- hardware_id.rs: one `classify_chip` fn picks the register pair; unlisted nRF54L names no longer fall through to the classic address (decision 25).
- Decision 18's embarch-ui/Core-client alert lockstep fact, lost in the 015 compaction pass, restored (still true, re-verified in code).
- `detected_by` reports `DECLARED_SERIAL`, not a VID rule, when a direct signal route resolves with the VID gate off (decision 24).
- Decision 23's "unprivileged CLI reads Core's admin-owned file" rationale was wrong; corrected — the shared directory works because it is left unlocked, not locked.
- embarch-topology: removed all 74 stale `design.md` references and two live-push claims decision 19 had retired.
- `embarch-topology dev-bench` now says when a port was guessed, and `validate` prints `NotEnrolled`'s sentence, not its debug shape.

### Decided
- Decision 32 closed: `embarch-core::resolve_probe` now calls `select_probe` too (`core/055`); no probe-selection copy remains in either crate.
- `enroll`'s probe selection is now `pub hardware::select_probe`, reconciling three drifted behaviors vs. `embarch-core::resolve_probe` (decision 33).
- topology decision 32: `enroll`'s probe selection duplicates `embarch-core::resolve_probe`, documented not de-duplicated (dependency direction blocks it).
- topology: config-mirror open bullet struck — answered elsewhere already (decision 30, decisions/scope.md)
- decisions/links.md split verbatim: decision 18 stays there, 17 and 24 moved to decisions/links-port.md.
- `decisions/enrollment.md` split: 20/27 moved verbatim to new `decisions/link-declares.md`, out of reserve.
- Decision 23 cites `embarch-core` decision 53 for the `%ProgramData%\embarch` ACL, replacing the stale deferral.
- `crate.md` decisions 4/8: "sole implementation"/"can't disagree" bound to the crate's own boundary, not callers — a caller can still skip the call (`api/038` found one).
- Decision 24 moved into `decisions/links.md`, beside 17 and 18 it is built on.
- topology's shared machine-wide storage directory, and why it matches embarch-core's, is now decision 23 instead of a code comment only.
- The nRF54L device-ID address pair is confirmed against real silicon, and the identity gate's mismatch refusal is on record three times — [decision 21](../embarch-topology/decisions.md).
