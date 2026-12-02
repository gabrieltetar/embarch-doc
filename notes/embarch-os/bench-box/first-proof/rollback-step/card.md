# bench-box/first-proof/rollback-step: Does the deliberate break and rollback belong in the first proof or a second?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/first-proof/rollback-step` |
| State | decided |
| Depends on | `kernel/family`, `permissions/root`, `bench-box/first-proof/scope` |
| Unblocks | — |
| Recommended | E |

Whether step 7 of the proof, the agent breaking the box's software on purpose and the box rolling back, is in the first proof, and in what form. Under Linux twice the agent's world is a virtual machine and nobody is root of the host ([kernel/family](../../../kernel/family/card.md), [permissions/root](../../../permissions/root/card.md)); for the first proof a rollback is a disk snapshot and a restart, since a snapshot that keeps running memory is a developer preview. What a rollback must never undo (the evidence, the journal, the pairing keys, Core's store, the approvals, the queue, and the record of the rollback itself) sits on the host ([boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md#bench-box)). The leaf: [README.md](README.md); the Open item it answers: [04-minimum-box.md](../../04-minimum-box.md#open) item 3.

## The options

The leaf's A, B and D keep their letters; E is the innovative brief's. The leaf's **C, measuring a disk and a running-memory rollback** (innovation 3, buildability 2), is left off: a running-memory snapshot is a developer preview, and a resumed clone replays randomness and network identity ([kernel/family](../../../kernel/family/card.md)); the measurement can ride along in a later run ([kernel/family](../../../kernel/family/card.md) Open item 1).

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. In the first proof, as a disk snapshot of the guest and a restart** | An internal qcow2 snapshot taken and applied with the guest shut down (`qemu-img snapshot -c`, `-a`, [qemu-img(1)](https://manpages.debian.org/trixie/qemu-utils/qemu-img.1.en.html)), as step 7 after the report; internal because a libvirt revert to an external snapshot was not confirmed in a release in what the buildable brief read | Stock tools, about half a day (inference); the one step that tests where things live: the task log, the result objects, Core's store and the pairing keys must all sit outside the guest, and a revert shows whether they do; a wrong placement found here costs a configuration change rather than a night's results | A demonstration on cue, at a moment nothing else is running | 2 | 4 |
| **B. In a second proof** | Once build, flash, run and report work | Nothing now | Defers the one claim that makes the box disposable | 1 | 5 |
| **D. In the first proof, during a running plan** | A plan on the host finishes while the guest rolls back | Shows the two-machine split under load | The runner must sit on the host so the revert cannot take it down, which the boot-image pass decides; a host study long enough to span the revert; the lease token held in the guest is lost and idles out after 30 minutes ([Core spec](../../../../../embarch-core/spec.md) §2) | 3 | 3 |
| **E. A break the box recovers from on its own, mid-task** | During the overnight hunt ([scope](../scope/card.md)), between two bisect steps, the agent breaks its guest so that it no longer boots. The host's plan finishes the run in progress; **the OS sees the guest fail to start and restores it** from the snapshot taken when the task began; the next reasoning step opens in the restored guest with a digest that names the rollback ([shell/view](../../../shell/view/card.md)); the hunt completes, and the report lists the rollback. No person acts | Shows "a mistake costs a rollback, not a reinstall" happening unattended in the middle of real work; exercises the rollback record that must survive and the OS's own rollback when the agent's layer no longer starts; uses A's mechanism and no hardware beyond the proof's; breaking between steps keeps a DUT flashed from a rolled-back guest out of the proof ([boot-image/02](../../../boot-image/02-snapshots.md#open) item 6) | A watchdog on the host to see that the guest no longer starts (inference: the hypervisor's exit status, or a heartbeat over the guest's socket); whatever the guest held since the snapshot is lost, a build cache included; the runner must sit on the host, as for D | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate E, and the judge does.** E is 3: A's mechanism, plus a host watchdog and a runner on the host that resumes the task, each new code; the same order as D. The briefs agree that the mechanism is a disk snapshot and a restart; they differ on when it runs, on cue after the report or unattended in the middle of a task.

## The innovative case

The note's step 7 is a demonstration on cue. Under Linux twice the stronger claim is that the host's work and the record do not notice, and the guest heals itself: the host's plan finishes, the OS restores the guest, the task resumes from its host-side log, and the digest tells the agent what happened. E shows the split, the automatic recovery and the task surviving it, with A's mechanism and between plan steps, where the runner already stops.

## The buildable case

A is the cheapest step in the proof and the only one that tests where things live: the task log, the result objects, Core's store and the pairing keys must all sit outside the guest, and a revert is the test that shows they do. Found in the proof, a wrong placement costs a configuration change; found on the agent's first real mistake, it costs that night's results. The break is the agent's, the revert the host's, both with stock QEMU tools, and the proof records which snapshot was applied and that the evidence on the host was untouched. D and anything unattended need the runner on the host, which the boot-image pass decides.

## Recommendation

**E** (recommended), **reached through A**: the first time the rollback runs, it is A's step 7 on cue after the report, which tests where things live; E then runs the same disk snapshot unattended mid-hunt, once the runner sits on the host. It is the most innovative option the buildable case cannot sink: that case's argument for A, that a revert tests placement, holds for E too, under load; its objection to D, the runner's placement and the lost lease, is shared by E and settled by the boot-image pass. **What choosing it costs:** a host watchdog that notices a guest that will not start; a runner on the host that resumes a task after a restore; a snapshot at every task's start; the lease taken again after the restore; build caches lost until the boot-image pass keeps them outside the rollback; and breaks timed only between steps.

## Decision

Owner, 2026-11-29: **E, reached through A.** During the overnight hunt the agent breaks its guest so that it no longer boots; the host's plan finishes the run in progress, the OS sees the guest fail to start and restores it from the snapshot taken at the task's start, and the next reasoning step opens with a digest that names the rollback. The first time, the rollback runs on cue after the report as a disk snapshot and a restart.

## Open

1. **The boot-image pass's leaves, not yet carded**: `boot-image/snapshots/when` (when a snapshot is taken), `boot-image/snapshots/notice` (how the agent is told), and `boot-image/placement` (where the runner and the journal live).
2. **Whether a running-memory rollback pays for itself** over a disk snapshot ([kernel/family](../../../kernel/family/card.md) Open item 1); C can ride along in a later run.
3. **Whether "a mistake costs a rollback, not a reinstall"** is one of the goal's tests at all; the owner has not confirmed the four tests ([00-goal.md](../../../00-goal.md#open) item 1).
4. **The host's watcher and restore E needs**, measured on the T480 by the M4 spike ([t480-measured](../../t480-measured.md#restoring-a-guest-that-will-not-boot)): a watcher armed on the guest's QMP reset event saw a zeroed boot sector at 0.10 s, a deleted kernel at 0.5 s and a kernel panic at 4.1 s, and caught a missing mount only at its 60 s deadline; a restore to a new leaf on the task-start node took 10.1–11.6 s over 6 runs, the broken leaf kept as a branch. Untried: the host plan finishing its run across the break, and the digest that tells the next step.
