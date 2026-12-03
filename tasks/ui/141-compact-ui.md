# 141 — compact `embarch-ui/spec/tabs.md`

**State:** blocked
**Scope:** ui
**Hardware:** none
**Owner:** no
**Compacts:** embarch-ui/spec/tabs.md
**Size debt due:** 2026-12-10
**In flux:** yes
**Unparks when:** the container-statement chain (core 200 and 202, api 233, ui 140) has landed its last unit and the Confirm tab's row has stopped changing.
**Must not delete:** the decision numbers in every tab row (56, 69, 99, 110, 111, 115 and the rest), and the Confirm row's account of the nonce, the person's token and the refusal reloading the card.

## What

`tabs.md` is at 9,264 of 10,240 B after `ui/140` added the container-statement line and the statement card to the Confirm row, which puts it in reserve. Answered by the unit that just worked in it: **the Confirm tab is still moving** (the statement chain's remaining units are ahead of it), so compacting its row now would state something about to change.

## Done when

- [ ] `tabs.md` is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can `tabs.md` alone answer what someone needs to work on the tabs today?
