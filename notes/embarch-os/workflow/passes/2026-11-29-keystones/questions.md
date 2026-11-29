# passes/2026-11-29-keystones: the questions

**Status:** draft, 2026-11-29.

The keystone pass: the nine questions the notes already lay out with options, argued by the two advocates before the owner answers them. **The owner chose to argue them before asking, 2026-11-29**, and asked whether the base should be settled first. This pass has no explorer: each question below already has a note that serves as its leaf research. The judge writes each leaf's `README.md` from that note.

**The base is split in two.** Whether the kernel is Linux or one built for EmbArchOS changes how isolation, snapshots and drivers work, so it is asked first. Which shape of Linux (a new userland, a stock distribution, an immutable image) is asked later, because [kernel/01-base-options.md](../../../kernel/01-base-options.md#ideas) recommends choosing it once the layers above have said what they need (recommended).

| Leaf id | The question | Source note and Open item | Likely depends on |
|---|---|---|---|
| `kernel/family` | Does EmbArchOS run on the Linux kernel, or on a kernel built for it, such as a Rust microkernel? | [kernel/01-base-options.md](../../../kernel/01-base-options.md#open) items 1 and 3; [kernel/02-what-the-box-needs.md](../../../kernel/02-what-the-box-needs.md) | — |
| `permissions/root` | The agent is root on the box, yet the HIL notes keep Core under its own OS account so the agent cannot read its token: how are the two reconciled? | [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#the-tension) item 1; [kernel/02](../../../kernel/02-what-the-box-needs.md#open) item 2; [hil/12-prevention.md](../../../../hil/12-prevention.md) | `kernel/family` |
| `processes/unit` | What is the unit of work on the box: a task, an agent session, or a classic process? | [processes/01-unit-of-work.md](../../../processes/01-unit-of-work.md#open) item 1 | `kernel/family` |
| `shell/view` | How does the box agent see what is attached, running and changed? | [shell/01-agent-view.md](../../../shell/01-agent-view.md#open) item 1 | `processes/unit` |
| `filesystem/memory` | What does the box agent remember across sessions, and in what form? | [filesystem/02-memory.md](../../../filesystem/02-memory.md#open) item 1 | `processes/unit` |
| `network/crosses` | What does the remote pipeline carry between the box and the workstation? | [network/03-what-crosses.md](../../../network/03-what-crosses.md#open) item 1 | `permissions/root`, `processes/unit` |
| `ui/surface` | How does the engineer watch and steer a box that has no screen? | [ui/01-human-surface.md](../../../ui/01-human-surface.md#open) item 1 | `network/crosses` |
| `drivers/pins` | How do the box's own pins reach the DUT while Core, which sees instruments as USB serial devices, stays unchanged? | [drivers/02-box-pins.md](../../../drivers/02-box-pins.md#open) item 1 | `kernel/family` |
| `kernel/base` | On the kernel chosen, what does the rest of the base look like: a new userland, a stock distribution with an agent layer, or an immutable image with an agent layer? | [kernel/01-base-options.md](../../../kernel/01-base-options.md#open) item 1 | `kernel/family`, `permissions/root`, `shell/view` |

"Likely depends on" is this pass's starting guess. The judge sets each card's final Depends on and Unblocks from the briefs.

## Open

1. Answered by the owner, 2026-11-29: `kernel/base` was asked in this round, after the other eight ([kernel/base](../../../kernel/base/card.md)). It was asked whether `kernel/base` is asked in this round at all, or only once the layer folders have each had a research pass.
