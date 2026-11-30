# boot-image/snapshots/notice: May the agent roll back without telling anyone, or does every rollback reach the engineer?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/snapshots/notice` |
| State | kept-open |
| Depends on | `network/crosses`, `ui/surface`, `shell/view`, `boot-image/layers`, `boot-image/placement/journal`, `boot-image/snapshots/workspace`, `boot-image/snapshots/retention`, `boot-image/snapshots/during-plan` |
| Unblocks | `bench-box/first-proof/rollback-step` |
| Recommended | F |
| Needed by | after the first proof |

Who hears about a rollback, and when. The named risk is a rollback that loses work the engineer wanted, such as a fix the agent made in passing ([12-idea](../../../12-idea-disposable-box.md#risks)); the opposite risk is a stream of notices the engineer learns to ignore. The leaf: [README.md](README.md); the Open item it answers: [02-snapshots.md](../../02-snapshots.md#open) item 5.

## In plain words

When the box rolls its own software back, when do you hear about it?

- **A, never told:** it is in the box's log if you look.
- **B, in the next report:** with a list of what it threw away.
- **D, depending on what was lost:** at once if it threw away work nobody saved, otherwise not.
- **F, logged, interrupted only for lost work:** every rollback is a log entry with what changed, shown with the next report with one tap to go back; you are told at once only when it threw away a change nobody had saved anywhere.

## The options

The leaf's A, B and D keep their letters; F is the innovative brief's. Left off: the leaf's **C, told at once** (innovation 1, buildability 3): an alert per event, which teaches the person to ignore alerts, over a push path the first box does not have; **E, asked while the engineer is in** (2, 3): the host would have to know the engineer is working in the guest, a signal that comes from inside the agent's root.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Silent** | Recorded in the box's log only, read when someone looks | An entry in the task log | A lost fix is found only by someone who goes looking | 1 | 5 |
| **B. In the next report** | Recorded, with what it dropped as `virt-diff` lists it between the snapshot and the disk being discarded ([virt-diff](https://libguestfs.org/virt-diff.1.html)), and named in the next digest or report | The digest tool lists rollbacks since the last report; with the engineer's trees outside every snapshot ([workspace](../workspace/card.md)), a rollback cannot drop the engineer's work, the case C and E exist for | A fix the agent made in passing may be collected before tomorrow's report is read | 2 | 4 |
| **D. By what it drops** | Silent when nothing unproposed is lost; told at once when a rollback drops a change the agent never proposed, or touches the engineer's work | Notice in proportion to loss | Telling proposed from unproposed needs a record of proposed diffs, which does not exist yet; "at once" needs a push path | 3 | 3 |
| **F. The rollback is an entry with its diff, and only an orphan interrupts** | Every rollback appends an entry to the box's log ([journal](../../placement/journal/card.md)): the node left, the node returned to, why, and a short diff of the two. The person's devices draw it with the next digest, with one action that returns to the branch left. The person hears at once only when the branch left holds an **orphan**, a change no proposal, result, name or lesson cites; before that, the agent is asked to propose it or say why not | The engineer never silently loses work the agent did, and never reads about a rollback that lost nothing; under [layers](../../layers/card.md) F nothing is deleted at the rollback, so the orphan is raised before [retention](../retention/card.md) collects it, while it can still be saved | A short diff of two disk states needs a summary of a filesystem diff; "orphan" needs retention's citation index; "at once" needs a push path | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 3**, D's rating: F is B's entry and diff plus D's rule keyed to citations instead of proposals, new code across the journal, retention and the snapshot service, with no part unproven. The briefs agree that every rollback is an entry where no rollback can reach it, carrying what it dropped, and that the engineer's trees sit outside the rollback; they differ on whether anything interrupts.

## The innovative case

Under [network/crosses](../../../network/crosses/card.md) a rollback is already an entry in a log that reaches the person's devices, so "silent or told" is a question of priority, not delivery. Under layers F nothing is deleted at the rollback; what can be lost is what retention later collects, an uncited branch. The moment that matters is therefore not the rollback but the orphan, and F raises it then. The diff is the [02-snapshots.md](../../02-snapshots.md#ideas) idea, "diff two snapshots, in few tokens", carried in the record, and the named risk gets a mechanism instead of a warning.

## The buildable case

Every rollback is an entry in the host's task log, out of every rollback's reach, naming the snapshot, who asked, why, and what it dropped as `virt-diff` lists it; the digest and the next report name it. With the engineer's trees on the kept disk, a rollback cannot drop the engineer's work. A rollback the engineer starts is theirs and needs no notice. D grows out of the same list once proposed diffs are recorded; a push path is a week once a channel exists (inference).

## Recommendation

**F** (recommended), **reached through B**: the first box records every rollback with `virt-diff`'s list and names it in the next digest and report; the orphan interrupt arrives once results, proposals and lessons cite nodes and the person's devices have a push path. It is the most innovative option the buildable case cannot sink: B is F without the orphan rule, and the buildable case's costs, the record of proposals and the push path, are costs of when, not of whether. **What choosing it costs:** a short, readable diff of two disk states; retention's citation index; a push path to the person's devices; one action that returns to the branch left; and a step where the agent proposes an orphan or says why not before it is collected.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **A diff of two disk states in few tokens**: package lists and changed configuration are easy; arbitrary file changes need a summary of `virt-diff`'s or `btrfs send`'s output, which is new code (inference).
2. **The push path** to the person's devices, which the first box's read-only task page does not have ([ui/surface](../../../ui/surface/card.md)).
3. **[bench-box/first-proof/rollback-step](../../../bench-box/first-proof/rollback-step/card.md)** names this leaf in its Open item 1 (how the agent is told) and does not list it in its Depends on; the owner's session adds it there.
