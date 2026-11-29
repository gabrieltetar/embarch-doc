# 054 — compact `embarch-chat/spec.md` and `open.md`

**State:** open
**Scope:** chat
**Hardware:** none
**Owner:** no
**Compacts:** embarch-chat/spec.md, embarch-chat/open.md
**Size debt due:** 2026-12-06
**In flux:** no
**Must not delete:** spec.md's bullet on an expired sign-in (decision 125) and open.md's Sign in again line until the owner has seen it on a really expired login; the login and handoff bullets (101, 103, 105, 106, 109, 122).

## What

`spec.md` is 9,397 of 10,240 B and `open.md` 4,079 of 5,120 B after decision 125 added a bullet to each; `chat/051` had left them 25 B and 7 B under reserve. Compact both under `DOC-COMPACTION.md`. Answered by the session that added it: **the login surface is not still moving** once the owner's first real sign-in through the card is done.

## Done when

- [ ] `spec.md` and `open.md` are out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
