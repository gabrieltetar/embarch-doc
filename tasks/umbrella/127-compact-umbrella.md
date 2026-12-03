# 127 — compact `embarch-umbrella/open.md`

**State:** blocked — install-core is still gaining halves (grant, self-elevation), so open.md is moving

**Unparks when:** the owner has run the install-core hardware debt or self-elevation lands, whichever is first
**Scope:** umbrella
**Hardware:** none
**Owner:** no
**Compacts:** embarch-umbrella/open.md
**Size debt due:** 2026-12-18
**In flux:** yes
**Must not delete:** every hardware-debt line that names a check to run (checks 13, 15, 17, 5, 10, the desk steps, `install-core`'s debts, the grant and its revoke, the container statement, the fingerprint copies) until its owner has run it, **and every check item inside those lines**: keeping a line while cutting what it asks the owner to look at is a deletion (EMB-669).

## What

`open.md` is at 4,860 of 5,120 B (reserve starts at 3,891) after `umbrella/136` added the revoke's debt to the grant's. `umbrella/136` compacted it to 3,837 B by cutting check items out of the kept lines; that fold restored them (EMB-669), so the reserve is unpaid. The `install-core` debts (decisions 61, 69, 70, 72) are four entries for one command and can be one entry per platform once the owner has run any of them.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can the install-core debt be read as one checklist per platform?
