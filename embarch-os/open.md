# embarch-os: open

**Status:** active, 2026-12-01.

Unresolved only. Current truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

- **The unit of work**, kept open by the owner until handing work from the main PC to the box has been tried ([card](../notes/embarch-os/processes/unit/card.md)). The task route comes after M5, so M4 and M5 take a task signed on the box itself (recommended), and that hand-off is not tried before then (inference). Unblocks when the task route carries one hand-off.
- **Where the proof firmware's history lives**, reopened by the owner on 2026-12-02. M4 needs it, with its check script (decision 52) and the planted commit.
- **What the main PC runs of EmbArchOS** ([card](../notes/embarch-os/boot-image/workstation/card.md), a draft). Nothing in the first proof waits on it, since its first rung there is dropped (53).
- **Smaller items the first proof meets**: the rule table's vocabulary ([card](../notes/embarch-os/bench-box/first-proof/plan-format/card.md) Open item 2); which regression to plant ([card](../notes/embarch-os/bench-box/first-proof/dut-and-plan/card.md) Open item 2); the tool that defines the images ([card](../notes/embarch-os/kernel/base/card.md) Open item 2); the nine cards kept open until the first proof has run ([round 9](../notes/embarch-os/01-interview.md#round-9-the-bench-box-and-boot-image-cards), row 8); and `embarch-os` has no `CLAUDE.md` or GitHub repo yet.
