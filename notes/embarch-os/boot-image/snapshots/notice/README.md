# boot-image/snapshots/notice: who hears about a rollback

**May the agent roll its world back without telling anyone, or does every rollback reach the engineer?**

## What the owner's decisions already fix

- **The disposable box; consequences ask** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The box appends its state changes to its own signed log, which the workstation side copies** ([network/crosses](../../../network/crosses/card.md)); **the person's devices draw the two logs** ([ui/surface](../../../ui/surface/card.md)).
- **The OS composes a digest of what changed**, kept in the task's log ([shell/view](../../../shell/view/card.md)).
- **The engineer works inside the agent's VM** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).

## The facts that bear on it

- Recommended in [02-snapshots.md](../../02-snapshots.md#bench-box): **the rollback itself is recorded where the rollback cannot reach it**; the agent may roll back its own layer without asking, the engineer always, the OS automatically when the agent's layer no longer starts.
- A named risk: **a rollback that loses work the engineer wanted**, such as a build cache or a fix the agent made in passing ([12-idea-disposable-box.md](../../../12-idea-disposable-box.md#risks)).
- A precedent in the suite: on every service start, Core logs when it was stopped, so the gap is in its record ([hil/12](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).
- **Inference**: since round 8, a rollback of the guest can reach the engineer's own work, unless that work lives outside the rollback ([boot-image/snapshots/workspace](../workspace/README.md)).

## The options

- **A. Silent.** Recorded in the box's log only, read when someone looks.
- **B. In the next report.** Recorded, and named in the next digest or report the engineer reads.
- **C. Told at once.** Every rollback reaches the engineer as it happens.
- **D. By what it drops.** Silent when nothing unproposed is lost; told at once when it drops a change the agent never proposed, or touches the engineer's own work.
- **E. Asked while the engineer is in.** A rollback the agent starts while the engineer is working in the guest waits for the engineer.

## Source

[02-snapshots.md](../../02-snapshots.md#open), Open item 5: whether the agent may roll back without telling anyone, or every rollback reaches the engineer.

The decision card: [card.md](card.md).
