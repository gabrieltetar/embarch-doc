# processes: the unit of work

**Status:** draft, 2026-11-29.

**What the OS starts, tracks, limits and kills.** In a classic OS that is a process: a running program with an ID, a parent and a share of CPU and memory. On a box whose main user is an LLM agent, the thing a person cares about is not the program but the piece of work: "test this commit against that plan". **The owner kept this open** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)); this note lays out the three options offered, as fairly as they can be.

## Decided

- **Open**: the unit of work ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)). "Tasks over sessions" was recommended and not taken. **Kept open again** (owner, 2026-11-29, [processes/unit](unit/card.md)), to decide once handing work from the main PC to the bench box has been tried; when the engineer develops at the box, the unit is their own session.
- **The box has its own agent**, which takes work from the engineer's agent, runs tests, sorts failures and reports (owner, [round 4](../01-interview.md#round-4-the-fork)). Whichever unit is picked has to carry that hand-over.
- **Plans run, reasoning waits** ([round 5](../01-interview.md#round-5-the-box-on-its-own)): whichever unit is picked has to survive the model going away mid-work ([02-plans-and-reasoning.md](02-plans-and-reasoning.md)).

## The three options

**A. Tasks over sessions** (recommended in round 2, not taken). The person or the engineer's agent submits a **task**; the OS tracks it from submission to a result. To carry it out, the OS starts **agent sessions**, as many as it needs, and **schedules tokens, context and bench time** among them as a classic OS schedules CPU and memory ([18-idea-tokens-are-a-resource.md](../18-idea-tokens-are-a-resource.md)). A session that dies does not lose the task.
- *For*: the unit is what the person asked for; a task outlives a session, a crash and a network outage. The suite already runs its own work this way: the fleet keeps short-lived workers on task files and lands their results ([embarch-fleet](../../../embarch-fleet/spec.md)).
- *Against*: the most new machinery; the OS has to know what "done" means for a task.

**B. Agent sessions.** The **session** is the process: started with limits (tokens, time, which tools), watched, and killed. Tasks, if any, live outside the OS, in whatever submitted the session.
- *For*: closest to how an agent runs today, one session at a time; limits are simple to state.
- *Against*: work that outlives a session, such as a long test plan or an outage, needs a home the OS does not provide.

**C. Classic processes.** **Programs stay the unit**; the agent is one privileged program among the build, Core and the rest.
- *For*: no new concept; every existing tool works.
- *Against*: the OS cannot say what the agent is doing or spending; everything this folder adds would sit outside the OS.

## Bench box

**Whatever the unit, the box needs to know** (recommended): who submitted the work and on whose authority ([permissions/02-identity.md](../permissions/02-identity.md)); which commit and plan it concerns ([filesystem/01-workspace.md](../filesystem/01-workspace.md)); which snapshot it started from ([boot-image/02-snapshots.md](../boot-image/02-snapshots.md)); what it may spend ([03-resources.md](03-resources.md)); and where its result goes.

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the hand-over from the workstation to the box ([workstation/02-handing-work-to-the-box.md](../workstation/02-handing-work-to-the-box.md)) is where the unit becomes visible; a task is easier to hand over than a session.

## Ideas

- **A task as a file** (inference, from the fleet): a task is a document the person can read, with a goal, inputs, a budget and a definition of done; the OS runs it, the agent never edits it.
- **Tasks that wait on the person**: a task can sit in "needs approval" without holding a session or a token.
- **A task's history is its evidence**: every session, plan and rollback it caused, in order ([filesystem/03-evidence.md](../filesystem/03-evidence.md)).
- **Kill by consequence** (recommended): killing a task that holds the bench lease releases the lease and leaves the hardware in a declared safe state.
- **Priorities by who asked**: the engineer's task pre-empts the box agent's own background task.

## Open

1. Carded → [processes/unit](unit/card.md): The unit of work: tasks over sessions, agent sessions, or classic processes.
2. Whether the box agent may start work of its own, with no one submitting it, for example re-running a plan overnight.
3. What "done" means for a unit, and who decides it: the plan's verdict, the agent, or the person.
4. Whether two units may run at once on one box, given one bench.
5. What happens to a unit when its submitter, the engineer's agent, disappears.
6. Whether the unit is visible to the person in the same words as to the agent.
