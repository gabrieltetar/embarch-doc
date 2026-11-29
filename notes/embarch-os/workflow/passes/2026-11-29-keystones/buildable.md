# passes/2026-11-29-keystones: the buildable brief

**Status:** draft, 2026-11-29.

The buildable advocate's case on the nine keystone questions in [questions.md](questions.md). For each question it argues for the design that gets a first box working soonest while keeping every owner decision in [01-interview.md](../../../01-interview.md), above all **the existing suite runs on it unchanged** (round 2). Buildability is rated on the scale in [card-template.md](../../card-template.md#the-rating-scales). **Every pick below is the buildable advocate's recommendation, not a decision.** Anything not read in a doc or a datasheet is marked inference. Times are inference throughout, for one engineer working on it alone.

**The thread through all nine picks.** A first box can be built almost entirely from things that exist today: a stock Linux distribution; the agent's container that `embarch-umbrella` decisions 62 to 64 already render for the HIL design; Core as a system service under its own account; the Test runs and host studies Core already runs with no model; Core's own hash-chained logs; `embarch-ui` as it is; and one small USB microcontroller for the pins. The new code sits in one place, **a box layer** of three small services: a task runner, a digest tool and a tunnel endpoint. Each pick says which innovative option it leaves open and what that option would cost.

## kernel/family

### Options

The source note's four options ([kernel/01-base-options.md](../../../kernel/01-base-options.md#the-options)) split in two at this leaf. A, C and D all keep the Linux kernel and differ only above it, as the note's own Bench box section says; they are argued again at `kernel/base`. B is the only option that changes the kernel.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A, C, D. The Linux kernel** | The note's three Linux options, taken together at this leaf | **5** | Core already ships `aarch64-unknown-linux-gnu` and `x86_64-unknown-linux-gnu` builds, and the vendor flashers the owner's DUT needs ship for Linux; nothing has to be ported |
| **B. A purpose-built kernel**, such as a Rust microkernel | Every layer is designed for the agent, starting with the kernel | **1** | The closed vendor flashers Core must delegate to for nRF54L parts exist only for Linux, macOS and Windows, so the owner's own DUT cannot be flashed on a new kernel unless a Linux compatibility layer, or Linux itself, runs underneath |
| **E. Linux on the box, plus a purpose-built core where timing pays** (new) | Linux for everything Core touches; a small microcontroller beside it runs its own real-time firmware for the pins and edge timestamps | **4** | A $5 board and its firmware are the new parts, in one place; this is the pin chip of `drivers/pins` option B |

E was in the note's Ideas ("a purpose-built kernel only where it pays") but not in its options table. It belongs there because it answers the innovative pull, a kernel built for one job, at the one place a small real-time kernel buys something Linux does not: pin timing.

### Pick

**A, C, D: the Linux kernel, for now rather than for good, with E as its timing core.** Every need in [kernel/02-what-the-box-needs.md](../../../kernel/02-what-the-box-needs.md) except K6 is met by a stock Linux kernel: USB CDC ACM and probe access (K1), udev names (K2), the GPIO character device with kernel edge timestamps (K3, K4), overlayfs and btrfs snapshots (K5), the vendor flashers and the Zephyr SDK (K7, K8), and outbound-only networking (K10). K6 is a design question that user namespaces answer, which `permissions/root` takes up. Choosing Linux "for now" closes nothing, as long as the agent never sees the kernel: if the agent's interfaces (its tools, its digest, its tasks and plans) are defined in the box layer above the kernel, a later kernel swap does not change them. The first box can be on the bench within days of the hardware arriving, instead of after a kernel port.

### What the innovative option costs

**B, a purpose-built kernel**, needs all of the following before it flashes one board:

- **A USB host stack** for the box's controller, with CDC ACM and the bulk endpoints debug probes use. On a Raspberry Pi 5 the USB ports sit behind the RP1 southbridge on PCIe, so PCIe and RP1 drivers come first (inference).
- **A port of Core**: Rust with tokio, `serialport` and probe-rs, all of which assume a host OS.
- **A way to run closed Linux binaries.** Core decision 36 refuses probe-rs for nRF54L parts and delegates to `nrfutil` or J-Link, and tools are detected, never bundled. Neither vendor ships a build for a new kernel, so B needs a Linux compatibility layer or a Linux VM. The VM puts Linux back underneath, which is option A with extra steps.
- **The toolchains** (K8): the Zephyr SDK ships Linux, macOS and Windows hosts only (inference from its release assets).

**Cost: years, not months** (the note's own inference, which this brief shares). It also breaks the round-2 rule, because Core would have to change to run.

### Depends on / unblocks

- **Depends on:** nothing.
- **Unblocks:** `permissions/root`, `processes/unit`, `drivers/pins` and `kernel/base`.

### Facts used

- Core's release workflow builds four targets, including `aarch64-unknown-linux-gnu` and `x86_64-unknown-linux-gnu`: `embarch-core/.github/workflows/release.yml` (embarch-core repo); `embarch-umbrella/decisions/install.md` ("Linux aarch64 for a future Pi Core").
- nRF54L parts refuse probe-rs and go to a vendor tool; tools are detected, never bundled: `embarch-core/decisions/flash-backend.md` decision 36.
- J-Link software ships for 64-bit ARM Linux: [SEGGER news](https://segger.com/news/seggers-complete-j-link-software-now-available-for-linux-on-arm).
- nRF Util lists Linux Debian 12 ARM64 as Tier 1, without SDK toolchain management in `sdk-manager`: [nRF Util revision history](https://docs.nordicsemi.com/r/bundle/nrfutil/page/guides/revision_history.html), and its supported-operating-systems page.
- GPIO v2 line events carry `timestamp_ns` from `CLOCK_MONOTONIC` by default, or from a hardware timestamping engine where one exists: [kernel GPIO chardev docs](https://docs.kernel.org/userspace-api/gpio/chardev.html).
- Overlayfs is in the kernel: [kernel overlayfs docs](https://docs.kernel.org/filesystems/overlayfs.html). Btrfs snapshots can be rolled back by mounting one in place of its subvolume: [btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html).
- The Zephyr SDK publishes `linux-aarch64` and `linux-x86_64` bundles: [sdk-ng releases](https://github.com/zephyrproject-rtos/sdk-ng/releases).
- A Rust microkernel's USB drivers are partly work in progress (HID and SCSI drivers listed, some marked incomplete): [redox-os/drivers](https://www.github.com/redox-os/drivers). Used only as a kernel feasibility fact.

## permissions/root

### Options

The source note's three resolutions ([12-idea-disposable-box.md](../../../12-idea-disposable-box.md#the-tension), numbered 1 to 3 there) are lettered A to C here, in the same order.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Root inside a sandbox on the box** | The agent is root in a container or VM. Core, the pipeline and the journal run outside it | **4** | Podman or KVM are stock parts; the new code is the box's service layout, in one place |
| **B. Root over the whole box, gates moved off it** | Core's trust root and the pipeline's keys sit on a separate chip the agent cannot reach | **2** | Core signs with a key file today, so it would have to sign through the chip, which changes the suite; and whether root on the host can be stopped from having the chip sign whatever root hands it is unproven |
| **C. Trust the agent with the gates** | The agent is root everywhere; every report is unattested | **5** | Nothing to build. But it gives up the HIL prevention goal the owner decided, so it can only be a stage, never the design |
| **D. The HIL agent container, reused, with root inside a user namespace** (new) | The container `embarch-umbrella` decisions 62 to 64 already render. Its agent becomes uid 0 inside a rootless user namespace, so it is root over the container and an unprivileged uid on the host. Core runs on the host from a signed release, under its own account. The firewall and the `exchange.git` door are applied outside the container | **4** | The design, its mount table and its threat scan exist as code. The new work is an aarch64 image (if the box is ARM), the root-inside change and a host-side firewall, all in `embarch-umbrella` |

The note missed D because it did not look at `embarch-umbrella` decisions 62 to 64. They render exactly this boundary for the workstation's HIL design, including its mounts, its hardening and its threat scan. Reusing them makes the box a second topology of one existing design, not a new design.

### Pick

**D.** The owner already decided, for HIL, that the agent runs in its own boundary, a dev container on every OS, with Core under its own account as the root of trust ([notes/hil/12-prevention.md](../../../../hil/12-prevention.md)). The box is the easiest topology that design has: there is no WSL interop to switch off, the agent needs no USB passed through, and Core is a plain Linux system service. Reading "the agent is root on the box" as **root over everything a rollback covers** keeps the owner's round-3 decision whole: inside its namespace the agent can install packages, change configs and break things, and rolling back means discarding the container's writable layer or restoring its volume snapshot. What stays outside the namespace is what [permissions/01-consequences.md](../../../permissions/01-consequences.md) already says must survive a rollback: Core's store, the evidence, the person's token and the pipeline's keys. The first box can even start under C, with an unattested Core, as the owner's own Core is today until the attested phase lands. Moving to D then changes no design, only how Core is installed.

### What the innovative option costs

**B, gates on a separate chip**, needs:

- **A secure part in the box**: an MCU or secure element holding Core's signing key and the pipeline's keys (inference: under $10 in parts).
- **A change to Core** so that it signs through the chip instead of with `signing-key` (Core decisions 110 and 129). That relaxes round 2.
- **A signing protocol the chip can enforce** without trusting the host. Root can send the chip any bytes, so the chip must know what it is signing. That means it measures the data itself (it becomes the instrument) or shows it to a person (it needs a display). This is the unproven part.
- **A proof** that root on the host cannot have the chip sign a forged record.

**Cost: about 2 to 3 months** (inference), most of it the Core change and the signing protocol, not the hardware.

### Depends on / unblocks

- **Depends on:** `kernel/family`, since D needs Linux user namespaces.
- **Unblocks:** `network/crosses` (where the tunnel endpoint and the tokens sit), `filesystem/memory` (what lives outside the rollback), `kernel/base` (what the base must hold), and `processes/unit` (the task runner sits outside the container).

### Facts used

- Decided for HIL: Core under its own OS account as the root of trust; the agent in a dev container on every OS, set up by `embarch init`; the person's token never mounted into it; the agent needs no hardware, so no USB passthrough: `notes/hil/12-prevention.md`.
- The container is rendered by pure functions and has never been started; its image is assumed `x86_64` only, and an `aarch64` host is open: `embarch-umbrella/decisions/agent-container.md` decisions 62 to 64.
- Today the agent half drops to uid 1000 with no capabilities after a root entrypoint applies the firewall. That is why D moves the firewall outside the container: `embarch-umbrella/decisions/agent-container.md` decision 63.
- Rootless Podman maps container root to the first uid of the user's subordinate range on the host: [Red Hat, rootless Podman user namespace modes](https://www.redhat.com/en/blog/rootless-podman-user-namespace-modes).
- `install --service` registers only a binary that `installed-release.json` lists, under Core's own account; `run --service` keeps its key, logs and identity store in a `store/` it never creates: `embarch-core/spec.md` §3, decisions 129 and 157.
- The native Linux service path "ships as code and is not service-validated": `embarch-token.md` §5.

## processes/unit

### Options

The note's three options ([processes/01-unit-of-work.md](../../../processes/01-unit-of-work.md#the-three-options)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Tasks over sessions**, with tokens, context and bench time scheduled | The OS tracks a task to its result and schedules what its sessions spend | **2** | Task records are easy. Scheduling context is unproven: Claude Code does not hand its context to an outside scheduler (inference), so it needs an OS-native agent loop |
| **B. Agent sessions** | The session is the process, started with limits and killed | **4** | A systemd unit around a headless `claude` with time and memory limits; but work that outlives a session has no home on the box |
| **C. Classic processes** | Programs stay the unit; the agent is one of them | **5** | Nothing new. The OS cannot say what the agent is doing, and an outage loses its work |
| **D. Task files, with plans run by Core and budgets reported** (new) | A task is a file (goal, commit, plan, budget, definition of done) that a small task runner on the box queues and tracks. Its plan steps are the suite's own Test runs and host studies, which Core already runs without the model. Each reasoning step is a fresh headless session. Spending is recorded per task, not scheduled | **4** | New code in one place, the task runner. Core, its lease and its Test runs are unchanged |

The note missed D because it ties "tasks" to "tokens scheduled like CPU". The two separate cleanly. A task record that outlives a session is cheap, and it is all that "plans run, reasoning waits" needs. The scheduler is the expensive half, and it can be added in front of D later.

### Pick

**D.** Round 5 decided that planned work keeps running while reasoning waits, so the unit has to outlive a session and a network outage. A task file with a state (`queued`, `building`, `waiting-for-go`, `running`, `waiting-for-model`, `done`) does that, and the suite already has both halves:

- **Core runs the plans.** A Test run is prepared from `run.json`, started by one person's go that covers the whole run, executed by Core with no model call, and resumable after a Core restart.
- **The fleet runs work the same way.** It keeps short-lived workers on task files and lands their results.

The runner records what each session spent from the runtime's own report (inference: Claude Code's non-interactive output carries usage per run). That keeps A open: the task file already holds a budget field, and a scheduler can enforce it later. Killing a task releases the lease and cancels its run through routes Core already has.

### What the innovative option costs

**A, full scheduling of tokens, context and bench time**, needs:

- **A queue in front of Core's lease**: inference, 1 to 2 weeks.
- **Token metering on the model link**: a proxy between the runtime and the provider, or trust in the runtime's report. Inference: 1 to 2 weeks for a proxy, plus the question of whose credential it holds ([network/04-model-link.md](../../../network/04-model-link.md)).
- **Context scheduling.** The OS has to decide what each turn holds, which means an OS-native agent loop ([apps/03-agent-runtime.md](../../../apps/03-agent-runtime.md)): a second agent runtime to write and maintain beside Claude Code. Inference: months, and the note itself doubts that context behaves like memory pages.

### Depends on / unblocks

- **Depends on:** `kernel/family` (systemd units) and `permissions/root` (the runner sits outside the agent's container).
- **Unblocks:** `shell/view` (task state is half the digest), `filesystem/memory` (the task log), `network/crosses` (the hand-off route) and `ui/surface` (the task page).

### Facts used

- `POST /test-runs` prepares a run; the go is the person's token only, one per run; Core's executor runs it; `resume` re-prepares the tests an interrupted run left with no verdict: `embarch-core/interfaces/test-runs.md`.
- The lease runs 1 to 14,400 s and is released after 30 minutes with no hardware call; every other session's hardware call is refused, naming the holder: `embarch-core/interfaces/hardware.md`, `embarch-api/interfaces/tools-lease.md`.
- The fleet runs short-lived workers on task files: `notes/embarch-os/processes/01-unit-of-work.md`, citing `embarch-fleet/spec.md`.
- `embarch-chat` drives `claude` over Claude Code's stream-json wire: `embarch-chat/spec.md`.
- A plan is a Study or Test file executed by versioned code, with the agent outside the evidence chain: `notes/embarch-os/processes/02-plans-and-reasoning.md`, citing `notes/hil/09-trust-model.md`.

## shell/view

### Options

The note's three options ([shell/01-agent-view.md](../../../shell/01-agent-view.md#the-three-options)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. One self-describing state with a change feed** | A live model of hardware, tasks, files and budgets, queried by path or followed as a feed | **3** | A new schema and a service that keeps it live across Core, the task runner and the budgets. Core has no push route for its status, so the hardware half must poll or Core must change |
| **B. Everything is a file** | State as small text files under `/state/` | **3** | Read-only files written by a daemon that polls Core take about a week. The note's writes (`echo reset > ...`) need every write classified as free or a consequence, which is the hard part |
| **C. Tools only** | MCP tools, as `embarch-api` serves today | **5** | It exists: `status`, `lease_show`, `list_signals` and the rest. It has no "what changed" read |
| **D. Tools, plus one digest tool over the logs that already exist** (new) | One extra tool, `box_digest(since)`, served by the box layer beside `embarch-api`. It composes Core's `GET /status`, the tail of Core's call log and run log after a cursor, the task runner's state files and the last flashed images into one bounded answer. The answer carries its own "as of" time and the next cursor | **4** | New code in one place; Core and `embarch-api` unchanged |

The note missed D because it assumes a change feed needs a new state model, which is option A. But every fact the feed would carry is already appended, in order, to a record that has a sequence number: Core's call log (every lease-gated call, refused ones too), its run log, `flashed-images.jsonl` and the task files. A cursor over those records gives "what changed since my last turn" with no second source of truth to drift.

### Pick

**D.** The box agent starts most turns after something ran without it, so "what changed since my last turn" is its most valuable read (the note's own inference). D gives that read in one call, from records Core already writes for its own reasons, so the digest cannot disagree with Core about the bench. It is an MCP tool, which the agent already knows how to call, so no session pays prompt tokens to learn a protocol. The digest's rules are fixed and use no model, so they work offline, as [shell/02-context-shaping.md](../../../shell/02-context-shaping.md) recommends. **It keeps A open**: the digest's output schema is a first draft of A's state model. If the owner later wants A, the schema is promoted, and whether a feed beats the digest can be measured on real sessions first.

### What the innovative option costs

**A, one self-describing state with a feed**, needs:

- **A schema** for hardware, tasks, workspace, budgets and the bench, versioned as the suite changes underneath it.
- **A service that keeps the schema live.** For the hardware half that means polling `GET /status`, which re-enumerates probes on every call, or adding a change-event route to Core, which changes the suite.
- **A way to teach the protocol** to every session, at a per-session prompt cost nobody has measured.
- **Rules for staleness** when the polled state lags the bench.

**Cost: about 3 to 6 weeks** for a first schema, service and feed (inference), plus the unmeasured prompt cost.

### Depends on / unblocks

- **Depends on:** `processes/unit`, which defines what a task's state is.
- **Unblocks:** `kernel/base` (the view lives in the box layer, not the base), `network/crosses` (the tunnel can carry the digest to the workstation's agent), `ui/surface` (the person's task page shows the same digest) and `filesystem/memory` (the cursors are the agent's place in the journal).

### Facts used

- `GET /status` returns probes (re-enumerated on every call, so a UI can poll), the lease, `last_images`, `mode`, `keyid` and `study_in_flight`: `embarch-core/interfaces/hardware.md`.
- Every call to a lease-gated route, a refused one included, is chained into `call-log.jsonl`; there is a hash-chained run log as well: `embarch-core/spec.md` §2 (decisions 111, 116 and 122); `/call-log` and `/run-log` routes: `embarch-core/interfaces.md`.
- `flashed-images.jsonl` holds one line per successful flash or bootload, with `call_log_seq`: `embarch-core/interfaces/hardware.md`.
- Whatever view the OS adds sits beside Core's and `embarch-api`'s surfaces, not in place of them: `notes/embarch-os/shell/01-agent-view.md` (Decided, from round 2).

## filesystem/memory

### Options

The note's options ([filesystem/02-memory.md](../../../filesystem/02-memory.md#the-options)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. A bench journal** | An append-only record, written by the OS, of every build, flash, test and failure; memory and evidence in one | **3** | A new signed store. Either Core writes into it, which changes the suite, or a collector re-signs Core's entries, which makes two records of one truth. Views on top |
| **B. Agent memory files** | Notes the agent curates, as Claude Code does today | **5** | Works today; only the folder's placement outside the rollback is new |
| **C. Both, linked** | Journal facts, memory lessons, each lesson citing its entries, stale ones flagged | **3** | A's cost, plus a citation check and staleness rules |
| **D. Core's logs as the journal, a small task log beside them, memory files that cite both** (new) | The fact half is the records Core already keeps: run log, call log, `flashed-images.jsonl`. The task runner adds one append-only file for what Core never sees (builds, sessions, rollbacks). Lessons are ordinary memory files, each naming the entry it rests on by run id or call-log `seq` | **4** | Core unchanged; new code in one place (the task log and a citation convention); memory files as they are |

The note missed D because it designs the journal as a new OS record. Core already writes most of what that record would hold, hash-chained, and on an attested install in a store only Core may write. Core writes nothing about builds, sessions or rollbacks, and the task runner from `processes/unit` already holds those events.

### Pick

**D.** It keeps the split the note values, facts the agent cannot rewrite and lessons the agent draws, and the fact half is built and running today. A lesson that cites a Core entry can be checked by a later session with one read of `GET /run-log` or `GET /call-log`, so a stale belief is caught without the model re-deriving it from raw entries. Memory survives a rollback because its folder is a volume outside the container's writable layer, one mount in the container from `permissions/root`. A staleness rule that needs no model goes in from day one: a lesson expires unless a newer entry re-confirms it. **It keeps A open**: if the owner wants one signed journal later, D has already fixed the entries it must hold and the ids lessons cite.

### What the innovative option costs

**A, one OS-written signed journal that is memory and evidence at once**, needs:

- **A new append-only store with signing.** It can share the HIL record format (Ed25519, DSSE) ([notes/hil/12-prevention.md](../../../../hil/12-prevention.md)).
- **Writers in Core**, which is a suite change, or a collector that copies and re-signs Core's entries, so that two signatures vouch for one event.
- **Views and queries** over the store.
- **Retention rules** for serial and trace logs.
- **A storage choice** that survives the write load (the note's SD-card concern).

**Cost: about 4 to 8 weeks** (inference), plus the round-2 exception if Core writes the journal.

### Depends on / unblocks

- **Depends on:** `processes/unit` (the task log is the runner's) and `permissions/root` (memory and the task log sit outside the agent's rollback; on an attested install Core's logs sit outside its reach).
- **Unblocks:** `shell/view` (the digest reads the same cursors), `network/crosses` (what evidence a result carries back) and `kernel/base` (what the base keeps outside every rollback).

### Facts used

- Core keeps a hash-chained run log, with its head in the protected store, and a call log of every hardware call made to it; retention may delete captures, never an entry: `notes/hil/12-prevention.md` (what Core guarantees, items 2 and 3); `embarch-core/spec.md` §2.
- On a `--service` Core, the key, both logs and the identity store live in `store/`: `embarch-core/spec.md` §3, decision 129.
- Each flash is a line in `flashed-images.jsonl`, carrying the token scope and the call-log `seq`: `embarch-core/interfaces/hardware.md`.
- `embarch-api` sends Core the commit, dirty state and `west` version as claims; Core does not observe builds: `notes/embarch-os/apps/02-builds.md`, citing `embarch-api/spec.md`.

## network/crosses

### Options

The note's options ([network/03-what-crosses.md](../../../network/03-what-crosses.md#the-three-options)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Intents and evidence** | Typed requests, approvals, artifacts and signed results; no remote shell | **3** | A request vocabulary, a per-actor signer and a verifier in front of Core, and clients for the agent and the person on the workstation: new code across several parts |
| **B. A shell plus a tunnel** | SSH for the engineer, a tunnel for Core's HTTP | **5** | Stock OpenSSH. But a shell is everything, so the consequence model cannot see what a command does |
| **C. The suite's HTTP alone** | An encrypted tunnel for Core's API and nothing else | **5** | Stock WireGuard or an SSH port-forward; the workstation's `embarch-api` and `embarch-ui` point at the box with explicit config. The box agent's tasks have no channel |
| **D. The suite's HTTP plus the task runner's route** (new) | One encrypted tunnel, two services behind it on the box's loopback: Core's API, unchanged, and the task runner's small HTTP route (submit a task file, read its state, fetch its results and digest). No shell | **4** | Stock tunnel; the one new service is the task runner from `processes/unit` |

D is the note's "C first, A later" combination, with the one route A needs most on day one. The note's case against C is that the box agent's tasks "have nowhere to go". But once `processes/unit` gives the box a task runner, that runner is one more HTTP service, and a task file is already an intent. Tunnelling it beside Core costs one port and no new protocol.

### Pick

**D.** It can run in the first week on stock parts:

- **WireGuard** encrypts the hop, so the cleartext token stops being a LAN problem.
- **Core keeps its loopback bind, its lease, its two token scopes and its routes.**
- **The workstation's `embarch-api` and `embarch-ui` reach the box's Core through explicit config**, the case `embarch-token.md` §2 already says a LAN box needs.

The decided agent-to-agent hand-off gets its channel: the workstation's agent submits a task file, and the box agent reports back through the same route. The consequence gates stay where the suite already puts them. Hardware goes through Core's lease and scopes. Push, send and publish go through the agent container's egress firewall and its `exchange.git` door. Neither agent gets a shell. **It keeps A open**: every task type added to the runner is one intent, so the typed vocabulary grows by use rather than being designed up front, and per-actor signing can be added at the runner later without touching Core.

### What the innovative option costs

**A, intents and evidence as a designed protocol**, needs:

- **The request vocabulary.** The note asks whether it is Core's routes renamed or new.
- **Per-actor keys from pairing** ([network/02-pairing.md](../../../network/02-pairing.md)), and a verifier in front of Core that maps each signed sender to Core's agent or person token ([permissions/02-identity.md](../../../permissions/02-identity.md)).
- **Clients on the workstation**: an MCP server for the engineer's agent and a surface for the person.
- **Approvals routed back** over the same protocol.
- **Schema versioning** across the two machines.

**Cost: about 6 to 10 weeks** for the LAN half (inference); the internet relay comes after.

### Depends on / unblocks

- **Depends on:** `permissions/root` (the tunnel endpoint and the person's token sit outside the agent's container) and `processes/unit` (the task route is the runner's).
- **Unblocks:** `ui/surface`, plus, outside the nine, `workstation/02-handing-work-to-the-box.md` and `permissions/03-approvals.md`.

### Facts used

- Core's default bind is `127.0.0.1`: `embarch-core/spec.md` §2.
- The token crosses in cleartext, with no TLS anywhere in the path: `embarch-token.md` §3.
- A Core on a real LAN box has no local token file, so a client needs explicit config: `embarch-token.md` §2.
- `embarch-api` takes `[core] base_url` and a token by inline value or environment variable: `embarch-api/interfaces/config.md`; `embarch-token.md` §2.
- Before sending a token, the client has Core sign a fixed-frame challenge, `POST /auth/challenge`, so it knows which Core answers. Inference: this works the same through a tunnel: `embarch-token.md` §2, `embarch-core/spec.md` §2.
- WireGuard has been in the mainline Linux kernel since 5.6: [Phoronix](https://www.phoronix.com/news/Net-Next-For-Linux-5.6), [WireGuard list announcement](https://lists.zx2c4.com/pipermail/wireguard/2019-December/004704.html).
- "No cloud model between the owner and real hardware without the owner's identity on the request": `embarch-remote-surfaces.md`, as carried in `notes/embarch-os/network/01-remote-pipeline.md`.

## ui/surface

### Options

The note's three candidates ([ui/01-human-surface.md](../../../ui/01-human-surface.md#bench-box-three-candidates)) are lettered A to C here, in the note's order.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Browser, chat-first** | The box serves its own web surface: chat with the box's agent, the task list, a live bench view, approvals | **3** | A chat backend to a headless agent, session handling, a task list and phone layout. New code in `embarch-ui` or a new surface, plus the box layer |
| **B. Remote dev host** | VS Code or a terminal on the box over SSH | **4** | Stock tools. But it needs a shell through the pipeline (`network/crosses` option B), and it pulls against "the box does not host development" (round 4) |
| **C. Controls on the box** | Lights, a display and a button | **4** | Lights and a button can ride the pin chip from `drivers/pins`. It cannot show a capture or a report, so it is a complement only |
| **D. `embarch-ui` as it is, through the tunnel, plus a read-only task page** (new) | The person's surface is today's `embarch-ui`, pointed at the box's Core through the tunnel from `network/crosses`, with its Confirm tab for the person's acts. The task runner serves one read-only page: tasks, their state, what each waits for, results with their commit. The person talks to the box's agent through their own agent in `embarch-chat`, which hands the box tasks | **4** | `embarch-ui` unchanged; the one new page is the task runner's, in the box layer |

The note missed D because it puts chat with the box's agent into the first surface. But the decided flow is agent to agent (round 4), and the person already has a chat with their own agent in `embarch-chat`. A second chat surface can wait until the first box shows what the person actually asks it.

### Pick

**D.** `embarch-ui` already covers most of the note's "what any surface must show":

- **The bench**: its Topology tab.
- **The latest results**: its Live Study tab.
- **The person's acts, rendered by Core**: its Confirm tab draws Core's confirmation card and Core's go card and posts them with the person's token and the card's nonce. On a box with no screen, the go for a Test run is the approval that matters most, and it is already built.

The one gap, tasks and what each is waiting for, is the task runner's read-only page. That page is new code in one place, and the person's token never touches it. Reached over the tunnel, nothing in `embarch-ui` changes. Whether `embarch-ui` runs on the workstation against the box's Core, or on the box behind the tunnel, is left open below. **It keeps A open**: a chat with the box's agent can become a later tab once the task route exists, and C's lights and button come with the pin chip.

### What the innovative option costs

**A, a chat-first browser surface served by the box**, needs:

- **A chat backend** that holds a conversation with the box's headless agent, over the stream-json wire `embarch-chat` already uses, and persists it across tasks.
- **The task list and approvals in the same page**, with the person's identity on every message, because of the rule that no cloud model is put between the owner and real hardware without the owner's identity on the request.
- **A phone layout.**
- **Serving it through the pipeline.**

**Cost: about 4 to 8 weeks** (inference), most of it the chat backend and the identity on each message.

### Depends on / unblocks

- **Depends on:** `network/crosses` (what reaches the box) and `processes/unit` (what a task's state is).
- **Unblocks:** outside the nine, `ui/02-box-face.md` (what the face must add) and `permissions/03-approvals.md` (the first approval shape is Core's go card).

### Facts used

- `embarch-ui` is one Rust binary, a systemd user service, linking `embarch-core-client`; it is the person's client of Core and does not start without the person's token: `embarch-ui/spec.md`; `embarch-token.md` §2.
- The Confirm tab draws Core's confirmation card and go card as text and posts them with the person's token and the card's nonce. Not yet measured in a browser: `embarch-ui/decisions/confirm-tab.md` decisions 110 and 111.
- The go starts a whole Test run, the person's token only: `embarch-core/interfaces/test-runs.md`.
- `embarch-chat` runs one `claude` per chat over Claude Code's stream-json wire: `embarch-chat/spec.md`.

## drivers/pins

### Options

The note's four options ([drivers/02-box-pins.md](../../../drivers/02-box-pins.md#the-options)) keep their letters.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The pins pose as an instrument** | A program on the box speaks SCPI on a serial line and drives the box's own GPIO | **2** | Core finds an instrument by `UsbPortId = {vid, pid, serial?, interface?}`, a USB identity, so a plain pseudo-terminal or UART cannot be declared. Inference: a Linux USB gadget on the kernel's `dummy_hcd` loopback could give the shim a USB identity on the same box. That path is unproven, and `dummy_hcd` is a test driver |
| **B. A small chip on the box's USB** | A microcontroller inside the box's case enumerates as a USB serial instrument and drives the DUT's lines | **4** | A $5 board exists; the new code is its firmware, in one place; Core unchanged |
| **C. Core gains a pin backend** | Host GPIO inside Core, under the lease, the lock and the record | **3** | New code in Core, `embarch-topology` (a pin declaration), `embarch-api` (tools) and `embarch-ui` (the Topology tab), and a relaxed round 2 |
| **D. The OS drives the pins itself** | `libgpiod` from the box layer, outside Core | **5** | Stock tools. But it sits outside the lease and the record, which the note recommends against, and this brief agrees |

The note's options are complete. B is taken here with a named part, a Raspberry Pi Pico 2, with firmware written in Zephyr and built and flashed through EmbArch itself.

### Pick

**B, on a Raspberry Pi Pico 2 running a Zephyr SCPI firmware.** It is the only option that keeps Core unchanged and keeps every pin act inside Core's lease, its call log and its signed record today. Core's instrument path already does the rest:

- **Declaration.** An instrument is declared by USB identity.
- **The command path.** A host study's `Instrument` step sends one SCPI line and reads one reply, with acknowledgements, so a reset is a plan step.
- **A safe state at boot.** Instruments carry `safe_off` lines, and a Core start switches off every output the bench declares, which gives K3 a home.
- **Identity.** The smoke check's `*IDN?` reply ties the chip to its declaration.

The RP2350's PIO blocks can timestamp edges in hardware, so K4's precision moves off Linux's scheduler (inference: to be measured). The chip also puts the DUT's lines behind a separate board, which is the electrical isolation [bench-box/03-instrument-pins.md](../../../bench-box/03-instrument-pins.md) asks for. Because the pins ride USB, the choice between an ARM board and an x86 mini PC in [bench-box/02-hardware.md](../../../bench-box/02-hardware.md) is no longer forced by the pin header.

### What the innovative option costs

**C, Core gains a host-pin backend**, needs:

- **A GPIO backend in Core** on the Linux GPIO character device, feature-gated, since a Windows Core has no host pins.
- **A pin declaration type** in `embarch-topology` (named lines, direction, safe state).
- **A way to use pins in a study**: a new step in `embarch-study-designer`, the shared `no_std` crate that Core, the bench firmware and the API all compile, or new routes on Core.
- **`embarch-api` tools and `embarch-ui` Topology entries** for the pins.
- **The owner relaxing round 2** for this one piece.

Timing stays a Linux edge timestamp taken in the kernel's interrupt path, with no stated latency bound. **Cost: about 3 to 5 weeks across four repos** (inference), plus the protection board that every option needs. B costs one $5 board, a level-shifting and protection board (inference: a few dollars in parts, to be priced) and about 1 to 2 weeks of firmware (inference).

### Depends on / unblocks

- **Depends on:** nothing among the nine. B works on any kernel with USB CDC ACM, so it takes K3 and K4 off `kernel/family`'s scorecard.
- **Unblocks:** outside the nine, the pin set in `bench-box/03-instrument-pins.md`, the face's lights and button in `ui/02-box-face.md` (the same chip can carry them), and the unforgeable button in `permissions/03-approvals.md`, which needs a press read by a separate small chip.

### Facts used

- `UsbPortId = {vid, pid, serial?, interface?}`; an instrument is `{name, protocol: "scpi", port: UsbPortId, baud, ...}`: `embarch-core/interfaces/hardware.md`, `embarch-core/interfaces/instruments.md`, `embarch-topology/decisions/instruments.md` (decision 49).
- `POST /instruments/{name}/exchange` refuses every caller with `409`; an instrument is reached only through a host study's `Instrument` step; writers are the person's on a `--service` Core: `embarch-core/interfaces/instruments.md`; `embarch-core/decisions/instruments.md` decision 104.
- `safe_off` lines are declared per instrument; `instruments.md` says "stored, not yet sent", while the start order says a start switches off every output the bench declares: `embarch-core/interfaces/instruments.md`; `embarch-core/spec/deployment.md` (decision 156). Which is current is to check.
- Signals with a `direct` route are found by `port_serial`, so the box's own UART cannot be a signal without a USB bridge either: `embarch-core/interfaces/topology.md`.
- The dev-bench firmware has no GPIO stimulus, and adding it needs a new `Action` variant first: `embarch-dev-bench/open.md`.
- Raspberry Pi Pico 2: from $5, RP2350 with 26 usable GPIO on the board, 3 PIO blocks with 12 state machines, USB 1.1 device: [raspberrypi.com Pico 2](https://raspberrypi.com/products/raspberry-pi-pico-2/), [Tom's Hardware, RP2350](https://www.tomshardware.com/raspberry-pi/raspberry-pi-pico/whats-inside-the-raspberry-pi-pico-2s-rp2350).
- Linux GPIO edge events are timestamped from `CLOCK_MONOTONIC` by default, as a "best estimate of time of event occurrence": [kernel GPIO chardev docs](https://docs.kernel.org/userspace-api/gpio/chardev.html).

## kernel/base

### Options

From [kernel/01-base-options.md](../../../kernel/01-base-options.md#the-options), minus B, which `kernel/family` settles. The note's letters are kept.

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Linux kernel, new userland** | Replace init, the shell, the filesystem layout, permissions and the human surface | **2** | Core installs as a system service and `embarch-ui` as a systemd user service whose launcher drives `systemctl --user`. A new init breaks both unless it emulates systemd, and the rest of the new userland is unproven |
| **C. A stock distribution plus an agent layer** | An existing distribution, unchanged, with EmbArchOS as services on top | **5** | Debian 12 (or Raspberry Pi OS, inference: Debian-based) with the suite installed as built |
| **D. Linux kernel, an immutable image and the agent layer** | A read-only system image built for the box, with the agent layer on top | **3** | Stock tools exist for images and two-slot updates (inference), but it is a new image pipeline, update path and rollback for one board, across the image build, the umbrella's install and the box layer |
| **E. A stock distribution as the host, where only the agent's container is disposable** (new) | Option C's base, changed only by the person. The agent never sees it: it lives in the container from `permissions/root`, and rollback is the container's (discard its writable layer, or restore a btrfs snapshot of its volume). The box layer (task runner, digest, tunnel endpoint) and Core are systemd units on the host | **4** | Stock distribution, stock Podman; the new code is the box layer, in one place |

The note missed E because it treats the disposable part as the whole box's userland. Once `permissions/root` puts the agent in a container, rollback belongs to the container, and an immutable host image buys only safer updates of the base. That can wait for the first update that goes wrong.

### Pick

**E.** It meets K1 to K10 with stock parts:

- **K1 and K2**: udev and USB CDC ACM.
- **K3 and K4**: the pin chip.
- **K5**: container rollback, and btrfs if the volume needs snapshots.
- **K6**: the container.
- **K7 and K8**: vendor tools and the Zephyr SDK on Debian.
- **K9**: measured on the first box.
- **K10**: outbound only, plus WireGuard.

It also answers the note's charge against C, that "the agent still meets a desktop OS's shell and files", because the agent meets only its container and its tools. The suite is installed exactly as on any Linux host, which also makes the box the first real run of Core's not-yet-validated native Linux service path. **It keeps D open**: once the layers above settle, the same host content can be frozen into an image, with no change to what the agent sees.

### What the innovative option costs

**A, a new userland on Linux**, needs:

- **A new init** that still starts Core as a system service under its own account, with the elevated install Core's `install` performs (`pkexec` or `sudo` on Linux).
- **Systemd user services**, or an emulation of them, for `embarch-ui` and its launcher.
- **A new shell, filesystem layout, permission model and human surface**, each designed and then debugged on a headless box.

Every place where today's suite assumes a standard Linux host becomes a round-2 exception or an emulation layer. **Cost: many months** (inference).

### Depends on / unblocks

- **Depends on:** `kernel/family`, `permissions/root` and `shell/view`, as `questions.md` guessed. E depends on `shell/view` only weakly, since the view lives in the box layer.
- **Unblocks:** outside the nine, `boot-image/01-image.md`, `02-snapshots.md` and `03-updates.md`, and the first proof in `bench-box/04-minimum-box.md`.

### Facts used

- `embarch-ui` is a systemd user service started through `systemctl --user` by its launcher: `embarch-ui/spec.md`.
- Core's `install` self-elevates with `pkexec`, then `sudo`, on Linux, and registers only a released binary: `embarch-core/spec/deployment.md`; `embarch-core/spec.md` §3.
- The Linux service path is not service-validated: `embarch-token.md` §5.
- nRF Util: Debian 12 ARM64 is Tier 1, without `sdk-manager` toolchain management: [nRF Util revision history](https://docs.nordicsemi.com/r/bundle/nrfutil/page/guides/revision_history.html). Users report gaps on ARM64 by chip family and by J-Link driver mode: [Nordic DevZone thread](https://devzone.nordicsemi.com/f/nordic-q-a/123167/nrfutil-arm64-does-not-work-with-nrf52-series).
- The agent container's image is assumed `x86_64` only; `aarch64` is open: `embarch-umbrella/decisions/agent-container.md` decision 64.
- Raspberry Pi 5, 16 GB: 2 USB 3.0 and 2 USB 2.0 ports, a 40-pin header, one PCIe 2.0 x1 lane that NVMe needs a HAT for; $120 list price at launch in January 2025, with retailers now listing up to $305: [Tom's Hardware review](https://tomshardware.com/raspberry-pi/raspberry-pi-5-16gb-review), [CNX Software](https://cnx-software.com/2025/01/09/raspberry-pi-5-16gb-ram).
- N100-class mini PCs with 16 GB and a 512 GB SSD list at about $150 to $230, with four USB ports on several models: [Neowin](https://www.neowin.net/amp/this-intel-mini-pc-with-16-gb-ddr4-ram-and-512-gb-nvme-ssd-is-just-over-150/), [Best Buy listing](https://www.bestbuy.com/product/minisforum-un100l-mini-desktop-intel-n100-16gb-memory-512gb-ssd-silver/CGCLRV38XK).
- Snapshotting a whole root filesystem rolls back data that should not be reverted, which argues for snapshotting only the agent's volume: [btrfs-subvolume man page](https://manpages.debian.org/testing/btrfs-progs/btrfs-subvolume.8.en.html).

## Open

1. **What "root on the box" covers.** `permissions/root` D reads the owner's round-3 answer as root over everything a rollback covers, inside a user namespace. Only the owner can say whether that is the answer or a narrowing of it.
2. **ARM or x86 for the first box.** With the pins on a USB chip, the deciding facts are the vendor tools and the agent image. nRF Util's Linux ARM64 support is Tier 1 on Debian 12, but users report gaps by chip family and J-Link driver mode, and the umbrella's agent image is `x86_64` only today. These point to an x86 mini PC for the first box (inference). Nobody has flashed the owner's nRF54L15 from either host.
3. **How the person's go covers an unattended night.** A Test run takes one go, the person's token only, for the whole run. Whether one task maps to one run, or a task needs a grant covering several runs, is for `permissions/01-consequences.md` item 5.
4. **Where `embarch-ui` runs**: on the workstation against the box's Core, which keeps the person's token off the box except in Core's own file, or on the box behind the tunnel. Whether `embarch-ui` reads a remote Core address from the client crate's config was not checked.
5. **Whether `safe_off` is sent today.** The instruments route table says "stored, not yet sent", while Core's start order says a start switches off every declared output. The pin chip's safe state at boot rests on which is current.
6. **Whether the firewall can sit outside a rootless container** so that root inside cannot change it. That is the one new mechanism in `permissions/root` D, and it is unmeasured.
7. **Whether Claude Code's non-interactive output reports per-run usage** in a form the task runner can record. `processes/unit` D assumes it; nobody has checked.
