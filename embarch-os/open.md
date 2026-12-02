# embarch-os: open

**Status:** active, 2026-12-01.

Unresolved only. Current truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

- **The unit of work**, kept open by the owner until handing work from the main PC to the box has been tried ([card](../notes/embarch-os/processes/unit/card.md)). The task route comes after M5, so M4 and M5 take a task signed on the box itself (recommended), and that hand-off is not tried before then (inference). Unblocks when the task route carries one hand-off.
- **Which real regression the first hunt targets** (decision 57). Recommended: the `embarch-outpost` ring regression, bisected with `--first-parent`, the answer `fd3c9af` ([spec.md](spec.md) §4); the owner has not confirmed. Its grafted ztest is then the check each native_sim run is judged by (52).
- **What the main PC runs of EmbArchOS** ([card](../notes/embarch-os/boot-image/workstation/card.md), a draft). Nothing in the first proof waits on it, since its first rung there is dropped (53).
- **Smaller items the first proof meets**: the rule table's vocabulary ([card](../notes/embarch-os/bench-box/first-proof/plan-format/card.md) Open item 2); the tool that defines the images ([card](../notes/embarch-os/kernel/base/card.md) Open item 2); the nine cards kept open until the first proof has run ([round 9](../notes/embarch-os/01-interview.md#round-9-the-bench-box-and-boot-image-cards), row 8); and `embarch-os` has no `CLAUDE.md` with the Docs and Git sections yet, on any branch ([DOC-PROTOCOL.md](../DOC-PROTOCOL.md) §6).
