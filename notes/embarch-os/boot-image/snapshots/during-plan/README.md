# boot-image/snapshots/during-plan: a rollback while a plan runs

**Is rolling back the agent's world a consequence that asks the person, when a plan is running at the time?**

## What the owner's decisions already fix

- **Consequences ask first: touching hardware, pushing, sending, publishing** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **Plans run without the model; reasoning waits** ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)).
- **The agent is root of its VM; Core and the bench are on the sealed host** ([permissions/root](../../../permissions/root/card.md)). The host image carries the plan runner ([kernel/base](../../../kernel/base/card.md), option E, which the decided F builds on).
- **The unit of work is kept open** ([processes/unit](../../../processes/unit/card.md)).

## The facts that bear on it

- A proposed definition, not yet answered: **a consequence is an act whose effect survives a rollback of the box** ([permissions/01-consequences.md](../../../permissions/01-consequences.md#what-a-consequence-is), and its Open item 1).
- Core runs a Test, or a host study, itself after the person's go; **while a run is live, Core refuses every hardware call that is not the run's own**; a graceful stop runs Core's safe-off ([hil/12](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).
- **A rollback mid-plan that deletes the build a plan is about to flash would break the plan** ([filesystem/01-workspace.md](../../../filesystem/01-workspace.md#bench-box)).
- Recommended for updates: never during a plan, never while the bench lease is held ([03-updates.md](../../03-updates.md#bench-box)).
- **Inference**: if the plan runs on the host from artifacts kept outside the guest, a guest rollback cannot reach it; if any artifact sits inside the guest, it can.

## The options

- **A. Never a consequence.** The plan runs on the host from artifacts outside the guest, so a guest rollback cannot touch it.
- **B. Deferred.** The rollback waits until the running plan ends.
- **C. A consequence.** The plan is cancelled, Core's safe-off runs, and the rollback asks the person.
- **D. Allowed and recorded.** The plan runs on, and its result says the agent's world was rolled back during the run.
- **E. Refused while the bench lease is held**, whoever asks.

## Source

[02-snapshots.md](../../02-snapshots.md#open), Open item 4: whether a rollback is a consequence when a plan is running at the time.

The decision card: [card.md](card.md).
