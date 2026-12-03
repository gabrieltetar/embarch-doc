# 201 — compact `embarch-core/interfaces/hardware.md`

**State:** done — hardware.md 11112 -> 10733 B, out of reserve; /status row keeps field set and test pointer
**Scope:** core
**Hardware:** none
**Owner:** no
**Compacts:** embarch-core/interfaces/hardware.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** the `/status` row's whole-field-set statement and its pointer to the test that pins the keys (decisions 13, 67, 68, 93, 129, 162, 165); the flash and bootload routes' refusal lists.

## What

`interfaces/hardware.md` is at 11,112 of 12,288 B (reserve starts inside the last 1,229 B) after `core/200` added the `statement` field to the `/status` row. The `/status` row is one long cell that restates each field's decision; it can lose the rationale that the decisions already carry, keeping the field set and shapes.

## Done when

- [x] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [x] The human question is answered in the commit message: can the `/status` row's per-field rationale move wholly to its decisions?
