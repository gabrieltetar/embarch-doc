# permissions: consequences ask

**Status:** draft, 2026-11-29.

**The bench box's permission model is decided: the agent is root, the box rolls back, and only consequences ask.** This note works out what a consequence is, how the OS can tell one apart mechanically, and where that model meets the root of trust the suite already designed.

## Decided

- **The disposable box** (round 3, [01-interview](../01-interview.md#round-3-human-view-agent-view-trust-audience)): the agent is root on the box, and the OS can roll the whole box back to a snapshot, so software mistakes are cheap. **Only acts with real consequences ask first: touching hardware, and pushing, sending or publishing. Permissions follow consequences, not files.**
- **The owner's bench first** (round 3): one engineer, one box.
- **The box keeps running planned work while reasoning waits** (round 5), often with nobody watching.

## What a consequence is

**A proposed definition** (recommended): **a consequence is an act whose effect survives a rollback of the box.** That gives the OS a test it can apply without judging intent.

| Act | Survives a rollback? | Asks? |
|---|---|---|
| Edit files, install a package, change a config, build | No | **Free** |
| Flash, erase, reset, bootload, drive a pin on the DUT | Yes: the board changed | **Asks** (decided: touching hardware) |
| Read a serial port, capture a signal | The board is unchanged, but the act may hold the bench | Open |
| `git push`, send a message, publish a report | Yes: it left the box | **Asks** (decided) |
| Send a prompt to the cloud model | Yes: code and logs left the box | Open (inference: every turn does this) |
| Spend tokens, hold bench time | Yes: money and time are spent | Open |
| Pair a new device, change the pipeline | Yes: it changes who can reach the box | Asks (inference) |
| Write the evidence store or the memory | Must survive by design | Outside the rollback; see below |

## How the OS tells them apart

If the definition holds, **every consequence is an exit from the snapshot boundary, and the exits are few** (inference):

1. **Core's HTTP API**, for anything that touches the bench. Core already refuses every hardware route without the live lease's token ([Core decision 93](../../../embarch-core/decisions/lease.md)).
2. **The box's network egress**, for push, send, publish and the model link ([network/04-model-link.md](../network/04-model-link.md)).
3. **The stores kept outside the snapshot**: evidence, memory, the identity store.

So the OS does not need to inspect commands. It needs a gate at each exit and nothing inside (recommended).

## Bench box

**"Asks first" and "runs unattended" pull against each other.** A box that asks before every flash cannot test overnight. Two ways to reconcile them (recommended, not answered):

- **The lease as the grant.** A person grants a bench lease with a purpose and a duration. Inside it, hardware acts are free; the lease is the act that asked.
- **A plan approved once covers its own acts.** A person approves a test plan at a commit, and the flashes and resets it lists run without asking again. Anything outside the plan asks ([processes/02-plans-and-reasoning.md](../processes/02-plans-and-reasoning.md)).

**The sharpest open point is root against Core's root of trust.** The HIL notes put the root of trust in Core, under its own OS account, with a protected store the agent cannot write and a person-scoped token the agent cannot read ([notes/hil/12-prevention.md](../../hil/12-prevention.md)). **An agent that is root on the same OS can read and write all of that** (inference). The ways out:

- **"Root" means root of the disposable layer only** (recommended): the agent is root inside a container or virtual machine that is the thing being rolled back, while Core, its store and the gates sit below it, out of reach.
- **Trust moves off the box**: the person's acts are signed by a key the box never holds ([03-approvals.md](03-approvals.md)).
- **Accept it**: the box is unattested, and its reports say so, as the HIL notes already allow for an unattested Core.

## Workstation

Not designed yet: the box comes first (owner, round 4). **The workstation is the engineer's own computer and is not disposable** (inference), so this model does not carry over as it stands. There, the HIL design of the agent in its own boundary may be the better fit.

## Open

1. Whether "survives a rollback" is the definition of a consequence.
2. Whether reads (serial, capture) ask, given that they hold the bench but change nothing.
3. Whether sending a prompt to the cloud model is a consequence, and if so, what asking would mean when every turn sends one.
4. Whether spending tokens or bench time is a consequence, or a budget ([processes/03-resources.md](../processes/03-resources.md)).
5. The lease as the grant, a plan as the grant, or both.
6. How root on the box fits Core's root of trust: a contained root, off-box keys, or an unattested box.
7. Whether a person can undo a consequence the OS let through, and who is told when one happens.
8. What the agent sees when it is refused: the reason, and how to ask.
