# Idea: the disposable box

**Status:** draft, 2026-11-29.

The owner's answer in round 3 ([01-interview.md](01-interview.md#round-3-human-view-agent-view-trust-audience)): the agent is root, the box rolls back, and consequences ask.

## The idea

The agent is root on the box. The OS can roll the whole box back to a snapshot, so a software mistake is cheap. **Only acts with real consequences ask first**: touching hardware, pushing, sending, publishing. **Permissions follow consequences, not files** (owner).

## Why it is new

On a conventional computer the agent runs as the engineer's user, and permissions guard files. A broken package or config costs a reinstall, so agent tools ask before every command. The engineer ends up approving file edits that do not matter, while the acts that do matter, such as a flash or a push, look like any other command. The HIL notes list what an agent can already do as the engineer's user ([hil/12-prevention.md](../hil/12-prevention.md#the-adversary)).

## How it could work

**What is disposable.** Two mechanisms; both are inference, to be checked on the box's base ([kernel/](kernel/README.md)):

- **A read-only base image plus a throwaway writable layer**, reset at the start of each task (recommended: the simplest to reason about).
- **Copy-on-write filesystem snapshots**: a snapshot taken before each task, which is cheap and can be rolled back.

**When a snapshot is taken.** Per task (recommended), per agent session, or on the agent's own request.

**What survives a rollback.** Everything that is not the agent's to undo: the evidence and the journal ([filesystem/03-evidence.md](filesystem/03-evidence.md)), Core's state, the pipeline's keys, the box's identity. These live outside the disposable part.

**One gate per consequence.** Hardware acts pass through Core, which already enforces a bench lease ([embarch-api/interfaces/tools-lease.md](../../embarch-api/interfaces/tools-lease.md)). A push, a message or a publish passes through the pipeline. The agent cannot reach either gate except through its front door.

## The tension

**"Root on the box" collides with the HIL notes' prevention design**, which puts Core under its own OS account as the root of trust, so that the agent cannot read Core's token ([hil/12-prevention.md](../hil/12-prevention.md)). A root agent can read anything. Three ways to resolve it:

1. **Root inside a sandbox on the box**: a container or virtual machine. Core, the pipeline and the journal run outside it (recommended).
2. **Root over the whole box, with the gates moved off it**: Core's trust root and the pipeline's keys sit on a separate chip or microcontroller that the agent cannot reach. Inference; this is the more innovative option.
3. **Trust the agent with the gates**: the simplest option, and it gives up the HIL notes' prevention goal.

**Resolved by the owner, 2026-11-29** ([permissions/root](permissions/root/card.md)): the agent is root of its own virtual machine, and nobody is root of the host that runs Core; later the bench sits behind a chip that opens only under a grant the person signed off the box. The owner confirmed that root of its own machine is what "root on the box" meant.

**When a snapshot is taken is decided too** (owner, 2026-11-29, [boot-image/snapshots/when](boot-image/snapshots/when/card.md)): whenever the world is about to be cited, before every act whose record will name it; the first box snapshots on request, on a timer, per runner task and before an update.

## Where it lands

[permissions/01-consequences.md](permissions/01-consequences.md), [boot-image/02-snapshots.md](boot-image/02-snapshots.md), [kernel/02-what-the-box-needs.md](kernel/02-what-the-box-needs.md), [filesystem/03-evidence.md](filesystem/03-evidence.md).

## Risks

- **A rollback that loses work the engineer wanted**, such as a build cache or a fix the agent made in passing.
- **The DUT is not disposable.** A flash changes a board that no snapshot covers; damage to the board is permanent.
- **The list of consequences grows.** A fetch from the internet, a token spent, a pin driven: each is a candidate.

## Open

1. Carded → [permissions/root](permissions/root/card.md): Root of what: the whole box, or a sandbox on it. Resolve the tension above.
2. Carded → [boot-image/snapshots/when](boot-image/snapshots/when/card.md): When a snapshot is taken.
3. Exactly what survives a rollback.
4. Whether fetching from the internet is a consequence, and whether spending tokens is.
5. Whether a flash asks every time, or whether a lease granted for a task covers it.
6. Carded → [boot-image/snapshots/dut-state](boot-image/snapshots/dut-state/card.md): Whether the DUT gets its own "rollback": re-flashing a known-good image at the end of a task.
7. Whether reading from the hardware is ever a consequence.
