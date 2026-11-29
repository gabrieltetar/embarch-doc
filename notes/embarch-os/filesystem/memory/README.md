# filesystem/memory: what the box agent remembers

**What does the box agent remember across sessions, and in what form?**

## What the owner's decisions already fix

- **Memory is open**; "a bench journal" was recommended and not taken ([round 5](../../01-interview.md#round-5-the-box-on-its-own)).
- **The box has its own agent** that takes work, runs tests, sorts failures and reports ([round 4](../../01-interview.md#round-4-the-fork)); sorting a failure well needs to know what failed before.
- **The box is disposable** ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)): whatever the memory is, a rollback must not erase it ([boot-image/02-snapshots.md](../../boot-image/02-snapshots.md)).
- **The suite runs unchanged** ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)), so Core's run log, call log and protected store come with it ([filesystem/03-evidence.md](../03-evidence.md)).
- **The agent is outside the evidence chain** (HIL, [hil/09-trust-model.md](../../../hil/09-trust-model.md#the-claim)): a memory the agent writes is its belief, not evidence.

## The facts that bear on it

- **Core already keeps the fact half.** A hash-chained run log with its head in the protected store, and a call log of every hardware call made to it, refused ones included; retention may delete captures, never an entry ([hil/12-prevention.md](../../../hil/12-prevention.md#what-core-then-guarantees-in-code), items 2 and 3; [Core spec](../../../../embarch-core/spec.md) §2).
- **Each flash is a line in `flashed-images.jsonl`**, carrying the call-log entry it belongs to ([Core hardware routes](../../../../embarch-core/interfaces/hardware.md)).
- **On a service Core**, the key, both logs and the identity store live in Core's own store (decision 129, [auth.md](../../../../embarch-core/decisions/auth.md)); on an attested install only Core may write them ([hil/12-prevention.md](../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).
- **Core does not observe builds**: `embarch-api` sends the commit, dirty state and `west` version as claims ([apps/02-builds.md](../../apps/02-builds.md)). Nor does Core see agent sessions or rollbacks.
- **Before touching hardware, Core checks that the probe's serial is enrolled and its live hardware ID matches** ([Core spec](../../../../embarch-core/spec.md) §2), so a board has an identity to key lessons on.
- **While a study runs, every gated route but its cancel is refused**, even with the lease's token ([Core spec](../../../../embarch-core/spec.md) §2): a check that touches the bench cannot run during a run.
- **Memory files as agents keep them today**: short notes the agent curates, indexed and loaded at the start of a session ([filesystem/02](../02-memory.md#the-options), option B).

**Inferences, marked in the notes:** a journal holds facts, not lessons, and re-deriving a lesson from entries costs context each time; a memory file can be wrong or stale with nothing to check it against ([filesystem/02](../02-memory.md#the-options)); an SD card is a poor fit for many small writes ([bench-box/02-hardware.md](../../bench-box/02-hardware.md#storage)).

## Links

- Source note: [filesystem/02-memory.md](../02-memory.md), Open item 1; the idea behind option A: [20-idea-bench-journal.md](../../20-idea-bench-journal.md).
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md#filesystemmemory), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md#filesystemmemory).
