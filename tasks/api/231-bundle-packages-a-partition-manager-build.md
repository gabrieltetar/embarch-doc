# 231 — `bundle` packages a Partition Manager build

**State:** done — bundle reads partitions.yml for Partition Manager builds, devicetree otherwise; serde_yaml added to the root crate
**Source:** Linear EMB-564, filed from an audit while packaging a debug build for an engineer to flash with their own probe.
**Issue:** EMB-564
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`embarch-api bundle` on a finished nRF Connect SDK sysbuild build that lays out flash with the Partition Manager stops with "no `zephyr.dts` in the build defines both a 'mcuboot' and an 'image-0' partition: this is not an MCUboot build a bundle can check". The build is an MCUboot build: its merged hex holds MCUboot at 0x00000 and the application from 0x10000, and the build directory has the Partition Manager's `partitions.yml`. The devicetree carries no `mcuboot` or `image-0` labels because the Partition Manager, not the devicetree, owns the layout.

Make `bundle` take the bootloader and application ranges from the build's `partitions.yml` (the `mcuboot` entry, and `mcuboot_primary` or `app`) when the build used the Partition Manager, and from the devicetree partitions otherwise, then write the folder and zip as usual. The lookup is behind `build_partitions()` in `src/bundle.rs`.

## Why now

Every sysbuild image for a Partition Manager board is refused today, so a bench engineer's hex for such a board has to be packaged by hand.

## Done when

- [x] `bundle` packages a Partition Manager build, checking its MCUboot and application ranges from `partitions.yml`.
- [x] A test covers a build directory with `partitions.yml` and no devicetree partition labels.
- [x] The refusal, when neither source names the partitions, says which files it looked in.
- [x] `embarch-api`'s docs that describe `bundle`'s partition check say where it reads the ranges from; edit in place.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped.

## Dispatch note

No `embarch-api` file is in size reserve. Decisions over or near their limit, if you edit one: `lease#90` -504 B, `test-plans#134` -231 B, `ledger#98` 15 B, `bench-exchange#89` 122 B, `verify-test-run#146` 158 B, `failure-reporting#67` 192 B left. A YAML parser, if you need one, should be one the workspace already depends on; say in the commit message if you add a dependency.
