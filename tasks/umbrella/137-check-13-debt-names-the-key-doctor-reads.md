# 137 — check 13's hardware debt names the key `doctor` reads

**State:** done — open.md bullet and decision 47 name dev_bench_version; unresolvable half waits on core decision 108
**Source:** `embarch-umbrella/open.md`, the first bullet: "**Check 13's `umbrella/034` fixes are unverified on a real bench** (decision 47). **Hardware debt:** one `doctor` run on the primary bench: unconfigured fails with a `setup --dev-bench-repo` fix; a `firmware_version` git can't find is `unresolvable`, not `stale`." Since `47feb0f` (2026-11-10), check 13 reads the bench's build from `dev_bench_version` and never falls back to `firmware_version` (`src/doctor.rs`, tests `check_13_reads_dev_bench_version_and_never_falls_back_to_firmware_version` and `check_13_warns_naming_the_rename_when_core_sends_no_dev_bench_version`). Against a Core without `embarch-core` decision 108, check 13 warns naming the rename and judges nothing, and `embarch-core/open.md` says decision 108 "has not reached the installed service".
**Scope:** umbrella
**Hardware:** none
**Owner:** no

## What

The debt as written names a key check 13 no longer reads, and the second half of it cannot be run until the installed Core serves `dev_bench_version`. Correct the bullet: the key is `dev_bench_version`, and the `unresolvable` half needs a Core with decision 108 deployed, the way check 17's bullet already says "with Core 106 deployed". Read `check_firmware_version` to confirm which half runs against today's Core (the unconfigured one does not depend on the key, as far as the tests show; say what you found). Then check decision 47 and `spec.md` (and any `spec/` or `interfaces/` file that describes check 13) for the same stale key, and correct each in place, editing the body rather than appending.

Touch only `embarch-umbrella/`'s docs. Do not edit `embarch-core`'s, and change no code: this is a doc correction, and the hardware run itself stays owed.

Doc size: `open.md` is 2,703 B, well under its 5,120 B cap. If a `decisions/` file you edit is near its cap, `scripts/check-doc-size.py --pressure` says so; keep a correction to the words that changed.

## Done when

- [x] No umbrella doc describes check 13 as reading `firmware_version`.
- [x] The bullet says the `unresolvable` half waits on decision 108 reaching the installed Core.
- [x] Gate green; `changelog.d/` fragment dropped.
