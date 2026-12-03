# 247 — The pinned HIL guide takes `doc/106`'s container sentence

**State:** done — guide/hil-guide.md copied byte for byte from suite/hil-guide.md; guide_cli red before, green after
**Source:** `embarch-api/decisions/guide.md` — decision 108: "the edit lands in `suite/hil-guide.md` (an `embarch-doc` unit), then the same text is copied over `guide/hil-guide.md` in an `embarch-api` unit"; `tasks/doc/106` rewrites that guide's container sentence without its relative link.
**Scope:** api
**Hardware:** none
**Owner:** no

## What

Once `doc/106` has landed, copy `suite/hil-guide.md` over `guide/hil-guide.md` in the `embarch-api` repo byte for byte, as `api/246` did. `tests/guide_cli.rs` is red wherever `embarch-doc` is a sibling from the moment `doc/106` lands until this copy does, so this is the next `api` unit after it. Do not reword anything here.

## Why now

Decision 108's copy step; without it every `api` unit's gate fails on a file it did not touch.

## Done when

- [x] `guide/hil-guide.md` equals `suite/hil-guide.md`; `tests/guide_cli.rs` passes against the sibling `embarch-doc`.
- [x] Gate green; `changelog.d/` fragment dropped.
