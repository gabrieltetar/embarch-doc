# embarch-study-designer: open questions

**Status:** active, 2026-09-02.

Current truth: [spec.md](spec.md). Rationale: [decisions.md](decisions.md).

## Deferred with power profiling, at the repo owner's call

Power profiling as a whole moved out of the near sequence, and no front-end hardware gets ordered. These are **deferrals with a named trigger — power profiling resuming — rather than questions waiting on someone to answer them.**

- **Power hardware and DUT connector:** radio: nRF54L15 DK ([dev-bench decisions 4, 10, 43](../embarch-dev-bench/decisions/boards.md)); PPK2 is provisional (24); rest in its [open.md](../embarch-dev-bench/open.md).
- **Whether one `Sample` per capture instant is the right grain**, or a genuinely multi-lead sensor needs several. The CSV row *shape* is locked and unaffected; the open half was always downstream of what the hardware turns out to be. **Answering it speculatively would be designing against imagined data.**

## Unvalidated against real hardware

- **The bench's UTC clock-resync accuracy.** Resync happens only on a handshake, so drift between resyncs — and whether it is acceptable for post-hoc analysis — is unmeasured. Core's own arrival stamp gives analysis the raw material to *detect* drift after the fact, but does not correct it or say how much is acceptable. **That judgment needs real hardware.**

## Parsed and pinned, with no consumer

- **`repeat` (`count_from`), `bitpack`, `crc32` and `fixed`.** The bit-unpacker, the counted walker and the CRC check are **the render half, and are not written** — deliberately: a rendering built before any real capture exists would be tested against synthetic bytes, which is exactly what decision 48 removed post-hoc validation for. `render_layout` now refuses each by name (task 028) rather than a caller getting a silent gap or, for `fixed`, a flat integer with the scale dropped.

## Open

- **A protocol divergence seen end to end in a real repo.** Handling is settled in [`embarch-ui` decision 68](../embarch-ui/decisions/study-designer.md) (check: decision 87); none has met it yet.

## Scoped narrow on purpose

- **The GATT extractor is scoped to one firmware's macro convention** — generic at the trait boundary, deliberately narrow at the implementation, at the repo owner's explicit call. A second firmware's extractor is new work, **not a generalization of this one**. Narrowed further by decision 57: the hardcoded filenames are gone, so what remains project-specific is only the convention that a 128-bit UUID reaches its type through a particular macro shape. The name is kept because it is a value in real configs and because that remaining assumption is real.
- **Live BLE dispatch of every action this crate declares is dev-bench's scope, not this crate's** — a deliberate split, and the same one that shipped the discovery and monitoring wire types here while the radio work happened there.

## Not exercised by any routine check

- **No consumer builds this crate `no_std` any more.** Dev-bench firmware stopped linking it when the FFI staticlib retired (decision 7, 2026-11-10); it now reads constants and wire enums from the source at configure time. The `default` CI cell still holds the `no_std`, allocator-free shape (decisions 5, 15) for a future firmware consumer. Whether to keep paying for that shape with no such consumer is open; nothing forces it either way.

## The HIL definition-time checks

- **How a signal maps to a bench board.** `energises` takes a signal as a bench board's only when it is named by the board's `part`; the suite format has no signal-to-board map and the saved-bench description is opaque ([decision 110](decisions/hil-tests.md)). The first suite with a real bench settles it.
- **An `until` marker over a measurement.** A host step's `until` is a text pattern, so an action prompt's confirming measurement can feed only a limit today.
