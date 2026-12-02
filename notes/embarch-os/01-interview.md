# EmbArchOS: the interview

**Status:** draft, 2026-12-01.

The owner's answers from the first interview, 2026-11-29, in the order they were given. **Every answer here is the owner's.** A recommendation the owner did not take is recorded beside the answer, because the folder that holds it may want it back. Where an answer was "keep open", the folder that owns the question lists it under Open.

## Round 1: method, scope, layout, model

| Question | Answer | Recommended, not taken |
|---|---|---|
| How to research | **Derive the parts from what an LLM agent needs, then cross-check against a classic OS's parts.** No prior-art survey: "LLMs are a new area", so prior art is neither researched nor trusted | — |
| What "OS" means | **An LLM-native OS**: the agent is the main user; processes, files, permissions and the human surface are redesigned around an agent's context window and tool calls | — |
| Physical layout | **One small box** (refined in round 4 into two roles) | A bench-distributed layout, nodes at each instrument |
| Where the model runs | **Cloud only**: the OS is the hands and the memory; reasoning is a remote model | Hybrid: a small local model for watching and safety |

## Round 2: base, suite, unit of work, builds

| Question | Answer | Recommended, not taken |
|---|---|---|
| What it boots on | **Open** → [kernel/](kernel/README.md) | Linux kernel, new userland |
| The existing suite | **Runs on it unchanged.** EmbArchOS is a better host; the suite installs like any other software and keeps its own boundaries | The suite becomes the OS's own services |
| The unit of work | **Open** → [processes/](processes/README.md) | Tasks over sessions: tokens, context and bench time scheduled like CPU and memory |
| Where builds run | **On the box** (confirmed in round 4) | — |

## Round 3: human view, agent view, trust, audience

| Question | Answer | Recommended, not taken |
|---|---|---|
| How the engineer reaches a headless box | **Answered with a fork, not a pick** (below) → [ui/](ui/README.md), [network/](network/README.md) | A browser surface, chat-first |
| How the agent sees the OS's state | **Open** → [shell/](shell/README.md) | One self-describing state with a change feed |
| What the agent may do unasked | **Disposable box**: the agent is root on the box, the OS can roll the box back to a snapshot, and only acts with real consequences ask first — touching hardware, pushing, sending, publishing. **Permissions follow consequences, not files** | — |
| Who it is for | **The owner's own bench first**, inside EmbArch's boundary of one engineer, one Core, one machine | — |

**The fork, in the owner's words (paraphrased):** EmbArch hardware could be **(1) a simple box that runs tests and does not host the firmware engineer's development**, or **(2) a normal computer**. If it is the simple box, it needs remote control, and **EmbArchOS could own a safe remote pipeline for that: on the LAN first, over the internet after.**

## Round 4: the fork

| Question | Answer | Recommended, not taken |
|---|---|---|
| Which hardware | **Both roles of one OS, the bench box first.** The bench box runs tests and owns the probes; the workstation is the normal computer the engineer develops on; the remote pipeline joins them | — |
| An agent on the box | **Yes: the box has its own agent**, reasoning on the cloud model. It takes tasks, runs tests, sorts failures, reports; the engineer's agent hands it work agent-to-agent | — |
| What the pipeline carries | **Open**, "later on we'll have a better idea" → [network/03-what-crosses.md](network/03-what-crosses.md) | Intents and evidence, no remote shell |
| Builds, given a box that does not host development | **The box builds from a commit**, so every test result traces back to source; this sizes the box at 8–16 GB of RAM | — |

## Round 5: the box on its own

| Question | Answer | Recommended, not taken |
|---|---|---|
| The internet drops | **Plans run, reasoning waits.** Planned tests need no model and keep running; results queue; the agent resumes when the network returns | — |
| What the box agent remembers | **Open** → [filesystem/02-memory.md](filesystem/02-memory.md) | A bench journal |
| The box as an instrument | **Yes: the box's own pins are wired to the DUT**, driving reset and boot lines and reading its signals, so a simple bench needs no extra boards | — |

## The folder architecture

Three architectures were offered: by agent need (recommended), by classic OS layer, by role. **The owner picked classic layer and role together**, then the combination recommended for them: **the layer folders hold the software, designed once because it is one OS; the role folders hold the machines.** Each layer note covers the bench box first and the workstation after. The pipeline lives in [network/](network/README.md).

## Round 6: the process from here

Asked after the first notes were written, 2026-11-29.

| Question | Answer | Recommended, not taken |
|---|---|---|
| What replaces the simple interview | **Two lanes plus debate.** A research lane explores the folders, splits them into subfolders and writes decision cards; before a card reaches the owner, two agents argue it, one for the most innovative design and one for the most buildable. A decision lane asks the owner the cards in dependency order, up to four per round. **The owner wants many subfolders, and every aspect explored and decided** | Two lanes, cards without the debate |
| What runs the research lane | **A saved workflow script**, kept in this folder's `workflow/` and run by path | — |
| Where the notes live | **`notes/embarch-os/`**, renamed from `notes/embarchos/` | — |
| Web lookups | **Facts yes, prior art no.** Hardware and tool feasibility facts may be looked up and cited; nothing about other agent operating systems is used as a reason | — |

## Round 7: the pass, the order, the runner

Asked while the [workflow/](workflow/README.md) files were written, 2026-11-29.

| Question | Answer | Recommended, not taken |
|---|---|---|
| The shape of a research pass | **Explore, argue, judge: four agents per folder.** An explorer, then an innovative and a buildable advocate in parallel, then a judge. Two folders per pass is eight agents, under the cap of ten | — |
| Where cards live | **In their leaf folders**, as `<folder>/<leaf>/card.md` beside the leaf's `README.md`; [workflow/queue.md](workflow/queue.md) is generated | — |
| The keystone questions the notes already hold | **Argued first.** Both advocates argue them and a judge writes the cards before the owner sees them; those agents run as plain agents, not as a workflow script → [the keystone pass](workflow/passes/2026-11-29-keystones/questions.md) | — |
| What is settled first | **The kernel: Linux, or a kernel built for EmbArchOS such as a Rust microkernel.** The base splits in two: `kernel/family` is asked first, and `kernel/base`, which shape of the base, is asked last | — |
| What runs a pass | **Workflows, switched on.** The owner turns Dynamic workflows on in `/config` on a login where they are off | — |
| When a pass runs | **Only when the owner asks for it.** No pass runs unasked | — |

## Round 8: the keystone cards and the first machines

The [decision lane](workflow/README.md#the-decision-lane) over the [keystone pass](workflow/passes/2026-11-29-keystones/questions.md)'s cards, 2026-11-29, one row per card. The `processes/unit` card brought out which machines the first tests run on, and that revises round 4.

| Card | Answer | Recommended, not taken |
|---|---|---|
| [kernel/family](kernel/family/card.md) | **E, Linux twice**: a host Linux kernel owns the bench, and the agent's world is a virtual machine with a Linux kernel of its own | — |
| [permissions/root](permissions/root/card.md) | **E, staged**: the agent is root of its own virtual machine, nobody is root of the host, and later the bench sits behind a gate the person signs. Root of its own machine **is** round 3's "root on the box": "Yes, that is what I meant" | — |
| [processes/unit](processes/unit/card.md) | **Kept open**, to decide once handing work from the main PC to the bench box has been tried. The owner first asked whether there is a unit of work at all on a machine they also work at | E, a task as a log of steps |
| The first machines | **The first test hosts EmbArchOS on the owner's main PC, a Lenovo T14. The first real bench box is a spare Lenovo ThinkPad T480** | — |
| The bench box and development | **The box may host development as well as run tests and studies.** This revises round 4, where the box did not host development | — |
| Where the engineer works on the box | **Inside the agent's virtual machine, as in WSL today**; the host stays sealed with Core and the probes | — |
| [shell/view](shell/view/card.md) | **E, built on D**: the OS composes the agent's opening context, a budget-sized digest of what changed and what the agent may do now, kept in the task's log; first built as one digest tool | — |
| [drivers/pins](drivers/pins/card.md) | **F, staged**: one chip in the case is an SCPI instrument, an edge stream declared as a DUT signal, and the bench's gate, held open at first | — |
| [network/crosses](network/crosses/card.md) | **E, reached through D**: two signed logs, replicated, nothing crossing as a request; the first box runs a tunnel and a task route that already write signed objects. **The live window is admitted** as the one exception | — |
| [filesystem/memory](filesystem/memory/card.md) | **D, built on C**: lessons that test themselves, each carrying a check the box re-runs; Core's logs are the journal | — |
| [ui/surface](ui/surface/card.md) | **E, reached through D**: the person's devices draw the two logs and steer by appending signed objects; the face hangs off the gate chip; `embarch-ui` through the live window. The first box serves `embarch-ui` through the tunnel plus a task page | — |
| [kernel/base](kernel/base/card.md) | **F, reached through C**: host and guest images built from one pinned definition at a commit, every result naming the OS commit; the first proof runs a stock-distribution host and guest. Asked in this round, not after the layer passes | — |
| Pass size | **Eight agents on any login.** A two-folder pass runs on a login whose workflow size guideline is "small" too; the owner's cap of ten sets the scale | — |

## Round 9: the bench-box and boot-image cards

The decision lane over [the first research pass](workflow/passes/2026-11-29-bench-box/questions.md)'s cards ([boot-image's](workflow/passes/2026-11-29-boot-image/questions.md)), 2026-11-29, one row per question round. Each answer is in its card.

| Round | Cards answered | Recommended, not taken |
|---|---|---|
| 1 | [boot-image/layers](boot-image/layers/card.md) **F through G**, a tree of states; [bench-box/first-proof/scope](bench-box/first-proof/scope/card.md) **F**, the overnight hunt, laddered; [bench-box/role/duts-per-box](bench-box/role/duts-per-box/card.md) **F**, a twin as the control; [bench-box/role/submitters](bench-box/role/submitters/card.md) **E through B**, delegated capabilities | — |
| 2 | [bench-box/pins/first-set](bench-box/pins/first-set/card.md) **A**, reset only; [boot-image/placement/journal](boot-image/placement/journal/card.md) **D through A**, the box's signed log; [boot-image/placement/toolchains](boot-image/placement/toolchains/card.md) **F through D**, read-only volumes named by the commit; [bench-box/hardware/processor-class](bench-box/hardware/processor-class/card.md) **F**, the computer is a part | pins/first-set: F, every line with read-back |
| 3 | [bench-box/first-proof/dut-and-plan](bench-box/first-proof/dut-and-plan/card.md) **E through F**, a proof firmware with a planted regression on an nRF54L15 DK; [boot-image/build-site](boot-image/build-site/card.md) **F**, CI-signed images, agent proposals tested as candidates; [boot-image/per-project](boot-image/per-project/card.md) **D through A**, a project fragment over the shared image; [boot-image/snapshots/workspace](boot-image/snapshots/workspace/card.md) **C**, host checkouts read-only to the guest | snapshots/workspace: F through E, two owners and one path into evidence |
| 4 | [bench-box/first-proof/plan-format](bench-box/first-proof/plan-format/card.md) **E through F**, signed task objects of a closed kind; [boot-image/snapshots/build-cache](boot-image/snapshots/build-cache/card.md) **F through D**, sealed evidence builds; [boot-image/snapshots/when](boot-image/snapshots/when/card.md) **G through H**, a snapshot whenever the world is cited; [bench-box/hardware/storage](bench-box/hardware/storage/card.md) **C**, one SSD | hardware/storage: F through C, two drives split by trust |
| 5 | [boot-image/placement/agent-runtime](boot-image/placement/agent-runtime/card.md) **F through C**, the host gateway is the model's only door; [bench-box/hardware/enclosure](bench-box/hardware/enclosure/card.md) **E through C**, a bench head with self-describing adapters; [bench-box/role/self-start](bench-box/role/self-start/card.md) **F through G**, a signed budget, each task announced; [boot-image/snapshots/retention](boot-image/snapshots/retention/card.md) **G through E**, kept while cited | — |
| 6 | [bench-box/role/sorting/classes](bench-box/role/sorting/classes/card.md) **F**, three axes with Core's outcome first; [boot-image/identity](boot-image/identity/card.md) **F through E then D**, words the TPM vouches for; [boot-image/updates/trigger](boot-image/updates/trigger/card.md) **F through A**, the guest pulled by work, the host on a tried proposal; [bench-box/role/project-knowledge](bench-box/role/project-knowledge/card.md) **E through C**, the project's `embarch/` tree by hash | — |
| 7 | [bench-box/role/sorting/without-model](bench-box/role/sorting/without-model/card.md) **E through B then C**, the model writes the rules that replace it; [boot-image/snapshots/during-plan](boot-image/snapshots/during-plan/card.md) **F**, a rollback never asks; [bench-box/first-proof/rollback-step](bench-box/first-proof/rollback-step/card.md) **E through A**, a break the box recovers from; [bench-box/hardware/network-link](bench-box/hardware/network-link/card.md) **F through A**, any link carries the logs | — |
| 8 | **A clarifying round.** The owner stopped the next four questions: "Seems a little early to think about this, question are becoming gibberish, can you do a clarifying pass." Nine cards are **kept open until the first proof has run** (the pin voltages, board power switching, which board presses buttons, the agent editing firmware, a flashed board after a rollback, hearing about rollbacks, updates offline, undoing an update, version mismatch). [bench-box/first-proof/report](bench-box/first-proof/report/card.md) **F**, a result that can be re-run. The first test on the main PC runs **in a virtual machine under Windows** ([boot-image/workstation](boot-image/workstation/card.md), first test only). **Every card now carries its question and options in plain words, and a Needed by** that the queue asks first-proof cards by | — |
| 9 | **The plain-words check**, 2026-11-30: the 29 answers of rounds 1 to 7 restated in plain words ([the check](workflow/passes/2026-11-29-plain-check.md)). The owner confirmed all of them: "all good" | — |

## Round 10: working at the box alone

2026-12-01, while the first box, the T480, was being set up. The owner wants to develop on the T480 with no other computer, which round 8 did not cover: its answer assumed the engineer reaches the box from a workstation.

| Question | Answer | Recommended, not taken |
|---|---|---|
| Where the person works on a box they sit at, with no other computer | **A desktop on the host is the person's window; the work stays in the agent's virtual machine**, as Windows and WSL are on the T14: VS Code and a browser on the host's desktop, the code, the builds and Claude Code in the virtual machine. The agent never runs on the host. **This revises round 8's "the host stays sealed with Core and the probes"**: the host gains a desktop and the person's apps | — |

It touches [permissions/root](permissions/root/card.md), whose decided E gives the host no login (its Open item 7, answered in round 12), and [boot-image/workstation](boot-image/workstation/README.md), whose facts carried round 8's answer.

## Round 11: the proposal, a stand-in DUT, Rust

2026-12-01, after the T480 was measured ([bench-box/t480-measured.md](bench-box/t480-measured.md)) and before any code.

| Question | Answer | Recommended, not taken |
|---|---|---|
| What comes first, the proposal or code | **The proposal is written before any code**: `embarch-os-proposal.md`, accepted in round 12 and folded into [embarch-os/](../../embarch-os/spec.md) | — |
| The first proof's DUT while no board is attached to the T480 | **A native_sim stand-in**: each commit of the proof firmware is built and run as a Linux program, and the nRF54L15 DK replaces it for the flash and the host study. **This adds a step before the DK; it does not change [bench-box/first-proof/dut-and-plan](bench-box/first-proof/dut-and-plan/card.md)'s decision** | — |
| The language of the box's host tools | **Rust, like the rest of the suite**: the snapshot tree, the journal and the plan runner | — |

## Round 12: the proposal accepted, then its open items

The first row 2026-12-01, once the proposal was written; the rest 2026-12-02, from its open items.

| Question | Answer | Recommended, not taken |
|---|---|---|
| The EmbArchOS proposal | **Accepted as written, its milestones included**: "accept proposal". M1 to M5 and Later are the owner's, and the proposal folded into [embarch-os/](../../embarch-os/spec.md): spec, decisions and open | — |
| How a native_sim run is judged until the nRF54L15 DK is attached | **The runner alone judges it, from the proof firmware's check script's exit code**; Core's outcome comes first again once the DK runs a host study ([bench-box/role/sorting/classes](bench-box/role/sorting/classes/card.md), [bench-box/first-proof/dut-and-plan](bench-box/first-proof/dut-and-plan/card.md)) | — |
| The first proof's rung 1, a build and flash on the main PC in a virtual machine under Windows | **Dropped**: the T480 covers it, and the DK milestone proves the flash there ([bench-box/first-proof/scope](bench-box/first-proof/scope/card.md)). [boot-image/workstation](boot-image/workstation/card.md) stays a draft | — |
| A host login on a box someone sits at ([permissions/root](permissions/root/card.md) Open item 7) | **"The host has no login" becomes "no login for the agent"**: the person may log in to the host's desktop; the agent never gets a host login or account, only its virtual machine | — |
| Where the proof firmware lives | **A test fixture inside `embarch-os`**, `fixtures/proof-firmware/`: the commits as a patch series, plus a script that builds them into a throwaway git history, optionally with the owner's planted regression at a chosen commit. No separate repo ([bench-box/first-proof/dut-and-plan](bench-box/first-proof/dut-and-plan/card.md)) | — |
| Whether `embarch-os` is public | **A private GitHub repo, for now** | — |
| The first hunt's regression | **"Skip my planted regression for a real use case"**: the hunt goes after a real regression in real firmware, not one planted in a proof firmware. It supersedes the proof firmware of [bench-box/first-proof/dut-and-plan](bench-box/first-proof/dut-and-plan/card.md) and the fixture row above; the nRF54L15 DK stays the DUT. Which regression is not yet chosen | — |
| The first hunt's case | **Confirmed: the `embarch-outpost` trace ring overrunning its RAM budget at its smallest size, bisected with `--first-parent`, the answer the merge `fd3c9af`** ([bench-box/first-hunt-search.md](bench-box/first-hunt-search.md)) | — |
| Which of the box's two snapshot tools owns snapshots | **The Rust `snap` crate owns snapshots and reverts; the shell `embarchos-vm` keeps create, run and stop** | — |

## Open

The questions the owner kept open, each owned by a folder:

1. Carded → [kernel/family](kernel/family/card.md), [kernel/base](kernel/base/card.md): What EmbArchOS boots on → [kernel/01-base-options.md](kernel/01-base-options.md).
2. Carded → [processes/unit](processes/unit/card.md): The unit of work → [processes/01-unit-of-work.md](processes/01-unit-of-work.md).
3. Carded → [shell/view](shell/view/card.md): How the agent sees the OS's state → [shell/01-agent-view.md](shell/01-agent-view.md).
4. Carded → [network/crosses](network/crosses/card.md): What the remote pipeline carries → [network/03-what-crosses.md](network/03-what-crosses.md).
5. Carded → [filesystem/memory](filesystem/memory/card.md): What the box agent remembers → [filesystem/02-memory.md](filesystem/02-memory.md).
6. Carded → [ui/surface](ui/surface/card.md): How the engineer reaches a box with no screen → [ui/01-human-surface.md](ui/01-human-surface.md).
