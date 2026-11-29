# notes/embarch-os/boot-image: one image, snapshots, rollback, updates

In a classic OS this layer is the boot loader, the installed system and the package manager: what is on the disk, how it got there and how it changes. **In EmbArchOS it is what makes the bench box disposable** (owner, round 3): the box is one known image, the agent's changes sit in a layer that can be rolled back to a snapshot, and what must outlive a rollback is kept apart from what a rollback undoes. It serves **N3** (act on software without fear) and **N9** (prove what it did), from [02-method.md](../02-method.md#step-1-what-the-agent-needs).

## Files

| File | Subtopic |
|---|---|
| [01-image.md](01-image.md) | One image for the whole box: what it holds, an untouchable base against a layer the agent owns |
| [02-snapshots.md](02-snapshots.md) | Snapshots and rollback, the mechanism of the disposable box, and what a rollback must never undo |
| [03-updates.md](03-updates.md) | Updating the OS base and the hosted suite, and who may start each |
