# notes/embarch-os/processes: the unit of work, plans against reasoning, budgets

In a classic OS this layer is processes and the scheduler: the unit the OS starts, limits and kills, and how CPU and memory are shared among them. **In EmbArchOS the unit itself is open** (owner, round 2): it might be a task, an agent session, or a classic process. What is decided is that **the box runs two kinds of work, plans that need no model and reasoning that does**, and that plans keep running when the network drops (owner, round 5). This folder also holds the resources an agent runs out of, which a classic scheduler does not know: tokens, context and bench time. It serves **N7** (keep working without the model) and **N8** (spend within a budget), from [02-method.md](../02-method.md#step-1-what-the-agent-needs).

## Files

| File | Subtopic |
|---|---|
| [01-unit-of-work.md](01-unit-of-work.md) | **Open**: what the OS starts, tracks and kills: tasks over sessions, agent sessions, or classic processes |
| [02-plans-and-reasoning.md](02-plans-and-reasoning.md) | The two kinds of execution, what a plan is, and what queues while the box is offline |
| [03-resources.md](03-resources.md) | CPU and memory for builds, tokens, context, bench time and the bench lease |
