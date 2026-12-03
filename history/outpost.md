# outpost: history

**Status:** active, 2026-09-02. Assembled from `changelog.d/` fragments by `scripts/build_changelog.py`; newest window first. Capped at 20 KB: over that, whole windows roll off the end, oldest first — never the newest, so a single over-cap window stays and says so — into [archive/](archive/).

## 2026-12

### Changed
- Outpost open.md compacted out of reserve (3,800 B); every open question kept.
- Outpost CI runs the build-ID cmake test too; run-all.sh runs it before the WEST guard; README covers build_id_compose and overflow_block.

### Decided
- embarch-outpost decision 22 and suite decision 2 name all the host-only test legs CI runs, including the build-ID cmake leg ([decisions](../embarch-outpost/decisions/testing.md)).
## 2026-11

### Changed
- Outpost decisions 5/28 now in decisions/overflow.md and 24 in decisions/override.md, moved verbatim out of reserve in transport.md and manifest.md.

### Fixed
- Outpost: OVERFLOW_BLOCK now sleeps so the drain thread runs, RING_BYTES starts at 320, the build ID keeps its marker hash at any BUILD_ID_MAX (decisions 28, 29).
## 2026-10

### Added
- Outpost decoder test pins a 13 us backwards DUT-clock step as tolerated and reported; the restart arm lives in ui/core.

### Changed
- The reference decoder refuses a stream whose layout is not 3 and a layout-disagreeing manifest; README/Kconfig stop denying real-UART runs ([27](../embarch-outpost/decisions/layout.md)).
## 2026-09

### Added
- The reference host decoder now has tests that always run — stdlib `unittest`, no west, no siblings; `run-all.sh` runs them before its west guard.

### Changed
- outpost's plural-citation census re-run: 8 lines / 21 instances, 0 mis-cited, 0 fixed.
- Citation sweep of the non-`.c`/`.h` half of outpost (`021` never grepped): 22 citations across 9 files, 0 mis-cited — plus 4 more in 3 further file classes (`README.md`, `cmake/*.in`, `*.overlay`) the sweep's extension list did not reach, checked by its reviewer, also 0 mis-cited.
- Outpost decisions/testing.md#22 split verbatim into 22 (ordering) and 26 (skip-not-fail).
- `embarch-outpost/spec.md`'s host-side-outputs section moved verbatim into `interfaces/integration.md` to clear its reserve; nothing was cut.
- spec.md and decisions/transport.md squeezed out of reserve, finishing tasks/outpost/012: reasoning already canonical in decisions/layout.md and decision 20 cut to a fact plus a citation.
- open.md's duplicated limits and decisions/module.md's decision 22 each moved to their settled/split home; both files out of reserve.
- spec.md 9235 → 8317 B: purpose cut to its three sentences, and the tunables' measured provenance now lives only with the Kconfig symbols in interfaces/integration.md.
- embarch-outpost reduced to its hot half, 69 KB to 46 KB of decisions; cap tightened to 8 KB.
- `embarch-outpost`'s 129 KB `design.md` became spec.md, open.md, two `interfaces/` files and nine `decisions/<mission>.md` — 92 KB, all 21 numbers intact, none over 9.6 KB.

### Fixed
- outpost: `Kconfig` fill-wait help now cites decision 20; `outpost_hooks.c` now cites decision 25.
- Citation sweep of all 23 `decision N` comments in outpost source: 1 mis-cited (fixed), 22 held.
- wire.md's test section now says six legs and distinguishes toolchain from sibling-checkout needs.
- Decision 26's Rejected clause restated for the CI this repo now has; five stray decision-22 skip citations (run-all.sh, vocab_check.py, README.md) corrected to 26.
- outpost's open.md and decisions/testing.md no longer cite closed task `tasks/suite/021`; both state the no-CI fact in their own words, citing embarch.md §5.
- decode_outpost.py decodes in two passes now; a records frame before the first header no longer picks up names from a manifest the stream goes on to refuse.
- decode_outpost.py now checks frame_bytes against actual chunk length; a divergence empties rx_utc_ms, not stamps a wrong join.
- `outpost_priv.h`'s header comment no longer prices a new record kind as a layout-version bump; it agrees with `interfaces/wire.md` now.
- outpost README Status no longer calls overhead "uncharacterised"; states the measured 1.6%/78.1% pair, spec.md §4.
- Source-comment citations repointed from the deleted design.md to decisions.md, interfaces/wire.md, interfaces/integration.md, spec.md §4.
- `tests/vocab_check.py` diffs record kinds and header flags against `src/outpost_priv.h`; see decisions/wire.md decision 23.
- `run-all.sh` runs `cross_decoder.py` above the `WEST` guard now; a skip is restated in the exit summary ([decisions](../embarch-outpost/decisions.md) decision 22).
- wire.md now matches the firmware: `cycles_per_sec` in the header, kinds 9/10 and flag BIT(6); integration.md lists every Kconfig symbol.
- embarch-outpost decision 16 still concluded Phase E needed a wire; it needed the right board target.
- `embarch-outpost` §1/§2 still described record layout 2 ("frame resolution, not cycle resolution") after layout 3 restored the DUT clock; `spec.md` now reflects the current state.

### Decided
- outpost decision 17 (`decisions/clocks.md`) compacted 4,559 B -> 4,070 B, under the per-decision cap.
- Decision 25 records the GPIO-dispatch family's two traps; decision 6 split to decisions/markers.md for room.
- outpost decision 24: both `--allow-*` override flags are one posture, opt-in per invocation, never a default.
