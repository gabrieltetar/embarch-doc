# permissions/root: How is the agent's root on the box reconciled with Core's root of trust?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `permissions/root` |
| State | decided |
| Depends on | `kernel/family` |
| Unblocks | `drivers/pins`, `filesystem/memory`, `network/crosses`, `ui/surface`, `kernel/base` |
| Recommended | E |

Round 3 made the agent root on a box that rolls back; the HIL notes made Core, under its own OS account, the root of trust that the agent cannot read. A root agent on the same OS can read everything, so one of the two has to give way, and where the line is drawn decides what survives a rollback, where the pipeline's keys sit, and what the box can attest. The leaf: [README.md](README.md); the Open item it answers: [12-idea-disposable-box.md](../../12-idea-disposable-box.md#open) item 1, with K6 in [kernel/02](../../kernel/02-what-the-box-needs.md#open) item 2.

**One question comes before the options, and only the owner can answer it: what "root on the box" covers.** Both briefs narrow it. The buildable brief reads round 3 as **root over everything a rollback covers, inside a user namespace** (A below): uid 0 in the agent's container, an unprivileged uid on the host. The innovative brief reads it as **root of a whole machine, the agent's guest, with nobody root of the host** (D and E). Whether either is the round-3 answer, or a narrowing of it, is the owner's call, not the judge's (Open item 1).

## The options

The note's three ways out keep their letters A to C. **The buildable brief's D, the HIL agent container reused with root inside a user namespace, is A's concrete form and is carried as A.** D and E are the innovative brief's.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Root inside a sandbox on the box** | The agent is root in a container or a VM; Core, the pipeline and the record run outside it. In the buildable brief's form: the HIL agent container of [`embarch-umbrella` decisions 62–64](../../../../embarch-umbrella/decisions/agent-container.md), its agent **uid 0 inside a rootless user namespace** and an unprivileged uid on the host; Core a system service from a signed release under its own account; the firewall and the `exchange.git` door applied outside the container | Reuses a boundary already decided for HIL and already rendered as code: the box becomes a second topology of one design. No WSL interop and no USB passthrough to deal with. Rollback is the container's writable layer or its volume's snapshot; Core's store, the evidence, the person's token and the pipeline's keys stay outside | "Root" is root of a namespace, not of a kernel. The container image is `x86_64` only today and has never been started. Moving the firewall outside a rootless container, so root inside cannot change it, is unmeasured | 2 | 4 |
| **B. Root over the whole box, the gates on a separate chip** | Core's trust root and the pipeline's keys sit on a chip the agent cannot reach | Puts the bench's authority in hardware | **Both briefs: it does not hold as written.** Root drives the box's side of every chip interface, so the chip signs whatever root hands it, unless it measures the data itself or shows it to a person. Core would have to sign through the chip, which changes the suite. About 2–3 months, mostly the signing protocol (inference) | 4 | 2 |
| **D. The agent is root of a whole machine, and nobody is root of the host** | Needs [kernel/family](../../kernel/family/card.md) E. The agent is root of its guest VM. The host runs Core under its own account, the pipeline and the record; it has no login and no shell, and changes only by an image update the person approves. The person's acts are signed by a key that never sits on the box | Root without an asterisk inside the agent's machine: it may load modules or break its own boot. On every bench computer today someone is root of the machine that owns the bench; here the only root anyone holds is the agent's, over a machine that costs one restore. The HIL container rules carry over as they stand | A host with no login is hard to repair when the pipeline is down: the repair is a rollback, a reimage, or a console that needs a person at the box. Under `kernel/family` A it shrinks back to A | 4 | 3 |
| **E. D, plus the bench behind a gate the person signs** | The bench's USB ports and the DUT pins pass through the small chip in the case ([drivers/pins](../../drivers/pins/card.md) F). The chip holds the person's public key and opens the bench only while it holds an unexpired grant the person signed off the box; it reads the approval button and the stop. The grant is checked per grant, never per act | "Consequences ask" becomes part of the wiring for the hardware half: outside a granted window no software on the box, Core's included, reaches the DUT. One part also answers whether the approval button can be unforgeable and whether the stop sits below the OS | The gate bounds *when* the bench can be touched, not *what* is done in a window. A board and its firmware to build. It must never cut a probe mid-flash, and how a DUT behaves when its probe loses power mid-write is unmeasured. **The key type is unsettled**: Ed25519 was timed on the chip (174 ms on an RP2040), but a phone's secure hardware holds only P-256 keys (Apple's, at least), whose verification time on the chip is unmeasured | 5 | 2 |

**C. Trust the agent with the gates** is not offered as a design: both briefs say it gives up the HIL prevention goal the owner decided (innovation 1, buildability 5). The buildable brief keeps it as **a first stage**: the owner's own Core is unattested today until the attested phase lands, and moving from C to A changes no design, only how Core is installed.

**Where the ratings come from.** Each brief rates on its own scale only, so the note's A and B take innovation from the innovative brief and buildability from the buildable one; on B the two agree in substance, each saying the chip as written does not hold. The innovative brief did not rate the buildable brief's D, and the judge holds it at A's 2, being the same mechanism. D, E: innovation is the innovative brief's; **the buildable brief did not rate them**, and the judge does. D is 3: the VM boundary is stock (the buildable brief rates "a container or a VM" 4), but a host with no login, updated only by a person-approved image, is new work across the base and Core's install. E is 2: the gate board, its firmware, the grant format and the key type are all unproven.

## The innovative case

The HIL rule is that only something outside the agent's reach separates the person from the agent: a key in hardware, another device, or another OS account. E uses all three at full strength: the agent's account is a whole other machine, the person's key is on another device, and the bench's authority is a chip that checks that key. Inside its machine the agent is root without an asterisk, and nobody, not even the person, holds root over the host while it runs. The gate then makes "consequences ask" physical: a grant for the night's plan is enforced below every line of software on the box, Core's included. It is staged: D alone is the software half and is enough for the first proof; the gate arrives with the pin chip.

## The buildable case

The owner already decided, for HIL, that the agent runs in its own boundary with Core under its own account; the box is the easiest topology that design has, with no WSL interop to switch off and no USB to pass through. Reading round 3 as root over everything a rollback covers keeps it whole: inside its namespace the agent installs packages, changes configs and breaks things, and a rollback discards its writable layer. What stays outside is exactly what must survive a rollback anyway: Core's store, the evidence, the person's token, the pipeline's keys. B's chip has to know what it is signing, which is unproven, and the first box can even start under C, as the owner's Core is today.

## Recommendation

**E** (recommended), **staged**: D first, the gate when the pin chip arrives, and the chip's grant check switched on only once the grant format is settled. It is the most innovative option the buildable case cannot sink: that case's objection to a chip is B's, a chip that must sign what root hands it, and E's chip signs nothing; it checks a signature made off the box. Its first stage, D, is the VM form of the sandbox the buildable case itself rates buildable. If [kernel/family](../../kernel/family/card.md) is A rather than E, D falls back to A's container and the same gate sits in front of it. **What choosing it costs:** a board and its firmware ([drivers/pins](../../drivers/pins/card.md)); a grant format and a key type still to settle; a measurement of how the DUT behaves when its probe loses power mid-write before the gate may ever close during a lease; a host that is repaired by rollback or reimage rather than by logging in; and the round-3 question above, which the owner answers whichever option is picked.

## Decision

Owner, 2026-11-29: **E, staged.** The agent is root of its own virtual machine; the host runs Core under its own account, has no login, and changes only by an image the person approves. The bench later sits behind the case chip's gate, which opens only under an unexpired grant the person signed off the box.

Owner, 2026-11-29, on Open item 1: root of the agent's own virtual machine, with nobody root of the host, **is** round 3's "root on the box": "Yes, that is what I meant."

Owner, 2026-11-29, once the first box turned out to host development too ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)): **the engineer works inside the agent's virtual machine, as in WSL today**, so the host stays sealed and this answer stands.

Owner, 2026-12-02, on Open item 7 ([round 12](../../01-interview.md#round-12-the-proposal-accepted-then-its-open-items)): **"the host has no login" becomes "no login for the agent"**: the person may log in to the host's desktop; the agent never gets a host login or account, only its virtual machine.

## Open

1. **What "root on the box" covers.** Answered by the owner above: root of a guest machine with nobody root of the host is round 3's answer.
2. **The person's key type.** The chip in E was timed verifying Ed25519; a phone's secure hardware holds only P-256 keys, whose verification time on the chip is unmeasured. Also whether the HIL notes' passkey becomes the same key (inference: a passkey assertion over a grant's hash, checked by the chip). [ui/surface](../../ui/surface/card.md) signs approvals on the person's devices and follows this answer.
3. **The grant the chip checks**: what it scopes (ports, pins, a time window, a plan's hash), and how its expiry is counted on a chip with no trusted wall clock (inference: a duration counted from acceptance, with a nonce from the chip against replay).
4. **Whether a firewall outside a rootless container can be kept out of reach of root inside it** (A's one new mechanism, unmeasured).
5. **How a DUT behaves when its probe loses power mid-write**, to be measured before the gate may close during a lease.
6. **How the person's go covers an unattended night**: one go per Test run today, the person's token only; whether a task needs a grant covering several runs belongs to [permissions/01-consequences.md](../01-consequences.md#open) item 5.
7. **Answered by the owner above: no login for the agent.** It asked about E's host with no login, on a box someone sits at: [round 10](../../01-interview.md#round-10-working-at-the-box-alone) gave the first box a desktop and the person's login on its host, with the agent still never on it, and whether E's sealed host becomes "no login for the agent" wherever a person works at the box was the owner's to say.
