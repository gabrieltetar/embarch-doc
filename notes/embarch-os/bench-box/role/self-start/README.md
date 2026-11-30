# bench-box/role/self-start: work the box starts on its own

**May the box start work on its own, such as a nightly run, a bisect after a failure or a test of each new commit, or only on a request?**

## What the owner's decisions already fix

- **Consequences ask**: touching hardware, pushing, sending and publishing need the engineer ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **Plans run, reasoning waits** ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)).
- **The bench later sits behind a gate that opens only under an unexpired grant the person signed**; the first firmware holds the gate open ([permissions/root](../../../permissions/root/card.md), [drivers/pins](../../../drivers/pins/card.md)).
- **The unit of work is kept open** ([processes/unit](../../../processes/unit/card.md)).

## The facts that bear on it

- **Core starts a Test, or a host study with a prompt, only after a go for that run**, bound to the run's id, its hash, a nonce and an expiry, and used once ([hil/12-prevention.md](../../../../hil/12-prevention.md)). Today an unattended night of Test runs needs one go per run (inference).
- **A bench lease with no hardware call for 30 minutes is released** ([embarch-core/spec.md](../../../../../embarch-core/spec.md) §2).
- **"Nightly runs of the last commit on the main branch" and "a failing test triggers a bisect"** are recommended ideas ([01-role.md](../../01-role.md#ideas)); a bisect needs builds on the box, which are decided.
- **A grant that covers several runs** is open in [permissions/01-consequences.md](../../../permissions/01-consequences.md#open) item 5 and [permissions/root](../../../permissions/root/card.md) Open item 6.
- **The same question is open in** [processes/01-unit-of-work.md](../../../processes/01-unit-of-work.md#open) item 2 and [17-idea-agent-to-agent.md](../../../17-idea-agent-to-agent.md#open) item 7.

## The options

- **A. Only on a request.**
- **B. Standing orders**: the person signs a schedule or a trigger once ("nightly", "each new commit on main"), and the box starts each instance under it.
- **C. The box proposes, the person approves each**: a bisect after a failure is offered, and starts on a go.
- **D. Free without hardware, asked with it**: builds and analysis start on their own; anything that touches the bench needs a request or a standing order.
- **E. Free inside a signed budget**: the person grants tokens and bench hours for a period, hardware included, and the box spends them as it chooses.

## Links

- Source note: [bench-box/01-role.md](../../01-role.md#open), Open item 2.

The decision card: [card.md](card.md).
