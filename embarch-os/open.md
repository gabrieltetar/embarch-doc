# embarch-os: open

**Status:** active, 2026-12-01.

Unresolved only. Current truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

- **The unit of work**, kept open by the owner until handing work from the main PC to the box has been tried ([card](../notes/embarch-os/processes/unit/card.md)).
- **When the hunt is handed from the main PC.** Decision 46 hands it from there, which needs the task route, after M5 (inference). Recommended: M4 and M5 take a task signed on the box itself; the owner has not confirmed that delay.
- **Which real regression the first hunt targets** (57). Recommended: the `embarch-outpost` ring regression, bisected with `--first-parent`, answer `fd3c9af` ([the search](../notes/embarch-os/bench-box/first-hunt-search.md)). M4 [ran it on the T480](../notes/embarch-os/bench-box/t480-measured.md#the-first-hunt) and found `fd3c9af`; the owner has not confirmed the case.
- **What judges a run of real firmware on native_sim.** 52 names the proof firmware's check script, which 57 replaced. The recommended case is decided by a ztest grafted onto each commit, so the graft is an input the result must name (30) (inference). M4 judged each step by that check's exit code, run in the hunt guest over SSH.
- **Two decided steps no milestone holds**: 49's digest naming the rollback and 46's morning report. M4 ran without either, its rollback a journaled revert with its reason. The milestones are the owner's, so where these land is too.
- **What the main PC runs** ([card](../notes/embarch-os/boot-image/workstation/card.md), a draft); the first proof no longer waits on it (53).
- **The notes stay after the fold.** [notes/](../notes/README.md) deletes a folded topic's notes; these decisions rely on the cards for options and rejected alternatives ([DOC-COMPACTION.md](../DOC-COMPACTION.md) §5), so `notes/embarch-os/` stays: an exception for the owner to confirm.
- **Smaller items M3 to M5 meet**:
  - the rule table's vocabulary ([card](../notes/embarch-os/bench-box/first-proof/plan-format/card.md) Open item 2), and whether a bisect skips a commit that does not build ([card](../notes/embarch-os/bench-box/role/sorting/classes/card.md) Open item 1);
  - one grant over several runs, which M5's host studies with no prompt stand in for ([card](../notes/embarch-os/bench-box/first-proof/scope/card.md) Open item 1);
  - which DK, and 1.8 or 3.3 V ([card](../notes/embarch-os/bench-box/first-proof/dut-and-plan/card.md) Open items 1 and 5);
  - the OS-commit field on a stock host, "stock, unpinned" in M4's result for now ([card](../notes/embarch-os/bench-box/first-proof/report/card.md) Open item 2);
  - whether a native_sim ztest can fail as a host study on the DK, as M5 needs: untried;
  - the tool that defines the images ([card](../notes/embarch-os/kernel/base/card.md) Open item 2);
  - the nine cards kept open until the first proof has run ([round 9](../notes/embarch-os/01-interview.md#round-9-the-bench-box-and-boot-image-cards), row 8);
  - `embarch-os`'s `CLAUDE.md` is on its local first-proof branch only, and points at the notes rather than this folder ([DOC-PROTOCOL.md](../DOC-PROTOCOL.md) §6).
