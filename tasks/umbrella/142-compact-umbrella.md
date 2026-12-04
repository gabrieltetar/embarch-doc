# 142 — Compact umbrella's decisions/install.md

**State:** open
**Source:** `scripts/check-doc-size.py` — decisions/install.md in reserve after umbrella/140
**Scope:** umbrella
**Hardware:** none
**Owner:** no

**Compacts:** embarch-umbrella/decisions/install.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** decision 14's two first-run bugs (the native Linux leg missing the C dev package; the `ls | head` glob exiting 2 under `pipefail`), which are evidence and read as nothing once shortened; the `umbrella/140` UI-service paragraph.

## What

`decisions/install.md` is at 11106 of 12288 B. Compact it per `DOC-COMPACTION-PASS.md`.

## Why now

Reserve spent by umbrella/140.

## Done when

- [ ] `scripts/check-doc-size.py --pressure` shows the file `PAID`.
- [ ] Gate green.
