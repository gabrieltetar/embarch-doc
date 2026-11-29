# passes/2026-11-29-keystones: the innovative brief

**Status:** draft, 2026-11-29.

The innovative advocate's case on the nine keystone questions in [questions.md](questions.md), in its order. Every rating and every pick is the advocate's, **recommended**, not the owner's. Innovation is rated on [the card template's scale](../../card-template.md#the-rating-scales). The owner's decisions in [01-interview.md](../../../01-interview.md) are taken as fixed. **Web facts were read from search summaries of the pages cited, not from the full pages**; each is to be confirmed against its page before a card rests on it. Anything else not read in a doc is marked inference.

The picks hang together. One idea runs through all nine: **the box is two machines, and the model is a device the OS calls.** A sealed host owns the bench and the record. A disposable guest machine belongs to the agent. A small chip in the case holds the person's authority over the bench.

## kernel/family

### Options

The source note's four options, seen as a family choice. A, C and D keep the Linux kernel and differ only above it, which `kernel/base` asks. B replaces it. E and F are added.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Linux kernel, new userland** | Linux and its drivers; init, shell, files, permissions and the human surface replaced | 2 | The kernel every Linux bench computer runs; the new part sits above it, in `kernel/base` |
| **B. A purpose-built kernel** | A new kernel, for example a Rust microkernel | 3 | A small trusted kernel is a known mechanism, and no bench box runs on one; by itself it changes nothing the agent can do |
| **C. A stock distribution plus an agent layer** | An existing distribution, unchanged, with services on top | 1 | That is what a bench computer is today |
| **D. Linux, an immutable image, the agent layer** | A read-only system image built for the box | 2 | Image-based Linux is known; here it is applied to the agent's box |
| **E. Linux twice: a host kernel that owns the bench, a guest kernel that is the agent's** (new) | The box boots one Linux that runs Core, the vendor flashers, the pipeline, the journal and a hardware hypervisor (KVM). The agent's world is a virtual machine with its own Linux kernel. Its only devices are a disk, a socket to Core's port and a filtered network | 4 | The agent gets a whole machine it is root of, and a rollback or a fork that includes its running memory, while the bench's kernel is one it never sees |
| **F. A verified separation kernel under Linux guests** (new) | A small formally verified kernel (seL4 class) at the bottom, with one Linux guest for Core and its drivers and one for the agent | 3 | Known parts in an arrangement no bench computer has; the agent can do nothing more than under E, and the gain is a proven boundary |

**Why the note missed E and F**: it asked which kernel the box runs, as if it runs one. With a hypervisor the question becomes how many kernels there are, and whose each is. F keeps B's small trusted base without rewriting a driver.

### Pick: E

[questions.md](questions.md) asks the family first because it decides how isolation, snapshots and drivers work, and **E answers all three with one mechanism**. The drivers stay Linux's, on the host, so K1, K7 and K8 are met as they are today, and Core runs unchanged beside its vendor flashers. The isolation is the processor's virtualization boundary rather than a user account or a container. The guest needs no USB at all, because the HIL notes already found that the agent needs no hardware: Core owns every probe and port. The snapshots cover the whole machine. A rollback returns the agent to a running state rather than a rebooted one, and a fork runs two hypotheses from one state on one box, with the bench lease deciding which one uses the bench. Inside its own world, "the agent is root on the box" then needs no asterisk: it may load a kernel module, change init or break its own boot, and each mistake costs one restore. **No computer at a bench today gives its agent a kernel of its own to break.**

### What it costs

- **Two kernels, a hypervisor and a guest image to maintain**, and the owner's 8–16 GB split between two machines (inference: if builds run in the guest, it needs most of that memory).
- **It leans the box toward x86.** The Pi 5's interrupt controller is a GIC-400, which is GICv2, and Firecracker and Cloud Hypervisor document GICv3 only. On a Pi 5 the hypervisor would be QEMU with KVM, which users report working. That means slower starts, and QEMU's internal snapshot format, which Red Hat deprecates in RHEL 10. An N100-class PC has VT-x and VT-d, which Firecracker needs (inference: not tried on one).
- **Firecracker's snapshots are a developer preview.** Clones resumed from one snapshot replay the same randomness and the same network identity, so a fork has to fix both.
- **What the buildable advocate will say**: a container, as in 12-idea's sandbox and the HIL notes' decided dev container, gives the same split. It needs one kernel, adds no memory overhead and runs on a Pi. On that view, rollback with memory state is a feature nobody asked for, and a filesystem snapshot plus a restart is enough. The honest reply is that a container's root is not root of a kernel, and that a container rollback restarts every process. Whether that difference pays for itself is something the first proof can measure.

### Depends on / unblocks

- **Depends on**: —.
- **Unblocks**: `permissions/root` (root of what: a whole machine), `processes/unit` (a task can fork or restore together with its machine), `drivers/pins` (the host owns every USB device and pin, and the guest owns none), `kernel/base` (two images, not one).

### Facts used

- K1 (USB and probe drivers), K7 (vendor flashers) and K8 (toolchains) are what a Linux userland meets as it is. Source: [kernel/02-what-the-box-needs.md](../../../kernel/02-what-the-box-needs.md).
- Core delegates flashing to the vendor's tool for some chip families. Source: [embarch-core/decisions/flash-backend.md](../../../../../embarch-core/decisions/flash-backend.md) (decision 36).
- "The agent needs no hardware": Core owns every probe and port, so the agent's boundary never needs USB passed through. Source: [hil/12-prevention.md](../../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot).
- The Pi 5's BCM2712 device tree labels its interrupt controller `gicv2`, compatible `arm,gic-400`. Source: [the upstream BCM2712 device-tree patch](https://lkml.iu.edu/2405.3/04138.html).
- Firecracker's aarch64 support requires GICv3; GICv2 support for Pi boards was proposed and, as far as the search showed, not merged. Sources: [Firecracker issue 1196](https://github.com/firecracker-microvm/firecracker/issues/1196), [Firecracker on a Pi 4](https://blog.cloudkernels.net/posts/firecracker-rpi4). Firecracker needs read and write access to `/dev/kvm`: [getting started](https://github.com/firecracker-microvm/firecracker/blob/main/docs/getting-started.md).
- Cloud Hypervisor removed GICv2 in 2020; its arm64 guide asks for GICv3. Sources: [the removal commit](https://git.phyllo.me/External/cloud-hypervisor/commit/2f2e10ea35444b76daf587bb9aa1a99254f25a5e), [arm64.md](https://github.com/microsoft/cloud-hypervisor-craton/blob/main/docs/arm64.md).
- On a Pi 5, KVM initialises in VHE mode, and users report QEMU/KVM guests running. Sources: [a Pi 5 dmesg](https://openbenchmarking.org/system/2411186-NE-20241118108/ARMv8%20Cortex-A76/dmesg), [a user report](https://blu.org/pipermail/discuss/2024-June/054193.html).
- The Intel N100 lists VT-x with EPT, and VT-d. Source: [Intel's N100 specifications](https://www.intel.com/content/www/us/en/products/sku/231803/intel-processor-n100-6m-cache-up-to-3-40-ghz/specifications.html).
- A Firecracker snapshot is a memory file plus a state file. Restored VMs load memory on demand, and pages can be shared between VMs. The feature is a developer preview, and resuming several VMs from one snapshot replays randomness. Clones need their own network namespace. Sources: [snapshot-support.md](https://github.com/firecracker-microvm/firecracker/blob/main/docs/snapshotting/snapshot-support.md), [network-for-clones.md](https://cocalc.com/github/aos/firecracker/blob/main/docs/snapshotting/network-for-clones.md). A restore can take as little as 4 ms: [Marc Brooker's blog](https://brooker.co.za/blog/2022/11/29/snapstart/).
- QEMU VM snapshots include CPU state, RAM and device state; Red Hat deprecates internal snapshots in RHEL 10. Sources: [QEMU images.rst](https://github.com/stsquad/qemu/blob/docs/review/docs/system/images.rst), [RHEL 10 docs](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/configuring_and_managing_windows_virtual_machines/saving-and-restoring-virtual-machine-state-by-using-snapshots).

## permissions/root

### Options

The three ways out in [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#the-tension), lettered in its order. [permissions/01-consequences.md](../../../permissions/01-consequences.md#bench-box) offers the same three ways in other words: root of the disposable layer only (A), trust moved off the box (B), accept an unattested box (C). D and E are added.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Root inside a sandbox on the box** | The agent is root in a container or a virtual machine. Core, the pipeline and the journal run outside it | 2 | The HIL notes' decided dev-container boundary, moved onto a box |
| **B. Root over the whole box, the gates on a separate chip** | Core's trust root and the pipeline's keys sit on a chip the agent cannot reach | 4 | Puts the bench's authority in hardware. As written it does not hold, because a root agent drives the box's side of every chip interface, so the chip has to check something the box cannot forge (inference) |
| **C. Trust the agent with the gates** | One root over everything | 1 | One root, as on any computer; it gives up the HIL notes' prevention goal |
| **D. The agent is root of a whole machine, and nobody is root of the host** (new) | The agent is root of its virtual machine (`kernel/family` E). The host runs Core under its own account, the pipeline and the journal. It has no login and no shell, and while it runs nobody holds root over it; it changes only by an image update the person approves. The person's acts are signed by a key that never sits on the box ([02-identity.md](../../../permissions/02-identity.md), [03-approvals.md](../../../permissions/03-approvals.md)) | 4 | On every bench computer, someone holds root over the machine that owns the bench. Here the only root anyone holds is the agent's, over a machine that costs one restore |
| **E. D, plus the bench behind a gate the person signs** (new) | The bench's USB ports and the box's DUT pins pass through the small chip in the case (`drivers/pins` F). The chip holds the person's public key. It opens the bench only while it holds a grant the person signed off the box, and only until that grant expires. It also reads the approval button and the stop | 5 | No computer puts its bench electrically behind a person's signature. Even a box whose every line of software were the agent's could not touch the DUT outside a granted window |

**Why the note missed D and E**: it asks how far the agent's root reaches toward Core, but never who is root of the host. B moves the gates off the box without saying what the chip checks.

### Pick: E, staged

**D is the software half, and it is enough for the first proof. The gate arrives with the pin chip.** The HIL rule is that only something outside the agent's reach separates the person from the agent: a key in hardware, another device, or another OS account. E uses all three at full strength: the agent's account is a whole other machine, the person's key is another device, and the bench's authority is a chip that checks that key. Inside its own machine the agent is root without an asterisk. The HIL notes' container rules carry over as they stand: the person's token is never mounted into the guest; the guest's network reaches Core's port and the model's API and nothing else; and Core runs under its own account, on a host no one logs in to. **The gate makes "consequences ask" physical for the hardware half.** A grant for the night's plan (the batching in [03-approvals.md](../../../permissions/03-approvals.md#bench-box)) is then enforced below every line of software on the box, Core's included. One part also answers three open items: whether the box's approval button can be made unforgeable ([03-approvals.md](../../../permissions/03-approvals.md#open) item 2), whether the stop can sit below the OS ([ui/02-box-face.md](../../../ui/02-box-face.md#open) item 3), and how K6 is met.

### What it costs

- **A board and its firmware.** The gate circuit is stock parts: a USB 2.0 high-speed switch with an enable pin, and a load switch on VBUS. The board that carries it is not (inference).
- **The gate bounds when the bench can be touched, not what is done to it.** Inside a granted window, an agent that had taken over the host could do anything Core can. D is what makes taking over the host hard; E does not make the window itself safe.
- **The gate must never cut a probe mid-flash.** It closes only when a grant expires, after Core's lease has ended (inference: how a DUT behaves when its probe loses power mid-write is unknown, and is to be measured).
- **A host with no login is hard to repair when the pipeline is down.** The repair is a rollback, a reimage, or a console that needs a person present at the box ([network/03-what-crosses.md](../../../network/03-what-crosses.md#combinations)).
- **The grant is checked per grant, never per act.** One library verifies an Ed25519 signature in about 174 ms on an RP2040.
- **What the buildable advocate will say**: A is already decided for HIL, it runs today, and the first proof needs neither D's sealed host nor E's board. A custom gate is a hardware project, and it adds a new failure: a bench that vanishes mid-run. That is fair about the board, and staging is the answer to it. D alone already beats A, because it gives the agent a kernel and leaves nobody holding root over the host.

### Depends on / unblocks

- **Depends on**: `kernel/family` (E makes "a whole machine" cheap; under a container the pick shrinks back to A).
- **Unblocks**: `network/crosses` (what the person signs, and where it is mapped to Core's two scopes), `ui/surface` (approvals on a paired device and on the face), `drivers/pins` (the pin chip is the gate), `filesystem/memory` (the journal lives on the host), `kernel/base` (a sealed host image).

### Facts used

- Against an agent that can act as the engineer's OS user, only something outside its reach separates the person from it: a key in hardware, another device, or another OS account. Source: [hil/12-prevention.md](../../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot).
- The decided container rules: the boundary's network reaches Core's port and the model's API, nothing else; the person's token is never mounted into it; Core runs under its own account. Source: same file, and [its root-of-trust section](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account).
- Core holds two tokens, the agent's and the person's (decision 109). On a service Core, the routes that say which board, instrument or signal is which refuse the agent's token (decision 132). Source: [embarch-core/decisions/auth.md](../../../../../embarch-core/decisions/auth.md).
- A live bench lease gates every hardware route. Source: [embarch-core/spec.md](../../../../../embarch-core/spec.md) §2.
- The TS3USB221 is a switch for USB 2.0 high-speed lines, and its OE pin disables it, at about 1 µA. Source: [TI TS3USB221 datasheet](https://ti.com/lit/pdf/scds220).
- Ed25519 verification takes 174.1 ms on an RP2040 at 125 MHz with CycloneCRYPTO, and 40 ms with Monocypher on an nRF52840. Sources: [Oryx RP2040 benchmark](https://www.oryx-embedded.com/benchmark/raspberrypi/crypto-rp2040.html), [arXiv 2106.05577](https://arxiv.org/pdf/2106.05577).
- Firecracker gives a guest a virtio-vsock device whose ports map onto host Unix sockets, so the guest's only path to Core can be one socket. Source: [Firecracker vsock.md](https://github.com/roypat/firecracker/blob/main/docs/vsock.md) (a fork's copy of the upstream doc).

## processes/unit

### Options

The three options in [processes/01-unit-of-work.md](../../../processes/01-unit-of-work.md#the-three-options), with their letters. D is added.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Tasks over sessions** | The OS tracks a task to its result, starting agent sessions to carry it out, and schedules tokens, context and bench time among them | 3 | The fleet already runs task files over short-lived workers; as a bench box's own unit, it is new |
| **B. Agent sessions** | The session is the process: started with limits, watched and killed | 2 | Session limits are known; making a session the OS's process is new at a bench |
| **C. Classic processes** | Programs stay the unit; the agent is one privileged program | 1 | What a computer at the bench does |
| **D. The task is a log of steps, and the OS is the loop** (new) | A task is an append-only log of steps. Each step is one of two kinds. A plan step runs with no model. A reasoning step is one bounded model session: the OS opens it with a context it assembles (`shell/view`), and closes it when the session returns a plan, an answer or a question. **The model is a device the OS calls, not the loop that calls the OS.** A task can stop at any step boundary (an outage, a power loss, a wait for a person) while holding no session and no tokens. It can then resume, replay, or fork from step N together with its machine's snapshot | 4 | The agent never holds a context open while a build or a night of plans runs, and a task survives anything the box survives |

**Why the note missed D**: A, B and C all treat the agent session as the thing that runs. None asks which of the two, the OS or the agent, calls the other.

### Pick: D

"Plans run, reasoning waits" is decided ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)). **D turns that rule into the shape of the scheduler, instead of a rule the agent has to remember.** The box spends no tokens during a forty-minute build or an overnight plan, because no session exists while they run. Every token it does spend is opened by a named step with a budget, so "what did this answer cost" is the sum of its reasoning steps ([18-idea-tokens-are-a-resource.md](../../../18-idea-tokens-are-a-resource.md)). A fork from step N, with the machine forked under it (`kernel/family` E), lets the box test two explanations of one failure in parallel, with the lease deciding when each gets the bench. The step log is the task's history and evidence ([processes/01](../../../processes/01-unit-of-work.md#ideas)), and the spine of the journal (`filesystem/memory`). The suite already runs hardware this way: a Test is a sequence Core runs on its own after the person's go, and an instrument is reached only from a study's step. D extends that from Core's runs to the whole box.

### What it costs

- **Live debugging.** Sorting a failure can mean an investigation in a loop: read a register, try a reset, read again. That is many tool calls with the hardware in the loop. D therefore needs a third kind of step, a **live reasoning step**: a session that holds the lease, has the hardware tools and runs on a budget. Without it, D makes the box worse at debugging than today's host.
- **Each step boundary drops the model's context.** The next step starts from the digest, and a digest that drops the clue is the main risk named in [shell/02-context-shaping.md](../../../shell/02-context-shaping.md). Each step also pays to re-read what it needs (inference).
- **A fresh session per step pays for its system prompt and tool descriptions each time** (inference; unmeasured).
- **What the buildable advocate will say**: A gives the same benefit with less machinery, and the fleet already proves it works. Inverting the loop means writing an OS-native loop, or bending headless Claude Code to fit it ([apps/03-agent-runtime.md](../../../apps/03-agent-runtime.md)). The reply is that D is A with the session cut at the boundaries the decided rule already draws. A headless session per reasoning step is a reasonable first runtime.

### Depends on / unblocks

- **Depends on**: `kernel/family`, for forking and restoring only; D works on any family.
- **Unblocks**: `shell/view` (the digest each reasoning step opens with), `filesystem/memory` (the step log is the journal's spine), `network/crosses` (a task crosses as log entries), `ui/surface` (the person sees the task's log).

### Facts used

- The three options and the ideas: a task as a file, tasks that wait on the person, a task's history as its evidence. Source: [processes/01-unit-of-work.md](../../../processes/01-unit-of-work.md).
- "The agent sleeps while a plan runs and wakes only on the plan's exit conditions" was already recommended. Source: [13-idea-plans-run-reasoning-waits.md](../../../13-idea-plans-run-reasoning-waits.md).
- A Test is a sequence Core runs on its own once the person gives the go. Source: [hil/03-test.md](../../../../hil/03-test.md), cited in 13-idea.
- Core's instrument exchange route refuses every caller; an instrument is reached only through a Study's or a Test's `Instrument` step. Source: [embarch-core/decisions/instruments.md](../../../../../embarch-core/decisions/instruments.md) (decision 104, amended).
- The bench lease has a time to live of 1 to 14,400 s, and Core releases a lease after 30 minutes without a hardware call. Source: [processes/03-resources.md](../../../processes/03-resources.md), citing [embarch-api/interfaces/tools-lease.md](../../../../../embarch-api/interfaces/tools-lease.md).
- The runtimes on the table are headless Claude Code, any MCP agent, and an OS-native loop. Source: [apps/03-agent-runtime.md](../../../apps/03-agent-runtime.md).

## shell/view

### Options

The three options in [shell/01-agent-view.md](../../../shell/01-agent-view.md#the-three-options), and its "A and B combined" idea. D is added.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. One self-describing state** | One live, structured model of the OS, queried by path or followed as a feed of changes | 3 | Known parts (a schema, a change feed) in an arrangement no bench computer has |
| **B. Everything is a file** | State as small text files under one folder, in the style of Plan 9 | 2 | Plan 9's known mechanism, applied to the agent |
| **C. Tools only** | State is whatever an MCP tool returns, as with embarch-api today | 1 | What the agent meets on today's host |
| **A+B. One model served as files** | The note's combination: one schema, read as files, the feed as one file to tail | 3 | As A, read with habits the model already has |
| **D. The OS composes the agent's opening context** (new) | One typed model (A), served as files (B), and **handed to the agent at the start of every reasoning step** as a digest sized to its budget. The digest says what changed since this task's last step, and every value carries its age. For each thing, it lists the acts open to the agent now and what each would have to ask for. **Every digest the agent was given is kept in the task's log** | 4 | The agent starts each step knowing where things stand, in a few hundred tokens. It never acts on a state it was not shown as current, and the engineer can check any decision against exactly what the agent saw |

**Why the note missed D**: it asks how the agent reads state, assuming the agent starts a turn and then looks. Under `processes/unit` D, the OS opens every turn, so the OS can hand the view over as the turn's first input.

### Pick: D

The box agent starts most turns after something ran without it, so **"what changed since my last turn" is the most valuable read on the box** ([shell/01](../../../shell/01-agent-view.md#bench-box)), and D makes that read cost no call at all. Listing the open acts with what each would ask turns refusals into choices before they happen: 10-idea's "errors as data", applied before the error rather than after it. The kept digest gives the engineer something no host gives today: **"what did the agent know when it chose to reflash" is a read of the log**, not a reconstruction. The HIL notes keep the agent outside the evidence chain, and D does not put it inside; it records the agent's inputs beside the evidence. The suite stays unchanged. The bench section of the digest comes from Core's `GET /status`, device events come from the host, and the files view keeps `cat` and `grep` working for any deeper look.

### What it costs

- **The compositor decides what the agent sees.** A summary that hides the clue is this layer's main risk ([shell/02](../../../shell/02-context-shaping.md#ideas)). Two things guard against it: every line of the digest carries a handle to the full output, and the files view stays open to the agent.
- **Listing the acts that ask needs the consequence rules in a form the OS can read.** That must be the same table the gates enforce, never a second copy (inference: two copies would drift).
- **A new schema to teach**, at a prompt-token cost per session ([shell/01](../../../shell/01-agent-view.md#open) item 3). Serving it as files keeps that cost low (inference).
- **A second source of truth** ([19-idea](../../../19-idea-self-describing-state.md#risks)). Each value is taken from its owner, Core for the bench, and is stamped with its age.
- **What the buildable advocate will say**: C works today, and Core's `GET /status` already returns the bench in one call. A first-turn digest is one prompt template, not an OS layer. The answer is that the digest is cheap to start with, while the kept, per-step record of what the agent saw is what no template gives.

### Depends on / unblocks

- **Depends on**: `processes/unit` (who opens a turn), `permissions/root` (which acts ask, for the digest's list of open acts).
- **Unblocks**: `kernel/base` (what the host has to serve), `ui/surface` (the person sees the same model), `filesystem/memory` (the digests are part of the journal), `network/crosses` (the feed can cross as log objects).

### Facts used

- The three options, the combination, "the view states its own age" and "a first-turn digest". Source: [shell/01-agent-view.md](../../../shell/01-agent-view.md).
- `GET /status` reports the probes, the live lease, the last images flashed and any study in flight, and says which build answered. Sources: [embarch-core/interfaces/hardware.md](../../../../../embarch-core/interfaces/hardware.md), [embarch-core/spec.md](../../../../../embarch-core/spec.md) §2.
- Summary first with the full output kept by handle, and the shaping applied to what the agent reads, never to what is recorded. Source: [shell/02-context-shaping.md](../../../shell/02-context-shaping.md).
- "Errors as data: a failure carries … the acts that are still allowed". Source: [10-idea-llm-native.md](../../../10-idea-llm-native.md).
- The agent is outside the evidence chain. Source: [hil/09-trust-model.md](../../../../hil/09-trust-model.md#the-claim), cited in [filesystem/03-evidence.md](../../../filesystem/03-evidence.md).

## filesystem/memory

### Options

The three options in [filesystem/02-memory.md](../../../filesystem/02-memory.md#the-options), with their letters. D is added.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. A bench journal** | An append-only record, kept by the OS and Core, of every build, flash, test and failure, read as memory and kept as evidence | 3 | One record for memory and evidence, an arrangement no bench computer has |
| **B. Agent memory files** | Notes the agent writes and curates itself | 1 | What an agent does on any computer today |
| **C. Both, linked** | The journal holds facts; memory files hold lessons, each citing the entries it was drawn from, and flagged stale when a newer entry contradicts it | 3 | Known parts (citations, staleness) arranged for a bench |
| **D. Lessons that test themselves** (new) | C, plus **every lesson about the bench or the board carries a check**: a small plan the box can run with no model, read-only wherever possible. The box re-runs a lesson's check when it is idle inside a grant, or when a new journal entry touches what the lesson cites. A lesson whose check fails is retired, and the retirement is itself a journal entry. A lesson no check can test (a preference, a reading of a datasheet) carries its citations only, and expires unless it is confirmed. Lessons are kept per board (under the board's enrolled identity), per bench and per project | 5 | No computer tests its agent's beliefs against the hardware, unattended, and retires the ones that stopped being true |

**Why the note missed D**: it treats memory as text to store and load. On a box that owns a bench and runs plans with no model, a lesson can also be a plan.

### Pick: D

D removes B's flaw, a belief with nothing to check it against, and A's flaw, facts with no lesson drawn from them. "This board's USB enumerates late after a cold reset" becomes a lesson with a thirty-second check: power-cycle the DUT through the box's pin, then time the enumeration (inference: that check needs the power switch in `drivers/pins`). The agent loads lessons, not raw entries, so the context cost stays low, and each lesson it loads was true at a stated date. **The engineer gets something new: a list of the bench's quirks, each re-verified, with the date of its last check.** It is a datasheet for the bench, kept true by the bench. When a DUT moves to another bench, the lessons tied to the board re-check there, and the ones tied to the old bench stay behind ([filesystem/02](../../../filesystem/02-memory.md#ideas), "memory follows the board").

### What it costs

- **Checks spend bench time and can disturb the DUT.** A check that flashes is a consequence. Checks therefore run only inside a person's grant, read-only first, and never during a run, since Core refuses every call during a study that is not the study's own.
- **A flaky check retires a true lesson.** A lesson should retire only after two failed checks, and the retirement should be shown to the person (inference).
- **Writing a check costs tokens once**, and some lessons never get one.
- **The memory store must sit outside the agent's reach and outside every rollback**, on the host (`permissions/root` D), as [20-idea](../../../20-idea-bench-journal.md) already asks.
- **What the buildable advocate will say**: C gives most of the value with no new execution path, and a check is a test framework for memory, which is scope creep for a first box. The reply is that a check is just a plan, and plans are the one thing the box already runs best. D adds a trigger and a retirement rule, not a new engine.

### Depends on / unblocks

- **Depends on**: `processes/unit` (a check is a plan-step task), `permissions/root` (the journal is on the host; checks need grants).
- **Unblocks**: `shell/view` (lessons and their check dates in the digest), `network/crosses` (which memory objects the workstation's agent may replicate).

### Facts used

- The three options, and "memory per bench, per project … a rollback must not erase it". Source: [filesystem/02-memory.md](../../../filesystem/02-memory.md).
- The journal is written by the OS and Core, never by the agent, and lives outside the disposable part. Source: [20-idea-bench-journal.md](../../../20-idea-bench-journal.md).
- Core keeps a hash-chained run log and a call log in its protected store. Source: [hil/12-prevention.md](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code).
- While a study runs, every gated route except its cancel is refused, even with the lease's token. Source: [embarch-core/spec.md](../../../../../embarch-core/spec.md) §2.
- Before touching hardware, Core checks that the probe's serial is enrolled and that its live hardware ID matches, so a board has an identity to key lessons on. Source: same, §2.
- The box's pins may switch the DUT's power through a load switch. Source: [14-idea-box-is-an-instrument.md](../../../14-idea-box-is-an-instrument.md).

## network/crosses

### Options

The three options in [network/03-what-crosses.md](../../../network/03-what-crosses.md#the-three-options), with their letters; its combinations are noted below the table. D is added.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Intents and evidence** | Typed requests ("run this plan at this commit"), approvals, artifacts and signed results; no remote shell | 3 | Requests that name their consequence, an arrangement no bench computer's remote access has |
| **B. A shell plus a tunnel** | An SSH-style shell for the engineer, and a tunnel for Core's HTTP | 1 | What any remote bench computer offers |
| **C. The suite's HTTP alone** | An encrypted tunnel for Core's API, nothing else | 1 | Port forwarding, as any remote access does it |
| **D. Two signed logs, replicated** (new) | **Nothing crosses as a request.** The workstation side, the person and the person's agent, appends signed objects to its log: tasks, approvals, commits (as git bundles), messages. The box appends signed objects to its own log: task steps, results, evidence, state changes, questions. Each side copies the other's log whenever it can reach it, over the LAN or a relay, in either direction. Every object is named by its hash, so a result names the exact task and approval it rested on | 4 | The box and the engineer are never "connected" or "disconnected": the work is the same whether the laptop is closed, the internet is down or the box is offline, and any device holding the log can audit the whole history without asking the box |

The note's combinations (A plus an emergency shell that needs presence, C first then A, A for agents and B for the person) all keep a session as the thing that crosses. D keeps the first combination's emergency shell, and drops B.

**Why the note missed D**: every option is something a live session carries. Yet "plans run, reasoning waits" and the note's own "store and forward" idea already describe a log, not a session.

### Pick: D

**D makes four open things one mechanism**: store and forward ([network/01](../../../network/01-remote-pipeline.md#ideas)), a hand-off that survives the workstation going away ([workstation/02](../../../workstation/02-handing-work-to-the-box.md#bench-box)), approvals signed off the box ([permissions/03](../../../permissions/03-approvals.md)), and the evidence that leaves the box ([filesystem/03](../../../filesystem/03-evidence.md#open) item 5). The commit travels inside the log as a git bundle. The box can then test a commit that exists only on the workstation ([filesystem/01](../../../filesystem/01-workspace.md#open) items 1 and 2), and it builds exactly the bytes it was sent. **The suite already uses this shape at its own trust boundary**: the HIL notes decided that the agent pushes to a bare `exchange.git`, which the person fetches from, because a fetch runs nothing the other side holds. Because each object has a type, a report is data by construction; the box runs only object types it knows, signed by keys it paired. That is a structural answer to "a report read as instructions" ([17-idea](../../../17-idea-agent-to-agent.md#risks)). Core's HTTP stays on the box's loopback, unchanged: the host maps a signed task onto the agent's scope and a signed approval onto the person's ([permissions/02](../../../permissions/02-identity.md#bench-box)). The relay only ever sees ciphertext.

### What it costs

- **The log grows**, and captures are large. Objects point at large files by hash, and those files are fetched only on request ([network/03](../../../network/03-what-crosses.md#open) item 5).
- **Steering becomes "append, then wait for the copy".** On a LAN that wait is short (inference). A stop still needs a direct path, which the box's face provides (`ui/surface`).
- **A replication protocol is new code next to cryptography**, and home-made cryptography fails ([15-idea](../../../15-idea-own-remote-pipeline.md#risks)). D should be built on git's object model and an established encrypted channel, never on a new one (inference: which channel is open).
- **Each log has one writer, so copying it is append-only and has no conflicts to merge** (inference). Ordering across the two logs comes from hash references, not clocks.
- **What the buildable advocate will say**: C first gets a working box in days, and A is a typed API that can be generated from the existing tool schemas; D is a new protocol. That is true. But A's typed requests are exactly D's object types, and the difference between them is whether the requests are kept and copied or spent in a call. Keeping them is what makes them evidence.

### Depends on / unblocks

- **Depends on**: `permissions/root` (who signs what, and where it maps onto Core's scopes), `processes/unit` (the task's log entries are what crosses).
- **Unblocks**: `ui/surface` (every surface renders the log), `filesystem/memory` (whether the workstation reads memory becomes whether it copies those objects).

### Facts used

- The three options and their combinations. Source: [network/03-what-crosses.md](../../../network/03-what-crosses.md).
- The agent works in its own clone and pushes to a bare `exchange.git` the person fetches from, which runs nothing the clone holds (owner, 2026-11-25). Source: [hil/12-prevention.md](../../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot).
- A git bundle moves objects and refs offline, with no server on the other side. Bundles can be incremental, can be checked with `git bundle verify`, and can be fetched from. Source: [git-bundle documentation](https://git-scm.com/docs/git-bundle).
- Core binds `127.0.0.1` by default; its token crosses in cleartext, with no TLS anywhere in the path. Sources: [embarch-core/spec.md](../../../../../embarch-core/spec.md) §2, [embarch-token.md](../../../../../embarch-token.md) §3.
- The pipeline maps a paired identity onto the agent's or the person's token, so Core never sees a remote caller. Source: [network/02-pairing.md](../../../network/02-pairing.md#bench-box).
- EmbArch runs with no EmbArch cloud service or account, so a relay EmbArch hosts would be one. Source: [15-idea-own-remote-pipeline.md](../../../15-idea-own-remote-pipeline.md).

## ui/surface

### Options

The three candidates in [ui/01-human-surface.md](../../../ui/01-human-surface.md#bench-box-three-candidates), lettered in its order, and the combination it calls likely. D is added.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Browser, chat-first** | The box serves its own web surface: chat with the box's agent, the task list, a live bench view, approvals | 3 | A browser surface is known; chat with an agent that owns the bench, beside the bench itself, is an arrangement no bench computer has |
| **B. Remote dev host** | The engineer's VS Code or terminal connects to the box over SSH | 1 | What any remote bench computer offers, and it pulls against "the box does not host development" |
| **C. Controls on the box** | Lights, a display and a button on the box itself ([ui/02-box-face.md](../../../ui/02-box-face.md)) | 2 | Lights and buttons are known; a button that approves an agent's consequence is their new use |
| **A+C. A remote surface plus a face** | The note's likely answer: watch and steer remotely, prove presence at the box | 3 | As A, with C's presence added |
| **D. The surface is the log, drawn where the person is; the face is the chip's** (new) | The box serves no surface to the network. Every device the person paired holds a copy of the two logs (`network/crosses` D) and draws them itself: tasks as their step logs, results with their commits, open questions, pending approvals, and the bench's state with each value's age. **The person steers by appending signed objects**: a message, an amendment to a plan, an approval, a cancel. The face is wired to the gate chip (`drivers/pins` F), not to the host OS: lights, a small display showing what the chip will open if the button is pressed now, the button and the stop. `embarch-ui` runs unchanged on the host for hands-on work, reached in a **live window**: a signed, expiring grant that opens it to one paired device | 4 | The surface reads the same whether the box is up, down or unreachable; every approval is drawn and signed on the person's own device; and "why did the agent do that" is answered by showing the view it was given |

**Why the note missed D**: all three candidates are something the box serves, or something on the box. Yet the note's own "morning report" idea already treats the person's device as the place where the box's work is read.

### Pick: D

**The surface stops depending on reaching the box.** With the laptop away from the LAN, or the box offline, the person reads last night's work from the copy they hold, each value stamped with its age, so the note's Open item 5 has the same answer as the online case. Each of the five things the note says any surface must show is a view of objects the earlier picks already produce: heartbeats, the task's step log (`processes/unit` D), open questions and grants, results that name their commit, and the host's bench state (`shell/view` D). **Approvals get what the HIL rule asks for**: the pending act is drawn on the person's own device from the host's records, not from a page the box serves, and is signed there with a key the box never holds; beside each reasoning step, the person can open the exact digest the agent was given. **Steering mid-task gets a clean rule** (Open item 6): a message or a plan amendment is read at the next step boundary, and a cancel is acted on by the host at once, with no model in the loop. **The face makes presence physical**: the chip drives the display, so what it shows is exactly the grant the chip will enforce if the button is pressed, and the stop works with the host hung.

### What it costs

- **A view to write for each kind of device.** On the workstation it can be an `embarch-ui` tab, since a tab comes from a folder the config names and `embarch-ui` itself stays unchanged (inference: the tab still needs a way to read the local copy of the log). A phone holds only a subset of the log: the heads, pending approvals and status (inference).
- **Live work needs a session.** Watching a capture as it streams, confirming an enrolment from Make live, or running the study designer against the bench are `embarch-ui`'s hands-on work, and they need its HTTP and its server-sent events. The live window carries them, and it is **an exception to `network/crosses` D's "nothing crosses as a request"**: one paired device, a signed grant, an expiry, and an open and a close recorded in the log. The judge should carry the exception onto both cards.
- **Steering is slower than a click.** An appended object waits for the next copy and the next step boundary: seconds on a LAN, longer while the agent is mid-step (inference).
- **The phone's key type.** A phone's secure hardware holds NIST P-256 keys only (Apple's, at least), so the gate chip would have to verify P-256 signatures, not the Ed25519 that `permissions/root` timed (inference: P-256 verification time on the chip is unmeasured).
- **What the buildable advocate will say**: A is `embarch-ui` reached through a tunnel plus a chat tab, and it works within days, while D is a new view over a new log. The reply is that A's surface goes blank when the box is unreachable, and its approval page is served by the very box it is meant to check. D keeps `embarch-ui` for everything it already does, and adds only views of objects the log already holds.

### Depends on / unblocks

- **Depends on**: `network/crosses` (the logs it draws), `permissions/root` (the person's key off the box, the chip's grant), `processes/unit` (the step log), `shell/view` (the kept digests), `drivers/pins` (the face is wired to the chip).
- **Unblocks**: `kernel/base` (the host serves no web surface; its only listeners are the replication endpoint and the live window). Outside the nine: [ui/01](../../../ui/01-human-surface.md#open) items 2, 3, 5 and 6, [ui/02](../../../ui/02-box-face.md#open) items 1 and 3, and [permissions/03](../../../permissions/03-approvals.md#open) item 1.

### Facts used

- The three candidates, the five things any surface must show, and the ideas: a morning report, one surface for both roles, read-only by default. Source: [ui/01-human-surface.md](../../../ui/01-human-surface.md).
- A press proves presence, not intent; the face shares the box's pin budget. Source: [ui/02-box-face.md](../../../ui/02-box-face.md). A button read by the OS can be faked by root, and one read and signed by a separate small chip cannot (marked inference there). Source: [permissions/03-approvals.md](../../../permissions/03-approvals.md#bench-box).
- `embarch-ui` is one Rust binary run as a systemd user service; its Bearer is the person's token (decision 103); everything live reaches the browser as server-sent events; making a bench live never enrols, it proposes each enrolment for a person to confirm. Source: [embarch-ui/spec.md](../../../../../embarch-ui/spec.md).
- A tab comes from a folder the config names, drawn into the page when it is served (decision 100). Source: [embarch-ui/decisions/tab-folders.md](../../../../../embarch-ui/decisions/tab-folders.md).
- On a service Core, the routes that declare which board, instrument or signal is which refuse the agent's token (decision 132). Source: [embarch-core/decisions/auth.md](../../../../../embarch-core/decisions/auth.md).
- Apple's Secure Enclave works only with NIST P-256 elliptic-curve keys, for signatures and key agreement. Sources: [Protecting keys with the Secure Enclave](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave), [SecureEnclave.P256](https://developer.apple.com/documentation/cryptokit/secureenclave/p256).

## drivers/pins

### Options

The four options in [drivers/02-box-pins.md](../../../drivers/02-box-pins.md#the-options), with their letters. E and F are added; F is the chip that `permissions/root` E already relies on.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. The pins pose as an instrument** | A program on the box speaks SCPI on a serial line and drives the box's own GPIO; Core sees an ordinary instrument | 2 | A software instrument is a known mechanism, newly put in front of Core. Core's declaration names a USB port, which a program on the box may not be able to pose as (inference) |
| **B. A small chip on the box's USB** | A microcontroller in the case, wired to the DUT connector, enumerates as a USB serial instrument | 2 | A USB pin expander behind SCPI is known; putting it inside the box is the new part |
| **C. Core gains a pin backend** | Core drives the host's GPIO itself | 2 | A bench service driving GPIO is known; it changes the suite, which round 2 rules out |
| **D. The OS drives the pins itself** | Outside Core | 1 | What any single-board computer's GPIO does today, and it leaves the lease and the record |
| **E. One chip that speaks two languages Core already has** (new) | B's chip enumerates as two USB serial ports. **One is an SCPI instrument** for every act that drives a line (reset, boot select, power, a simulated button), with **sequences the chip times itself** ("hold boot, pulse reset 10 ms, release"). **The other is a read-only stream of edge records, declared as a DUT signal**: each edge is stamped on the chip's clock, and Core stamps each frame's arrival, as it does for the outpost trace | 3 | Known parts in an arrangement no bench has: the wire's edges land in the same study as the DUT's own trace, so the engineer sees the firmware say it toggled a line and sees when the line really moved |
| **F. E, and the chip is the bench's gate** (new) | The same chip also sits in the path of every bench USB port (a high-speed USB 2.0 switch on the data lines, a current-limited switch on VBUS) and in front of the DUT pins' drivers. It holds the person's public key, and opens the bench only under a grant the person signed off the box, until the grant expires. It reads the approval button and the stop, and drives the face. It boots only firmware signed with a key whose hash is fused into it | 5 | No computer puts its own bench electrically behind its owner's signature, with the probe, the serial lines and the pins behind one gate |

**Why the note missed E and F**: it asked how the pins reach Core and found one door, the instrument. But a pin that is read is a DUT wire, and Core already has a second door for those, the declared signal. And the chip that drives the pins already sits in the one place a gate needs to be: between the box and the bench.

### Pick: F, staged

**One board settles four questions the notes keep open.** Every pin act enters Core through a door it already has, an instrument for driving and a declared signal for reading, so it stays under the lease, the hardware lock, the call log and the signed record while Core runs unchanged. The chip also gives an x86 box its pins, which matters because `kernel/family` E leans toward x86 and [bench-box/02](../../../bench-box/02-hardware.md#the-two-classes) names pins as the x86 class's gap. **Timing moves onto the chip**: its programmable I/O can sample a line once per system clock, about 8 ns at 125 MHz on an RP2040, where Linux stamps a user-space edge event with a kernel time it calls a "best estimate"; so K3 (a safe state at boot) and K4 (edge timestamps) become the chip's, whatever the host does while it reboots. **And the gate makes "consequences ask" part of the wiring**: outside a grant the person signed, no software on the box reaches the DUT, root cannot press the button, and the stop works below the OS. **Staged**: the first board carries the whole circuit, its first signed firmware runs E with the gate held open, and a second signed release turns the grant check on once the grant format is settled.

### What it costs

- **A board, its firmware, and a signing key kept for the life of the board.** The firmware is a Zephyr application built and released through EmbArch like any DUT's (recommended), and updating it is the person's act, like updating Core. With signed boot on, the key's hash is fused for good, so a lost signing key means no new firmware (inference, from a community guide; to check against the datasheet). The reported attacks on the chip's signed boot use fault injection by a person with lab equipment at the board; the adversary here is software on the box.
- **A pin act is never a live call.** Core's instrument route refuses every caller: an instrument is reached only from a Study's or a Test's `Instrument` step, and each exchange costs a flush line (up to 300 ms) plus the instrument's pacing. A reset by pin is therefore a one-step plan, and anything that needs microseconds is a sequence the chip runs from one command. That fits `processes/unit` D, where hardware acts are plan steps, and it makes the live reasoning step slower.
- **Whether Core takes the edge stream as a declared signal unchanged is unchecked.** Core records a tap's bytes verbatim, but the decoding it does is the outpost's, against a manifest a DUT build produced (inference: to check whether a raw tap with no manifest is kept and stamped). If it is not, reads fall back to SCPI queries that return the edges the chip buffered, still stamped by the chip, at a lower rate.
- **USB through a switch.** The switch is rated for 480 Mbps USB 2.0, at about 1 GHz of bandwidth. A probe that needs USB 3 would need another part, and the board layout has to hold the signal (inference).
- **The gate must never close under a running flash.** It closes only when a grant expires, after Core's lease has ended and Core's safe-off has run (inference).
- **What the buildable advocate will say**: B is the note's own recommendation, an off-the-shelf USB pin adapter works this week, and the gate turns a pin header into a hardware project with a new failure: a bench that vanishes. The reply is that F is B's board plus one data switch and one power switch per port, on a chip that is already in the path. Staging holds the gate open until the grant format exists, so the first proof pays only for B.

### Depends on / unblocks

- **Depends on**: `kernel/family` (E: the host owns every USB device, so the chip is a host device the guest never sees), `permissions/root` (E: what the chip checks).
- **Unblocks**: `ui/surface` (the face is the chip's), `filesystem/memory` (the power switch a lesson's check needs), `kernel/base` (the base needs no GPIO and no real-time core, since K3 and K4 leave it). Outside the nine: [drivers/02](../../../drivers/02-box-pins.md#open) items 2, 4, 5, 6 and 7, [bench-box/03](../../../bench-box/03-instrument-pins.md#open) items 1, 2 and 6, and [kernel/01](../../../kernel/01-base-options.md#open) item 5.

### Facts used

- The four options, and "pins driven outside Core would bypass the lease, the lock and the record". Source: [drivers/02-box-pins.md](../../../drivers/02-box-pins.md).
- An instrument is a USB serial line speaking SCPI, and its declaration names a `UsbPortId`. Its exchange route answers `409` to every caller: an instrument is reached only from a host study's `Instrument` step. Each exchange opens with a flush line whose answer is awaited up to 300 ms, and is paced by the instrument's `min_interval_ms`. `safe_off` lines are stored, not yet sent. On a service Core, declaring an instrument is the person's act. Sources: [embarch-core/interfaces/instruments.md](../../../../../embarch-core/interfaces/instruments.md), [embarch-core/decisions/instruments.md](../../../../../embarch-core/decisions/instruments.md) (decision 104).
- Core rejected "an instrument as a declared signal" because a signal is a DUT wire. Source: same decision.
- A DUT signal has a declared route; for a direct route, the declared serial identifies exactly one device, and the signal may land on a bridge topology has never heard of. Source: [embarch-topology/decisions/links.md](../../../../../embarch-topology/decisions/links.md) (decision 18).
- For an outpost tap, Core writes the raw stream verbatim and stamps every frame's arrival on its own epoch clock; both clocks are on the wire, and the arrival clock's measured resolution is 4.0 ms. Source: [embarch-outpost/spec.md](../../../../../embarch-outpost/spec.md).
- A signal tap's read-only port takes neither lock; while a lease or a study is live, Core keeps the declared signal and instrument ports open (decision 130). Source: [embarch-core/spec.md](../../../../../embarch-core/spec.md) §2.
- Every Core start switches off every output the bench declares before it serves a route. Source: [hil/12-prevention.md](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account).
- The RP2040's programmable I/O captures at up to the system clock rate: an edge-timing project reports one machine cycle, 8 ns at 125 MHz, with one PIO cycle of uncertainty, and a logic-analyser firmware samples at 100 MHz, one sample per system tick. Sources: [Cornell ECE4760 input capture](https://people.ece.cornell.edu/land/courses/ece4760/RP2040/C_SDK_PIO_control/Input_capture/index_pio_control.html), [the μLA readme](https://github.com/dotcypress/ula). That the RP2350 carries the same I/O blocks is inference.
- Linux's GPIO character device stamps an edge event from `CLOCK_MONOTONIC` by default, as a "best estimate of time of event occurrence", with an optional hardware timestamping engine. Source: [GPIO character device userspace API](https://docs.kernel.org/userspace-api/gpio/chardev.html).
- Zephyr's CDC ACM composite sample enumerates two CDC ACM devices. Source: [Zephyr USB CDC ACM composite sample](https://docs.zephyrproject.org/samples/subsys/usb/cdc_acm_composite/README.html).
- On the RP2350, with security enabled, a binary boots only if it is signed, and the hash of the matching public key is stored in OTP; the chip has 8 KB of OTP, SHA-256 acceleration, a hardware random number generator and glitch detectors. Fault-injection attacks on it were reported in Raspberry Pi's hacking challenge. Sources: [the Pico 2 announcement](https://www.raspberrypi.com/news/raspberry-pi-pico-2-our-new-5-microcontroller-board-on-sale-now/), [the RP2350 product brief](https://datasheets.raspberrypi.com/rp2350/rp2350-product-brief.pdf), [the challenge results](https://www.raspberrypi.com/news/security-through-transparency-rp2350-hacking-challenge-results-are-in/).
- The TS3USB221 switches high-speed USB 2.0 (480 Mbps), with a typical bandwidth of 1 GHz (lowered from 1.1 GHz in a 2024 revision). Source: [TI TS3USB221 datasheet](https://ti.com/lit/pdf/scds220).
- The TPS2051C is a 0.5 A USB power switch with an active-high enable, a fault output, and a 2 µs response to overcurrent. Source: [TI TPS2051C](https://www.ti.com/product/TPS2051C).
- x86 mini PCs usually carry no pin header (marked inference there). Source: [bench-box/02-hardware.md](../../../bench-box/02-hardware.md).

## kernel/base

### Options

The options in [kernel/01-base-options.md](../../../kernel/01-base-options.md#the-options), with their letters. B belongs to the family question and is answered in `kernel/family`; it stays here only so the letters hold. E and F are added. Under `kernel/family` E the box runs two Linux kernels, so each option is read as what the host and the guest each run.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Linux kernel, new userland** | Keep Linux; replace init, the shell, the file layout, permissions and the human surface | 3 | A userland built for the agent is an arrangement no bench computer has. It also hands the agent a world the model has never seen, which costs tokens to learn (inference) |
| **B. A purpose-built kernel** | Answered by `kernel/family` | 3 | As rated there |
| **C. A stock distribution plus an agent layer** | An existing distribution, unchanged, with services on top | 1 | What a bench computer is today |
| **D. Linux, an immutable image, the agent layer** | A read-only system image built for the box | 2 | Image-based Linux is known; here it is applied to the agent's box |
| **E. Two images, each shaped for whoever owns it** (new) | The host is D at its smallest, and sealed: a kernel with KVM, init, Core, the pinned vendor flashers, the replication endpoint, the journal, the plan runner and the view compositor; read-only, with no login. The guest is C: a stock distribution the agent is root of. **The LLM-native layer sits in neither image's userland: it is the host's services, which the guest reaches through one socket and one read-only mount** | 3 | Known parts in an arrangement no bench computer has; the agent can do nothing more than under `kernel/family` E |
| **F. E, built from a commit like the firmware** (new) | EmbArchOS is a repository. The host and guest images are outputs of one declarative definition at a commit, with every input pinned. **Every result names the OS commit beside the firmware commit.** An OS update is a commit the person signs; it arrives in the log, boots into the second slot, and is kept only if a smoke plan passes. **What the agent changes in its guest is kept as a diff against the guest's definition**, which it can propose as a commit, so an environment fix it needed reaches the next image instead of dying in the next rollback | 4 | The engineer can rebuild the whole box behind any result from two commits, and the agent's changes to its own machine become reviewable diffs instead of drift |

**Why the note missed E and F**: it asks for one base, and was written before `kernel/family` E made the box two machines. It also treats the image as something installed, while "every result traces back to source" ([16-idea](../../../16-idea-builds-from-a-commit.md)) applies to the box's own OS as much as to the firmware.

### Pick: F

**"Builds from a commit" is decided for the firmware; F makes it true of the machine that ran the test.** A result then names the firmware commit, the OS commit and the bench, and two boxes at the same OS commit are the same box: [boot-image/01](../../../boot-image/01-image.md#ideas)'s "the image is a manifest", made exact. The host is sealed by mechanism rather than by convention: its root filesystem is read-only and checked block by block against a root hash the signed image carries, so a changed block fails its read and the host's code cannot be altered silently; and the host needs little, once K3 and K4 have moved to the chip (`drivers/pins` F). **The agent's diff is the new part**: when it installs a newer CMake or a missing Python package to get a build through, the change is kept, offered to the person as a commit to the guest's definition, and once accepted it is in every box built after, checked by the same smoke plan. The guest stays a distribution the model already knows and the vendor tools expect (inference), so the agent spends no tokens learning a new userland, while the LLM-native layer lives in the host's services, where the agent meets it as a socket and a view. [kernel/01](../../../kernel/01-base-options.md#open) item 2, whether a kernel concept leaks into what the agent reads, then dissolves: the host's kernel is one the agent never sees, and the guest's is the agent's to see and break.

### What it costs

- **An OS build to maintain**: two image definitions, a signing key, a boot chain that checks the host's root hash, and two image slots. That is weeks of work before the first proof needs it (inference). Staged, the first proof runs the host from a hand-built image and the guest from a stock cloud image, and F's definition is written once both have been tried.
- **"Pinned" is not "reproducible".** A lock file pins the exact inputs, but bit-identical images need every package to build reproducibly, which the notes already doubt for Zephyr's own builds (inference). F promises "same commit, same inputs", and records the image hash beside the commit.
- **The definition tool is open, and each candidate has a catch.** A Nix-style definition pins every input in a lock file and rolls back by generation, but NixOS runs prebuilt generic Linux binaries, the vendor flashers among them, only through `nix-ld`. An image builder over a stock distribution keeps the layout vendor tools expect, and pins less.
- **The agent's diffs are review work for the person**, and an accepted diff changes what every later box runs. Proposing one is a consequence, like a push, and asks.
- **Sealed means hard to repair**, as under `permissions/root` D: a broken host is fixed by booting the other slot, or by a reimage.
- **What the buildable advocate will say**: C on the host (a stock distribution with Core, the flashers and a hypervisor) gets the first proof running this month, and image work is an investment made before anyone knows what the box needs, against [kernel/01](../../../kernel/01-base-options.md#ideas)'s own advice to choose the base last. The reply is that F takes that advice literally. The layers above have now said what they need, and it is small: USB serial, KVM, the flashers, one socket. Writing that down as a definition at a commit is what turns "the box we tested on" into evidence.

### Depends on / unblocks

- **Depends on**: `kernel/family` (two kernels), `permissions/root` (a sealed host with no login), `processes/unit` and `shell/view` (the services the host carries), `drivers/pins` (no GPIO or real-time need on the base), `network/crosses` (an update arrives as a signed object), `ui/surface` (no web surface on the host's network side).
- **Unblocks**: none of the nine; it is asked last. Outside them: [boot-image/01](../../../boot-image/01-image.md#open) items 1 to 3, [boot-image/03](../../../boot-image/03-updates.md#open) items 2 and 4, and [kernel/01](../../../kernel/01-base-options.md#open) item 2.

### Facts used

- The options, "start on C for the first proof, design toward A or D", and "choose the base last". Source: [kernel/01-base-options.md](../../../kernel/01-base-options.md).
- K1 to K10, with K3 a safe GPIO state at boot and K4 edge timestamps. Source: [kernel/02-what-the-box-needs.md](../../../kernel/02-what-the-box-needs.md).
- Two layers; the image as a manifest; the image hash in every result; two image slots; the agent's layer described by a file. Source: [boot-image/01-image.md](../../../boot-image/01-image.md).
- Three kinds of update and who starts each; a trial update in the second slot. Source: [boot-image/03-updates.md](../../../boot-image/03-updates.md).
- Every test result traces back to source; Zephyr builds are not byte-for-byte reproducible by default (marked inference there). Source: [16-idea-builds-from-a-commit.md](../../../16-idea-builds-from-a-commit.md).
- Core expects an OS service under its own account, the vendor flashers it delegates to, and a protected store. Source: [drivers/01-hardware-access.md](../../../drivers/01-hardware-access.md).
- The native Linux service path ships as code and is not service-validated. Source: [embarch-token.md](../../../../../embarch-token.md) §5.
- dm-verity is a read-only device-mapper target that checks every block against a hash tree as it is read, and fails the read when a block cannot be verified up to the root hash; a PKCS#7 signature can validate the root hash when the device is created. Source: [kernel dm-verity documentation](https://docs.kernel.org/admin-guide/device-mapper/verity.html).
- Nix flakes keep the exact versions of their inputs in a lock file, and NixOS keeps earlier generations to roll back to. Sources: [NixOS on Wikipedia](https://en.wikipedia.org/wiki/NixOS), [nixos-rebuild](https://wiki.nixos.org/wiki/Nixos-rebuild).
- NixOS has no fixed path for the dynamic loader, so prebuilt generic Linux binaries run there only through `nix-ld`. Source: [the nix-ld wiki page](https://wiki.nixos.org/wiki/Nix-ld).
- Firecracker reaches the guest's init in as little as 125 ms from the start call, with at most 5 MiB of overhead for a 1-vCPU, 128 MiB guest. Source: [Firecracker's SPECIFICATION.md](https://github.com/firecracker-microvm/firecracker/blob/main/SPECIFICATION.md).

## Open

1. **Whether a rollback that keeps the guest's running memory pays for itself** over a container and a restart (`kernel/family` E). The first proof can measure it.
2. **The box's processor class.** `kernel/family` E leans toward x86, and `drivers/pins` F removes the pin argument for an ARM board; whether the owner's vendor flashers have arm64 builds is still unchecked.
3. **The live reasoning step** that `processes/unit` D needs for debugging: how it holds the lease, and how a pin act, which Core admits only from a study step, fits inside it.
4. **The encrypted channel and the relay under `network/crosses` D**, and whether its "nothing crosses as a request" admits `ui/surface` D's live window.
5. **The person's key type**: the Ed25519 that `permissions/root` timed on the chip, or the P-256 a phone's secure hardware holds; and whether the HIL notes' passkey becomes the same key (inference: a passkey assertion over a grant's hash, checked by the chip).
6. **The grant the chip checks**: what it scopes (ports, pins, a time window, a plan's hash), and how its expiry is counted on a chip with no trusted wall clock (inference: a duration counted from when the chip accepted the grant, with a nonce from the chip against replay).
7. **Whether Core keeps and stamps a raw signal tap that has no outpost manifest**; this decides whether pin reads are a stream or SCPI queries (`drivers/pins` E).
8. **How a DUT behaves when its probe loses power in the middle of a write**, measured before the gate is ever allowed to close during a lease.
9. **A lesson whose check fails** (`filesystem/memory` D): retired after two failed checks automatically, or only after the person sees it.
10. **The tool that defines the OS image** for `kernel/base` F, and whether the first proof waits for it.
11. **Whether the digest's list of open acts** (`shell/view` D) **and the gates' consequence rules can be one table** the OS reads, so the two never drift.
