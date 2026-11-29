# notes/embarch-os/permissions: consequences, identity, approvals

**The classic part it replaces: users, groups and file permissions**, which decide who may read or write what. **EmbArchOS turns that around: on a box that rolls back to a snapshot, a file is cheap to get wrong, so permissions follow consequences, not files** (owner, round 3, [01-interview.md](../01-interview.md#round-3-human-view-agent-view-trust-audience)). The agent is root on the box. What it must ask for is any act whose effect outlives a rollback: touching hardware, pushing, sending, publishing. What is left is to tell the actors apart (the person, the box's agent, the workstation's agent) and to get a person's approval to a box with no screen. It serves **N3, to act on software without fear**, and **N5, to be told apart from the person** ([02-method.md](../02-method.md)).

The rollback mechanics are in [boot-image/02-snapshots.md](../boot-image/02-snapshots.md); the channel an approval travels on is in [network/](../network/README.md).

## Files

| File | Subtopic |
|---|---|
| [01-consequences.md](01-consequences.md) | **Decided: consequences ask.** What counts as a consequence, how the OS tells one from a free act, and how root on the box fits Core's own root of trust |
| [02-identity.md](02-identity.md) | The actors (person, box agent, workstation agent, plan runner, Core), the two scoped tokens Core has today, and signing each request |
| [03-approvals.md](03-approvals.md) | How a person's go reaches a box with no screen: a paired device, a button on the box, a passkey touch, a grant that covers a whole plan |
