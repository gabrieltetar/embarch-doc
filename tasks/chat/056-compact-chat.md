# 056 — compact `embarch-chat/open.md`

**State:** blocked — chat is still moving; compact when open.md settles

**Unparks when:** a leg that touches embarch-chat/open.md, or the chat unit queue empties
**Scope:** chat
**Hardware:** none
**Owner:** no
**Compacts:** embarch-chat/open.md
**Size debt due:** 2026-12-18
**In flux:** yes
**Must not delete:** each open item's receipt (the file, symbol or test that pins it); the `last_session` entry's statement that "pending" is a transcript reading and not a live process.

## What

`open.md` is at 4,058 of 5,120 B, inside the reserve, after `chat/055` reworded the `last_session` entry. The chat panel is still moving (several chat units land per leg), so open items turn over quickly and a compaction now would be rewritten at once.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can `open.md` alone say what is unresolved in the chat panel today?
