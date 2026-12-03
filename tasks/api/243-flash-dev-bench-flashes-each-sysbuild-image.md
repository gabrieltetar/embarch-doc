# 243 — One flash-dev-bench call flashes every image of a sysbuild build

**State:** done — one flash-dev-bench call flashes each sysbuild image in domains.yaml order; decision 161; hardware debt recorded
**Source:** Linear EMB-562; `embarch-api` decisions 81 (`decisions/bootload.md`) and 160 (`decisions/dev-bench.md`).
**Issue:** EMB-562
**Scope:** api
**Hardware:** verify-only
**Owner:** no

## What

An NCS sysbuild build of the dev bench with MCUboot writes no merged image: MCUboot and the signed application are two hex files (`<build>/mcuboot/zephyr/zephyr.hex` and `<build>/app/zephyr/zephyr.signed.hex`), and `<build>/domains.yaml` gives the flash order. `flash-dev-bench` flashes one artifact, so an `artifact_path` of `build/merged.hex` finds nothing and the first flash of a bootloader board is two calls by hand.

When this is done, one `flash-dev-bench` call (CLI verb and MCP tool) on a sysbuild build flashes each domain's image in `domains.yaml`'s flash order, or flashes one image the call merges from them. A non-sysbuild build flashes as it does today. Later updates stay on SMP. The build folder is decision 160's `build/<board>/`.

## Why now

The first flash of any dev bench that carries MCUboot is two hand calls today, and an nRF52840 DK dev bench with MCUboot is the bench the owner brought up on 2026-11-25.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01). Clap `///` help text on a subcommand or flag is the file's convention and is allowed.
- Decision 81 already reads `domains.yaml` for `bootload`'s signed image: reuse that lookup rather than writing a second parser.
- Project flashes (`flash`, `build_and_flash`) are out of scope unless they share the code path; if they do, say so in the decision and test both.
- If one call needs a change in `embarch-core`'s flash route (several images in one request, or an erase-once rule across images), stop and say so in this file: Core is another sub-project. Flashing each image in turn through the existing route is inside `api`.
- `embarch-api/interfaces/studies.md` is in reserve (11,110 of 12,288 B; `tasks/api/241` is filed against it): do not grow it.
- Decision files over or near their limit: `lease` (90), `test-plans` (134), `ledger` (98), `verify-test-run` (146), `bench-exchange` (89), `failure-reporting` (67). Leave them alone.

## Done when

- [x] Against a mock Core and a fixture sysbuild build folder, one `flash-dev-bench` call flashes MCUboot and then the signed app, in `domains.yaml`'s order; a non-sysbuild build still flashes its one artifact; a `domains.yaml` naming an image that does not exist is refused, naming the missing file.
- [x] A decision in `embarch-api` records the order, what happens when one image fails (whether the next is attempted), and what was assumed rather than measured.
- [x] Hardware-verification debt recorded: a real first flash of an nRF52840 DK dev bench with MCUboot from a sysbuild build, then an SMP update.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Hardware-verification debt

Not run, no board touched. Needs: a real first flash of an nRF52840 DK dev bench with MCUboot from a sysbuild build (`build-dev-bench` then `flash-dev-bench`, no `--firmware-path`), confirming MCUboot is flashed first (from `flash_order`; the `domains` list puts the app first in a real build, corrected by the leg at landing) and that the board boots; then an SMP update. Decision 161 records the order and the unsigned-domain choice as assumed.

## Notes

`build_and_flash_dev_bench` shares the flash step and flashes every domain too (decision 161). Project flashes untouched. No `embarch-core` change needed: one `/flash` request per image.
