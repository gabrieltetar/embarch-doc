# 127 — compact `embarch-umbrella/open.md`

**State:** done — verbatim split: the install-core group (61, 69, 70, 72, 74, 75, 77) moved to embarch-umbrella/open/install-core.md; open.md out of reserve
**Scope:** umbrella
**Hardware:** none
**Owner:** no
**Compacts:** embarch-umbrella/open.md
**Size debt due:** 2026-12-18
**In flux:** no, for the remedy this task now takes: a verbatim split restates nothing (`DOC-BUDGET.md`'s split-first rule). The `install-core` items are still moving (grant, self-elevation), so the split rewords nothing.
**Must not delete:** every hardware-debt line that names a check to run (checks 13, 15, 17, 5, 10, the desk steps, `install-core`'s debts, the grant and its revoke, the container statement, the fingerprint copies) until its owner has run it, **and every check item inside those lines**: keeping a line while cutting what it asks the owner to look at is a deletion (EMB-669).

## What

`open.md` is at 4,860 of 5,120 B and leaves reserve at 3,919 B or less, after `umbrella/136` added the revoke's debt to the grant's. `umbrella/136` compacted it to 3,837 B by cutting check items out of the kept lines; that fold restored them (EMB-669), so the reserve is unpaid. Parked 2026-12-03 because `install-core` is still gaining halves.

**Unparked 2026-12-03 as a split, not a compaction.** `DOC-BUDGET.md`: "A full `open.md` of live questions is no squeeze: its debt is paid by a split into `open/<topic>.md`", and a verbatim move cannot cut a check item, which is the failure EMB-669 recorded. Move the `install-core` group **word for word** into a new `embarch-umbrella/open/install-core.md`: the items on `install-core` never having run elevated (decisions 61, 69, 70), `--agent-in-container`'s grant and its revoke (72, 77), the container statement (75) and the `core-fingerprint` copies (74). Leave one index bullet in `open.md` saying what that file holds without listing its items, as `embarch-core/open.md`'s index bullets do, and give the new file the same head as the other `open/` files in the suite. If the seam is better drawn another way, draw it, still verbatim. Reword nothing that moves; fix only relative links for the new directory, and check inbound links first.

Merging the four `install-core` entries into one checklist per platform waits until the owner has run any of them; this task does not do it.

## Done when

- [x] `open.md` is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives, in `open.md` or in the new file.
- [x] What moved is byte-identical to what it was in `open.md`, apart from relative links fixed for the new directory.
- [x] The human question is answered in the commit message: can `open.md` alone tell a reader where every open `umbrella` item lives?
