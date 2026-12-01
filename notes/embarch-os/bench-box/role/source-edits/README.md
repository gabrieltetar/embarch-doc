# bench-box/role/source-edits: whether the box's agent edits source

**Does the box's agent ever edit firmware source on a task it was handed, for example to try a one-line fix during a bisect?**

## What the owner's decisions already fix

- **The box builds from a commit, so every result traces back to source** ([round 4](../../../01-interview.md#round-4-the-fork)).
- **The box may host development, with the engineer working inside the agent's virtual machine** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)). The engineer's own edits on the box are therefore allowed; this leaf asks about the box's agent on a handed task.
- **Pushing is a consequence and asks** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **What the agent changes in its guest is kept as a diff it can propose as a commit** ([kernel/base](../../../kernel/base/card.md)); that rule covers the OS's definition, not firmware source.

## The facts that bear on it

- **"Uncommitted work: the agent makes a throwaway commit to test it, so 'a commit, always' holds"** (recommended, [16-idea-builds-from-a-commit.md](../../../16-idea-builds-from-a-commit.md#how-it-could-work)).
- **`embarch-api` never runs a tree-mutating `git` subcommand**; it builds the tree as it stands ([embarch-api/spec.md](../../../../../embarch-api/spec.md)). The agent itself may run `git` (inference).
- **"The box never hosts the engineer's editing"** in [01-role.md](../../01-role.md#what-the-box-never-does) is a recommendation written before round 8 (inference: overtaken by it).
- **Whether the box may build an uncommitted change, and how its result is marked**, is open in [apps/02-builds.md](../../../apps/02-builds.md#open) item 5.
- **The goal's first test**: an agent that keeps testing while the engineer is away, every result traced to a commit ([00-goal.md](../../../00-goal.md#what-would-make-it-worth-building)).

## The options

- **A. Never**: the checkout is read-only at the handed commit.
- **B. Only to localise**: logging or instrumentation on a throwaway commit, never a fix.
- **C. Fixes on a throwaway commit the box makes**, every result naming that commit and its parent; nothing leaves the box unasked.
- **D. C, and a fix that passes is offered to the engineer as a proposed commit**, a consequence that asks, as the guest's diff is under `kernel/base`.

## Links

- Source note: [bench-box/01-role.md](../../01-role.md#open), Open item 4.

The decision card: [card.md](card.md).
