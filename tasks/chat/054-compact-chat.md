# 054 — compact `embarch-chat/spec.md`

**State:** claimed by agent/chat/054-compact-chat, 2026-12-02 00:11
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

- [ ] `spec.md` is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
