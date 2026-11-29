# filesystem: evidence

**Status:** draft, 2026-11-29.

**A result the box produces must say what it was produced from**: which commit, which build, which bench, which box. On a conventional computer a test result is a log line, and nothing ties it to the tree that was built or the board that was flashed. The bench box builds from a commit and owns its bench, so it can tie them together. **What evidence must prove is already worked out for the suite in the HIL notes; this note asks what the box changes about it.**

## Decided

- **The box builds from a commit, so every test result traces back to source** (owner, [round 4](../01-interview.md#round-4-the-fork)).
- **Disposable box; the agent is root** ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The suite runs on it unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)), so Core's run log, signing key and protected store come with it.

## What the HIL notes already ask

From the suite's own design, not from this interview:

- **The agent is outside the evidence chain.** Stimulus, measurement, record, verdict and report are each produced by versioned code or attested by a named person; the agent plans, authors, operates and interprets, and produces no link ([hil/09](../../hil/09-trust-model.md#the-claim)).
- **A run is checked against what it claims to measure**: the identity gate per bench, the image read back through the probe before each bench, and the commit and dirty state recorded as the build's claim, apart from what Core observed ([hil/09](../../hil/09-trust-model.md#what-goes-wrong-when-an-agent-drives-a-bench), F4).
- **Core is the root of trust, under an OS account of its own**, with a protected store only Core may write, because an agent running as the engineer can write everything the engineer can ([hil/12](../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).

## Bench box

**What the box adds** (inference): the build happens on the same box that flashes and measures, from a commit the box checked out itself ([01-workspace.md](01-workspace.md)). The commit and the clean state stop being a claim the engineer's computer makes and become something **the box observed**. That holds only if the agent cannot have changed the tree or the build between checkout and flash, which is why the source tree is read-only to it (recommended there).

**What the box puts at risk** (inference): an agent that is root over the whole box could rewrite Core, its key and its store, and every result would rest on the agent's honesty. **The evidence store, Core and its key sit in the base, below the agent's layer** (recommended, [boot-image/01-image.md](../boot-image/01-image.md)), and outside every rollback ([boot-image/02-snapshots.md](../boot-image/02-snapshots.md)).

**What each result would carry** (recommended, to be cut): the commit hash; the build's hash; the image read back from the DUT; the bench's identity; the box's image hash and suite version ([boot-image/03-updates.md](../boot-image/03-updates.md)); the plan that ran and its hash; the unit of work it belongs to; the person's approvals it depended on; Core's signature.

**Offline**: a result produced while the network is down is signed on the box and queued; it is the same evidence when it leaves the box later ([processes/02-plans-and-reasoning.md](../processes/02-plans-and-reasoning.md)).

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the workstation reads and checks the box's evidence; it never produces any for the box's bench.

## Ideas

- **Evidence is the journal** (inference): if the box keeps a bench journal ([02-memory.md](02-memory.md)), the signed entries are the evidence, and the agent's memory and the reader's proof are one record.
- **The box as a notary** (inference): the workstation's agent asks the box to build and test a commit precisely so that the result carries the box's observation rather than its own claim.
- **Every result answers "would a person's tool calls have produced the same bytes"**, the HIL notes' own test of the claim ([hil/09](../../hil/09-trust-model.md#the-claim)).
- **Attested by default** (inference): a box installed from a signed image could be an attested install from its first boot, where today attestation is an extra step ([hil/12](../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).

## Open

1. Where the evidence store sits, and whether the agent's root can reach it.
2. Whether the box's observation of the commit and build is stronger evidence than the build's claim today, or only looks it.
3. Which fields each result carries.
4. Whether the box is attested from first boot.
5. How queued evidence leaves the box, and whether the pipeline may drop it.
6. How a reader without the box checks a result from it.
