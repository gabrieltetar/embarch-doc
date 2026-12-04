# 068 — The analog start header carries samples per block

**State:** done — EAH2 start header with samples_per_block across study-designer, Core, api, ui and dev-bench; study-designer decision 114; hardware debt written
**Source:** EMB-651 — an analog start header does not carry samples per block
**Issue:** EMB-651
**Scope:** suite
**Hardware:** none
**Owner:** no

## What

An analog capture's start header (`embarch-study-designer` `src/analog.rs`,
`StartHeader`, magic `EAH1`, 75 bytes) carries rate, resolution, gain,
reference, channels, VDD, input, board and image version, but not samples per
block. The firmware's block size is a compile-time constant
(`embarch-dev-bench` `app/src/analog_stream.h`, `ANALOG_SAMPLES_PER_BLOCK`), and
the study declares its own (`RecordFraming::AnalogBlocks`), but after the run
nothing readable from the bytes says which layout was written. `embarch-ui`'s
post-run trace (`src/studies_api.rs`) infers it by scanning for a span between
two block markers that holds whole frames and passes its CRC, falling back to
256 with `layout_verified: false`; `embarch-api`'s WAV export
(`src/audio_export.rs`) needs the study file to know it.

**Chosen direction (the leg's, on the owner's behalf; the window below is his
chance to strike it):** the header gains `samples_per_block: u16` under a new
magic, `EAH2`, written by the firmware from the constant it actually uses, so a
reader with only the bytes reads the producer's own statement. Decoders accept
`EAH1` and `EAH2`; an `EAH1` capture keeps today's inference. Rejected: Core
serving the study's declared framing with the stream, which leaves every reader
holding only the bytes (an offline tool, a WAV export without the study file)
where it is today, and repeats the study's declaration rather than the
producer's.

## Why a `suite` task

A wire-format bump with a producer in C firmware and readers in three Rust
repos. One sequenced pass, each `main` green on its own: `embarch-study-designer`
decodes both magics (shared crate first); `embarch-dev-bench` writes `EAH2`
(native_sim `app/tests/analog_stream` fixtures updated); then the readers that
benefit (`embarch-ui`'s trace reads the header's value and drops the scan for
`EAH2`; `embarch-api`'s export may prefer it to the study's declaration and
says so on a mismatch); `embarch-core`'s `analog_tap.rs`/`study.rs` only if
they decode the header's length. Then the docs: a study-designer decision for
the bump, and each consumer's line where its behaviour changed.

## Done when

- [x] An `EAH2` capture's block layout is read from its header by the UI's
      post-run trace, with no inference; an `EAH1` capture still draws.
- [x] The dev-bench firmware writes `EAH2`; its native_sim tests pass
      (`app/tests/analog_stream`, 11 of 11).
- [x] Every touched repo green under its own gate on the merge result.
- [x] A study-designer decision records the bump and the rejected direction
      (decision 114).
- [x] Hardware-verification debt: one analog session on a dev bench built
      after the bump, its trace drawn with `layout_verified: true`. Not run:
      no board was attached; the nRF build of `embarch-dev-bench` was not
      made either, only the native_sim test build.
