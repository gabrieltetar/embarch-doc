# boot-image/snapshots/when: When does the box take a snapshot of the agent's world?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `boot-image/snapshots/when` |
| State | decided |
| Depends on | `kernel/family`, `processes/unit`, `boot-image/layers`, `boot-image/placement/journal` |
| Unblocks | `boot-image/snapshots/retention`, `boot-image/snapshots/during-plan`, `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state`, `boot-image/updates/rollback`, `bench-box/first-proof/rollback-step` |
| Recommended | G |

What triggers a snapshot of the agent's world. A rollback can only return to a snapshot that was taken, so the triggers decide what a rollback can lose, and which states a result, a flash or a proposal can name later. The leaf: [README.md](README.md); the Open item it answers: [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#open) item 2, whose idea lands in [02-snapshots.md](../../02-snapshots.md#bench-box). **What a snapshot at a gate costs is measured on the T480**: 54–110 ms plain, 0.23–0.37 s with the guest's filesystems frozen, no measurable cost to a build running through it, and a plain one comes back crash-consistent, like a power cut ([bench-box/t480-measured.md](../../../bench-box/t480-measured.md#snapshots-at-a-gate)).

## The options

The leaf's A and E keep their letters. **Both briefs added an option and both called it G**: the innovative brief's keeps G here, and the buildable brief's becomes H. Left off: the leaf's **B, before each change to the guest** (innovation 3, buildability 2): a hook inside the guest runs under the agent's root and can be skipped, and a config edit gives no warning; **C, on a timer** (1, 5), and **D, only on request** (2, 4), which are parts of H; **F, continuously** (3, 1): no mechanism checked.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Per task**, at its start | A snapshot when a task begins | A clean start for every task; one stock libvirt call | "Task" means only the runner's task while [processes/unit](../../../processes/unit/card.md) is kept open; a snapshot taken while the engineer works captures their system disk mid-edit | 2 | 3 |
| **E. At every reasoning step boundary** | So any step can be replayed or forked from its own state | Changes what the agent can do: every step has a state to return to | Needs `processes/unit` E, which is kept open; hundreds of snapshots per task make the qcow2 chain long (inference) | 4 | 2 |
| **G. Whenever the world is about to be cited** | The OS freezes the agent's current leaf into a node ([layers](../../layers/card.md) F) at every act whose record will name it: a build whose artifact goes to Core, a flash, a proposed diff, a push or a message, a result; at each step boundary when the unit of work has one (E); and on a named request (D). The node's hash goes into the act's record | Every consequence names the exact world it came from; every consequence leaves through a few host-side gates ([permissions/01-consequences.md](../../../permissions/01-consequences.md#how-the-os-tells-them-apart)), so the OS takes these snapshots and the agent cannot skip one; only cited nodes need keeping | Latency at each gate (freeze, snapshot, thaw), unmeasured; a guest agent inside a guest the agent is root of can refuse to freeze, leaving the snapshot crash-consistent (inference); Core is unchanged, so a snapshot exactly before a flash needs a host point between the guest and Core (inference) | 4 | 3 |
| **H. On request, on a timer, at each runner task and before an update** | One snapshot service on the host with four triggers, each calling the same libvirt snapshot; each snapshot records its name, its reason, who asked, and the head of Core's call log at that moment | A named request covers the agent's risky step and the first proof's break; the timer bounds what an unasked rollback loses; the runner's task start gives A's clean start without defining the unit; a snapshot before a guest update makes undoing it a revert | Snapshots are taken on a schedule, not where results come from; a result cites the latest one before it, not the state it ran in | 2 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate G, and the judge does: 3**: H's service (4) plus a hook at each gate. The log-append and proposal gates are host services already; a flash goes from the guest's `embarch-api` to Core, so either a host point sits in front of Core or the snapshot follows the flash's entry in Core's call log and is approximate. **The innovative brief did not rate H, and the judge gives it 2**: several known triggers in one service. **The briefs agree on the mechanism for the first box**: libvirt external, disk-only snapshots, a rollback being a revert and a guest restart ([kernel/family](../../../kernel/family/card.md)); not snapshots with running memory, since libvirt does not snapshot files shared over virtiofs and advises against reverting a guest that uses one to an earlier state ([libvirt virtiofs](https://libvirt.org/kbase/virtiofs.html), as the buildable brief read it).

## The innovative case

Every consequence is an exit through one of a few gates: Core's API, the network egress, the stores outside the snapshot. Those gates are where the world starts to matter outside itself, so they are where a snapshot pays: the node taken there is the one a result, a flash or a proposal will cite, and only cited nodes need keeping ([retention](../retention/card.md)). The gates are on the host, so the agent cannot skip one. A disk snapshot costs a new overlay file in QEMU or a new tree root in btrfs, so dozens a day are cheap (inference, unmeasured). "What was the agent's machine when it flashed this board" stops being a reconstruction.

## The buildable case

The triggers in the leaf do not exclude each other, and each covers a gap the others leave, so one service on the host takes all four. A named request covers "before toolchain upgrade" and the proof's deliberate break; the timer bounds the loss when nobody asked; the runner's task start gives a clean start for work handed to the box; a snapshot before a guest update makes rolling it back a revert. Each records the head of Core's call log, which is how [dut-state](../dut-state/card.md) finds the flashes since. Step boundaries wait on `processes/unit`, and gate hooks need a point in front of Core that the suite does not have.

## Recommendation

**G** (recommended), **reached through H**: the first box's snapshot service takes H's four triggers; G's gates are added at the host services already on each exit (the log append, the proposal), and at Core's API once a host point sits in front of it; step boundaries come if `processes/unit` lands on its E. It is the most innovative option the buildable case cannot sink: H is G with the gates not yet hooked, and the buildable case objects to a point in front of Core, which G can approximate from the call log until one exists. **What choosing it costs:** latency at every gate; snapshots that are crash-consistent when the guest will not freeze; a host point between the guest and Core, or an approximate node for each flash until there is one; and many nodes, which [retention](../retention/card.md) must collect.

## Decision

Owner, 2026-11-29: **G, reached through H.** The box snapshots the agent's world whenever it is about to be cited: before every act whose record will name it (a build whose artifact goes to Core, a flash, a proposed diff, a push or a message, a result), and the node's hash goes into the act's record. The first box's snapshot service takes four triggers: on request, on a timer, at each runner task, and before an update.

## Open

1. **How a host point sees a flash before Core runs it**, with Core unchanged.
2. **`bench-box/first-proof/rollback-step`** names this leaf in its Open item 1 and its recommendation needs "a snapshot at every task's start", which H's runner trigger gives; it does not list this card in its Depends on, and the owner's session adds it there.
