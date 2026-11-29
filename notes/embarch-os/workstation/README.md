# notes/embarch-os/workstation: the engineer's normal computer

**EmbArchOS's second role, designed after the bench box** (owner, [round 4](../01-interview.md#round-4-the-fork)). The workstation is the normal computer the engineer develops firmware on: an editor, a working tree, their own LLM agent. It does not own the bench; it hands the [bench box](../bench-box/README.md) work through the [remote pipeline](../network/README.md) and reads back what the box found. Today that computer runs a conventional OS with EmbArch installed beside the engineer's tools ([goals](../../goals/00-goals.md#built-for)); this folder asks what changes when it runs EmbArchOS too. It serves N5 (be told apart from the person), N6 (be reached, and report) and N9 (prove what it did) from [02-method.md](../02-method.md#step-1-what-the-agent-needs), seen from the side that asks rather than the side that runs.

## Files

| File | Subtopic |
|---|---|
| [01-role.md](01-role.md) | What the workstation is for, what it keeps from a conventional computer, and what moves to the box |
| [02-handing-work-to-the-box.md](02-handing-work-to-the-box.md) | How the engineer and their agent hand the box a task and get a result back |
