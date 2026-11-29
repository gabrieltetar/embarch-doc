# filesystem: memory

**Status:** draft, 2026-11-29.

**What the box's agent knows when a new session starts.** A model keeps nothing between sessions; whatever the agent remembers is something the OS stored and handed back. **The owner kept this open** ([round 5](../01-interview.md#round-5-the-box-on-its-own)); this note lays out the two options offered and a third that combines them.

## Decided

- **Lessons that test themselves, on Core's logs** (owner, 2026-11-29, [filesystem/memory](memory/card.md)): Core's logs and a task log are the journal, lessons cite their entries, and each lesson about the bench or the board carries a model-free check the box re-runs inside a grant, retiring the lesson when it fails. In round 5 the question was left open, and "a bench journal" was recommended and not taken ([round 5](../01-interview.md#round-5-the-box-on-its-own)).
- **The box has its own agent** that takes work, runs tests, sorts failures and reports ([round 4](../01-interview.md#round-4-the-fork)). Sorting a failure well needs to know what failed before.
- **Disposable box** ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)): whatever the memory is, a rollback must not erase it ([boot-image/02-snapshots.md](../boot-image/02-snapshots.md)).

## The options

**A. A bench journal** (recommended in round 5, not taken). **The OS keeps an append-only record of every build, flash, test and failure on that bench.** The agent reads it as long-term memory, and the same record serves as evidence ([20-idea-bench-journal.md](../20-idea-bench-journal.md)).
- *For*: written by the OS, not by the agent, so it records what happened rather than what the agent believed; it never drifts, because nothing in it is edited; it is the same record a reader checks later ([03-evidence.md](03-evidence.md)).
- *Against*: it holds facts, not lessons. "This board's USB enumerates late after a cold reset" is a conclusion the journal does not draw; the agent has to re-derive it from entries each time, which costs context.

**B. Agent memory files.** **Notes the agent writes and curates itself**, as Claude Code does today: a lesson, a quirk, a preference, each a short file, indexed and loaded at the start of a session.
- *For*: the agent keeps conclusions, which are cheap to load; it works today.
- *Against*: a memory is the agent's belief, and can be wrong or stale with nothing to check it against; the HIL trust model keeps the agent's word out of the evidence for the same reason ([hil/09](../../hil/09-trust-model.md#the-claim)).

**C. Both, linked** (inference, not offered in round 5). The journal holds the facts; memory files hold the agent's lessons, **and every lesson cites the journal entries it was drawn from**. A lesson whose entries are contradicted by a newer entry is flagged as stale.

## Bench box

**Whatever the option, the box needs** (recommended): memory that survives a rollback; memory per bench, since two benches with the same board can behave differently; memory per project, since a lesson about one firmware does not hold for another; and a way for the agent to load only what bears on the current work ([shell/02-context-shaping.md](../shell/02-context-shaping.md)).

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the engineer's agent keeps its own memory; whether it may read the box's memory is a question for [17-idea-agent-to-agent.md](../17-idea-agent-to-agent.md).

## Ideas

- **The journal answers questions, not the agent's recall** (recommended under A or C): "when did this test last pass on this bench" is a query, returned in one line.
- **A morning summary**: the box writes the night's journal entries into a short note the agent and the engineer read first.
- **Forgetting on purpose**: lessons expire unless a new journal entry confirms them.
- **The person can strike a memory** (recommended under B or C), and the strike is itself recorded.
- **Memory follows the board, not the box** (inference): when a DUT moves to another bench, what was learned about it moves with it.

## Open

1. Carded → [filesystem/memory](memory/card.md): Which option: a bench journal, agent memory files, or both linked.
2. Whether the journal, if there is one, is also the evidence store, or a separate record.
3. Who may edit or delete memory: the agent, the person, nobody.
4. Whether memory is per bench, per project, per board, or all three.
5. Whether the engineer's agent can read the box agent's memory.
6. How much memory the agent loads at the start of a session, and who chooses it.
