# passes/2026-11-29-bench-box: the innovative brief

**Status:** draft, 2026-11-29.

The innovative advocate's case on the twenty questions in [questions.md](questions.md), in its order. Every rating and every pick is the advocate's, **recommended**, not the owner's. Innovation is rated on [the card template's scale](../../card-template.md#the-rating-scales). The owner's decisions in [01-interview.md](../../../01-interview.md) are taken as fixed, round 8 included: the first test on the T14, the first real box a spare T480, the box may host development inside the agent's virtual machine, and the keystone cards as decided. **Web facts were read from search summaries of the pages cited, not from the full pages**; each is to be confirmed against its page before a card rests on it. Anything else not read in a doc is marked inference.

The picks hang together. One idea runs through all twenty: **the box finds things out while nobody watches, and shows how it knows.** The first proof is an overnight hunt for a planted regression. A plan is a closed kind of task, a bisect among them, so the search runs with no model. Each sort of a failure says where the fault lies and which check confirmed it, and the model writes the rules that later sort that failure without it. The bench head at the DUT knows its own wiring: lines named by the DUT's adapter, every drive read back, the DUT's logic level and supply current measured.

## bench-box/first-proof/scope

### Options

The leaf's five keep their letters; F is added.

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. The seven steps as written** | Hand over, build, flash and run, pin reset, network cut, sort and report, rollback | 3 | Known mechanisms in an arrangement no bench computer has, each step tied to one decision |
| **B. A smaller proof first** | The box builds and flashes from a commit, nothing else | 1 | What a CI runner with a probe already does |
| **C. A ladder** | B on the T14 first, then the seven steps on the T480 | 3 | A's rating, staged |
| **D. The seven steps plus a hand-off from the main PC** | The proof also tries what `processes/unit` waits on | 3 | A plus the decided agent-to-agent hand-off; still one commit, one run |
| **E. Probe reset until the pin chip exists** | The pin step added when the board lands | 2 | A without the one step that makes the box more than a computer, until the board arrives |
| **F. The overnight hunt** (new) | The engineer's agent on the T14 hands the T480 one task: "between good commit G and bad commit B, find the first commit where this study fails". The box bisects as a plan with no model: each step builds, flashes through Core, resets the DUT through its own pin and runs the study. The model link is cut for most of the night. The guest is broken once mid-hunt and recovers by rollback ([rollback-step](#bench-boxfirst-proofrollback-step)). In the morning the agent sorts and reports the first bad commit. **The regression is planted by the owner at a known commit**, so the proof's answer can be graded | 4 | Changes what the engineer gets from the bench: a located regression, found while nobody watched, every candidate traced to its commit |

**Why the leaf missed F**: it framed the proof as one commit. A bisect is one hand-off over many commits, and choosing the next commit needs no model, so it is the plainest case of "plans run, reasoning waits" there is.

### Pick: F

A proves that seven mechanisms each work; **F proves they add up to the goal's first test**, "an agent at the bench that keeps testing while the engineer is away, with every result traced to a commit" ([00-goal.md](../../../00-goal.md)). Every step of A is still in it and still maps to one decision: the hand-off from the main PC (round 4, and the trial [processes/unit](../../../processes/unit/card.md) was kept open for), builds from a commit (log₂ N of them), flashes through Core, the reset through the box's pin (round 5), a network cut of hours rather than seconds (round 5), a rollback (round 3), and the report as signed objects ([network/crosses](../../../network/crosses/card.md)). The planted regression turns the result into a yes or a no: the box names the planted commit or it does not. It also gives the two measurements [04-minimum-box.md](../../../bench-box/04-minimum-box.md) asks for, time per step and tokens per useful act, with the useful act being a whole bisect that on today's host keeps an agent awake for every step (inference). Git's own `bisect run` picks each next commit from a script's exit code, and exit code 125 skips a commit that cannot be tested, such as one that does not build, so the box's runner wraps an existing tool rather than writing a search.

### What it costs

- **More runs**: about log₂ N + 1 builds and flashes, five for sixteen commits (arithmetic). Build time on the T480 is unmeasured.
- **Core's go is per run.** A Test starts only after a go bound to that run's id and hash and used once ([hil/12-prevention.md](../../../../hil/12-prevention.md)); a bisect's runs are not known in advance. The proof therefore runs a host study with no prompt, which needs no go, or the box needs a grant covering several runs ([permissions/01-consequences.md](../../../permissions/01-consequences.md#open) item 5).
- **The lease**: Core releases a lease after 30 minutes with no hardware call ([embarch-core/spec.md](../../../../../embarch-core/spec.md) §2). A long build between two flashes could lose it (inference: depends on build time), so the runner takes the lease per run.
- **A flaky test makes a bisect lie.** A planted, deterministic regression avoids that in the proof; a real one needs a run count above 1 ([hil/03-test.md](../../../../hil/03-test.md)).
- **What the buildable advocate will say**: A is already seven things that can fail; F adds a search, many builds and a planted history, so prove one run first. The reply: a bisect is the same one run repeated under one task, and C's ladder still fits underneath it: round 8's first test on the T14 is the shakedown, and F runs on the T480.

### Depends on / unblocks

- **Depends on**: `processes/unit` (kept open; F is the hand-off it waits on), `kernel/base` (the stock host and guest of the first proof), `network/crosses` (the task route). Within this pass it leans on `bench-box/first-proof/plan-format` (a bisect kind) and `bench-box/pins/first-set` (the reset line).
- **Unblocks**: `bench-box/first-proof/dut-and-plan`, `bench-box/first-proof/plan-format`, `bench-box/first-proof/rollback-step`, `bench-box/first-proof/report`, and the trial `processes/unit` was kept open for.

### Facts used

- The seven steps and what each maps to: [bench-box/04-minimum-box.md](../../../bench-box/04-minimum-box.md).
- The first test on the T14, the first real box a T480: [01-interview.md](../../../01-interview.md), round 8.
- The unit of work kept open until a hand-off from the main PC has been tried: [processes/unit](../../../processes/unit/card.md).
- A go per Test run, bound to the run and used once: [hil/12-prevention.md](../../../../hil/12-prevention.md).
- A lease with no hardware call for 30 minutes is released: [embarch-core/spec.md](../../../../../embarch-core/spec.md) §2.
- `git bisect run`: exit 0 for good, 1–127 except 125 for bad, 125 to skip an untestable commit: [git-bisect documentation](https://git-scm.com/docs/git-bisect/2.6.7).

## bench-box/role/submitters

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. The engineer's agent only** | The engineer asks their agent | 2 | A job queue, newly fronted by an agent |
| **B. Both, as one kind of signed task object** | The key that signed it says who asked | 3 | Content-signed tasks with the author in the signature: an arrangement no bench computer has |
| **C. Both, by two doors** | A page for the engineer, the task route for the agent | 1 | A web form beside an API is what a CI server offers |
| **D. Any holder of a paired key** | The engineer, the engineer's agent, or a CI job | 2 | A CI runner accepting signed jobs |
| **E. Delegated capabilities** (new) | **The engineer's key is the only root.** Every other submitter (the engineer's agent, a CI job, later a teammate) holds a key for which the engineer signed a capability: which task kinds, which projects and benches, how many bench hours and tokens a day, until when. A task object carries its chain, the submitter's signature and the capability behind it. The box checks the chain before queueing and keeps it with the result. A revocation is one signed object | 4 | Changes what the engineer can do: hand an agent or a CI job a bounded, revocable right to the bench while away, with every result saying under whose authority it ran |

**Why the leaf missed E**: it asks who may submit, which is a list. The decided signed logs let it ask how much each may submit, which is a capability ("capability" in the classic OS sense: a token naming what its holder may do).

### Pick: E

Under [network/crosses](../../../network/crosses/card.md) every task is already a signed object, and under [permissions/root](../../../permissions/root/card.md) the person's key never sits on the box. E adds one thing: the person's key can sign a bounded right for another key. **That answers three questions with one record**: who may submit (a holder of a capability), how much (its budget), and which of Core's two scopes a task maps to. A task under a capability maps to the agent's scope; only the person's own signature maps to the person's, so a go or a confirmation can never arrive through a delegated key. It also closes the gap the leaf names: when the engineer works inside the guest, a task typed there looks like one the box's agent wrote unless it is signed off the box, and E makes that the rule. And it is how [self-start](#bench-boxroleself-start) becomes safe: a standing order is a capability the person signed for the box itself.

### What it costs

- **A capability record, its revocation and a chain check** in the task runner: new code in one place (inference: small, one signed record per delegation).
- **Expiry needs a clock.** The host has one; the gate chip has no trusted wall clock ([permissions/root](../../../permissions/root/card.md), Open item 3).
- **A revocation travels by replication**, so a revoked key keeps working until the box has copied it (inference).
- **What the buildable advocate will say**: with one engineer and one agent, B is enough, and a delegation format is premature. The reply: D already lists a third submitter, and a budgeted delegation is what keeps the agent's night bounded.

### Depends on / unblocks

- **Depends on**: `network/crosses`, `permissions/root` (both decided); the person's key type is open at `permissions/root` Open item 2.
- **Unblocks**: `bench-box/role/self-start` (a standing order is a capability), [workstation/02](../../../workstation/02-handing-work-to-the-box.md#open) item 2, [17-idea](../../../17-idea-agent-to-agent.md#open) item 4.

### Facts used

- Core tells two callers apart, the agent's token and the person's: [embarch-core/spec.md](../../../../../embarch-core/spec.md) §2, [embarch-token.md](../../../../../embarch-token.md).
- A hand-off names who asked (recommended): [workstation/02-handing-work-to-the-box.md](../../../workstation/02-handing-work-to-the-box.md).
- Two signed logs; nothing crosses as a request: [network/crosses](../../../network/crosses/card.md).
- The person's acts are signed by a key that never sits on the box: [permissions/root](../../../permissions/root/card.md).
- The engineer works inside the agent's virtual machine: [01-interview.md](../../../01-interview.md), round 8.

## bench-box/role/self-start

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Only on a request** | | 1 | Any job server |
| **B. Standing orders** | The person signs a schedule or trigger once | 2 | A cron entry or a CI trigger, signed |
| **C. The box proposes, the person approves each** | A bisect is offered and starts on a go | 3 | The bench computer raising its own next experiment is new; the approval per instance keeps it a request |
| **D. Free without hardware, asked with it** | Builds and analysis start freely | 2 | A known split, newly applied |
| **E. Free inside a signed budget** | Tokens and bench hours for a period, spent as the box chooses | 4 | The agent chooses its own experiments at the bench |
| **F. E, held to it by the gate, announced before it acts** (new) | The person signs one budget object: tokens, bench hours, a time window, and the kinds of act it covers (read-only checks, studies, flashes of commits from named branches). The box's agent spends it on work it chooses: a nightly run, a bisect after a failure, a lesson's check, a re-run to tell flaky from fail. **Every self-started task is appended to the log, with its reason and its expected outcome, before it starts**, so the person can cancel it. Once the gate's grant check is on, the gate opens the bench only inside the window | 5 | No computer gives an agent at the bench its own experiment budget that hardware below every line of software holds it to |

**Why the leaf missed F**: its E treats the budget as a promise the box keeps. The decided gate ([permissions/root](../../../permissions/root/card.md) E, [drivers/pins](../../../drivers/pins/card.md) F) can hold it to its window, and the decided log can show each spend before it happens.

### Pick: F, staged

**The first box enforces E in software**, through the task runner and Core's lease, with the gate held open as `drivers/pins` decided; the window moves into the gate when its grant check is switched on. Under A the box is a queue that idles the moment the engineer stops typing. Under F a failure at 02:00 starts its bisect at 02:01, not at 09:00 when someone reads the report, and a lesson's check runs while the bench is idle, which [filesystem/memory](../../../filesystem/memory/card.md) D needs ("inside a grant"). Announcing before acting keeps the person able to steer without approving each instance, and the stated expected outcome turns each self-started task into a hypothesis the box later scores (inference: a hit rate the engineer reads to widen or narrow the budget). Consequences still ask: pushing, sending and publishing are outside any budget, which covers hardware only, the one consequence a grant can bound in time.

### What it costs

- **A Test needs a go per run** ([hil/12-prevention.md](../../../../hil/12-prevention.md)). Until Core accepts a grant over several runs ([permissions/01](../../../permissions/01-consequences.md#open) item 5), self-started hardware work is limited to builds and host studies with no prompt.
- **A flash can leave a DUT unbootable** (inference: rare on a development kit); the budget names which branches may be flashed.
- **Tokens can be spent on a dead end.** Recording spending per task assumes the agent runtime reports its usage, which nobody has checked ([processes/unit](../../../processes/unit/card.md), Open item 2).
- **What the buildable advocate will say**: B is a cron entry and covers nightly runs and bisect-on-failure as declared triggers; a budget adds judgement to a box nobody watches. The reply: B is F with an empty list of kinds the agent may choose; F starts there and widens as the hit rate earns it.

### Depends on / unblocks

- **Depends on**: `bench-box/role/submitters` (a budget is a capability for the box), `permissions/root` and `drivers/pins` (decided: the gate, staged), `filesystem/memory` (decided: checks run inside a grant), `processes/unit` (kept open).
- **Unblocks**: `bench-box/role/source-edits`, `bench-box/role/sorting/without-model` (acting on a match), [processes/01](../../../processes/01-unit-of-work.md#open) item 2, [17-idea](../../../17-idea-agent-to-agent.md#open) item 7.

### Facts used

- A go per Test run: [hil/12-prevention.md](../../../../hil/12-prevention.md).
- Nightly runs and a bisect after a failure, as recommended ideas: [bench-box/01-role.md](../../../bench-box/01-role.md).
- The gate opens only under an unexpired grant the person signed, held open at first: [permissions/root](../../../permissions/root/card.md), [drivers/pins](../../../drivers/pins/card.md).
- Lesson checks run with no model, inside a grant: [filesystem/memory](../../../filesystem/memory/card.md).

## bench-box/role/duts-per-box

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. One DUT per box** | | 1 | Today's bench |
| **B. Several wired, one live at a time** | The gate's switches connect one DUT's probe at a time | 2 | A switched fixture, newly under the agent |
| **C. One Core per DUT** | Several Cores on the host | 2 | More of the same service |
| **D. Several DUTs under one Core** | Core's role table grows | 2 | A suite change toward a known multi-target runner |
| **E. One DUT per box, several boxes** | Work handed to whichever box holds the DUT | 3 | Routing a hand-off by the bench it needs is a new arrangement |
| **F. A twin as the control** (new) | **Two units of the same DUT design on one box, one live at a time** through the gate's USB switches. The second unit is the control: when a result fails, the box re-runs the failing study on the twin at the same commit. A fail on both points at the firmware; a fail on one points at that unit or its wiring | 4 | Changes what the box can conclude: "the commit, not the board" becomes a measured claim rather than the agent's opinion |

**Why the leaf missed F**: it counts DUTs as capacity. A second unit of the same design is worth more as a control than as capacity.

### Pick: F, after the first proof

The first proof runs A. The hardest sort on a bench is unit against firmware: HIL already charges a failed bench board as an error, but nothing tells a marginal unit from a regression. With a twin, the attribution axis of [sorting/classes](#bench-boxrolesortingclasses) gets a check that needs no model. **It stays inside "one Core"**: the gate decides which unit's probe and serial line reach the host (B's mechanism), so Core sees one DUT at a time and its single hardware lock and lease hold. HIL already expects one DUT unit to move from bench to bench and checks its hardware ID on each, so the twin is two saved benches that differ only in the unit, and the record names which unit each run used.

### What it costs

- **Making another saved bench live is a person's step** today, in the Topology view or the CLI ([hil/03-test.md](../../../../hil/03-test.md)). The agent cannot switch units alone unless that act is pre-signed or Core changes.
- **More switched USB channels** on the gate board for a second probe and serial line (inference).
- **A second unit per DUT design**, and a control that can drift; its own lesson checks watch it.
- **What the buildable advocate will say**: topology's scope is one DUT per machine, and a twin is a fixture project. The reply: F keeps one Core and one live DUT; it is A plus a switched-out unit, added after the first proof.

### Depends on / unblocks

- **Depends on**: `drivers/pins` (decided: the gate's switches), `bench-box/hardware/enclosure` (where the second adapter plugs in).
- **Unblocks**: the unit check of `bench-box/role/sorting/classes`; the twin test of `bench-box/role/source-edits`.

### Facts used

- Topology's scope is one DUT and one dev-bench per machine: [embarch-topology decision 10](../../../../../embarch-topology/decisions/scope.md).
- An enrolment's role is `dut` or `dev-bench`: [Core topology routes](../../../../../embarch-core/interfaces/topology.md).
- One hardware lock serialises all hardware access: [embarch-core/spec.md](../../../../../embarch-core/spec.md) §2.
- One unit moves from bench to bench, its hardware ID checked; making a bench live is a person's step: [hil/03-test.md](../../../../hil/03-test.md).
- The gate sits in the path of every bench USB port: [drivers/pins](../../../drivers/pins/card.md).

## bench-box/hardware/processor-class

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. An ARM single-board computer** | A Pi 5-class board | 2 | A known class, newly given an agent and a hypervisor |
| **B. A small x86 PC** | An N100-class mini PC | 1 | The usual lab mini PC |
| **C. Both, one image per class** | From the one definition | 2 | Two ports of one known thing |
| **D. Spare x86 laptops** | A battery, a screen and a keyboard for repair | 3 | The battery becomes the box's power-loss buffer and the screen its presence console: known parts, an arrangement no bench computer has |
| **E. x86 now, ARM later** | A port once vendor tools are checked | 2 | B with a plan |
| **F. The computer is a replaceable part** (new) | D, plus a rule: **nothing about the bench lives on the computer.** The pins, the gate, the face, the hub and the DUT's identity live in the bench head ([enclosure](#bench-boxhardwareenclosure)), and everything unique the box writes is replicated off it ([storage](#bench-boxhardwarestorage)). Any x86-64 machine with hardware virtualization that boots the image is a box; replacing a dead or slow one is moving one USB cable and pairing again | 4 | Changes what the engineer can do: replace, upgrade or borrow the computer without rewiring or re-describing the bench |

**Why the leaf missed F**: it asks which computer, as if the computer were the box. With the pins and the gate on a USB chip ([drivers/pins](../../../drivers/pins/card.md) F), the bench lives in the head, and the computer becomes a commodity.

### Pick: F

- **Laptops are the box's best class, not a stopgap.** The T480's internal battery and hot-swappable external one turn a mains loss into a stop the host can make gracefully (inference: the host must watch its AC state). That matters because Core switches the bench's outputs off on a graceful stop and at its next start, while "a kill, a crash or a power loss runs no safe-off" ([hil/12-prevention.md](../../../../hil/12-prevention.md)).
- **The built-in screen and keyboard are the console** that [network/crosses](../../../network/crosses/card.md) E keeps for repairs needing presence at the box, with no extra part (inference: the console itself is undesigned).
- **x86-64 follows from the decisions already made**: the facts on [kernel/base](../../../kernel/base/card.md) Open item 1 favour x86 for Linux twice, and the HIL agent container image is `x86_64` only.
- **Replaceable follows from kernel/base F**: one definition builds an image for any such machine, the bench identity sits in the head, and the logs are replicated.

### What it costs

- **Laptops vary.** One image must boot on many models (inference: most drivers are in the kernel); the T480 is the reference, others are "boots, not tested".
- **Batteries kept at full charge for years age and can swell** (inference; whether the T480 supports a charge threshold under Linux is unchecked).
- **Core's signing key lives on the host's disk.** A new computer is a new Core key, and its log starts anew ([hil/06-report-and-publish.md](../../../../hil/06-report-and-publish.md)): replacing the computer is cheap, but attested continuity breaks and the report says so.
- **What the buildable advocate will say**: B, one named mini PC, is one image tested on one board; laptops are a zoo. The reply: F names one reference laptop, and the zoo is only allowed, never promised.

### Depends on / unblocks

- **Depends on**: `kernel/family` and `kernel/base` (decided), `drivers/pins` (decided), `bench-box/hardware/enclosure`, `bench-box/hardware/storage`.
- **Unblocks**: [kernel/base](../../../kernel/base/card.md) Open item 1, [apps/02](../../../apps/02-builds.md#open) item 1, [16-idea](../../../16-idea-builds-from-a-commit.md#open) item 6.

### Facts used

- The T480 has a 24 Wh internal battery and a hot-swappable external battery: [Notebookcheck review](https://www.notebookcheck.net/?id=293682), [Neowin review](https://www.neowin.net/news/lenovo-thinkpad-t480-review-its-a-solid-workhorse) (search summaries).
- The T480 takes up to 32 GB of DDR4: the leaf, from [Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF) via a search summary.
- A kill, a crash or a power loss runs no safe-off: [hil/12-prevention.md](../../../../hil/12-prevention.md).
- The vendor-tool and hypervisor facts by class: [kernel/base](../../../kernel/base/card.md), Open item 1; STM32CubeProgrammer's Linux Arm 64 package is command line only, from 2.23: [the leaf](../../../bench-box/hardware/processor-class/README.md).
- A new key starts a new log, and the report states it: [hil/06-report-and-publish.md](../../../../hil/06-report-and-publish.md).

## bench-box/hardware/enclosure

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Beside the DUT** | Cables; the chip in the computer's case | 1 | Today's bench |
| **B. One enclosure for the box and the DUT** | A bench in a box | 2 | A tester enclosure, known from production test |
| **C. A bench head at the DUT** | The chip, gate, hub, face and DUT connector at the DUT; the computer anywhere on one USB cable | 3 | Known parts in an arrangement no bench computer has |
| **D. The computer's case holds the chip and the face** | A harness to the DUT; not a laptop | 2 | An internal add-on card |
| **E. A bench head with a self-describing DUT adapter** (new) | C, plus **each DUT plugs into the head through a small adapter card** carrying the DUT's connector and an ID EEPROM. The EEPROM holds the bench description: each line's name (reset, boot, button), its direction, the DUT's logic-level range and power limits, and the DUT design's name. The head reads it at plug-in and proposes the saved bench; the person confirms it once, as Make live is the person's step today | 4 | Changes what setting up a bench is: a new DUT is placed, not wired and described, and a line the adapter does not name cannot be driven |

**Why the leaf missed E**: it asks where the parts sit. The pins note's rule "named lines, not numbers" and the named risk that a wiring mistake can damage the box or the DUT both point at where line names should live: at the connector.

### Pick: E

The most expensive mistake at a bench is physical, and **no snapshot undoes it** ([14-idea](../../../14-idea-box-is-an-instrument.md)). An adapter that says what it is lets the chip refuse to drive a line the adapter does not name, refuse a level outside its declared range ([levels](#bench-boxpinslevels)) and refuse power beyond its limit ([power-switching](#bench-boxpinspower-switching)). It gives the head the DUT's identity before any probe call, which serves HIL's one unit moving from bench to bench and the [twin](#bench-boxroleduts-per-box). The mechanism is ordinary: Raspberry Pi add-on boards carry an ID EEPROM at I2C address 0x50 so the host can set up the board's GPIOs. For a T480, C is forced anyway, since a laptop's case has no room for a board (leaf, inference), so E costs one EEPROM per adapter on top of it.

### What it costs

- **One adapter per DUT design**: a header and an EEPROM on a small board (inference: a cheap two-layer board).
- **A description format, and who stands behind it.** The EEPROM is a proposal; only the person's Make live confirms it ([hil/03-test.md](../../../../hil/03-test.md)).
- **A wrong EEPROM is a new failure**: it can lie about a level. The head also measures the DUT's reference voltage ([levels](#bench-boxpinslevels)) and refuses on a mismatch.
- **What the buildable advocate will say**: a ribbon cable and a saved bench file in the repo's `embarch/topologies/` already describe the bench. The reply: the file describes the bench the person wired; the EEPROM describes the one that is plugged in, and the head can compare the two.

### Depends on / unblocks

- **Depends on**: `drivers/pins` and `ui/surface` (decided: the chip and the face at the gate), `bench-box/hardware/processor-class` (a laptop forces a head).
- **Unblocks**: `bench-box/pins/levels`, `bench-box/pins/power-switching`, `bench-box/pins/first-set` (lines named by the adapter), `bench-box/role/duts-per-box` (a twin is a second adapter), [ui/02-box-face.md](../../../ui/02-box-face.md#open) item 5.

### Facts used

- The chip sits in the path of every bench USB port; the face hangs off it: [drivers/pins](../../../drivers/pins/card.md), [ui/surface](../../../ui/surface/card.md).
- A wiring mistake can damage the box or the DUT, and no snapshot undoes it: [14-idea-box-is-an-instrument.md](../../../14-idea-box-is-an-instrument.md).
- Saved benches live in the repo's `embarch/topologies/`; Make live is a person's step: [hil/03-test.md](../../../../hil/03-test.md).
- A Raspberry Pi HAT+ carries an ID EEPROM, at I2C address 0x50, that identifies the board and its GPIO use to the host: [HAT+ specification](https://datasheets.raspberrypi.com/hat/hat-plus-specification.pdf), [an older copy of the HAT docs](https://github.com/miczyg1/hats) (search summaries).

## bench-box/pins/first-set

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Reset only** | | 2 | A reset line, newly under Core's lease and record |
| **B. Reset and boot select** | For a recovery flash | 2 | A's mechanism, two lines |
| **C. Reset, boot select and one input** | Edges stamped on the chip | 3 | The wire's edge on the chip's clock beside the DUT's own trace |
| **D. C plus power switching** | | 3 | C, with power |
| **E. Every line the board carries** | Each enabled in firmware as a bench needs it | 3 | C's mechanism, wider |
| **F. Every line both ways, with read-back** (new) | **Each line the chip drives is also sensed at the DUT connector**, so every drive is verified ("reset asserted: read low after 2 µs; released: read high after 40 µs"). Before a run the chip checks each declared line: a released reset reads high (the DUT is powered and its pull-up present), and an input sits where the DUT's default leaves it. The first firmware enables C's three lines; the rest of E's are enabled per bench | 4 | Changes what the box can claim: "the reset reached the DUT" and "the wiring is intact" become measurements, which a bench-fault sort can rest on |

**Why the leaf missed F**: it counts lines. The pins note's idea "the box measures its own wiring before a run" needs each driven line to be read as well, which no option asks.

### Pick: F

**A pin driven blind is as trustworthy as a command whose reply nobody reads.** Read-back makes the first chip an instrument in both directions, round 5's decision in full: it drives reset and reads its own act. A released reset that stays low says something else holds the DUT, the probe, a supervisor chip or a short, before the run rather than after a failed one; and because reset is shared open-drain with the probe, read-back is also how the box sees the two disagree. It gives the [sort](#bench-boxrolesortingclasses) a bench-fault class with evidence and the twin a wiring check, and the timings come from the edge stream already decided ([drivers/pins](../../../drivers/pins/card.md) E).

### What it costs

- **Read-back must sense the DUT side.** With a direction-controlled level translator between chip and DUT ([levels](#bench-boxpinslevels)), a driven line's DUT-side level does not come back through the same channel (inference), so each driven line needs a second sense channel: more pins and more copper.
- **The RP2350's pad input buffer and erratum E9.** Reading a pad needs its input buffer enabled; E9 is extra leakage when a pad with the buffer on sits between logic levels, and Raspberry Pi suggests enabling the buffer only around a read (search summary). A driven line sits at a defined level, so E9 may not bite (inference).
- **What the buildable advocate will say**: reset alone proves the box is an instrument, and read-back is a later feature. The reply: the first firmware enables only C's lines, but the sense channels are copper, and [drivers/pins](../../../drivers/pins/card.md) F already says the first board carries the whole circuit.

### Depends on / unblocks

- **Depends on**: `drivers/pins` (decided), `bench-box/first-proof/scope`, `bench-box/hardware/enclosure` (the adapter names the lines), `bench-box/pins/levels` (where the DUT side is sensed).
- **Unblocks**: `bench-box/role/sorting/classes` (bench-fault evidence), `bench-box/pins/power-switching`, `bench-box/pins/dev-bench-overlap`, [drivers/pins](../../../drivers/pins/card.md) Open item 3, [drivers/02](../../../drivers/02-box-pins.md#open) item 3, [14-idea](../../../14-idea-box-is-an-instrument.md#open) item 1.

### Facts used

- A Pico 2 has 26 usable GPIO and PIO blocks; PIO captures an edge to one machine cycle: [drivers/pins README](../../../drivers/pins/README.md).
- A reset through a pin is a different act from one through the probe, and the record should name which: [drivers/02-box-pins.md](../../../drivers/02-box-pins.md).
- Core reaches an instrument only from a host study's `Instrument` step: [Core decision 104](../../../../../embarch-core/decisions/instruments.md).
- The box measures its own wiring before a run (recommended idea): [bench-box/03-instrument-pins.md](../../../bench-box/03-instrument-pins.md).
- RP2350 erratum E9 and the suggested workaround of enabling the input buffer just before a read: [Hackaday on RP2350-E9](https://hackaday.com/2024/09/20/raspberry-pi-rp2350-e9-erratum-redefined-as-input-mode-leakage-current); a pad's input must be enabled (IE) for software to read it: [an RP2350 datasheet excerpt](https://hub.allspice.io/AllSpiceMirrors/jumperless-boardboard-v5/src/branch/main/RP23V50firmware/CodeDocs/RP2350B%20Datasheet%20Sections) (search summaries).

## bench-box/first-proof/dut-and-plan

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. A DUT the owner already tests** | A plan already run on today's host | 2 | A baseline comparison, known |
| **B. A vendor kit with a Zephyr shell sample** | The example suite's shell test | 1 | What any HIL setup runs first |
| **C. A kit with `embarch-outpost` compiled in** | The trace and the pin edges in one study | 3 | The firmware's own word and the wire's edge, side by side |
| **D. An EmbArch bench board as the DUT** | No project of the engineer's | 2 | A self-test of the suite's own board |
| **E. A kit running a proof firmware with a planted history** (new) | A vendor kit (an nRF54L15 DK, already on the owner's bench) running a small public Zephyr firmware written for the proof: a shell, `embarch-outpost` compiled in, and a GPIO the firmware raises when its self-test ends, read by the pin chip. **Its history is about sixteen commits with one regression planted at a known commit**, one that shows on the wire: the "done" edge comes late, or a shell command starts failing. The plan is a host study: reset through the pin, wait for the done edge, run the shell test, compare the trace with the edge stream | 4 | The proof's answer is known in advance, so the box's claim ("commit k broke it; the pin edge shows it; the trace agrees") can be graded right or wrong |

**Why the leaf missed E**: it picks a DUT for a single run. The [scope](#bench-boxfirst-proofscope) pick needs a history with a known answer, and C's two records give the regression something to be seen in.

### Pick: E

A real project gives a baseline but an unknown answer, and in this public repo it cannot be named; **E gives a known answer, is public, and exercises everything the box adds**: the pin reset, the edge read, the outpost trace (already end to end on real silicon), and a build per commit. Planting a regression that shows on the wire rather than only in a log makes the instrument part of the finding: the pin chip catches what a serial-only bench would have to infer. The plan is a host study with no prompt, so it needs no go per run, which is the honest way to run many runs unattended today. **A's baseline is kept**: the same bisect, run on the T14 by the owner's agent as today, is the comparison for time and tokens.

### What it costs

- **A firmware to write and a history to plant** (inference: a day or two).
- **A synthetic DUT says less about real projects** than A; the dev-bench board stays out (no BLE counterpart).
- **The edge read rests on an unchecked fact**: whether Core keeps and stamps a raw signal tap with no outpost manifest ([drivers/pins](../../../drivers/pins/card.md), Open item 2). If not, edges are read by SCPI queries.
- **The kit's I/O runs at 1.8 V by default** (search summary), so the pin chip needs level matching from day one ([levels](#bench-boxpinslevels)).
- **What the buildable advocate will say**: B is the example suite's shell test; it runs today with no new firmware. The reply: B can be E's first commit.

### Depends on / unblocks

- **Depends on**: `bench-box/first-proof/scope`, `bench-box/pins/first-set`, `drivers/pins` (decided).
- **Unblocks**: `bench-box/first-proof/plan-format`, `bench-box/first-proof/report`.

### Facts used

- The dev-bench board is an nRF54L15 DK: [embarch-dev-bench/spec.md](../../../../../embarch-dev-bench/spec.md).
- `embarch-outpost` works end to end on real silicon: [embarch.md](../../../../../embarch.md) §3.
- A Test, or a host study with a prompt, starts only after a go: [hil/12-prevention.md](../../../../hil/12-prevention.md); a Test needs a DUT: [hil/03-test.md](../../../../hil/03-test.md); a small example suite ships with the Test route: [hil/04-premade-suites.md](../../../../hil/04-premade-suites.md).
- The nRF54L15 DK's supply is 1.8 V by default, programmable from 1.8 V to 3.3 V: [Nordic, nRF54L15 DK power supply](https://docs.nordicsemi.com/r/bundle/ug_nrf54l15_dk/page/ug/nrf54l15_dk/hw_desription/power_supply.html) (search summary).

## bench-box/first-proof/plan-format

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. The suite's Study or Test file, unchanged** | Build and flash before it by the CLI | 2 | The HIL format, newly run by a box |
| **B. A shell script** | Calls the CLI | 1 | A CI script |
| **C. A task file walked by a small runner** | `processes/unit`'s D | 2 | A pipeline file over a runner, as CI has, applied to the agent's box |
| **D. A signed task object** | Names the commit and a Study or Test by hash | 3 | Signed, hash-named work items: known parts, an arrangement no bench computer has |
| **E. A signed task object of a closed kind** (new) | D, where **the task's kind is one of a few the runner knows**: `run` (one commit, one Study or Test, N runs), `bisect` (a good and a bad commit, a Study or Test, a predicate on its verdict), `repeat` (until a verdict changes or N runs, to tell flaky from fail), `check` (a lesson's check). Each kind carries a declared rule table and nothing else: on a build failure, skip (in a bisect) or stop; on a flash timeout, retry once; on an error, stop and queue a question. The Study or Test stays the suite's own file, named by hash. **New behaviour arrives as a new kind in reviewed runner code, never as a script in a task** | 4 | The box can run a whole search with no model, and the plan format cannot grow into a language |

**Why the leaf missed E**: it asks what one plan is. The scope pick needs a plan over many commits, and [13-idea](../../../13-idea-plans-run-reasoning-waits.md) names the risk that a plan format grows into a language; a closed set of kinds answers both.

### Pick: E

"Plans run, reasoning waits" is only as strong as what a plan can express without the model. **A single run is too weak**: the box waits for the model after every result. **A script is too strong**: it is code the agent wrote that nobody reviews, and the plan becomes a language with no debugger. A closed kind sits between them: a bisect is a plan, so the box spends a night searching with its model link cut, and the rule table is data a person reads on one screen. The task object is already decided ([network/crosses](../../../network/crosses/card.md): signed, hash-named), so E fixes only its body. Each kind also defines its own "done" (a verdict on N runs, a first bad commit), which the task file of [processes/unit](../../../processes/unit/card.md) needs and the report names.

### What it costs

- **Every new kind is runner code**: who writes it, and how it is reviewed.
- **Work that fits no kind waits for the model**, or for a new kind.
- **The rule table's vocabulary must be designed and kept small.**
- **What the buildable advocate will say**: A plus one CLI call is buildable today, and B is an afternoon. The reply: the first kind, `run`, is A in a signed object, and `bisect` is `git bisect run` around it.

### Depends on / unblocks

- **Depends on**: `processes/unit` (kept open: E is a task body any unit can carry), `shell/view` and `network/crosses` (decided), `bench-box/first-proof/scope`.
- **Unblocks**: `bench-box/role/project-knowledge`, `bench-box/role/sorting/without-model` (the rule table), [processes/02](../../../processes/02-plans-and-reasoning.md#open) item 1, [13-idea](../../../13-idea-plans-run-reasoning-waits.md#open) item 1.

### Facts used

- Core never builds; `embarch-api` sequences check, build, flash and submit: [embarch-core/spec.md](../../../../../embarch-core/spec.md) §1.
- A HIL test is a study plus verdict rules, with no new step format: [hil/03-test.md](../../../../hil/03-test.md).
- A task file walked by a runner, its plan steps Core's own runs: [processes/unit](../../../processes/unit/card.md), option D.
- Branches decided by rules, never by the model; the plan-format-as-language risk: [13-idea-plans-run-reasoning-waits.md](../../../13-idea-plans-run-reasoning-waits.md).
- `git bisect run` and its skip code: [git-bisect documentation](https://git-scm.com/docs/git-bisect/2.6.7).

## bench-box/role/project-knowledge

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Read `embarch/embarch.toml` from the commit** | `[core]` replaced by the box's own | 2 | The current host's config search, moved to a box |
| **B. The hand-off carries the build recipe** | | 2 | A CI job's build step |
| **C. The box keeps its own config per project** | Set up once by the person | 1 | A build server's per-project config |
| **D. The commit's whole `embarch/` folder** | Config, saved benches, studies, tests | 3 | The bench-side definitions travel with the code |
| **E. A project snapshot by hash, beside the commit** (new) | The hand-off names three things by hash: the firmware commit, **a tree object made from the project's `embarch/` folder at hand-off time** (config without `[core]`, saved benches, studies, tests), and the task. On the box only `[core]` and the bench identities are the box's own. **Every result names the firmware commit, the `embarch/` tree, the OS commit and the bench** | 4 | The engineer can re-run any result from four hashes, the bench-side definitions included, which no bench computer records today |

**Why the leaf missed E**: A and D assume `embarch/` is in the commit. By default it is not: `embarch init` keeps the folder out of the firmware repo through `.git/info/exclude`.

### Pick: E

"Every result traces back to source" (round 4) is half true if the study, its limits and the saved bench are not part of the source: **a changed limit changes the verdict at the same firmware commit**. HIL already keeps definitions by hash in Core and confirms them by hash; E carries the same rule across the pipeline, so the hash the hand-off names and the hash Core runs are one. It also fits the suite's own rule for repos owned by someone else, where `embarch/` must stay out of the committed tree, instead of fighting it. The `[core]` override is the explicit config path `embarch-api` already honours ahead of its upward search.

### What it costs

- **A snapshot step on the workstation** that turns `embarch/` into an object (inference: git's own object commands, or a git bundle of a separate store).
- **`[core]` holds Core's tokens**, so the snapshot must drop it before anything leaves the workstation.
- **Two possible sources** for a team that commits `embarch/`: E takes the snapshot always, and the record says so.
- **What the buildable advocate will say**: C, one config per project set up once on the box, is no new code, and A works for repos that commit `embarch/`. The reply: C drifts from the workstation's copy without a sign; E cannot drift, by construction.

### Depends on / unblocks

- **Depends on**: `bench-box/first-proof/plan-format` (the task names the tree), `network/crosses` (decided), `kernel/base` (decided: the OS commit in every result).
- **Unblocks**: `bench-box/first-proof/report` (the inputs a result names), [16-idea](../../../16-idea-builds-from-a-commit.md#open) item 1, [workstation/02](../../../workstation/02-handing-work-to-the-box.md#open) item 3 in part.

### Facts used

- `embarch-api` finds its config by `--config`, then `EMBARCH_API_CONFIG`, then an upward search; the file holds `[core]` (address and tokens) and `[[projects]]`: [embarch-api config](../../../../../embarch-api/interfaces/config.md).
- `init` excludes the folder through `.git/info/exclude` and leaves the committed ignore file alone: [umbrella decision 12](../../../../../embarch-umbrella/decisions/integration.md).
- Core keeps each study, test or plan by its hash: [hil/12-prevention.md](../../../../hil/12-prevention.md); a selected suite copies its benches into `embarch/topologies/`: [hil/03-test.md](../../../../hil/03-test.md).
- A git bundle moves objects between machines with no direct connection, incrementally: [git-bundle documentation](https://git-scm.com/docs/git-bundle.html).

## bench-box/role/sorting/classes

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. The note's four** | Pass, known failure, new failure, bench fault | 2 | A triage list, newly the agent's |
| **B. HIL's six verdicts as they are** | | 1 | What a HIL framework reports |
| **C. The six, plus known or new** | Against the box's lessons | 3 | A memory-backed second axis no bench computer keeps |
| **D. C, plus classes before a run** | Does not build, cannot flash, bench not ready | 3 | C, wider |
| **E. C, plus flaky** | Found by re-running a failed test | 3 | C, wider |
| **F. Three axes, each claim carrying its check** (new) | **The verdict stays HIL's six, decided by code.** Beside it, a **novelty** axis (known or new, by a lesson's match) and an **attribution** axis: the commit, the unit, the bench, the box, or unknown. An attribution reads **confirmed** only when a check ran that confirms it (a pass on the parent commit, a fail on the twin, the chip's read-back and reference measurement, a lesson's check), and **suspected** otherwise. D's pre-run classes and E's flaky (a `repeat` that changed the verdict) are attributions too | 4 | The engineer gets "fail, new, the commit, confirmed by a pass on its parent and a fail on the twin" instead of "fail" |

**Why the leaf missed F**: its options mix what happened (the verdict) with why (known, bench fault). Splitting them into axes, and requiring each "why" to cite a check, leaves the code-owned verdict untouched and makes the agent's part checkable.

### Pick: F

**HIL's verdict is decided by code and must stay so.** What the engineer needs next is where to look, and that is what a sort can add; but an attribution in prose is a belief, the flaw [filesystem/memory](../../../filesystem/memory/card.md) D fixed for lessons. F applies the same rule: an attribution is confirmed by a check or labelled suspected. Every check it names is a plan the box runs with no model ([without-model](#bench-boxrolesortingwithout-model)), so most attributions are reached while the model link is down. HIL's charging rule is already a coarse attribution, a failed step on a bench board read as an error and never as a DUT fail; F carries the same idea past the end of the run.

### What it costs

- **The confirming checks need hardware that comes later**: the twin ([duts-per-box](#bench-boxroleduts-per-box)) and read-back ([first-set](#bench-boxpinsfirst-set)). Until then "unit" and "bench" can only be suspected.
- **Each confirming check costs bench time**, and a parent-commit check costs a build.
- **The vocabulary of each axis must stay small**, or the sort becomes prose again.
- **What the buildable advocate will say**: B is what Core will emit and A is what the note asked for. The reply: F only adds axes beside B's verdict, and its first build is the verdict, known or new, and every attribution "suspected".

### Depends on / unblocks

- **Depends on**: `filesystem/memory` (decided), `bench-box/pins/first-set`, `bench-box/role/duts-per-box`.
- **Unblocks**: `bench-box/role/sorting/without-model`, `bench-box/first-proof/report`, [apps/02](../../../apps/02-builds.md#open) item 6.

### Facts used

- Six verdicts, decided by code; a failed step charged by what it addressed: [hil/03-test.md](../../../../hil/03-test.md).
- A test's verdict is its worst run's; a flaky behaviour gets a run count above 1: [hil/03-test.md](../../../../hil/03-test.md).
- Lessons that test themselves, retired when their check fails: [filesystem/memory](../../../filesystem/memory/card.md).
- The box measures its own wiring before a run (recommended idea): [bench-box/03-instrument-pins.md](../../../bench-box/03-instrument-pins.md).

## bench-box/role/sorting/without-model

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Nothing beyond the verdict** | Every sort waits for the model | 1 | Today's agent: awake for every result |
| **B. The verdict and a bench fault** | Known against new waits | 2 | A rule for one class |
| **C. Everything a rule matches** | A lesson's match sorts by code | 3 | Memory used as a classifier, an arrangement no bench computer has |
| **D. C, and the box acts on a match by rule** | Re-runs, marks a bench fault, starts a bisect | 4 | The box acts on what it recognises with no model |
| **E. D, and the model writes the rules that replace it** (new) | When the model sorts a failure no rule matched, **its answer must include a recogniser for next time**: a match on the evidence (a step outcome, a log pattern, an edge timing outside a window) plus the check that confirms the attribution, stored as a lesson with a check. From then on that failure is sorted by code. A rule-sorted result is labelled with the rule's hash and author ("sorted by rule r, written by the agent on a date, last checked on a date"), never changes a verdict, and a rule whose check fails is retired | 5 | No computer has a model that writes the deterministic classifier that takes its place, so the failures a bench sorts with no network grow with each one it sees |

**Why the leaf missed E**: it treats the line between model and code as fixed. [filesystem/memory](../../../filesystem/memory/card.md) D, decided, already lets the agent write checks, so the line can move.

### Pick: E

The goal's second test is fewer tokens per useful act. **The model's tokens are best spent once per kind of failure, not once per occurrence**: E makes reasoning a compile step, and a night with the model link down sorts everything the box has seen before. It keeps the HIL rule that verdicts are code's and the agent stays outside the evidence chain, since a rule only labels an axis beside the verdict and each label cites its rule. Acting on a match (D: re-run, mark a bench fault, start a bisect) is the plan's rule table ([plan-format](#bench-boxfirst-proofplan-format)), inside the box's budget ([self-start](#bench-boxroleself-start)). It also answers [13-idea](../../../13-idea-plans-run-reasoning-waits.md)'s open item 4: the agent wakes only on a failure no rule recognises.

### What it costs

- **A wrong rule mis-sorts silently, and again and again.** Guards: every rule-sorted result is labelled, every rule carries a check, a sample of rule-sorted results is re-sorted by the model when it is online (inference: the rate is to be set), and a rule is retired by the rule [filesystem/memory](../../../filesystem/memory/card.md) Open item 1 settles.
- **The recogniser language must be small and closed**: a match on known fields, never code.
- **An over-broad pattern** swallows a new failure as a known one; the novelty axis then lies.
- **What the buildable advocate will say**: B is code that exists, and C already needs the lessons store. The reply: E's first build is C, and recognisers are added one per sorted failure.

### Depends on / unblocks

- **Depends on**: `bench-box/role/sorting/classes`, `filesystem/memory` (decided), `bench-box/first-proof/plan-format`, `bench-box/role/self-start`.
- **Unblocks**: [13-idea](../../../13-idea-plans-run-reasoning-waits.md#open) item 4, [processes/02](../../../processes/02-plans-and-reasoning.md)'s plan that meets a decision it cannot make.

### Facts used

- Verdicts decided by code, never by the agent: [hil/03-test.md](../../../../hil/03-test.md).
- Branches decided by rules, never by the model (recommended): [13-idea-plans-run-reasoning-waits.md](../../../13-idea-plans-run-reasoning-waits.md).
- What the model writes is prose labelled as the agent's; a plan meeting a decision it cannot make stops, defaults or skips: [processes/02-plans-and-reasoning.md](../../../processes/02-plans-and-reasoning.md).
- Lessons carry checks the box re-runs with no model; a failed check retires a lesson: [filesystem/memory](../../../filesystem/memory/card.md).

## bench-box/role/source-edits

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Never** | The checkout is read-only | 1 | A build server |
| **B. Only to localise** | Instrumentation on a throwaway commit | 2 | Debug logging, newly done by the box's agent |
| **C. Fixes on a throwaway commit** | Every result names it and its parent | 3 | An agent trying fixes at the bench, traced |
| **D. C, and a passing fix offered as a proposed commit** | A consequence that asks | 3 | C with a reviewed exit |
| **E. Hunk bisect, then a proven proposal** (new) | After a commit bisect names the first bad commit, **the box reverts subsets of that commit's hunks on throwaway commits, a plan with no model**, until it finds the smallest set whose revert restores a pass. The model then reads those lines and writes a candidate fix on a throwaway commit; the box tests it on the commit and on the twin; a fix that passes is offered as a proposed commit, a consequence that asks (D). Every result names its throwaway commit and its parent | 4 | The engineer wakes to "these three lines in commit k moved the done edge; this patch restores it, tested on two units", not to a red test |

**Why the leaf missed E**: it treats every edit as the agent's judgement. Reverting hunks is mechanical and needs no model, so the box can narrow a regression from a commit to lines before reasoning starts.

### Pick: E

A commit bisect stops at a commit that may change hundreds of lines. **The hunk step narrows it mechanically**, the same "plans run, reasoning waits" shape one level down, and the model then reasons over three lines rather than a diff. Edits on throwaway commits keep "a commit, always" ([16-idea](../../../16-idea-builds-from-a-commit.md)), so every result still traces to source. The agent is root of its own virtual machine, where the engineer may develop anyway (round 8), so an edit in the guest stays inside the disposable box; only the proposal leaves it, and that asks. It is the firmware twin of [kernel/base](../../../kernel/base/card.md) F's rule that the agent's change to its guest is proposed as a commit.

### What it costs

- **A subset of hunks often does not build**, because hunks depend on each other. Those subsets are skipped (git's skip code), and the search can end at "these hunks together" (inference).
- **Many runs**: a subset search can be quadratic in the number of hunks at worst (inference, from the shape of the search); the budget bounds it.
- **A flaky test confounds it**: a `repeat` comes first ([plan-format](#bench-boxfirst-proofplan-format)).
- **A fix can mask the fault instead of fixing it**; the proposal is the engineer's to review.
- **What the buildable advocate will say**: a box that edits source is a box whose results the engineer must re-check; A or B. The reply: E never changes what a result says about the handed commit; its edits are labelled experiments on commits of their own.

### Depends on / unblocks

- **Depends on**: `bench-box/role/self-start` (a hunk bisect after a bisect, inside a budget), `bench-box/first-proof/plan-format` (a bisect kind over hunks), `kernel/base` (decided). The boot-image pass's `boot-image/snapshots/workspace` leaf, not yet carded, decides whether a workspace survives a rollback.
- **Unblocks**: [apps/02](../../../apps/02-builds.md#open) item 7, [16-idea](../../../16-idea-builds-from-a-commit.md#open) item 2.

### Facts used

- Uncommitted work becomes a throwaway commit so "a commit, always" holds (recommended): [16-idea-builds-from-a-commit.md](../../../16-idea-builds-from-a-commit.md).
- `embarch-api` never runs a tree-mutating `git` subcommand: [embarch-api/spec.md](../../../../../embarch-api/spec.md).
- The box may host development, inside the agent's virtual machine: [01-interview.md](../../../01-interview.md), round 8.
- The agent's guest changes are kept as a diff it proposes as a commit: [kernel/base](../../../kernel/base/card.md).
- `git bisect run` skips an untestable commit on exit code 125: [git-bisect documentation](https://git-scm.com/docs/git-bisect/2.6.7).

## bench-box/first-proof/rollback-step

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. In the first proof** | A disk snapshot of the guest and a restart | 2 | A VM snapshot, newly the agent's undo |
| **B. In a second proof** | | 1 | Defers the one claim that makes the box disposable |
| **C. In the first proof, measuring both** | Disk and running-memory rollback | 3 | A measurement no bench has made |
| **D. In the first proof, during a running plan** | The host's plan finishes while the guest rolls back | 3 | Shows the two-machine split under load |
| **E. A break the box recovers from on its own, mid-task** (new) | During the overnight hunt ([scope](#bench-boxfirst-proofscope)), between two bisect steps, the agent breaks its guest so that it no longer boots. The host's plan finishes the run in progress; **the OS sees the guest fail to start and restores it** from the snapshot taken when the task began; the next reasoning step opens in the restored guest with a digest that names the rollback; the hunt completes, and the report lists the rollback. No person acts | 4 | Shows "a mistake costs a rollback, not a reinstall" as something that happens unattended, in the middle of real work |

**Why the leaf missed E**: the note's step 7 is a demonstration on cue. Under Linux twice, the stronger claim is that the host's work and the record do not notice, and the guest heals itself.

### Pick: E

D shows the split; **E shows the split, the automatic recovery, and the task surviving it**, since the task's steps are kept on the host ([processes/unit](../../../processes/unit/card.md)). It exercises the record that [boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md) says must survive every rollback (the rollback itself, from which snapshot, and why), the digest that must report it ([shell/view](../../../shell/view/card.md) E), and the note's rule that the OS rolls back on its own when the agent's layer no longer starts. It uses A's mechanism, a disk snapshot and a restart, and needs no hardware beyond the proof's. C's measurement can ride along in a later run.

### What it costs

- **Detecting that the guest no longer starts** needs a watchdog on the host (inference: the hypervisor's exit status, or a heartbeat over the guest's socket).
- **Whatever the guest held since the snapshot is lost**, a build cache included, unless it sits outside the rollback (the boot-image pass's `boot-image/snapshots/build-cache` leaf).
- **A DUT flashed from the rolled-back guest stays flashed** ([boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md#open) item 6); breaking between steps keeps that out of the proof.
- **What the buildable advocate will say**: show build, flash, run and report first (B), or a disk snapshot on cue (A). The reply: the break lands between plan steps, where the runner already stops, and the mechanism is A's.

### Depends on / unblocks

- **Depends on**: `kernel/family`, `permissions/root` (decided), `bench-box/first-proof/scope`; the boot-image pass's `boot-image/snapshots/when` and `boot-image/snapshots/notice` leaves, not yet carded.
- **Unblocks**: [kernel/family](../../../kernel/family/card.md) Open item 1 in part (a disk rollback's cost, measured on real work).

### Facts used

- For the first proof, rollback is a disk snapshot and a restart: [kernel/family](../../../kernel/family/card.md).
- What a rollback must never undo, and who may roll back, the OS included when the agent's layer no longer starts: [boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md).
- A DUT flashed from a rolled-back guest stays flashed: [boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md#open) item 6.

## bench-box/first-proof/report

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. A file on the box** | The published zip, fetched | 1 | A build artifact |
| **B. A message on the pipeline** | | 1 | A CI notification |
| **C. Both** | | 2 | A and B together |
| **D. A signed result object in the box's log** | Replicated, drawn by the task page; the zip by hash | 3 | Evidence that replicates as data: known parts, a new arrangement |
| **E. D, plus the agent's summary** | Labelled and kept apart from the verdicts | 3 | D, with HIL's labelled prose |
| **F. A result that can be re-run and re-judged** (new) | E, plus **the result names every input needed to reproduce it** (firmware commit, `embarch/` tree, OS commit, bench and unit, task, Core's key fingerprint) and carries the digests the agent was given. The engineer can append one object, "re-run result h", and get a second result to compare, and can run `verify` on the zip on the workstation to recompute every verdict without trusting the box's agent. A bisect's result carries each step as a child object, so the path to the first bad commit is evidence, not narrative | 4 | A report becomes a claim anyone holding the logs can re-run or re-check, which no bench report is today |

**Why the leaf missed F**: it asks about transport. Under [network/crosses](../../../network/crosses/card.md) E the transport is settled; what is open is what a result must carry to be checked rather than read.

### Pick: F

The first proof's report is the moment the engineer decides whether to trust the box, and **F lets that trust be tested instead of given**. HIL already has `verify` and Core's signed records; F adds a list of inputs and a re-run object, both small. The digests ([shell/view](../../../shell/view/card.md) E) show what the agent knew when it sorted. The agent's summary stays labelled and apart from the verdicts, and is data, never followed as an instruction ([17-idea](../../../17-idea-agent-to-agent.md)).

### What it costs

- **The input list leans on other picks**: the `embarch/` tree ([project-knowledge](#bench-boxroleproject-knowledge)) and the OS commit ([kernel/base](../../../kernel/base/card.md) F). In the first proof the host is stock, so the OS entry is an image hash or "stock, unpinned" (inference).
- **Re-running a bisect is expensive**; a re-run can name one step.
- **The task page must draw child objects.**
- **What the buildable advocate will say**: publish's zip exists and Core signs it; a message plus the zip (C) works today. The reply: the zip stays, named by hash inside F.

### Depends on / unblocks

- **Depends on**: `network/crosses`, `ui/surface` (decided), `bench-box/role/project-knowledge`, `bench-box/role/sorting/classes`, `bench-box/first-proof/scope`.
- **Unblocks**: [network/crosses](../../../network/crosses/card.md) Open item 4 for results (the zip by hash), [workstation/02](../../../workstation/02-handing-work-to-the-box.md)'s "what comes back".

### Facts used

- `publish` writes one zip to a configured local folder, with JUnit XML and OCP T&V exports and Core's signed records; `verify` recomputes from the zip: [hil/06-report-and-publish.md](../../../../hil/06-report-and-publish.md).
- Core signs a record of every Test run as it ends: [hil/03-test.md](../../../../hil/03-test.md).
- A report is data, never followed as an instruction: [17-idea-agent-to-agent.md](../../../17-idea-agent-to-agent.md).
- Every digest the agent was given is kept in the task's log: [shell/view](../../../shell/view/card.md).

## bench-box/hardware/storage

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. A microSD card** | | 1 | A hobby board's default |
| **B. On-board eMMC** | | 1 | An embedded board's default |
| **C. One SSD** | Host slots and guest on partitions | 1 | Every laptop |
| **D. Two drives** | Host and Core's store on one; guest, workspaces and caches on the other | 2 | A known split, newly drawn around the agent |
| **E. C or D, holding a bounded window** | Signed logs replicate every result off the box | 3 | Local storage becomes a cache of a replicated record |
| **F. Two drives split by trust, and nothing unique on the box** (new) | The T480's main M.2 2280 SSD holds the host's two sealed slots, Core's store and the logs. A second SSD, in the WWAN slot if it takes one, holds the guest, its workspaces and build caches, and is **wholly disposable**: it can be wiped and rebuilt from the guest image and the replicated logs at any time. With E's window, **nothing the box writes exists only on the box once replication has run** | 4 | Makes the box disposable down to its drives: the engineer can wipe or swap one with no result lost |

**Why the leaf missed F**: it sorts drives by size and type. Under [permissions/root](../../../permissions/root/card.md) E and [network/crosses](../../../network/crosses/card.md) E, the split that matters is what the agent may destroy against what must survive, and whether anything survives only on the box.

### Pick: F

The agent is root of its guest. With the guest on its own device, **a runaway build that fills a disk, or a filesystem the agent breaks, cannot reach Core's store or the logs** (inference: the guest sees only the block device the hypervisor gives it). The two host slots follow [kernel/base](../../../kernel/base/card.md) F. Because every result replicates, the bounded window also answers [13-idea](../../../13-idea-plans-run-reasoning-waits.md)'s risk that the offline queue fills the box: the window fills only during an outage, which is the one time the queue matters, and a rule says what is dropped first (build caches before evidence). It completes [processor-class](#bench-boxhardwareprocessor-class) F: with the bench in the head and the record off the box, the computer and its drives are parts.

### What it costs

- **The WWAN-slot SSD is a short M.2 form factor and excludes a WWAN card**; whether the T480's slot takes NVMe or SATA is unconfirmed (the leaf's search summary).
- **A second drive to buy.** On one SSD, F's split falls back to partitions, which is C with the same trust line.
- **A drive that dies before the next copy loses the latest results**: replication lag is the window of loss.
- **What the buildable advocate will say**: C is how every laptop runs, and partitions plus snapshots on one SSD are enough. The reply: F on one SSD is exactly that; the second drive is the stronger form, not a precondition.

### Depends on / unblocks

- **Depends on**: `kernel/base`, `network/crosses` (decided), `bench-box/hardware/processor-class`; the boot-image pass's `boot-image/snapshots/retention` leaf, not yet carded.
- **Unblocks**: [02-hardware.md](../../../bench-box/02-hardware.md#open) item 4's size measurement, with the layout known.

### Facts used

- The T480 has one M.2 2280 storage slot, and its WWAN slot can take a second SSD, exclusive with WWAN: [the leaf](../../../bench-box/hardware/storage/README.md), from [Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF) via a search summary.
- What a rollback must never undo: [boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md).
- A sealed host image in two slots: [kernel/base](../../../kernel/base/card.md).
- The offline queue can fill the box's storage: [13-idea-plans-run-reasoning-waits.md](../../../13-idea-plans-run-reasoning-waits.md).

## bench-box/hardware/network-link

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Ethernet only** | | 1 | A lab machine |
| **B. Wi-Fi allowed** | | 1 | A laptop |
| **C. Ethernet first, Wi-Fi as a fallback** | | 2 | Failover, newly for the pipeline |
| **D. Wi-Fi only at 5 GHz, never 2.4 GHz during a BLE study** | | 3 | The box keeping its own radio out of the DUT's band: an arrangement no bench computer has |
| **E. Ethernet plus a cellular modem** | | 2 | A known backhaul |
| **F. Any link carries the logs, and the box's radio is part of the bench** (new) | Nothing crosses as a request and every object is signed and hash-named ([network/crosses](../../../network/crosses/card.md) E), so **no link carries trust**, and the box replicates over whatever reaches the other side: Ethernet by default, Wi-Fi when the cable is out, a phone's USB tether, or **a USB stick carried by hand holding a git bundle of the log**. The box's own radios are declared in the bench and recorded with every run (off, 5 GHz, 2.4 GHz), and 2.4 GHz is refused while a BLE study runs (D) | 4 | A bench in a lab the box may not join can still take work and return evidence by a carried stick, and a BLE result says what the box's own radio was doing |

**Why the leaf missed F**: it treats the link as a trusted path to pick. Under replicated signed logs, a link is only a transport, and a carried file is one.

### Pick: F

Ethernet stays the default; **F turns every other link into an allowance with a record**. Lab networks are often ones a new box may not join (inference); with F the box still runs there with plans running and reasoning waiting, and the evidence comes back on a stick. Git's bundle is made for moving objects between machines with no direct connection, incrementally, so the stick needs no new format. The radio half is direct: Nordic's coexistence sample shows a Wi-Fi radio beside BLE changes BLE throughput, so the box's own radio is a variable of the bench and belongs in the record.

### What it costs

- **A box on a carried stick cannot reach the model**, so its agent cannot reason; for that bench the sorting moves to the engineer's side, or waits for a link (inference: a change to who sorts).
- **A USB stick is an import path**: objects are checked by signature, only known types are taken, and nothing on the stick is run (inference: the import rules are undesigned).
- **Wi-Fi credentials on the host**, outside the agent's reach.
- **What the buildable advocate will say**: A, Ethernet, done. The reply: F is A as the default plus a record of the radio; the other links are allowed, not required.

### Depends on / unblocks

- **Depends on**: `network/crosses` (decided; its Open item 2, the channel and the relay, stays open).
- **Unblocks**: [network/01](../../../network/01-remote-pipeline.md#open) item 2 in part, [network/04](../../../network/04-model-link.md#open) item 6 in part.

### Facts used

- The T480 has RJ-45 Ethernet and Wi-Fi: [the leaf](../../../bench-box/hardware/network-link/README.md), from search summaries.
- Wi-Fi and BLE share 2.4 GHz; Nordic's coexistence sample measures BLE throughput with Wi-Fi beside it: [nRF Connect SDK sample](https://developer.nordicsemi.com/nRF_Connect_SDK/doc-legacy/2.3.0/nrf/samples/wifi/sr_coex/README.html) (from the leaf).
- A git bundle moves objects and refs between machines with no direct connection, and incremental bundles carry only newer commits: [git-bundle documentation](https://git-scm.com/docs/git-bundle.html) (search summary).
- Two signed logs, copied whenever the other side is reachable: [network/crosses](../../../network/crosses/card.md).

## bench-box/pins/levels

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Fixed 3.3 V** | Another level gets its own adapter | 1 | A plain GPIO header |
| **B. A translator, DUT side from the DUT's reference** | | 2 | What a debug probe does |
| **C. The chip's I/O bank from the DUT's reference** | | 2 | B without the translator |
| **D. Open-drain on the DUT's pull-ups, comparators following the reference** | | 3 | A careful analog front end, uncommon on a bench computer |
| **E. A level per line by jumper** | | 1 | A hand setting |
| **F. A measured level that gates every drive** (new) | B with a translator whose two ports each run from 1.1 V to 5.5 V (SN74LXC8T245 class, direction per bank, an output enable that isolates the bus), its DUT side powered from the DUT's reference; plus **an ADC channel on the chip reading that reference all the time**. The chip enables no output until the reference is present and inside the range the adapter declares ([enclosure](#bench-boxhardwareenclosure)), isolates the bus the moment it leaves that range, and records the reference with every run. Reset stays open-drain | 4 | The box knows whether the DUT is powered, and at what level, before every act; an unpowered or mismatched DUT becomes a refusal and a "bench not ready" class, not a damaged pin |

**Why the leaf missed F**: every option matches a level; none measures the level the match depends on.

### Pick: F

A wiring mistake is the one error the disposable box cannot undo ([14-idea](../../../14-idea-box-is-an-instrument.md)); **a measured reference turns levels into evidence**, and "the DUT is powered" is the most basic bench check the [sort](#bench-boxrolesortingclasses) can rest on. The first proof's own DUT makes the case: the nRF54L15 DK runs its I/O at 1.8 V by default, so A would be wrong on day one. The TXS0108E named in the leaf needs its A side at or below its B side, which a chip side fixed at 3.3 V cannot keep for a 1.8 V DUT; a translator whose two ports each span 1.1–5.5 V has no such order, so one part covers 1.8, 3.3 and 5 V DUTs. The RP2350 has four ADC inputs in its smaller package, so reading the reference costs no extra chip.

### What it costs

- **A direction-controlled translator sets direction per bank**: inputs and outputs are grouped, and the open-drain reset needs its own path (inference: an open-drain buffer or a transistor).
- **Read-back of a driven line needs a separate sense path** ([first-set](#bench-boxpinsfirst-set)).
- **A 5 V reference exceeds the ADC's input range** and is read through a divider (inference).
- **What the buildable advocate will say**: fixed 3.3 V and an adapter per odd DUT; or B, as every probe does. The reply: the first DUT is not at 3.3 V, and F is B plus one ADC channel and a rule in firmware.

### Depends on / unblocks

- **Depends on**: `drivers/pins` (decided), `bench-box/hardware/enclosure` (the declared range), `bench-box/pins/first-set`.
- **Unblocks**: `bench-box/role/sorting/classes` (bench-not-ready evidence), [03-instrument-pins.md](../../../bench-box/03-instrument-pins.md#open) item 4.

### Facts used

- The TXS0108E runs 1.4–3.6 V on its A side and 1.65–5.5 V on its B side, A at or below B: [the leaf](../../../bench-box/pins/levels/README.md), from [TI](https://www.ti.com/lit/gpn/TXS0108E).
- The SN74LXC8T245's two ports each run from 1.1 V to 5.5 V, direction set by DIR, outputs isolated by OE, both referenced to VCCA: [TI SN74LXC8T245](https://ti.com/product/SN74LXC8T245) (search summary).
- A probe matches the target's level by reading VTref, a reference, not a supply: [SEGGER VTref](https://kb.segger.com/VTref) (from the leaf).
- The RP2350 has 4 ADC inputs in QFN-60 and 8 in QFN-80: [RP2350 product brief](https://datasheets.raspberrypi.com/rp2350/rp2350-product-brief.pdf) (search summary).
- The nRF54L15 DK's supply is 1.8 V by default, programmable to 3.3 V: [Nordic, nRF54L15 DK power supply](https://docs.nordicsemi.com/r/bundle/ug_nrf54l15_dk/page/ug/nrf54l15_dk/hw_desription/power_supply.html) (search summary).

## bench-box/pins/power-switching

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Out of scope** | | 1 | Today's bench |
| **B. The gate's VBUS switch on the DUT's USB port** | | 2 | A USB power switch, newly under the lease |
| **C. A load switch on the chip's board** | Rated for the DUT | 2 | B for any supply |
| **D. A programmable bench supply as an SCPI instrument** | | 2 | A known instrument through a door Core has |
| **E. A hub with per-port power switching** | Driven by the host | 1 | A host utility outside the lease |
| **F. Power as a measured channel** (new) | C with an eFuse-class switch whose **current limit is set per adapter** and whose **current-monitor output the chip samples**, so the DUT's supply current is a stream declared beside the edges and recorded on every run. Switching it is a study step under the lease, as every pin act is. A hang shows as a flat line, a sleep-current regression shows on every test, and a short trips the limit and is recorded as a bench fault, not a DUT fail | 4 | Every test becomes a power test as a side effect, and power-cycling a hung DUT is a limited, recorded act |

**Why the leaf missed F**: it treats power as on or off. The switch that cuts the current is already in series with it, so measuring it costs one more channel.

### Pick: F, after the first proof

The first proof's set leaves power out ([first-set](#bench-boxpinsfirst-set)). **One part does the switching, the limit and the measurement**: the TPS25947 sets its current limit from 0.5 A to 6 A with one resistor and gives an analog current-monitor signal on the same pin. The current lands in the same study as the edges and the outpost trace, so the engineer sees the firmware's word, the wire's edge and the supply current on one time line. A hung DUT is power-cycled by a plan step under the lease, and the cut is in the record. HIL already names `power_cycle` as a test precondition; F gives it a home on the box.

### What it costs

- **A cut while a probe writes is unmeasured** ([permissions/root](../../../permissions/root/card.md), Open item 5). A cut is a study step, so it cannot interleave with a flash unless a study asks for both.
- **A measurement needs a declared uncertainty**: a source with no declared `U`, resolution or range refuses the test at definition ([hil/03-test.md](../../../../hil/03-test.md)), so the board's current channel must be characterised.
- **The stream rests on Core keeping a raw tap with no outpost manifest** ([drivers/pins](../../../drivers/pins/card.md), Open item 2).
- **A DUT with a battery or several supplies is not covered.**
- **What the buildable advocate will say**: D, a programmable supply speaking SCPI, is an instrument Core supports today, unchanged. The reply: D stays right for a large DUT; F is for the DUT on the head, and it measures every run, not only a power test.

### Depends on / unblocks

- **Depends on**: `drivers/pins`, `permissions/root` (decided), `bench-box/pins/first-set`, `bench-box/hardware/enclosure` (the limit per adapter).
- **Unblocks**: HIL's `power_cycle` precondition on the box; [03-instrument-pins.md](../../../bench-box/03-instrument-pins.md#open) item 5.

### Facts used

- The TPS25947's overcurrent limit is adjustable from 0.5 A to 6 A by a resistor, and the same pin's voltage is an analog load-current monitor: [TI TPS25947](https://www.ti.com/product/TPS25947), [datasheet](https://www.ti.com/lit/pdf/slvsfc9) (search summaries).
- A test precondition may be `power_cycle`; hardware safety is an authoring concern; a source with no declared `U` refuses the test: [hil/03-test.md](../../../../hil/03-test.md).
- Whether Core sends `safe_off` today is unsettled; whether it keeps a raw tap is unchecked: [drivers/pins](../../../drivers/pins/card.md), Open items 1 and 2.

## bench-box/pins/dev-bench-overlap

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. The pin chip takes every simple line stimulus** | The dev-bench board stays BLE only | 2 | One board per job, newly under Core |
| **B. The dev-bench firmware gains the GPIO `Action`** | | 1 | A partner board with GPIO, as test rigs have |
| **C. Both can; the bench declaration says which owns each line** | | 3 | One declared map across two boards |
| **D. One board for both** | A radio board carries the chip's role | 3 | Fewer boards; the gate stays with the chip |
| **E. Named hooks map to lines** (new) | A, plus **a premade suite's named DUT hooks ("press the user button", "hold wake") get a third mapping** beside a shell command and an operator prompt: a line on the pin chip, named by the adapter ([enclosure](#bench-boxhardwareenclosure)). A test that today stops for a person to press a button runs unattended on a bench whose adapter names that button. The dev-bench board stays the BLE counterpart | 4 | Changes what can run while nobody is at the bench: every operator prompt that is a line act becomes a pin act, under the lease and in the record |

**Why the leaf missed E**: it asks which board drives a line. The hook mapping already exists for the DUT's own acts, and it is where a line act plugs in without a new step kind in tests.

### Pick: E

The goal is a box that keeps testing while the engineer is away, and **an operator prompt is the one thing in a HIL suite that guarantees a person must be there**. Mapping a hook to a line removes that for the commonest case, a button. It keeps one door per act: the chip is reached from a study's `Instrument` step, so a hook mapped to a line expands to that step; the dev-bench board keeps its BLE role and its serial link unchanged, so B's new upstream `Action` is not needed.

### What it costs

- **The hook mapping gains a kind**: a change to the HIL design ([hil/04-premade-suites.md](../../../../hil/04-premade-suites.md)), whose hook names are still to be drafted with the first suite (inference: cheaper now than once built).
- **A pin is not a finger**: a capacitive button or a mechanical one with no test point cannot be pressed by a line (inference).
- **Observation prompts stay a person's** (a person reads an LED).
- **What the buildable advocate will say**: A as written, and the operator prompt for the rest. The reply: E is A plus one row in the hook mapping.

### Depends on / unblocks

- **Depends on**: `drivers/pins` (decided), `bench-box/pins/first-set`, `bench-box/hardware/enclosure`.
- **Unblocks**: [14-idea](../../../14-idea-box-is-an-instrument.md#open) item 6; the hook mappings of [hil/04-premade-suites.md](../../../../hil/04-premade-suites.md).

### Facts used

- The dev-bench board plays the DUT's BLE counterpart; GPIO stimulus is future scope and needs a new `Action` variant upstream first: [embarch-dev-bench/spec.md](../../../../../embarch-dev-bench/spec.md), [embarch-dev-bench/open.md](../../../../../embarch-dev-bench/open.md).
- Where the DUT must act itself, a premade test calls a named hook, mapped to a shell command or an operator prompt, or left unmapped and skipped: [hil/04-premade-suites.md](../../../../hil/04-premade-suites.md).
- An instrument is reached only from a host study's `Instrument` step: [Core decision 104](../../../../../embarch-core/decisions/instruments.md).

## Open

1. **Whether Core can take one grant over many runs.** A bisect, a hunk bisect and self-started work all need runs nobody can list in advance, and a Test needs a go per run today. Until [permissions/01](../../../permissions/01-consequences.md#open) item 5 is settled, these picks run host studies with no prompt.
2. **Whether Core keeps and stamps a raw signal tap with no outpost manifest** ([drivers/pins](../../../drivers/pins/card.md), Open item 2). The edge stream, the reference reading and the current channel all rest on it; without it they fall back to SCPI queries.
3. **Whether the twin can be switched without a person's Make live each time**, by a pre-signed act or a Core change ([duts-per-box](#bench-boxroleduts-per-box)).
4. **The read-back and translator circuit is unverified**: whether one sense channel per driven line, beside an SN74LXC8T245-class translator, covers the open-drain reset and the inputs (inference throughout, [first-set](#bench-boxpinsfirst-set), [levels](#bench-boxpinslevels)).
5. **T480 facts from search summaries**: the WWAN slot's SSD type, a battery charge threshold under Linux, and whether its CPU has VT-d; to be read from the machine or Lenovo's page.
6. **Who writes runner kinds and recogniser rules, and in what closed language** ([plan-format](#bench-boxfirst-proofplan-format), [without-model](#bench-boxrolesortingwithout-model)).
7. **Who sorts for a box with no link to the model**, when the only link is a carried stick ([network-link](#bench-boxhardwarenetwork-link)).
8. **The adapter EEPROM's description format, and who signs it** ([enclosure](#bench-boxhardwareenclosure)).
9. **Several picks lean on boot-image leaves not yet carded**: `boot-image/snapshots/when`, `boot-image/snapshots/notice`, `boot-image/snapshots/workspace`, `boot-image/snapshots/build-cache` and `boot-image/snapshots/retention`.
