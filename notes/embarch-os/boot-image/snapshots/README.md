# boot-image/snapshots: snapshots and rollback, one decision per leaf

The leaves split the Open list of [02-snapshots.md](../02-snapshots.md#open), plus when a snapshot is taken, from [12-idea-disposable-box.md](../../12-idea-disposable-box.md#open). Item 1 of that list, what "root on the box" covers, is answered at [permissions/root](../../permissions/root/card.md) and has no leaf here.

| Leaf | The question |
|---|---|
| [when/](when/README.md) | When does the box take a snapshot of the agent's world? |
| [workspace/](workspace/README.md) | Do the test workspaces sit inside the rollback scope or outside it? |
| [build-cache/](build-cache/README.md) | Does the build cache sit inside the rollback scope or outside it? |
| [retention/](retention/README.md) | How many snapshots are kept, and for how long? |
| [during-plan/](during-plan/README.md) | Is a rollback a consequence when a plan is running? |
| [notice/](notice/README.md) | May the agent roll back without telling anyone? |
| [dut-state/](dut-state/README.md) | What does a rollback do about a DUT flashed from the world it rolls back? |
