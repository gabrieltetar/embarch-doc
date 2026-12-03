# 141 — compact `embarch-ui/spec/tabs.md`

**State:** claimed by agent/ui/141-compact-ui, 2026-12-03 15:55
**Scope:** ui
**Hardware:** none
**Owner:** no
**Compacts:** embarch-ui/spec/tabs.md
**Size debt due:** 2026-12-10
**In flux:** no
**Must not delete:** the decision numbers in every tab row (56, 69, 99, 110, 111, 115 and the rest), and the Confirm row's account of the nonce, the person's token and the refusal reloading the card.

## What

`tabs.md` is at 9,264 of 10,240 B after `ui/140` added the container-statement line and the statement card to the Confirm row, which puts it in reserve. Answered by the unit that just worked in it: **the Confirm tab is still moving** (the statement chain's remaining units are ahead of it), so compacting its row now would state something about to change.

**Unparked 2026-12-03, from the refill sweep after `suite/067`'s fold.** The condition was "the Confirm tab's row has stopped changing": `tabs.md` has not changed since `ui/140` (02:56), the statement chain's other units (`api/244`, `core/211`, `umbrella/134`, `umbrella/136`, `doc/103`) have all landed without a `ui` follow-up, and no `ui` task or Fleet Ready issue is waiting on the Confirm tab. So the answer is now no.

## Done when

- [ ] `tabs.md` is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can `tabs.md` alone answer what someone needs to work on the tabs today?
