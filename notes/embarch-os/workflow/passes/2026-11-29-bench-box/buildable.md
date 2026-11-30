# passes/2026-11-29-bench-box: the buildable brief

**Status:** draft, 2026-11-29.

The buildable advocate's case on the twenty questions in [questions.md](questions.md), in their order. For each question it argues for the design that gets a first bench box working soonest while keeping every owner decision in [01-interview.md](../../../01-interview.md), above all **the existing suite runs on it unchanged** (round 2) and the first stages the keystone cards already fixed. Buildability is rated on the scale in [card-template.md](../../card-template.md#the-rating-scales). **Every pick below is the buildable advocate's recommendation, not a decision.** Anything not read in a doc or a datasheet is marked inference. Times are inference throughout, for one engineer working alone.

**The thread through all twenty picks.** The keystone cards already chose a first stage for nearly everything this folder asks about: a stock host and a stock guest ([kernel/base](../../../kernel/base/card.md)), the tunnel and a task route that write signed objects ([network/crosses](../../../network/crosses/card.md)), `embarch-ui` plus a read-only task page ([ui/surface](../../../ui/surface/card.md)), and a pin chip whose first firmware holds the gate open ([drivers/pins](../../../drivers/pins/card.md)). The picks below fill in the bench box around those stages with the fewest new parts: **one DUT, one x86 computer, one SSD, Ethernet, and a bench head** holding the pin chip on a carrier board beside the DUT. The new code sits in two places only: **the box layer** (a task runner with a fixed sequence, the task route and its signer) and **the pin chip's firmware**. Core, `embarch-api`, `embarch-ui` and the HIL definitions are used as they are. Each section says which innovative option it leaves open and what that option would cost.

**Two suite facts shape most of the picks**, so they are stated once here:

- **A Test run starts only on the person's go**: `POST /test-runs/{run_id}/go` takes the person's token only, with a nonce that expires after ten minutes, and needs the lease of the session that prepared the run ([Core test-run routes](../../../../../embarch-core/interfaces/test-runs.md), [decision 135](../../../../../embarch-core/decisions/test-run-go.md)). A host study with no prompt needs no go ([hil/12-prevention.md](../../../../hil/12-prevention.md) item 6; [host-study routes](../../../../../embarch-core/interfaces/host-studies.md)). **So the only plan Core runs unattended today, after a build that takes minutes, is a host study with no prompt.**
- **An instrument is reached only from a host study's `Instrument` step** ([Core decision 104](../../../../../embarch-core/decisions/instruments.md)), and while a study runs every lease-gated route but its cancel is refused ([Core spec](../../../../../embarch-core/spec.md) §2). So every pin act is a study step, and no pin act can overlap a flash Core is running (inference from those two rules).

## bench-box/first-proof/scope

### Options

The leaf's five ([README.md](../../../bench-box/first-proof/scope/README.md)) keep their letters; F is new.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The seven steps as written** | Hand over, build, flash and run, pin reset, network cut, sort and report, rollback | **3** | Needs everything at once: the pin chip's carrier board and its firmware (about 1–2 weeks of firmware, [drivers/pins](../../../drivers/pins/card.md)), the task route, the signer and the runner, the tunnel, and a snapshot; new code in the box layer and on the chip |
| **B. A smaller proof first** | The box builds and flashes from a commit, nothing else | **4** | A stock host and guest, `embarch-api` in the guest and Core on the host, both unchanged; the one unproven part is the guest reaching the host's Core, untried on a VM ([kernel/family](../../../kernel/family/card.md) Open item 4) |
| **C. A ladder** | B on the T14 first, then the seven steps on the T480 | **4** | B's rung, then A's; each rung fails on its own |
| **D. The seven steps plus a hand-off from the main PC** | Step 1 sent from the main PC, so `processes/unit` gets the trial it waits on | **3** | A, plus the main PC's side of the task route; small if the main PC uses the same signing CLI as the engineer (see `role/submitters`) |
| **E. The seven steps, reset through the probe until the pin chip exists** | Core's `/reset` stands in for step 4; the pin step goes in when the board lands | **4** | Takes the board and its firmware off the critical path; the rest is the box layer, in one place |
| **F. A ladder whose second rung is E, handed from the main PC** (new) | Rung 1 is B, on the T14 as round 8 decided. Rung 2 is the seven steps on the T480, with step 1 sent from the main PC (D) and step 4 through the probe until the board lands (E); the pin reset then replaces it as one study step | **4** | Each substitution removes a different blocker from the path: the ladder removes the stack's unknowns, E the board, D costs a CLI call. The new code stays in the box layer |

The leaf lists C, D and E as rivals; F is missing because each changes a different part of the proof and the three compose.

### Pick

**F.** The proof is worth running because each step maps to one decision, so it is worth having a box that runs the steps as early as possible and adds the rest one step at a time. Rung 1 needs no new code at all, only a stock host, a stock guest and the unchanged suite, and it tests the one path every later step rests on: a build in the agent's guest flashed through Core on the host (inference: about 3–5 days of setup). Rung 2 then runs the seven steps on the T480 without waiting for the pin chip, since Core already resets through the probe; when the board lands, step 4 becomes one `Instrument` step in the same host study, and the record says which reset ran. Sending step 1 from the main PC costs one call to the same signing CLI, and it is exactly the trial [processes/unit](../../../processes/unit/card.md) was kept open for. Nothing is closed: every step of A is still in the proof, two of them only arrive later.

### What the innovative option costs

An innovative proof is likely A or D with more in it: the pin chip's edge stream, a running-memory rollback, an agent-to-agent hand-off. Run as one proof, A's serial path is (all inference):

- **The carrier board for the pin chip**: a design, a fab and an assembly run, about 1–2 weeks of calendar time before the first firmware can be tried on it.
- **The chip's firmware**: SCPI commands, timed sequences and the edge stream, about 1–2 weeks ([drivers/pins](../../../drivers/pins/card.md)).
- **The box layer**: the task route, the signer and the runner, about 1–2 weeks.
- **A running-memory rollback** in place of a disk one: a developer-preview path ([kernel/family](../../../kernel/family/card.md)), a week or more of its own.

That is about 4–6 weeks before the first green step, against 3–5 days for rung 1, and a failure anywhere stops the whole proof rather than one rung of it.

### Depends on / unblocks

- **Depends on:** [kernel/base](../../../kernel/base/card.md) (the stock host and guest), [drivers/pins](../../../drivers/pins/card.md) (what step 4 waits for), [network/crosses](../../../network/crosses/card.md) (the route step 1 uses); [processes/unit](../../../processes/unit/card.md) is kept open and this pick gives it its trial.
- **Unblocks:** `bench-box/first-proof/dut-and-plan`, `bench-box/first-proof/plan-format`, `bench-box/first-proof/rollback-step`, `bench-box/first-proof/report`, `bench-box/pins/first-set`.

### Facts used

- The first test hosts EmbArchOS on the T14; the first real box is the T480: [01-interview.md](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines) round 8.
- The unit of work waits on a hand-off from the main PC being tried: [processes/unit](../../../processes/unit/card.md).
- The pin chip's firmware is about 1–2 weeks (inference in the card): [drivers/pins](../../../drivers/pins/card.md).
- Core resets through the probe today (`/reset`): [Core hardware routes](../../../../../embarch-core/interfaces/hardware.md), [Core interfaces](../../../../../embarch-core/interfaces.md).
- How the guest reaches Core is untried on a VM: [kernel/family](../../../kernel/family/card.md) Open item 4.
- A running-memory snapshot is a developer preview: [kernel/family](../../../kernel/family/card.md).
- The proof's seven steps and what each shows: [04-minimum-box.md](../../../bench-box/04-minimum-box.md#the-proof).

## bench-box/role/submitters

### Options

The leaf's four ([README.md](../../../bench-box/role/submitters/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The engineer's agent only** | The engineer asks their agent, which hands the box work | **4** | One key and one sender; but the first proof's step 1 is the engineer's own hand-off ([04-minimum-box.md](../../../bench-box/04-minimum-box.md#what-it-leaves-out)), so the workstation agent's side has to exist before the proof can start |
| **B. Both, as one kind of signed task object** | The key that signed the object says who asked | **4** | One route, one verifier, one object type; the second sender is a second public key in the verifier's list. Stock signing: `ssh-keygen -Y sign` and `-Y verify` against an allowed-signers file |
| **C. Both, by two doors** | The engineer through `embarch-ui` or the task page, the engineer's agent through the task route | **3** | Two write paths for one act; `embarch-ui` has no task form, and the first box's task page is read-only by decision ([ui/surface](../../../ui/surface/card.md)), so the second door is new code in a page meant not to write |
| **D. Any holder of a paired key** | The engineer, the engineer's agent, or an automated source such as a CI job | **3** | B plus a key held by CI and a trigger on a push; a CI job asking for bench time is work nobody asked for per run, which is `role/self-start`'s question |

### Pick

**B.** [network/crosses](../../../network/crosses/card.md) already decided that the first box writes every task as a signed, hash-named object, so B is that decision with a second public key in the allowed-signers file: the engineer and the engineer's agent call the same small CLI, which hashes the task, signs it with `ssh-keygen -Y sign` and posts it to the route (inference: about a hundred lines). It also serves the first proof as written, the engineer handing work directly, and the main-PC trial that `processes/unit` waits on, with one code path. What B does not prove is that a person pressed the key: while both keys are files in the engineer's workstation account, "who asked" is the signer's claim, the same limit Core's unattested label states ("person's acts not protected"). The strong form needs only a different key, not a different object: OpenSSH's `ecdsa-sk` keys live on a FIDO security key and sign with a tap, and P-256 is also what a phone's secure hardware holds ([permissions/root](../../../permissions/root/card.md) Open item 2). Whether `ssh-keygen -Y sign` signs with an `-sk` key is inference, to be checked.

### What the innovative option costs

The innovative case is likely B with the person's key in hardware on their own device, the task appended to a replicated log, and approvals drawn there ([ui/surface](../../../ui/surface/card.md) E). On top of B it needs:

- **A key the agent cannot use**: a FIDO token or a phone. For a phone, an app (or a web page with WebAuthn) that signs a task's hash, and a verifier that checks a WebAuthn assertion rather than an SSH signature (inference: about 1–2 weeks).
- **Replication** in place of the route ([network/crosses](../../../network/crosses/card.md) E): a protocol on git's object model and an encrypted channel, the largest single cost that card names.
- **A decision on the key type**, still open at [permissions/root](../../../permissions/root/card.md) Open item 2.

None of it changes the object B writes, so B closes nothing.

### Depends on / unblocks

- **Depends on:** [network/crosses](../../../network/crosses/card.md) (the signed object and the route), [permissions/root](../../../permissions/root/card.md) (Open item 2, the key type, for the strong form only).
- **Unblocks:** `bench-box/role/self-start` (who may approve what the box proposes), `bench-box/first-proof/scope` (step 1).

### Facts used

- Every task is a signed, hash-named object from the first box on: [network/crosses](../../../network/crosses/card.md).
- The first box's task page is read-only: [ui/surface](../../../ui/surface/card.md).
- Core tells only two callers apart, the agent's token and the person's: [Core spec](../../../../../embarch-core/spec.md) §2, [embarch-token.md](../../../../../embarch-token.md).
- Unattested reports say "person's acts not protected": [hil/12-prevention.md](../../../../hil/12-prevention.md).
- `ssh-keygen -Y sign` and `-Y verify` with an allowed-signers file and a namespace: [ssh-keygen(1)](https://man7.org/linux/man-pages/man1/ssh-keygen.1.html), [worked example](https://www.agwa.name/blog/post/ssh_signatures).
- OpenSSH 8.2 added `ecdsa-sk` and `ed25519-sk` keys held on a FIDO token, `ecdsa-sk` (P-256) being the type every token must implement: [OpenSSH 8.2 release notes](https://www.openssh.com/txt/release-8.2).
- A phone's secure hardware holds only P-256 keys (Apple's, at least): [permissions/root](../../../permissions/root/card.md) Open item 2.

## bench-box/role/self-start

### Options

The leaf's five ([README.md](../../../bench-box/role/self-start/README.md)) keep their letters; F is new.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Only on a request** | Nothing starts unless someone hands it over | **5** | Nothing to build |
| **B. Standing orders** | The person signs a schedule or a trigger once, and the box starts each instance | **2** | Needs a grant covering several runs, which is open ([permissions/root](../../../permissions/root/card.md) Open items 3 and 6); Core's go is one per Test run, the person's token only, a ten-minute nonce, so a nightly Test run cannot start without a person or a suite change |
| **C. The box proposes, the person approves each** | A bisect after a failure is offered, and starts on a go | **4** | For a Test run this is Core's go card as it stands: the agent's token prepares, the person's go starts it. A proposal left overnight loses its lease (released after 30 minutes with no hardware call), so the runner prepares again at approval (inference: one call) |
| **D. Free without hardware, asked with it** | Builds and analysis start on their own; the bench needs a request or a standing order | **4** | A timer and a fetch in the runner; the bench half leans on B's standing orders, which are the unbuilt part |
| **E. Free inside a signed budget** | The person grants tokens and bench hours for a period, and the box spends them | **2** | B's grant plus budget accounting for tokens and bench time, neither recorded today ([processes/unit](../../../processes/unit/card.md) Open items 2 and 3) |
| **F. D without hardware, C with it** (new) | The box fetches and builds each new commit on its own and reports what does not build; anything on the bench is a proposal the person starts, with Core's go for a Test run or a signed approval object for a host study | **4** | Only the runner changes; Core's go is used as it is. Standing orders wait for the grant format without blocking anything |

The leaf missed F because its D sends bench work to "a request or a standing order" and the standing order is the unbuilt half; a proposal plus Core's per-run go is a bench approval that exists today.

### Pick

**F.** Building a commit touches no hardware, pushes nothing and sends nothing, so it is not a consequence under round 3, and a box that builds every new commit on main overnight already reports the morning's broken builds with no model and no approval (inference: a systemd timer and a fetch, a day of work). Every bench act stays behind a person: a Test run behind Core's own go card, unchanged, and a host study, which Core starts on the agent's token alone, behind a signed approval object the runner checks before it submits the study. **That second check is the box layer's, not Core's**: until the gate closes ([drivers/pins](../../../drivers/pins/card.md)), nothing below the runner stops the agent's token from starting a host study, which is the same trust the first box already places in its runner. Nightly runs on the bench arrive with B once the grant format is settled, and F's proposals become B's instances with no change to what is proposed.

### What the innovative option costs

The innovative case is likely B or E: the box spends a grant the person signed once, bench included. That needs (inference throughout):

- **A grant format**: what it scopes (ports, pins, a window, a plan's hash) and how expiry is counted on a chip with no trusted clock ([permissions/root](../../../permissions/root/card.md) Open item 3).
- **A Test-run go under a grant.** Core's go takes the person's token only. Either the host's runner holds the person's token and gives the go when a grant covers the run, a mapper from signed objects to Core's scopes ([network/crosses](../../../network/crosses/card.md)), or Core gains a grant-checked go, a suite change that relaxes round 2.
- **Budget accounting** for E: per-run token use from the runtime, which nobody has checked it reports ([processes/unit](../../../processes/unit/card.md) Open item 2).
- **The probe-power-cut measurement** before the gate may ever close during a lease ([permissions/root](../../../permissions/root/card.md) Open item 5).

About 2–4 weeks for the grant, its verifier and the mapper, after the key type is settled.

### Depends on / unblocks

- **Depends on:** `bench-box/role/submitters` (whose signature approves a proposal), [permissions/root](../../../permissions/root/card.md), [processes/unit](../../../processes/unit/card.md) (kept open).
- **Unblocks:** `bench-box/role/source-edits` (a bisect is a proposal), `bench-box/role/sorting/without-model` (what a sort may start).

### Facts used

- The go is the person's token only, its nonce single use for ten minutes, and it needs the preparing session's lease: [Core test-run routes](../../../../../embarch-core/interfaces/test-runs.md), [Core decision 135](../../../../../embarch-core/decisions/test-run-go.md).
- A lease with no hardware call for 30 minutes is released, whatever renews it: [Core spec](../../../../../embarch-core/spec.md) §2.
- A Test, or a host study with a prompt, starts only after a go: [hil/12-prevention.md](../../../../hil/12-prevention.md) item 6; a host study is accepted on `POST /host-studies` with no go: [host-study routes](../../../../../embarch-core/interfaces/host-studies.md).
- `run_test` prepares a run and never starts one: [hil/03-test.md](../../../../hil/03-test.md#selecting-and-rerunning).
- Consequences are touching hardware, pushing, sending, publishing: [01-interview.md](../../../01-interview.md#round-3-human-view-agent-view-trust-audience) round 3.
- A grant covering several runs is open: [permissions/root](../../../permissions/root/card.md) Open item 6, [permissions/01-consequences.md](../../../permissions/01-consequences.md#open) item 5.

## bench-box/role/duts-per-box

### Options

The leaf's five ([README.md](../../../bench-box/role/duts-per-box/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. One DUT per box** | One bench, one box | **5** | What the suite already is: topology's scope is one DUT and one dev-bench per machine, Core's roles hold one `dut` |
| **B. Several DUTs wired, one live at a time** | Switching DUTs is making another saved bench live | **3** | Saved benches exist, but Make live is a person's step and each switch re-enrols and re-validates; selecting one DUT's USB ports through the gate is new chip firmware (inference) |
| **C. One Core per DUT on the box's host** | Each with its own port, store and lease | **2** | Core installs as one service under its own account, with one store and one token pair (inference from its deployment spec); two instances, two accounts and a router in the box layer are unproven, and widen "one Core" |
| **D. Several DUTs under one Core** | Core's role table grows past one `dut` | **2** | A suite change across `embarch-topology`, Core's identity gate, `embarch-api`'s selection and `embarch-ui`'s Topology view, and a relaxed round 2 |
| **E. One DUT per box, several boxes per engineer** | The engineer hands work to the box that holds the right DUT | **4** | Each box is unchanged; the new code is the workstation side addressing more than one paired box |

### Pick

**A**, with **E** as the way to a second DUT. One Core drives one thing at a time whatever is wired to it (one `hw_lock`, one `study_lock`, one live lease), so several DUTs on one box share a computer, not bench time. A keeps the box exactly the shape topology decision 10 and Core already model, keeps "the box's name is the bench's name", and costs nothing. When a second DUT arrives, a second box of the same class runs the same image (see `hardware/processor-class`), and the only new code is on the workstation, which already has to name the box it hands work to.

### What the innovative option costs

The innovative case is likely B or D: one box as a small bench farm, switching DUTs itself through the gate. It needs (inference):

- **D**: the role table, the identity gate and every surface that lists the DUT taught about more than one, across four repos, about 3–5 weeks by analogy with [drivers/pins](../../../drivers/pins/card.md) C, and the owner relaxing round 2.
- **B**: gate firmware that connects one DUT's ports at a time, and a way to make a saved bench live without the person, which HIL made a person's step on purpose.
- **Either**: unattended runs across DUTs need `role/self-start`'s standing orders, which are not built.

### Depends on / unblocks

- **Depends on:** [drivers/pins](../../../drivers/pins/card.md) (one gate per bench).
- **Unblocks:** `bench-box/hardware/enclosure` (one DUT connector per head), `bench-box/hardware/processor-class` (one bench sizes the box).

### Facts used

- Topology's scope is one DUT and one dev-bench per machine: [embarch-topology decision 10](../../../../../embarch-topology/decisions/scope.md).
- An enrolment's role is `dut` or `dev-bench`: [Core topology routes](../../../../../embarch-core/interfaces/topology.md).
- One `hw_lock` and a live lease gate all hardware; one study at a time: [Core spec](../../../../../embarch-core/spec.md) §2.
- Making a saved bench live is a person's step: [hil/03-test.md](../../../../hil/03-test.md#benches).
- Core installs as one service under its own account: [Core spec](../../../../../embarch-core/spec.md) §3, [Core deployment](../../../../../embarch-core/spec/deployment.md).

## bench-box/hardware/processor-class

### Options

The leaf's five ([README.md](../../../bench-box/hardware/processor-class/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. An ARM single-board computer** | A Raspberry Pi 5-class board | **2** | A second, aarch64 build of the host and guest images; the HIL agent container is `x86_64` only; nRF Util's ARM64 build has no toolchain management; GICv2 leaves QEMU with KVM as the only hypervisor; NVMe needs a PCIe adapter |
| **B. A small x86 PC** | An N100-class mini PC | **4** | The same `x86_64` images the T480 runs, from the one definition; VT-x and VT-d for KVM; up to 16 GB of memory, the top of the decided 8–16 GB. The new work is the image's drivers for that model's network and storage, to check once |
| **C. Both, one image per class** | One image per class from one definition | **2** | A's work on top of B's: two images, two vendor-tool matrices, two sets of tests |
| **D. Spare x86 laptops** | As the first box is | **4** | The same images; a battery rides through a short power cut (inference). But each spare is a different model, so there is no one reference box to test, and the supply is whatever is lying around |
| **E. x86 now, ARM later** | ARM as a port once each bench's vendor tools are checked on it | **4** | B now; the ARM half rates as A when it comes |

### Pick

**B**, an N100-class mini PC as the reference box after the T480, with E's ARM port left open. [kernel/base](../../../kernel/base/card.md) F builds host and guest from one pinned definition, and the T480 already forces that definition to `x86_64` first, so B is the first box's image on a buyable model: no second architecture, no second vendor-tool matrix, the HIL agent container as it is, and KVM on VT-x. A reference box ([02-hardware.md](../../../bench-box/02-hardware.md#ideas)) has to be a model one can buy again, which spare laptops are not. The pins no longer decide the class, since they sit on a USB chip ([drivers/pins](../../../drivers/pins/card.md)). The one risk is memory: an N100 tops out at 16 GB on one channel, and the guest's builds want most of it (inference); the T480 measures that first, and a larger x86 mini PC keeps the same image if 16 GB is short.

### What the innovative option costs

The innovative case is likely A or C, for an ARM board's low power and size. On top of B it needs (inference):

- **An aarch64 build** of both images from the definition, and of the HIL agent container, about 1–2 weeks.
- **A vendor-tool check per bench on ARM64 Linux**: nRF Util runs there without toolchain management, users report gaps by chip family; STM32CubeProgrammer has had an ARM64 Linux package only since 2.23, command line only.
- **QEMU with KVM** as the only hypervisor on a Pi 5, since GICv2 rules out Firecracker and Cloud Hypervisor.
- **An NVMe adapter** on the Pi 5's PCIe 2.0 x1 link, or microSD, which `hardware/storage` rates low.

### Depends on / unblocks

- **Depends on:** [kernel/family](../../../kernel/family/card.md), [kernel/base](../../../kernel/base/card.md), [drivers/pins](../../../drivers/pins/card.md); `bench-box/role/duts-per-box` (one bench sizes it).
- **Unblocks:** `bench-box/hardware/storage`, `bench-box/hardware/enclosure`.

### Facts used

- Intel Processor N100 (SKU 231803): up to 16 GB on one memory channel, VT-x, VT-d and EPT: [Intel specifications](https://www.intel.com/content/www/us/en/products/sku/231803/intel-processor-n100-6m-cache-up-to-3-40-ghz/specifications.html).
- J-Link and nRF Util ship ARM64 Linux builds; nRF Util's ARM64 is Tier 1 without toolchain management; the Zephyr SDK ships an aarch64 host; the HIL agent container is `x86_64` only; a Pi 5's GICv2 rules out Firecracker and Cloud Hypervisor: [kernel/base](../../../kernel/base/card.md) Open item 1 and the leaf.
- STM32CubeProgrammer's Linux Arm 64-bit package since 2.23, command line only: [ST blog](https://blog.st.com/?p=42367), cited in the leaf.
- A Pi 5 reaches NVMe through a PCIe 2.0 x1 adapter: [Raspberry Pi 5 product brief](https://cdn.sparkfun.com/assets/9/9/0/d/e/raspberry-pi-5-product-brief.pdf), cited in the leaf.
- Builds want most of the RAM in the guest (inference): [kernel/family](../../../kernel/family/card.md).

## bench-box/hardware/enclosure

### Options

The leaf's four ([README.md](../../../bench-box/hardware/enclosure/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Beside the DUT, the chip in the computer's case** | Box and DUT joined by cables | **2** | The T480 has no room for a board on its USB (inference), and a mini PC's case has to be opened and cabled through for every box |
| **B. One enclosure for the box and the DUT** | A bench in a box | **2** | A mechanical design per DUT, since DUT boards differ in size and connectors; a laptop does not go inside |
| **C. A bench head at the DUT** | A small enclosure with the chip, the gate, the USB hub, the face and the DUT connector; the computer anywhere on one USB cable | **4** | A stock project box around the chip's carrier board; works with the T480 and any later class unchanged |
| **D. The computer's own case holds the chip and the face** | A harness to the DUT | **2** | A's problem: not a laptop, and a case to modify per computer model |

### Pick

**C**, staged: the first head is the chip's carrier board and its hub in a stock project box, the face added to the same box once [ui/02-box-face.md](../../../ui/02-box-face.md) settles what it holds. The decided gate sits in the path of every bench USB port ([drivers/pins](../../../drivers/pins/card.md)), so the bench's hub has to live wherever the chip lives, and with a laptop as the first box that can only be a case of the chip's own. C turns that constraint into the cheapest layout: the head is wired once per bench, the probe, the DUT's console and the dev-bench board plug into it, and the computer is swappable on one cable, which also keeps `hardware/processor-class` free of any wiring question. Powering the head from its own 5 V supply, not from the computer's USB, keeps the box and the DUT on separate supplies as [02-hardware.md](../../../bench-box/02-hardware.md#power) recommends (inference: a probe plus a development kit can draw more than one upstream port supplies).

### What the innovative option costs

The innovative case is likely B, a sealed bench in a box with its face. It needs (inference):

- **A mechanical design per DUT family**, with its connectors, airflow and access for a person, about a week each.
- **A computer that fits inside**, so not the T480, which moves the first proof off the machine round 8 chose.
- **All of C's electronics anyway**, since the gate and hub are the same board.

### Depends on / unblocks

- **Depends on:** [drivers/pins](../../../drivers/pins/card.md), [ui/surface](../../../ui/surface/card.md) (the face hangs off the gate chip); `bench-box/hardware/processor-class`, `bench-box/role/duts-per-box`.
- **Unblocks:** `bench-box/pins/levels` (the translators sit on the head's board), `bench-box/pins/power-switching` (the head carries the VBUS switch).

### Facts used

- One chip in the case carries the pins, the edge stream and the gate, in the path of every bench USB port: [drivers/pins](../../../drivers/pins/card.md).
- The gate's high-speed USB 2.0 switch is the TS3USB221 and its VBUS switch the TPS2051C, 0.5 A: [drivers/pins README](../../../drivers/pins/README.md), [TI TS3USB221](https://ti.com/lit/pdf/scds220), [TI TPS2051C](https://www.ti.com/product/TPS2051C).
- The box's lights, button and stop hang off the gate chip: [ui/surface](../../../ui/surface/card.md).
- The T480's ports: two USB-A 3.1 Gen 1, one USB-C 3.1 Gen 1 and one Thunderbolt 3, RJ-45: [Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from a search summary.
- Box and DUT on separate supplies (recommended): [02-hardware.md](../../../bench-box/02-hardware.md#power).

## bench-box/pins/first-set

### Options

The leaf's five ([README.md](../../../bench-box/pins/first-set/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Reset only** | One open-drain output | **4** | One line and one SCPI command; but the edge stream the first firmware runs ([drivers/pins](../../../drivers/pins/card.md) E) has nothing to stream |
| **B. Reset and boot select** | For a recovery flash | **4** | Boot select is the same open-drain circuit as reset, copied |
| **C. Reset, boot select and one input** | The input's edges stamped on the chip | **4** | The smallest set that exercises the decided first firmware: SCPI on two outputs, the edge stream on one input. Edge capture on PIO is the longest piece (inference: 3–5 days) |
| **D. C plus power switching** | See `pins/power-switching` | **3** | Waits on a measurement of how the DUT behaves when its probe loses power mid-write ([permissions/root](../../../permissions/root/card.md) Open item 5) and on the DUT's current against the switch's rating |
| **E. Every line the board carries** | Reset, boot, inputs, a simulated button, wake, power, each enabled as a bench needs it | **3** | Each line needs its own protection and bench test before the first proof; a simulated button is driven push-pull at the DUT's level, which needs translation on an output |

### Pick

**C.** The owner decided that the first board carries the whole circuit and that its first firmware runs E, an SCPI instrument and an edge stream declared as a DUT signal ([drivers/pins](../../../drivers/pins/card.md)); a stream needs at least one input, so A leaves half of the decided firmware with nothing to do. Boot select costs a copy of the reset circuit and turns a recovery flash into a study step. The first proof itself uses only reset, so boot select and the input are tested on the bench, not in the proof, and power and a simulated button wait for the measurements they need. All three lines are open-drain outputs or plain inputs, which is what `pins/levels` can serve without translating a driven output.

### What the innovative option costs

The innovative case is likely E, every line the board carries, or D with power. On top of C it needs (inference):

- **The probe-power-cut measurement** before power switching may be used during a lease ([permissions/root](../../../permissions/root/card.md) Open item 5).
- **Push-pull outputs at the DUT's level** for a simulated button or wake, so a translator on outputs as well as inputs.
- **About a week more firmware and bench testing** for the extra lines, each with its safe state at boot.

### Depends on / unblocks

- **Depends on:** [drivers/pins](../../../drivers/pins/card.md); `bench-box/first-proof/scope`.
- **Unblocks:** `bench-box/pins/levels`, `bench-box/pins/power-switching`, `bench-box/pins/dev-bench-overlap`.

### Facts used

- The first board carries the whole circuit; its first firmware runs E (SCPI plus an edge stream declared as a DUT signal) with the gate held open: [drivers/pins](../../../drivers/pins/card.md).
- Core reaches an instrument only from a host study's `Instrument` step: [Core decision 104](../../../../../embarch-core/decisions/instruments.md).
- RP2350 has PIO blocks for timed sequences; PIO edge capture at one cycle on an RP2040: [drivers/pins README](../../../drivers/pins/README.md).
- "Reset alone proves the box is an instrument" (recommended): [04-minimum-box.md](../../../bench-box/04-minimum-box.md#what-it-leaves-out).

## bench-box/first-proof/dut-and-plan

### Options

The leaf's four ([README.md](../../../bench-box/first-proof/dut-and-plan/README.md)) keep their letters; F is new.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. A DUT the owner already tests** | With a plan already run on today's host | **3** | The board and plan exist and give a baseline, but they belong to a client project: the box would hold a client's source, and the proof's record could not be shown in this public repo |
| **B. A vendor development kit with a Zephyr shell sample, and the example suite's shell test** | | **4** | The kit and the sample exist; but the example suite runs as a Test, whose go needs the person after the build finishes, so the proof is not unattended; and whether the example suite ships today is not stated in the docs read |
| **C. A development kit with `embarch-outpost` compiled in** | The trace and the pin chip's edges in one study | **3** | A second signal to declare, and whether Core keeps a raw tap with no outpost manifest is unchecked ([drivers/pins](../../../drivers/pins/card.md) Open item 2) |
| **D. An EmbArch bench board as the DUT** | The dev-bench firmware, from EmbArch's own repo | **3** | That firmware speaks COBS-framed frames to Core's dev-bench link, not a shell, so a plan needs the dev-bench path in a role it was not built for |
| **F. B's kit and sample, run as a host study, with a baseline from today's host** (new) | A Zephyr shell sample on an nRF54L15 DK, built at a pinned commit; a host study with no prompt: reset, wait for the boot banner on the console, one shell command and its marker. The same study first run from today's host for time and tokens | **4** | Everything exists: the kit, the sample, Core's host studies and console signals. No go is needed, so it runs unattended after the build |

The leaf missed F because it pairs the kit with the example suite, whose Test run needs the person's go after a build that takes minutes.

### Pick

**F.** An nRF54L15 DK is the family Core flashes through a vendor tool rather than probe-rs (Core decision 36), so the proof also exercises the vendor flasher on the box's host, the question `hardware/processor-class` turns on; the owner's bench already holds one. The plan is a host study with no prompt, which Core runs on the agent's token with no go, so the box can build, flash and run with nobody present: the reset (Core's probe reset first, an `Instrument` step on the pin chip once it lands), an `Exchange` on the DUT's console signal until the boot banner, and one shell command until its marker. The same study run from the current host first gives the time and token baseline [04-minimum-box.md](../../../bench-box/04-minimum-box.md#ideas) asks for, without a client board. The console has to be declared as a writable signal on the box's Core, a person's act done once.

### What the innovative option costs

The innovative case is likely C, the firmware's own trace and the pin chip's edges joined in one study. On top of F it needs (inference):

- **The check whether Core keeps and stamps a raw tap with no outpost manifest** ([drivers/pins](../../../drivers/pins/card.md) Open item 2); if not, pin reads fall back to SCPI queries.
- **Outpost compiled into the sample**, a second signal declared, and the two clocks joined, which is open.
- **About 3–5 days** beyond F, and the pin chip on the critical path of the first proof.

### Depends on / unblocks

- **Depends on:** `bench-box/first-proof/scope`.
- **Unblocks:** `bench-box/first-proof/plan-format`, `bench-box/pins/levels` (the DUT's voltage), `bench-box/role/project-knowledge`.

### Facts used

- nRF54L parts go to a vendor flasher, never probe-rs: [Core decision 36](../../../../../embarch-core/decisions/flash-backend.md).
- The dev-bench board today is an nRF54L15 DK: [embarch-dev-bench/spec.md](../../../../../embarch-dev-bench/spec.md).
- A host study's `Exchange` step needs a declared, writable signal; a host study is accepted with no go: [host-study routes](../../../../../embarch-core/interfaces/host-studies.md).
- A Test needs the person's go: [Core test-run routes](../../../../../embarch-core/interfaces/test-runs.md).
- The example suite ships with the Test route (decided, not found built in the docs read): [hil/04-premade-suites.md](../../../../hil/04-premade-suites.md#decided).
- The dev-bench link is COBS-framed serial: [Core spec](../../../../../embarch-core/spec.md) §1.
- The nRF54L15 DK runs its SoC at 1.8 V by default, adjustable from 1.8 V to 3.3 V in the Board Configurator: [nRF54L15 DK power supply](https://docs.nordicsemi.com/r/bundle/ug_nrf54l15_dk/page/ug/nrf54l15_dk/hw_desription/power_supply.html).

## bench-box/first-proof/plan-format

### Options

The leaf's four ([README.md](../../../bench-box/first-proof/plan-format/README.md)) keep their letters; E is new.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The suite's own Study or Test file, unchanged** | Build and flash run before it by `embarch-api`'s CLI | **4** | No new format; but something still has to call the CLI in order, which is B or a runner |
| **B. A shell script calling `embarch-api`'s CLI** | Build, flash, run the study, publish | **4** | The CLI covers every step (`build`, `flash`, `run-host-study`, `publish`); but a script is a program, it can call anything, so a hand-off cannot be checked before it runs, and it is the "plan grows into a language" risk from day one |
| **C. A task file walked by a small runner** | `processes/unit`'s D: commit, build, the Study or Test, budget, definition of done | **3** | A step format with its own interpreter, a budget nobody records yet, and a definition of done; it pre-empts the unit of work the owner kept open |
| **D. A signed task object** | Naming the commit and a Study or Test file by hash; the runner reads it | **4** | The object is decided for the first box anyway ([network/crosses](../../../network/crosses/card.md)); the runner reads a few fields |
| **E. D's object with no step list** (new) | The runner's sequence is fixed code: fetch, build, flash, one Core definition by hash, record the result. The only plan is the host study or Test that Core keeps by hash | **4** | The new code is the runner, in one place; the plan is a format Core already checks, keeps and re-expands |

The leaf missed E because it treats the task as needing steps of its own; for one plan at one commit the steps around the plan are always the same five, and the part that varies already has a format.

### Pick

**E.** The object is `{repo, commit, project, definition: {kind, hash}}` plus who signed it, and the runner walks a fixed sequence (inference: a few hundred lines): fetch the commit, build it with `embarch-api`, flash it, register the definition with Core if it is not kept yet, start it, wait, and write the result object. No plan language exists to grow, which removes the named risk in [13-idea](../../../13-idea-plans-run-reasoning-waits.md#risks); the plan that does vary is a HIL definition that Core keeps by hash and refuses if it does not check, so what runs is what was signed. The runner's states (queued, building, flashing, running, done) are the ones [processes/unit](../../../processes/unit/card.md) D names, so when the owner settles the unit of work, the object gains fields (a budget, a definition of done) and the sequence gains steps without the plan changing format.

### What the innovative option costs

The innovative case is likely the task as a log of steps, plan and reasoning steps interleaved, each reasoning step opened with a composed context ([processes/unit](../../../processes/unit/card.md) E, [shell/view](../../../shell/view/card.md) E). On top of E it needs (inference):

- **A step interpreter and a step log**, about 1–2 weeks.
- **A session launcher** that opens one bounded model session per reasoning step with a digest, and the live reasoning step for debugging ([processes/unit](../../../processes/unit/card.md) Open item 1), about 1–2 weeks more.
- **The owner's answer on the unit of work**, which was kept open until the hand-off this proof runs has been tried; building E's log first decides it by construction.

### Depends on / unblocks

- **Depends on:** [network/crosses](../../../network/crosses/card.md), [shell/view](../../../shell/view/card.md) (the digest tool reads the runner's state), [processes/unit](../../../processes/unit/card.md) (kept open); `bench-box/first-proof/scope`, `bench-box/first-proof/dut-and-plan`.
- **Unblocks:** `bench-box/role/project-knowledge`, `bench-box/role/sorting/classes`, `bench-box/first-proof/report`.

### Facts used

- `embarch-api`'s CLI is a superset of its tools; `run-host-study --study-file` and `publish` are subcommands: [embarch-api spec](../../../../../embarch-api/spec.md), [host-study tools](../../../../../embarch-api/interfaces/tools-host-study.md).
- Core never builds; `embarch-api` sequences check, build, flash and submit: [Core spec](../../../../../embarch-core/spec.md) §1.
- Core keeps definitions by hash and re-expands a run from them: [hil/03-test.md](../../../../hil/03-test.md#a-run), [Core definitions routes](../../../../../embarch-core/interfaces/definitions.md).
- A task as a file walked by a runner, with its states: [processes/unit](../../../processes/unit/card.md) D.
- The plan format growing into a language is a named risk: [13-idea](../../../13-idea-plans-run-reasoning-waits.md#risks).

## bench-box/role/project-knowledge

### Options

The leaf's four ([README.md](../../../bench-box/role/project-knowledge/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The box reads `embarch/embarch.toml` from the commit** | Replacing only `[core]` | **2** | `embarch init` keeps `embarch/` out of git through `.git/info/exclude`, so by default the file is not in the commit at all; and replacing one section needs a merge the config loader does not do |
| **B. The box never reads it** | The hand-off carries the build recipe | **4** | The runner writes a temporary config from the hand-off; every hand-off repeats chip, command and artifact path, and a wrong recipe builds the wrong thing |
| **C. The box keeps its own config per project** | Set up once; a hand-off names the project | **4** | Stock `--config`, which wins over the search; the box's `[core]` is its own; the new code is the runner choosing the file |
| **D. The box takes the commit's whole `embarch/` folder** | Config, saved benches, studies and tests; only `[core]` and identities are the box's | **2** | A's exclusion problem; saved benches carry no probe serials anyway, and studies and tests reach Core by hash, not from the folder |

### Pick

**C.** `embarch-api` takes `--config` over everything else, so the runner passes the box's own file for the project the hand-off names, and nothing in the commit has to change. That file's `[[projects]]` entry uses `discovery = "zephyr-west"`, so the chip, the artifact and the build command come from the commit's own build files on every call, and its `source_path` is the runner's checkout. Its `[core]` names the host's Core with `base_url = "auto"` and the host's address as `host`: an explicit `base_url` counts as the `Local` class, which sends `firmware_path` as a path Core on the host cannot read, while `auto` resolving to a configured host is `Remote` and uploads the artifact's bytes (inference from the deployment doc; untried on a VM). Studies and tests reach Core by hash through the task object, so the commit's `embarch/` folder is never needed. Since round 8 lets the engineer develop on the box, this is also the file `embarch init` would write there.

### What the innovative option costs

The innovative case is likely D, the commit carrying everything the box needs, so a hand-off is only a commit. It needs (inference):

- **Teams committing `embarch/`**, which `embarch init` deliberately does not do for a repo someone else owns ([umbrella decision 12](../../../../../embarch-umbrella/decisions/integration.md)), and tokens kept out of the committed file.
- **An override for `[core]`** in `embarch-api`'s config loader, the include mechanism umbrella decision 11 rejected as new loader code: a suite change.
- **Saved benches re-bound** to the box's probes, which is a person's Make live step.

### Depends on / unblocks

- **Depends on:** `bench-box/first-proof/plan-format`; [kernel/family](../../../kernel/family/card.md) Open item 4 (how the guest reaches Core).
- **Unblocks:** none in this pass; `boot-image/per-project` in the parallel pass, not yet carded.

### Facts used

- Config order: `--config`, then `EMBARCH_API_CONFIG`, then a search for `embarch/embarch.toml`; `[core]` and `[[projects]]` fields; `zephyr-west` discovery: [embarch-api config](../../../../../embarch-api/interfaces/config.md).
- `init` excludes the folder through `.git/info/exclude` and never edits the committed ignore file: [umbrella decision 12](../../../../../embarch-umbrella/decisions/integration.md).
- `embarch/` does not travel by git; studies, tests and plans reach Core through `embarch-api` and are kept by hash: [hil/12-prevention.md](../../../../hil/12-prevention.md).
- `Local` (same machine or an explicit `base_url`) sends `firmware_path`; `WslHost` and `Remote` upload the bytes: [embarch-api deployment](../../../../../embarch-api/spec/deployment.md) §4.
- Core reads `firmware_path` from its own disk: [Core interfaces](../../../../../embarch-core/interfaces.md).

## bench-box/role/sorting/classes

### Options

The leaf's five ([README.md](../../../bench-box/role/sorting/classes/README.md)) keep their letters; F is new.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The note's four** | Pass, known failure, new failure, bench fault | **3** | "Known" needs a memory of earlier failures, so lessons come first; "bench fault" overlaps HIL's error |
| **B. HIL's six verdicts as they are** | Nothing added | **5** for a Test run | Core computes them; but a host study, which the first proof runs, ends with a run status and step counts, not six verdicts, and a commit that does not build has none |
| **C. HIL's six plus known or new** | A second axis against the box's lessons | **3** | A matcher from a failure to a lesson, and lessons with checks to match ([filesystem/memory](../../../filesystem/memory/card.md)) |
| **D. C plus classes before a run** | Does not build, cannot flash, bench not ready | **3** | C's matcher plus the runner's outcomes |
| **E. C plus a flaky class** | Found by re-running a failed test on the box | **3** | C, plus re-runs on the bench, each a bench act that asks (`role/self-start`) |
| **F. Core's own outcome, plus two outcomes before a run** (new) | The six verdicts for a Test run, the run status and step counts for a Study, as Core records them; plus the runner's **did not build** and **did not flash**, with Core's or the compiler's text | **4** | Core's side exists; the runner records two outcomes it already has to handle |

The leaf missed F because it adds the classes before a run only on top of C, but the runner needs them from its first build, while known or new needs lessons that do not exist yet.

### Pick

**F.** A box that builds from a commit meets a commit that does not build on its first night, and that result has no HIL verdict, so the runner's two outcomes are needed before anything else. Everything after the flash is Core's word, decided by code as HIL requires, and "bench not ready" is already HIL's **error** for a Test run (a failed smoke check) or Core's refusal text for a Study. Known or new arrives as C's second axis when the first lesson carries a check ([filesystem/memory](../../../filesystem/memory/card.md) D, built on C), with no change to these classes. Flaky waits for re-runs the box may start on its own.

### What the innovative option costs

The innovative case is likely C or E, every failure placed against the box's memory and re-run to find flakiness. On top of F it needs (inference):

- **Lessons with checks**, decided but not built, and the grant under which their checks may touch the bench ([filesystem/memory](../../../filesystem/memory/card.md)).
- **A matcher** from a failure (step, marker, reason text) to a lesson, and a rule for a partial match.
- **For flaky**, bench re-runs that each need an approval under `role/self-start`.

About 1–2 weeks once lessons exist.

### Depends on / unblocks

- **Depends on:** [filesystem/memory](../../../filesystem/memory/card.md); `bench-box/first-proof/plan-format`.
- **Unblocks:** `bench-box/role/sorting/without-model`, `bench-box/first-proof/report`.

### Facts used

- Six verdicts decided by code; error means the setup could not judge the DUT; a step's failure is charged by what it addressed: [hil/03-test.md](../../../../hil/03-test.md#the-verdict).
- A Study's `report-data.json` carries `run_status` (`completed` or `step_failed`) and `steps {total, pass, fail, timed_out, other}`: [Core publish routes](../../../../../embarch-core/interfaces/publish.md).
- A host study's `Exchange` rows carry `target` (`dut` or `bench`): [host-study routes](../../../../../embarch-core/interfaces/host-studies.md).
- What the box does with a commit that does not build is open: [apps/02-builds.md](../../../apps/02-builds.md#open) item 6.

## bench-box/role/sorting/without-model

### Options

The leaf's four ([README.md](../../../bench-box/role/sorting/without-model/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Nothing beyond the verdict** | Every sort waits for the model | **5** | Core gives the verdict; nothing to build |
| **B. The verdict and a bench fault without the model** | Known against new waits for it | **4** | A bench fault is HIL's error for a Test run, or the runner's did-not-flash; the runner records it |
| **C. Everything a rule matches** | A failure matching a lesson's check is known, by code | **3** | Lessons with checks and a matcher, neither built |
| **D. C, and the box acts on a match by rule** | Re-runs, marks a bench fault or starts a bisect as the plan declares | **2** | C, plus reactions declared in the plan, each a bench act that needs an approval or a grant the box does not have |

### Pick

**B.** It draws the line exactly where the suite already draws it: verdicts by code, never by the agent, and the runner adds only its two outcomes from `role/sorting/classes`. So when the network is down, the box still records pass, fail, error, did not build and did not flash, and queues them; when it returns, the agent's sort is added as its own labelled prose ([processes/02](../../../processes/02-plans-and-reasoning.md#bench-box)), never as a change to the verdict. Known against new waits for the model until lessons with checks exist, and acting on a sort waits for `role/self-start`'s approvals, so B needs nothing that is not built.

### What the innovative option costs

The innovative case is likely D, a box that reacts to a recognised failure on its own. On top of B it needs (inference):

- **Lessons with checks and a matcher** (C), as under `role/sorting/classes`.
- **Reactions declared in the plan**, which gives the plan a branch language, the risk E in `first-proof/plan-format` avoids.
- **A grant per reaction that touches the bench**, which waits on the grant format ([permissions/root](../../../permissions/root/card.md) Open items 3 and 6).
- **A retirement rule** that does not let a flaky check retire a true lesson ([filesystem/memory](../../../filesystem/memory/card.md) Open item 1).

Weeks, after the grant format.

### Depends on / unblocks

- **Depends on:** `bench-box/role/sorting/classes`, `bench-box/role/self-start`; [filesystem/memory](../../../filesystem/memory/card.md).
- **Unblocks:** `bench-box/first-proof/report`.

### Facts used

- Verdicts are decided by code, never by the agent: [hil/03-test.md](../../../../hil/03-test.md#the-verdict).
- What the model writes is prose labelled as the agent's: [processes/02](../../../processes/02-plans-and-reasoning.md#bench-box).
- Lessons carry checks the box re-runs with no model, inside a grant: [filesystem/memory](../../../filesystem/memory/card.md).
- Branches decided by rules, never by the model (recommended): [13-idea](../../../13-idea-plans-run-reasoning-waits.md#how-it-could-work).

## bench-box/role/source-edits

### Options

The leaf's four ([README.md](../../../bench-box/role/source-edits/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Never** | The box builds the handed commit as it is | **5** | Nothing to build; the runner records the commit it built |
| **B. Only to localise** | Logging or instrumentation on a throwaway commit, never a fix | **4** | A commit in the guest and a result naming it and its parent; Core's record of what it flashed ties the image |
| **C. Fixes on a throwaway commit** | Every result naming that commit and its parent; nothing leaves unasked | **4** | B's mechanism; the difference is policy |
| **D. C, and a passing fix is offered as a proposed commit** | A consequence that asks | **3** | The commit has to reach the workstation, as a git bundle in a replicated log ([network/crosses](../../../network/crosses/card.md) E), which the first box does not run; and the proposal is a review step for the person |

### Pick

**A**, for the first box, with B and C when the bisect arrives under `role/self-start`. Under A every result names a commit the workstation already has, so "every result traces back to source" holds with no path for commits to travel back. Since the agent is root of its guest, "never" is not enforced by permissions; the runner makes it checkable instead, refusing to build a tree whose `git status` is not clean and recording the commit it built (inference: a few lines). C and D are better for a bisect, but a bisect is itself a bench proposal the box cannot start yet, so they buy nothing until it can.

### What the innovative option costs

The innovative case is likely D: the box tries a fix and offers it. On top of A it needs (inference):

- **Commits travelling back** as git bundles through the replicated logs, which the first box replaces with D's route ([network/crosses](../../../network/crosses/card.md)).
- **Results naming a commit and its parent**, and the report saying the commit is the box's.
- **A bisect runner**, which needs `role/self-start`'s approvals for each bench step.
- **The person's review of each proposed commit**, a consequence.

About 1–2 weeks after replication exists.

### Depends on / unblocks

- **Depends on:** `bench-box/role/self-start`; [kernel/base](../../../kernel/base/card.md), [network/crosses](../../../network/crosses/card.md).
- **Unblocks:** none.

### Facts used

- `embarch-api` never runs a tree-mutating `git` subcommand and builds the tree as it stands: [embarch-api spec](../../../../../embarch-api/spec.md).
- "Uncommitted work: the agent makes a throwaway commit" (recommended): [16-idea](../../../16-idea-builds-from-a-commit.md#how-it-could-work).
- Core keeps a record of what it flashed: [Core spec](../../../../../embarch-core/spec.md) §2.
- Whether the box builds an uncommitted change is open: [apps/02-builds.md](../../../apps/02-builds.md#open) item 7.

## bench-box/first-proof/rollback-step

### Options

The leaf's four ([README.md](../../../bench-box/first-proof/rollback-step/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. In the first proof, as a disk snapshot of the guest and a restart** | | **4** | Stock tools on the stock host: an internal qcow2 snapshot taken and applied with the guest shut down (`qemu-img snapshot -c`, `-a`); about half a day (inference). Internal, because a libvirt revert to an external snapshot is not confirmed in a release |
| **B. In a second proof** | Once build, flash, run and report work | **5** | Nothing now |
| **C. In the first proof, measuring a disk and a running-memory rollback** | | **2** | A running-memory snapshot is a developer preview, and a resumed clone replays randomness and network identity ([kernel/family](../../../kernel/family/card.md)) |
| **D. In the first proof, during a running plan** | A plan on the host finishes while the guest rolls back | **3** | A, plus a host study long enough to span the revert, and a runner that survives it; the lease token held in the guest is lost and idles out after 30 minutes |

### Pick

**A**, as step 7 after the report, as the note orders it. It is the cheapest step in the proof and the only one that tests where things live: the task log, the result objects, Core's store and the pairing keys must all sit outside the guest ([boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md#bench-box)), and a revert is the test that shows they do. Found in the proof, a wrong placement costs a configuration change; found on the agent's first real mistake, it costs that night's results. The break itself is the agent's (it is root of its guest), the revert the host's, both with stock QEMU tools, and the proof records which snapshot was applied and that the evidence on the host was untouched.

### What the innovative option costs

The innovative case is likely C or D: a rollback that resumes rather than reboots, done under a running plan. On top of A it needs (inference):

- **For C**: a memory-state snapshot path, saved and restored with QEMU's VM state rather than a disk snapshot, a measurement harness, and the fixes for replayed randomness and network identity; a week or more.
- **For D**: the runner placed on the host so the revert cannot take it down, which is the parallel pass's `boot-image/placement` question, and a long host study timed to span the revert; about 2–4 days.

### Depends on / unblocks

- **Depends on:** [kernel/family](../../../kernel/family/card.md) (disk snapshot for the first proof); `bench-box/first-proof/scope`. `boot-image/placement/journal` and `boot-image/snapshots/when` (parallel pass, not yet carded) decide where the surviving state lives.
- **Unblocks:** none.

### Facts used

- `qemu-img snapshot` lists, creates (`-c`), applies (`-a`) and deletes (`-d`) internal snapshots; never on an image a running VM uses: [qemu-img(1)](https://manpages.debian.org/trixie/qemu-utils/qemu-img.1.en.html), [RHEL 7 guide](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/7/html/virtualization_deployment_and_administration_guide/sect-using_qemu_img-listing_creating_applying_and_deleting_a_snapshot).
- libvirt's revert to an external disk snapshot was long unsupported; patches were posted in 2018 and 2023, release not confirmed in what was read: [libvirt-users thread](https://lists.libvirt.org/archives/list/users@lists.libvirt.org/thread/EMJWTSPVXYEPW42YUGB26JU2PFQKIJS4), [2023 patch](https://listman.redhat.com/archives/libvir-list/2023-March/238720.html).
- For the first proof, rollback is a disk snapshot and a restart: [kernel/family](../../../kernel/family/card.md).
- What a rollback must never undo: [boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md#bench-box).
- A lease with no hardware call for 30 minutes is released: [Core spec](../../../../../embarch-core/spec.md) §2.

## bench-box/first-proof/report

### Options

The leaf's five ([README.md](../../../bench-box/first-proof/report/README.md)) keep their letters; F is new.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. A file on the box** | The published zip, fetched by the engineer | **3** | No shell crosses the pipeline, so fetching needs the route to serve files; and `publish` writes the zip where `embarch-api` runs, in the guest, within reach of a rollback |
| **B. A message on the pipeline** | No file to fetch | **3** | The first box's route carries tasks and their state, not messages; evidence would cross as prose |
| **C. Both** | A short message, and the zip on the box | **3** | A's and B's work |
| **D. A signed result object in the box's log** | Replicated to the workstation, drawn by the task page; the zip named by its hash | **3** | Replication is E's later stage, not the first box's ([network/crosses](../../../network/crosses/card.md)) |
| **E. D, plus a summary by the box's agent** | Labelled as the agent's, apart from the verdicts | **3** | D, plus a second object |
| **F. D and E in the first box's form** (new) | A signed result object kept on the host, read over the task route and drawn by the read-only task page, pointing by hash at Core's signed record and publish files; the agent's sort as a second object, labelled as its own | **4** | The route and the page are decided for the first box; the new code is the runner writing two objects |

The leaf missed F because D and E as written assume replication, which the first box does not run.

### Pick

**F.** The owner decided that the first box writes every result as a signed, hash-named object and serves a read-only task page ([network/crosses](../../../network/crosses/card.md), [ui/surface](../../../ui/surface/card.md)), so the report is that object, read where the page already reads. Its evidence points at Core's own signed run record and publish files on the host by hash, which survive a guest rollback, rather than at the zip in the guest. Step 6 needs the agent's sort anyway, so it is a second object, labelled as the agent's and never folded into the verdicts. The engineer pulls the result over the route, so the box sends nothing and no consequence asks (inference: reading is not sending under round 3), and when replication arrives it copies these same objects instead.

### What the innovative option costs

The innovative case is likely D or E with replication: the result lands on every device the person paired, drawn there. On top of F it needs (inference):

- **The replication layer** on git's object model and an established channel, and who runs the relay ([network/crosses](../../../network/crosses/card.md) Open item 2).
- **A view per kind of device** ([ui/surface](../../../ui/surface/card.md) E).
- **A rule for large artifacts**, carried or fetched by hash ([network/crosses](../../../network/crosses/card.md) Open item 4).

Weeks; none of it changes the objects F writes.

### Depends on / unblocks

- **Depends on:** [network/crosses](../../../network/crosses/card.md), [ui/surface](../../../ui/surface/card.md); `bench-box/first-proof/plan-format`, `bench-box/role/sorting/classes`, `bench-box/role/sorting/without-model`.
- **Unblocks:** none.

### Facts used

- `publish` writes one zip to a local folder set in `embarch-api`'s config, where the agent's `embarch-api` runs; sending it elsewhere is a human step: [hil/06-report-and-publish.md](../../../../hil/06-report-and-publish.md#publish).
- Core keeps a Study's publish files under `study_results/<id>/publish/r<N>/` and serves them by revision: [Core publish routes](../../../../../embarch-core/interfaces/publish.md).
- Core signs a record of every Test run: [hil/03-test.md](../../../../hil/03-test.md#a-run).
- A report is data, never followed as an instruction: [17-idea](../../../17-idea-agent-to-agent.md#risks).

## bench-box/hardware/storage

### Options

The leaf's five ([README.md](../../../bench-box/hardware/storage/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. A microSD card** | | **2** | Only an ARM board boots from one, which `hardware/processor-class` does not pick; its endurance under builds and snapshots is unmeasured |
| **B. On-board eMMC** | | **2** | Soldered, its size fixed at purchase; found on ARM boards and the cheapest mini PCs |
| **C. One SSD** | The host's slots and the guest on partitions | **5** | The T480's one NVMe drive, stock partitioning, the guest as a qcow2 file on the host's filesystem |
| **D. Two drives** | One for the host and Core's store, one for the guest, workspaces and caches | **3** | A part to buy and fit: the T480's WWAN slot takes a second drive, exclusive with WWAN (read from a search summary); a mini PC may have one M.2 slot (inference) |
| **E. C or D, holding a bounded window** | The logs replicate every result off the box; local storage keeps only recent evidence | **3** | Needs replication, E's later stage at [network/crosses](../../../network/crosses/card.md) |

### Pick

**C**, laid out as (inference): space for the host's two slots (the first proof runs one stock host, and [kernel/base](../../../kernel/base/card.md) F's second slot comes later), a host data partition for Core's store, the task log, the result objects and the keys, and a partition holding the guest's qcow2 image with its internal snapshots. The guest's workspaces and build caches stay inside the guest image, in rollback scope, until the parallel pass decides otherwise (`boot-image/snapshots/workspace`, `boot-image/snapshots/build-cache`). It is the drive the T480 already has, and every partition maps to one owner: the host's, Core's, or the agent's. D and E stay open: a second drive takes the guest partition's place, and a window replaces "keep everything" once results replicate.

### What the innovative option costs

The innovative case is likely D or E. On top of C it needs (inference):

- **For D**: a second NVMe drive for the WWAN slot (PCIe 3.0 x2), its form factor checked against the machine, and a layout across two drives in the image definition.
- **For E**: replication off the box, and a retention rule that never sweeps evidence not yet replicated; Core already sweeps captures past 50 runs but never an unpublished run's ([hil/03-test.md](../../../../hil/03-test.md#a-run) item 7).

### Depends on / unblocks

- **Depends on:** [kernel/base](../../../kernel/base/card.md); `bench-box/hardware/processor-class`.
- **Unblocks:** none in this pass; `boot-image/snapshots/retention` in the parallel pass, not yet carded.

### Facts used

- The T480 has one M.2 2280 SSD slot (PCIe 3.0 x4 drive run at x2), and its WWAN slot can take a second drive, PCIe 3.0 x2, exclusive with WWAN: [Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from search summaries.
- A Pi 5 boots from microSD and reaches NVMe through a PCIe adapter: [Raspberry Pi 5 product brief](https://cdn.sparkfun.com/assets/9/9/0/d/e/raspberry-pi-5-product-brief.pdf).
- `qemu-img` keeps internal snapshots in the qcow2 file: [qemu-img(1)](https://manpages.debian.org/trixie/qemu-utils/qemu-img.1.en.html).
- Retention: captures swept past 50 runs, never while a run is unpublished: [hil/03-test.md](../../../../hil/03-test.md#a-run).

## bench-box/hardware/network-link

### Options

The leaf's five ([README.md](../../../bench-box/hardware/network-link/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Ethernet only** | | **5** | The T480's RJ-45 port (Intel I219) and DHCP; nothing to configure on a host with no login |
| **B. Wi-Fi allowed** | Either link, at the engineer's choice | **3** | Wi-Fi credentials have to reach a host that has no login and changes only by an approved image ([permissions/root](../../../permissions/root/card.md)), so a provisioning path is new code; 2.4 GHz sits beside a BLE DUT |
| **C. Ethernet first, Wi-Fi as a fallback** | | **3** | B's provisioning plus failover; WireGuard follows the box's new address if the box sends first, with a keepalive (from mailing-list sources) |
| **D. Wi-Fi only at 5 GHz** | Never 2.4 GHz while a BLE study runs | **3** | B's provisioning plus a band lock |
| **E. Ethernet, plus a cellular modem** | For the internet half | **2** | A part, a SIM and a contract, for the internet half, which comes after the LAN |

### Pick

**A.** The LAN comes first ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)), and the T480 has a wired port, so Ethernet costs a cable. Every Wi-Fi option needs a per-site secret on a host nobody logs into, which means a provisioning path through pairing or the image that the first box does not have; and a box at 2.4 GHz beside a BLE DUT and the dev-bench board adds a disturbance no study accounts for. The host image leaves the radio off (inference: the driver not loaded). C stays open: when provisioning exists, a fallback link is a routing change, and the signed logs already turn a dropped link into delay, not loss.

### What the innovative option costs

The innovative case is likely C or E, a box that stays reachable when a cable or the site's internet fails. On top of A it needs (inference):

- **Wi-Fi provisioning** as a signed object from the person's device, applied by the sealed host, about a week.
- **Failover** with tunnel keepalives so the workstation finds the box on its new address.
- **For E**: a modem, a SIM and a carrier contract, and the internet half of the pipeline, which is after the LAN.
- **A band rule** while BLE studies run.

### Depends on / unblocks

- **Depends on:** [network/crosses](../../../network/crosses/card.md), [permissions/root](../../../permissions/root/card.md) (a host with no login).
- **Unblocks:** none.

### Facts used

- The T480's Ethernet is an Intel I219 on RJ-45: [Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from a search summary.
- Wi-Fi at 2.4 GHz and BLE share a band; Nordic's coexistence sample: [nRF Connect SDK sample](https://developer.nordicsemi.com/nRF_Connect_SDK/doc-legacy/2.3.0/nrf/samples/wifi/sr_coex/README.html), cited in the leaf.
- The host has no login and changes only by an image the person approves: [permissions/root](../../../permissions/root/card.md).
- WireGuard updates a peer's endpoint after an authenticated packet from a new address; the side that moved must send first: [MikroTik forum](https://forum.mikrotik.com/t/wireguard-built-in-roaming/156033), [WireGuard list](https://lists.zx2c4.com/pipermail/wireguard/2017-January/000861.html) (not official documentation).

## bench-box/pins/levels

### Options

The leaf's five ([README.md](../../../bench-box/pins/levels/README.md)) keep their letters; F is new.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Fixed 3.3 V** | A DUT at another level gets its own adapter | **4** | No parts; but the first DUT runs at 1.8 V by default (an nRF54L15 DK), and whether an RP2350 pad on a 3.3 V supply reads a 1.8 V high is not read from its datasheet |
| **B. A translator on every line, its DUT side from the DUT's reference** | As a debug probe does | **3** | Auto-direction translators such as the TXS0108E are sensitive to external pull-ups and pull-downs, and a reset line carries one; a fixed-direction part needs a direction per line |
| **C. The chip's I/O bank powered from the DUT's reference** | No translator | **2** | A stock Pico 2 runs its GPIO from its own 3.3 V rail (secondary source), so this needs a custom RP2350 board; whether its USB and the gate's own lines work with the bank at 1.8 V is unchecked |
| **D. Open-drain outputs on the DUT's pull-ups, inputs through comparators** | Thresholds following the DUT's reference | **3** | Right for outputs; comparators are analog design per input |
| **E. A level per line by jumper** | Set when the bench is wired | **3** | A person sets it, nothing can check it, and a wrong jumper reaches the DUT (inference) |
| **F. Open-drain outputs through a MOSFET, inputs through a fixed-direction buffer** (new) | Each output an N-channel MOSFET that only pulls the DUT's line low against the DUT's own pull-up; each input a dual-supply buffer (SN74LVC1T45, DIR fixed DUT-to-chip) whose DUT side runs from the DUT's reference | **4** | Stock parts at cents each (inference) on the carrier board `drivers/pins` already needs; nothing to configure per bench |

The leaf missed F because D pairs open-drain outputs with comparators; a fixed-direction logic buffer does the input half with no analog design and no auto-direction sensitivity.

### Pick

**F.** The first set (`pins/first-set`) is two outputs that only ever pull low and one input that only listens, and F serves both without translating a driven output. An output that only pulls low takes its high level from the DUT's own pull-up, so it is right at any DUT voltage and lets the box and the probe share the reset line, as the hardware note recommends; a discrete MOSFET also keeps the DUT's voltage off the RP2350's pad entirely. The input's buffer is correct by construction: its DUT side runs from the DUT's reference, as a probe's VTref does, and its datasheet puts both ports in high impedance when either supply is at ground, so a DUT that is off is cut off from the chip. The chip-side pad gets a pull-down, which the RP2350's input-leakage erratum asks for anyway. A push-pull line at the DUT's level, such as a simulated button, waits for `pins/first-set`'s later lines and then takes a buffer pointed the other way.

### What the innovative option costs

The innovative case is likely C, the chip's own I/O bank following the DUT, with no translator at all. On top of F it needs (inference):

- **A custom RP2350 board** rather than a Pico 2 on a carrier, with the GPIO supply split from the USB and core supplies, and its behaviour checked at 1.8 V.
- **The gate's own lines** (USB switch enables, VBUS switch, the face) kept on a bank that does not follow the DUT, or translated back.
- **A rule for a DUT that is off**: the bank unpowered while USB is up, which the chip's 5 V-tolerance note warns about.

About 2–3 weeks of board work beyond F's carrier.

### Depends on / unblocks

- **Depends on:** [drivers/pins](../../../drivers/pins/card.md); `bench-box/pins/first-set`, `bench-box/hardware/enclosure`, `bench-box/first-proof/dut-and-plan` (the first DUT's voltage).
- **Unblocks:** none.

### Facts used

- The nRF54L15 DK feeds its SoC 1.8 V by default, programmable from 1.8 V to 3.3 V: [nRF54L15 DK power supply](https://docs.nordicsemi.com/r/bundle/ug_nrf54l15_dk/page/ug/nrf54l15_dk/hw_desription/power_supply.html).
- RP2350's GPIO supply IOVDD is nominally 1.8 V to 3.3 V: [RP2350 product brief](https://datasheets.raspberrypi.com/rp2350/rp2350-product-brief.pdf); its pads are 5 V-tolerant only while IOVDD is powered: [Raspberry Pi, RP2350 A4](https://www.raspberrypi.com/news/rp2350-a4/).
- A Pico 2's GPIO runs from its on-board 3.3 V rail: [SunFounder Pico 2 guide](https://docs.sunfounder.com/projects/newton-lab-kit/en/latest/raspberry_pi_pico2.html) (secondary source).
- RP2350-E9: input leakage up to about 120 µA at 3.3 V between logic levels; an external pull-down of 8.2 kΩ or less is recommended: [Hackaday](https://hackaday.com/2024/09/20/raspberry-pi-rp2350-e9-erratum-redefined-as-input-mode-leakage-current) (secondary source).
- SN74LVC1T45: each port's supply 1.65 V to 5.5 V, direction set by DIR, both ports high impedance when either supply is at ground: [TI datasheet SCES515](https://www.ti.com/lit/gpn/sn74lvc1t45).
- TXS and TXB auto-direction translators are sensitive to external pull-ups and pull-downs: [TI SCEA054](https://www.ti.com/lit/scea054).
- A probe matches the target's level by reading VTref: [SEGGER VTref](https://kb.segger.com/VTref), cited in the leaf.
- Open-drain reset, only ever pulled low, shared with the probe (recommended): [03-instrument-pins.md](../../../bench-box/03-instrument-pins.md#protecting-both-sides).

## bench-box/pins/power-switching

### Options

The leaf's five ([README.md](../../../bench-box/pins/power-switching/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Out of scope** | A hung DUT is reset by pin or probe, or by a person | **5** | Nothing to build |
| **B. The gate's VBUS switch on the DUT's USB port** | For a DUT powered over USB | **4** | The current-limited switch is already on the decided gate board; the new code is one SCPI command. Limited to the switch's 0.5 A, and on a development kit powered through its on-board probe's USB, a cut powers off the probe too |
| **C. A load switch on the chip's board, rated for the DUT** | Driven by a pin | **3** | A part per DUT rating and the DUT's supply wired through the head |
| **D. A programmable bench supply as an SCPI instrument** | Declared in Core | **4** | Core already drives a declared SCPI instrument; a supply to buy; whether Core sends `safe_off` today is unsettled ([drivers/pins](../../../drivers/pins/card.md) Open item 1) |
| **E. A hub with per-port power switching, driven by the host** | | **2** | Outside Core's lease and record, which the vocabulary's rule forbids; few hubs switch VBUS at all |

### Pick

**B**, after the first proof rather than in it. It needs no new part, because the gate the owner decided already puts a current-limited switch on every bench port's VBUS ([drivers/pins](../../../drivers/pins/card.md)); one SCPI command makes a power cycle a host study's `Instrument` step, under Core's lease, lock and record. While a host study runs, Core refuses every other lease-gated route, so a power cut from a study step cannot land in the middle of a flash Core is running (inference from Core's rules). It stays out of the first proof because two things are unmeasured: the DUT's draw against the switch's 0.5 A, and how the DUT and its probe behave when power goes mid-write ([permissions/root](../../../permissions/root/card.md) Open item 5). D is the path for a DUT that is not powered over USB, with Core unchanged.

### What the innovative option costs

The innovative case is likely C or D with power sequencing as a first-class act, possibly gated by grants. On top of B it needs (inference):

- **A rated switch or a bench supply per DUT**, and the review of what the step puts on the DUT, which HIL makes an authoring concern ([hil/03-test.md](../../../../hil/03-test.md#benches)).
- **Core's `safe_off` behaviour settled** ([drivers/pins](../../../drivers/pins/card.md) Open item 1), so a declared supply is off at every Core start.
- **A clearance prompt** before any step that energises after a person handled the bench ([hil/12-prevention.md](../../../../hil/12-prevention.md#operator-prompts-by-kind)); an unclassified exchange counts as energising, so a person is in the loop for any plan that prompts first.

### Depends on / unblocks

- **Depends on:** [drivers/pins](../../../drivers/pins/card.md), [permissions/root](../../../permissions/root/card.md); `bench-box/pins/first-set`, `bench-box/hardware/enclosure`.
- **Unblocks:** none.

### Facts used

- The gate has a current-limited switch on VBUS; the TPS2051C is a 0.5 A USB power switch with an active-high enable and a fault output: [drivers/pins](../../../drivers/pins/card.md), [TI TPS2051C](https://www.ti.com/product/TPS2051C).
- While a study runs, every gated route but its cancel is refused: [Core spec](../../../../../embarch-core/spec.md) §2.
- An instrument is reached only from a host study step: [Core decision 104](../../../../../embarch-core/decisions/instruments.md).
- A step Core cannot classify counts as energising; an energising step after a handling prompt needs a clearance prompt: [hil/12-prevention.md](../../../../hil/12-prevention.md#operator-prompts-by-kind).
- `uhubctl` switches power per port on few hubs: [uhubctl](https://github.com/mvp/uhubctl), cited in the leaf.

## bench-box/pins/dev-bench-overlap

### Options

The leaf's four ([README.md](../../../bench-box/pins/dev-bench-overlap/README.md)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The pin chip takes every simple line stimulus** | The dev-bench board stays BLE only | **4** | Core unchanged: each stimulus is an `Instrument` step; the new code is chip firmware. A host study cannot drive the dev-bench board and Core runs one study at a time, so a button press inside a BLE study is not possible this way (inference) |
| **B. The dev-bench firmware gains the planned GPIO `Action`** | The chip keeps reset, boot and reads | **3** | A new `Action` variant upstream first, then the dev-bench firmware, Core's wire and the study designer |
| **C. Both can, and the bench declaration says which owns each line** | | **2** | A declaration of line ownership new to topology, and two code paths for one act |
| **D. One board for both** | A dev-bench board with a radio also carries the pin chip's role | **2** | A new board with a radio and the gate role; the gate boots only signed firmware, so every BLE firmware change becomes a signed gate release (inference) |

### Pick

**A.** Round 5 says a simple bench needs no extra boards, and A delivers that through the instrument door Core already has, with nothing changed upstream; the dev-bench board keeps the one job it was built for. The gap is a stimulus inside a BLE study, which no test asks for today; when one does, B is the documented path (the dev-bench board's planned `Action`), and nothing in A blocks it.

### What the innovative option costs

The innovative case is likely D or C: one board, or one declaration, for every line on the bench. On top of A it needs (inference):

- **For D**: a board design with a radio and the gate circuit, a composite USB device carrying the dev-bench link, the SCPI port and the edge stream, and a release process in which radio firmware and gate firmware share one signing key; about 4–6 weeks.
- **For C**: line ownership in `embarch-topology`'s bench description and a check in Core that a study does not drive a line another board owns, a suite change.

### Depends on / unblocks

- **Depends on:** [drivers/pins](../../../drivers/pins/card.md); `bench-box/pins/first-set`.
- **Unblocks:** none.

### Facts used

- GPIO and analog stimulus are future scope for the dev-bench board, needing a new `Action` variant upstream first: [embarch-dev-bench/open.md](../../../../../embarch-dev-bench/open.md).
- The dev-bench board's v1 scope is BLE plus one analog input: [embarch-dev-bench/spec.md](../../../../../embarch-dev-bench/spec.md).
- An instrument is reached only from a host study's `Instrument` step: [Core decision 104](../../../../../embarch-core/decisions/instruments.md).
- Core runs one study at a time, and a host study cannot drive the dev bench: [hil/03-test.md](../../../../hil/03-test.md#a-run) item 8.
- The gate boots only firmware signed with a key whose hash is fused into it: [drivers/pins](../../../drivers/pins/card.md) F.

## Open

1. **What "the first test hosts EmbArchOS on the owner's main PC, a T14" means physically** (round 8): a second boot, a VM under the main PC's own OS, or a live USB. Rung 1 of `first-proof/scope` runs there, and Linux twice inside a VM would need nested virtualisation and USB passed to the inner host (inference).
2. **Which physical nRF54L15 DK serves as the first DUT**, and whether the dev-bench DK can be lent to the proof (`first-proof/dut-and-plan`).
3. **Whether the guest reaches the host's Core with `base_url = "auto"` and a configured `host`**, so that `embarch-api` uploads the artifact rather than sending a path, and how the host's Core binds to the VM network ([kernel/family](../../../kernel/family/card.md) Open item 4). Inferred from the deployment doc, untried.
4. **The RP2350's input threshold** at a 3.3 V IOVDD against a 1.8 V signal: its datasheet's DC table was not read. F in `pins/levels` does not depend on it; A does.
5. **Whether `ssh-keygen -Y sign` signs with an `ecdsa-sk` key on a FIDO token**, the strong form of `role/submitters` B.
6. **The first DUT's current draw** against the gate's 0.5 A VBUS switch, and how a DUT and its probe behave when power is cut mid-write ([permissions/root](../../../permissions/root/card.md) Open item 5); both before `pins/power-switching` B is used.
7. **Whether 16 GB is enough** for the guest's builds on an N100-class box, measured on the T480 first (`hardware/processor-class`).
8. **Where the task runner runs**, host or guest: `first-proof/rollback-step` assumes the host, and the parallel pass's `boot-image/placement` leaves decide it.
9. **Whether the example suite ships today with the Test route**; it was not found built in the docs read, and `first-proof/dut-and-plan` F does not need it.
10. **Whether a host study started on the agent's token is acceptable as "touching hardware asks"** while the box layer, not Core, checks the person's approval (`role/self-start` F), until the gate closes.
