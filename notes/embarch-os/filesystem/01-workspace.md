# filesystem: the workspace

**Status:** draft, 2026-11-29.

**Where the source and the build live on the bench box.** On the engineer's computer a workspace is a working tree that changes by the minute, with uncommitted edits, stale builds and files nobody remembers adding. **A test on the bench box receives a commit and builds that** (owner, round 4). The box may also host development since [round 8](../01-interview.md#round-8-the-keystone-cards-and-the-first-machines), inside the agent's virtual machine, but a test's workspace can therefore be something a working tree cannot: **exactly one commit, clean, and known.**

## Decided

- **The bench box runs tests from a commit, and may also host the engineer's development inside the agent's virtual machine** (owner, [round 4](../01-interview.md#round-4-the-fork), revised in [round 8](../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).
- **The box builds from a commit, so every test result traces back to source** ([round 4](../01-interview.md#round-4-the-fork)).
- **What the pipeline carries, including how a commit reaches the box, is open** ([round 4](../01-interview.md#round-4-the-fork), [network/03-what-crosses.md](../network/03-what-crosses.md)).

## Bench box

**A workspace per commit** (recommended): the box checks out the commit into a tree of its own, builds it, and records the commit's hash with the build. Two commits never share a tree, so a build from one cannot pick up a file from the other.

**The source tree is read-only to the agent** (recommended). The HIL trust model lists a dirty tree and a hand-reflashed board among the ways a run ends up measuring something other than what the report names, and records the commit and dirty state **as the build's claim**, apart from what Core observed ([hil/09](../../hil/09-trust-model.md#what-goes-wrong-when-an-agent-drives-a-bench), F4). A box whose agent cannot edit the tree it is testing removes the dirty state at the source. A fix the box agent proposes becomes a new commit, not an edit in place.

**The build cache sits beside the workspaces, not inside them** (recommended): toolchain downloads and module trees shared across commits, so the second build of a project is fast. **Inference**: a firmware project's module tree (for Zephyr, the west workspace) is large and slow to fetch, which is why it is worth sharing; whether it can be shared safely across commits that pin different module versions is open.

**Inside or outside the rollback?** The workspace is disposable, but a rollback mid-plan that deletes the build a plan is about to flash would break the plan ([boot-image/02-snapshots.md](../boot-image/02-snapshots.md)). Recommended: a workspace lives as long as the work that uses it, then goes, whatever the snapshot does.

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the workstation keeps the engineer's working tree exactly as today; EmbArchOS adds only the step that turns "test what I have" into a commit the box can take.

## Ideas

- **Uncommitted work becomes a commit** (recommended): the workstation pushes a throwaway commit for the box to test, so the box never tests a tree it cannot name.
- **A workspace is named by its commit** (inference): the agent asks for "the build of `abc123`", not for a path.
- **Build once, flash many**: one build of a commit serves every plan that tests it, and its hash is checked before each flash.
- **The box keeps the last N builds** of each project, so a bisection between two known commits needs no rebuild.
- **Bisection as a plan** (inference): the box agent turns "which commit broke this" into a plan that builds and tests commits in turn, with no model call between them.

## Open

1. How a commit reaches the box: the box pulls from the project's remote, or the workstation sends it over the pipeline.
2. Whether the box may test a commit that exists only on the workstation, not on any remote.
3. Whether the build cache is shared across projects, or one per project.
4. Whether the box agent may ever edit source on the box, for example to try a one-line fix before proposing it.
5. Where the workspace sits relative to the rollback scope.
6. How much storage the box keeps for builds, and what is pruned first.
