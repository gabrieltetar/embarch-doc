# 110 — The live read names its halt from `found`, not the deprecated `halted`

**State:** claimed by agent/atlas/110-the-live-read-names-its-halt-from-found-not-the-deprecated-halted, 2026-12-02 00:23
**Source:** `tasks/suite/058` (EMB-312): Core's `/live/mem-read` drops its deprecated `halted` field, and a grep before that pass found this repo reading it, which the task had not listed
**Issue:** EMB-312
**Scope:** atlas
**Hardware:** none
**Owner:** no

## What

`src/embarch_atlas/live.py` builds the line that says what the read did to the
core from `read.get("halted")`: "core halted N us and let run again" when it is
true, "core was already halted, left halted" otherwise. `read` is
`embarch-api mem-read --json`'s `read` object, which mirrors Core's answer.
`halted` is deprecated (`embarch-core` decision 97, `embarch-api` decision 83:
"removed after 2026-11-30") and `suite/058` removes it from Core and from the
api client. Once it is gone, `read.get("halted")` is always `None`, and every
live read of a running core would say it was already halted.

When this is done the line is built from `found` (and `left`, `halt_count`
where it helps), which Core has sent since decision 97: `found == "running"`
means this read halted it for `halted_us` and let it run; `found == "halted"`
means it was read as found and left halted. An answer carrying neither `found`
nor `halted` (a Core older than decision 97 behind an api without the field)
says the halt state is unknown rather than guessing. An answer from an older
Core that still carries only `halted` may keep its current reading. The test
fixtures (`tests/test_livelog.py` and any other that builds a `mem-read`
answer) send what Core sends now: no `halted`, with `found`, `left`,
`halt_count`.

## Why now

`suite/058` runs in the same leg and lands after this; landing this first keeps
the atlas right at every step, since `found` is already in today's answer.

## Done when

- [ ] `live.py` no longer reads `halted` for a current Core's answer; the
      line says the same thing as today for a running core and an already
      halted one, and "unknown" for an answer with neither field.
- [ ] Tests cover all three cases.
- [ ] Gate green (`../../embarch-fleet/gate.md`, the Python bullet); any doc
      in `embarch-atlas/` that names the `halted` field updated. No new
      numbered decision.
