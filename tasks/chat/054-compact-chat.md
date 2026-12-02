# 054 — compact `embarch-chat/spec.md`

**State:** done — spec.md 9397 to 8947 B; 89 and 90 bullets split verbatim to spec/cli-lines.md
**Scope:** chat
**Hardware:** none
**Owner:** no
**Compacts:** embarch-chat/spec.md
**Size debt due:** 2026-12-06
**In flux:** no
**Must not delete:** spec.md's bullet on an expired sign-in (decision 125); the login and handoff bullets (101, 103, 105, 106, 109, 122).

## What

`spec.md` is 9,397 of 10,240 B after decision 125 added a bullet; `chat/051` had left it 25 B under reserve. Compact it under `DOC-COMPACTION.md`. Answered by the session that added it: **the login surface is not still moving** once the owner's first real sign-in through the card is done.

## Done when

- [x] `spec.md` is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.

## Done

Moved the CLI-lines bullet (89) and the background-agent report bullet (90) verbatim to `embarch-chat/spec/cli-lines.md` (938 B), pointer left in `spec.md`; 9,397 to 8,947 B, out of reserve. Human question: `spec.md` alone answers what someone needs to work on the component today (what it is, how it works, invariants, non-goals); the two moved bullets are edge detail behind a one-line pointer. No inbound links to them existed outside spec.md. No hardware debt.
