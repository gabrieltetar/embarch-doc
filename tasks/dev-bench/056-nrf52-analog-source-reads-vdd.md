# 056 — The nRF52 analog source reads VDD at session start

**State:** done — nRF52 SAADC inputs now named in nrfx generic enum; VDD reading and data pin fixed (decision 70); built for nrf52840dk, hardware debt open
**Source:** Linear EMB-566; `embarch-dev-bench` `decisions/analog.md`, `open/analog.md`.
**Issue:** EMB-566
**Scope:** dev-bench
**Hardware:** verify-only
**Owner:** no

## What

On an nRF52840 DK, `measure_vdd_mv()` in `app/src/analog_source_nrf52.c` configures a single-ended SAADC channel on `NRF_SAADC_INPUT_VDD` (gain 1/6, internal reference) with `nrfx_saadc_channel_config`, which returned -22 on the board ("measure_vdd_mv: channel config failed (-22)"). Sampling goes ahead with VDD 0 in the start header, so no recording can be converted to volts.

When this is done, the nRF52 build configures the VDD reading in a form the pinned NCS's nrfx SAADC driver accepts, so the start header can carry VDD in millivolts. The cause of the -22 is found in the pinned nrfx source and written down as read from source, not measured, until a bench session confirms it.

## Why now

Every analog session on an nRF52840 DK dev bench starts with VDD unmeasured, which leaves its recording in raw counts.

## Dispatch note

- No comments in code (the owner's rule since 2026-12-01), the hardware reason included: a name says what, the commit message says why.
- Build the worktree's `app` for `nrf52840dk/nrf52840` from the main checkout's `workspaces/nordic` west workspace, into a build folder under `/tmp`, never the workspace's own `build/`, which is the owner's. A west from a venv on `PATH`. No flash, no `embarch-api`, no hardware. A native_sim test, if one can reach the changed code, runs as `dev-bench/054`'s did.
- `embarch-dev-bench/spec.md` is in reserve (9,138 of 10,240 B) and its compaction, `tasks/dev-bench/052`, is parked on `In flux: yes`. Do not grow `spec.md`; if it must change, compact it in this unit to at or under 9,039 B, keeping every item 052's `Must not delete:` names, and leave 052 as it is.
- Decisions near their limit: `logging` (38, 39), `ble` (34, 37), `protocols` (41), `conventions` (47), `capture` (29). Leave them alone; the analog decisions are in `decisions/analog.md`.

## Done when

- [x] The nRF52840 DK build of the changed app is green, and the VDD channel configuration is one the pinned nrfx's `nrfx_saadc_channel_config` accepts by its source.
- [x] The cause of the -22 and the fix are recorded in `decisions/analog.md` (or `open/analog.md`), marked as read from source.
- [x] Hardware-verification debt recorded: an analog session on an nRF52840 DK dev bench whose start header carries VDD, compared against the front end's VDD measured with a multimeter (3.3 V on 2026-11-25).
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Result

Cause read from nrfx source: the channel macro's pin is an `nrfx_analog_input_t` index, and `NRF_SAADC_INPUT_VDD` (PSEL 9) is out of the nRF52840's 8-entry external table, so -EINVAL (decision 70). The data channel was shifted one input (AIN2 for `saadc-input = <1>`) by the same mix-up; fixed too. Build: `west build -p always -b nrf52840dk/nrf52840 -d /tmp/056-build <worktree>/app` from `workspaces/nordic`, exit 0.

**Hardware-verification debt:** an analog session on an nRF52840 DK dev bench: header `vdd_mv` against a multimeter reading of the front end's VDD (3.3 V on 2026-11-25), and samples from P0.03.
