# workstation: handing work to the box

**Status:** draft, 2026-11-29.

How the engineer, or the engineer's agent, gives the bench box a task and gets a result back. **What crosses the pipeline is open** (owner, [round 4](../01-interview.md#round-4-the-fork)), so this note describes the hand-off in terms of what each side needs, not a wire format.

## Decided

- **The box's agent takes tasks, runs tests, sorts failures and reports; the engineer's agent hands it work agent-to-agent** ([round 4](../01-interview.md#round-4-the-fork)).
- **The box builds from a commit** ([round 4](../01-interview.md#round-4-the-fork)).
- **The pipeline's content is open**: intents and evidence (recommended, not taken), a shell plus a tunnel, or the suite's HTTP only ([network/03-what-crosses.md](../network/03-what-crosses.md)).
- **LAN first, internet after** ([round 3's fork](../01-interview.md#round-3-human-view-agent-view-trust-audience)).

## What a hand-off carries

Recommended, as the least the box needs to run without asking back:

1. **A commit**: repository and hash. Not a branch name, which moves.
2. **What to run**: a test plan, a study, or a question ("does this commit still pass the boot test?").
3. **Who asked**: the engineer, or the engineer's agent on the engineer's behalf ([permissions/02-identity.md](../permissions/02-identity.md)).
4. **What the box may do without asking**: the consequences pre-approved for this task, if any ([permissions/03-approvals.md](../permissions/03-approvals.md)).
5. **Where the result goes**, and how urgent it is.

## What comes back

Recommended:

- **A status while it runs**: queued, building, running, waiting for the model, waiting for an approval.
- **A result**: pass, fail, or could not run, with the commit and the bench it ran on.
- **The evidence** behind the result, or a pointer to it on the box ([filesystem/03-evidence.md](../filesystem/03-evidence.md)).
- **A question**, when the box's agent needs the engineer.

## Bench box

The box's side: it accepts a hand-off, checks the commit can be fetched, queues the work, and answers with an identifier the workstation can ask about later (recommended). **A hand-off survives the workstation going away**: the engineer closes the laptop and the box keeps working (recommended; the reason the box exists).

## Workstation

**Not designed yet: the box comes first** (owner, [round 4](../01-interview.md#round-4-the-fork)). Ideas:

- **The engineer's agent writes the hand-off; the engineer reads it before it is sent** (recommended for the first proof).
- **A hand-off is a file in the repository**, committed with the code it tests, so the request is traced the same way the result is (inference).
- **The workstation's agent keeps a list of hand-offs in flight** and checks them at the start of each session (recommended).

## Open

1. What crosses the pipeline ([network/03-what-crosses.md](../network/03-what-crosses.md)); this note follows whatever it decides.
2. Whether the engineer can hand work directly, without their agent, and how (a command, a button, a message).
3. How the box fetches the commit: from a shared remote, or pushed to it by the workstation.
4. Whether the box may refuse a hand-off (no bench free, wrong DUT) and how it says so.
5. Whether one hand-off can hold many commits, for a bisect the workstation asks for.
6. How long the box keeps a result the workstation never collects.
