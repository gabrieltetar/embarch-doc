# embarch-os: decisions

**Status:** active, 2026-12-01.

Why it is the way it is. Current truth: [spec.md](spec.md). Unresolved: [open.md](open.md).

**Numbers are permanent identifiers**, unique to this sub-project, never renumbered or reused ([DOC-CONVENTIONS.md](../DOC-CONVENTIONS.md)). Every entry is an owner's answer, from [the interview](../notes/embarch-os/01-interview.md) (a "round" is its round) or from a decision card, linked as **card** with the option chosen, **except 21 and 27: recommended in the proposal and accepted with it** (51), never answered one by one. **The card holds the options, what each costs and the rejected alternatives**; an entry states the answer and the first box's form of it.

## Foundations

### 1 — The agent is the main user
Processes, files, permissions and the human surface are designed around a context window and tool calls, not adapted from a desktop. The parts are derived from what an agent needs, then cross-checked against a classic OS's; prior art is neither researched nor trusted. Round 1.

### 2 — One OS, two roles: the bench box first, on the owner's bench first
A bench box that owns the probes, builds, tests and has its own agent; the engineer's workstation is the second role. Inside one engineer, one Core, one machine. The box may host development too (round 8, revising round 4). Rounds 3, 4, 8.

### 3 — The model is in the cloud; plans run, reasoning waits
No local model; a hybrid with a small local one was recommended and not taken. When the link drops, planned work keeps running, results queue, and the agent resumes when it returns. Rounds 1, 5.

### 4 — The suite runs on it unchanged
EmbArchOS is a better host for Core, the API and the rest, which install like any other software. Rejected: the suite becoming the OS's own services. Round 2.

### 5 — The agent's world is disposable; consequences ask
The agent may do what a rollback undoes; touching hardware, pushing, sending and publishing ask first. Permissions follow consequences, not files. Round 3.

### 6 — The box is an instrument and has its own remote pipeline
Its own pins drive the DUT's lines (round 5); its own channel reaches the engineer, on the LAN first and over the internet after (rounds 3, 4).

### 7 — The box builds from a commit
Every result traces back to source; this sizes the box at 8–16 GB of RAM. Round 4.

## The base

### 8 — Linux twice
The host's Linux owns the bench: Core, the vendor flashers, the pipeline, the hypervisor. The agent's world is a virtual machine with a Linux of its own. [Card](../notes/embarch-os/kernel/family/card.md) E.

### 9 — EmbArchOS is a repository
The host and guest images are built from one pinned definition at a commit, every result names the OS commit beside the firmware commit, and what the agent changes in its guest is kept as a diff it can propose. The first proof runs a stock host and guest; the definition is written once both have been tried on the box, as the T480 has done. [Card](../notes/embarch-os/kernel/base/card.md) F through C.

### 10 — The agent is root of its guest; nobody is root of the host
The host runs Core under its own account and changes only by an image the person approves; later the bench sits behind the case chip's gate, open only under a grant the person signed. This **is** round 3's "root on the box"; the host's login is 54. [Card](../notes/embarch-os/permissions/root/card.md) E, staged.

### 11 — A desktop on the host is the person's window; the work stays in the guest
VS Code and a browser on the host's desktop; the code, the builds and Claude Code in the guest. **The agent never runs on the host.** Revises round 8's sealed host; the person's login there is 54. Round 10.

### 12 — Images built and signed in CI; the first box builds none
The first box runs a stock Debian host and a stock Debian cloud image, set up by a script that becomes the definition's first draft. Later the box builds and smoke-tests a candidate guest from each diff the agent proposes. [Card](../notes/embarch-os/boot-image/build-site/card.md) F through G.

### 13 — One shared guest image, a small fragment per project
The first box runs one guest image for every project; a project with its own container image may run it inside. [Card](../notes/embarch-os/boot-image/per-project/card.md) D through A, E allowed.

### 14 — An image's identity is words the TPM vouches for
The first box shows a version name, with the OS commit and the image hash in every result. [Card](../notes/embarch-os/boot-image/identity/card.md) F through E, then D.

### 15 — The guest is pulled by work; the host moves on a tried proposal the person signs
The first box updates only when the person asks. [Card](../notes/embarch-os/boot-image/updates/trigger/card.md) F through A, with C's reading half.

## The agent's world

### 16 — The guest's disk is a tree; a rollback deletes nothing
A rollback starts a new branch on an older node, and every result names its node. The first guest has a system disk kept as a tree and a kept disk outside it (21). Forks as second virtual machines wait on the T480's RAM measured during a build, which [Guests beside a build](../notes/embarch-os/bench-box/t480-measured.md#guests-beside-a-build) has since done; when they come is the owner's. [Card](../notes/embarch-os/boot-image/layers/card.md) F through G.

### 17 — A snapshot whenever the world is about to be cited
Before every act whose record will name it, and the node's hash goes into that record. The first box's triggers: on request, on a timer, at each runner task, before an update. [Card](../notes/embarch-os/boot-image/snapshots/when/card.md) G through H.

### 18 — A snapshot is kept while anything cites it
The first box keeps named and cited snapshots and caps the uncited at N. [Card](../notes/embarch-os/boot-image/snapshots/retention/card.md) G through E.

### 19 — A rollback never asks
Every plan input is host-held, so a rollback reaches nothing a plan holds. The first box runs Core's steps through a rollback and holds a rollback until a guest-side step ends. [Card](../notes/embarch-os/boot-image/snapshots/during-plan/card.md) F.

### 20 — Test workspaces sit on the host, read-only to the guest
The host checks the commit out; builds write to a scratch area of their own. F, two owners and one path into evidence, was recommended and not taken. [Card](../notes/embarch-os/boot-image/snapshots/workspace/card.md) C.

### 21 — The kept disk holds the engineer's trees and the caches, not the test workspaces
Recommended, accepted with the proposal (51). The layers card listed the test workspaces on the kept disk; 20, the later answer, puts them on the host.

### 22 — Evidence builds are sealed
A throwaway build guest from the signed image, the host's read-only checkout, the project's toolchain volume, and a cache only such builds write. The first box keeps downloads on the kept disk and the compiler cache in the rollback, and builds evidence pristine. [Card](../notes/embarch-os/boot-image/snapshots/build-cache/card.md) F through D, E's rule.

### 23 — The commit names its toolchain, attached read-only
The host fetches it once, checks its hash and attaches it outside both images and every snapshot. The first box caches it on the kept disk. [Card](../notes/embarch-os/boot-image/placement/toolchains/card.md) F through D.

### 24 — The agent runtime sits in the guest; a host gateway is its only door to the model
The gateway holds the credential, meters tokens, opens and closes each reasoning step with a budget, and logs every request and reply. The first proof pins Claude Code in the guest; the gateway follows. [Card](../notes/embarch-os/boot-image/placement/agent-runtime/card.md) F through C, B's pin.

### 25 — The OS composes the agent's opening context
A digest sized to the agent's budget: what changed, every value's age, the acts open now and what each would ask; every digest kept in the task's log. First built as a tool the agent calls first. [Card](../notes/embarch-os/shell/view/card.md) E on D.

## Plans, results and memory

### 26 — A plan is a signed task object of a closed kind
`run`, `bisect`, `repeat` or `check`, each with a declared rule table and nothing else; new behaviour arrives as a new kind in reviewed runner code. `run` first (fetch, build, flash, start the study, write the result), `bisect` next. [Card](../notes/embarch-os/bench-box/first-proof/plan-format/card.md) E through F.

### 27 — The runner runs on the host
Recommended, accepted with the proposal (51): an inference from 9's card, whose E puts the plan runner on the host. Answers the plan-format card's Open item 3.

### 28 — The engineer's key is the only root; every other submitter holds a signed capability
The first box takes one signed task object, the engineer's and the agent's keys in an allowed-signers file. [Card](../notes/embarch-os/bench-box/role/submitters/card.md) E through B.

### 29 — A hand-off names the project's `embarch/` tree by hash
Beside the firmware commit and the task; every result names them and the OS commit. The first box keeps its own config per project and passes it with `--config`. [Card](../notes/embarch-os/bench-box/role/project-knowledge/card.md) E through C.

### 30 — The result is a signed object that can be re-run
It names every input needed to repeat it and carries the digests the agent was given; the agent's summary is a second object, labelled as its own. Re-running from the main PC comes once evidence can cross. [Card](../notes/embarch-os/bench-box/first-proof/report/card.md) F, in G's form.

### 31 — The verdict is code's; novelty and attribution sit beside it
The outcome axis is Core's own record plus the runner's did not build and did not flash; an attribution is confirmed only when a check ran. A native_sim run is judged by the runner alone (52). [Card](../notes/embarch-os/bench-box/role/sorting/classes/card.md) F, G first.

### 32 — The model writes the rules that replace it
A failure the model sorts leaves a recogniser and its check behind as a lesson. The first box concludes the verdict and a bench fault with no model; acting on a match waits for 35's budget. [Card](../notes/embarch-os/bench-box/role/sorting/without-model/card.md) E through B, then C.

### 33 — The task log and the lessons are the box's signed log
Hash-named objects stamped with their writer; a lesson is superseded, never edited. The first box appends hash-chained entries to a host folder through the runner, read-only to the guest, signed once the runner holds a box key. [Card](../notes/embarch-os/boot-image/placement/journal/card.md) D through A.

### 34 — Lessons test themselves
Core's logs and the task log are the journal; a lesson about the bench or the board carries a check the box re-runs with no model, and is retired when it fails. [Card](../notes/embarch-os/filesystem/memory/card.md) D on C.

### 35 — The person signs a budget; each self-started task is announced
The first box builds each new commit on its own and proposes every bench act. [Card](../notes/embarch-os/bench-box/role/self-start/card.md) F through G.

## Reaching the box

### 36 — Two signed logs; nothing crosses as a request but the live window
Each side appends its own objects and copies the other's when it can reach it. The one exception is `embarch-ui` opened to one paired device under a signed, expiring grant. The first box runs a WireGuard tunnel and the runner's task route, writing every task, approval and result as a signed object. [Card](../notes/embarch-os/network/crosses/card.md) E through D.

### 37 — The person's devices draw the two logs and steer by appending to them
The box's lights, button and stop hang off the gate chip. The first box serves `embarch-ui` through the tunnel plus a read-only task page. [Card](../notes/embarch-os/ui/surface/card.md) E through D.

### 38 — Any link carries the logs
Radios are declared in the bench and recorded with every run; 2.4 GHz is refused during a BLE study. The first box is on Ethernet only, recording "radio: off". [Card](../notes/embarch-os/bench-box/hardware/network-link/card.md) F through A.

## The bench box's hardware

### 39 — The first bench box is a spare ThinkPad T480
A first test on the main PC, in a virtual machine under Windows, was dropped (53). Rounds 8 and 9.

### 40 — The computer is a replaceable part
Nothing about the bench lives on it. Any x86-64 machine with hardware virtualisation that boots the image is a box; the T480 is the reference, an N100-class PC the buyable one. [Card](../notes/embarch-os/bench-box/hardware/processor-class/card.md) F.

### 41 — One SSD
F, two drives split by trust, was recommended and not taken. [Card](../notes/embarch-os/bench-box/hardware/storage/card.md) C.

### 42 — A bench head at the DUT; adapters that describe themselves
The head holds the chip, the gate, the hub, the face and the DUT connector; the computer sits anywhere on one USB cable. [Card](../notes/embarch-os/bench-box/hardware/enclosure/card.md) E through C.

### 43 — One chip is the pin instrument, an edge stream and the gate
Its first firmware runs with the gate held open; a later signed release turns the grant check on. [Card](../notes/embarch-os/drivers/pins/card.md) F, staged.

### 44 — The first pin chip drives reset only
One open-drain output. F, every line both ways with read-back, was recommended and not taken. [Card](../notes/embarch-os/bench-box/pins/first-set/card.md) A.

### 45 — A twin DUT as the control, after the first proof
Two units of one design, one live at a time; a failing study re-runs on the twin. [Card](../notes/embarch-os/bench-box/role/duts-per-box/card.md) F.

## The first proof

### 46 — The overnight hunt, laddered
Rung 2 is the overnight hunt on the T480, handed from the main PC: bisect a study's failure between a good and a bad commit as a plan with no model, the model link cut for most of the night, the guest broken once and rolled back, the agent sorting and reporting in the morning. The reset runs through the probe until the pin chip lands; the ladder's first rung is dropped (53). The hand-off from the main PC needs the task route, which comes after M5 (inference from the milestones; [open.md](open.md)). [Card](../notes/embarch-os/bench-box/first-proof/scope/card.md) F through G.

### 47 — The first proof's DUT is an nRF54L15 DK
The kit is M5's DUT, for the flash and the host study; the firmware it runs is 57's, not the card's proof firmware with a planted regression. [Card](../notes/embarch-os/bench-box/first-proof/dut-and-plan/card.md) E through F.

### 48 — A native_sim stand-in before the DK
Until a board is attached to the T480, each commit of the hunted firmware (57) is built and run as a Linux program; the DK replaces it for the flash and the host study. A step added before the DK, not a change to 47. Round 11.

### 49 — The guest breaks mid-hunt and the box recovers on its own
The host's plan finishes its run, the OS restores the guest from the task's start snapshot, and the next digest names the rollback. The first run of it is cued, after the report. [Card](../notes/embarch-os/bench-box/first-proof/rollback-step/card.md) E through A.

### 50 — The box's host tools are written in Rust
The snapshot tree, the journal and the plan runner, like the rest of the suite. Round 11.

### 51 — The design accepted, its milestones with it
Owner, 2026-12-01: "accept proposal" (round 12), after round 11 put the proposal before any code. **The milestones M1 to M5 and Later in [spec.md](spec.md) are the owner's.** The proposal's recommended readings accepted with it are 21 and 27; its other recommendations stay in [open.md](open.md).

### 52 — Until the DK, the runner alone judges a native_sim run
From the proof firmware's check script's exit code; Core's outcome comes first again (31) once the DK runs a host study. What judges a run of 57's real firmware is open ([open.md](open.md)). Owner, 2026-12-02, round 12. Cards: [sorting/classes](../notes/embarch-os/bench-box/role/sorting/classes/card.md), [dut-and-plan](../notes/embarch-os/bench-box/first-proof/dut-and-plan/card.md).

### 53 — The ladder's first rung, on the main PC, is dropped
A build and flash on the main PC in a virtual machine under Windows: the T480 covers it, and M5 proves the flash there. What the main PC runs stays a draft card ([open.md](open.md)). Owner, 2026-12-02, round 12. [Card](../notes/embarch-os/bench-box/first-proof/scope/card.md).

### 54 — The host has no login for the agent
The person may log in to the host's desktop (11); the agent never gets a host login or account, only its virtual machine. Narrows 10's host with no login. Owner, 2026-12-02, round 12. [Card](../notes/embarch-os/permissions/root/card.md).

### 55 — The proof firmware as a test fixture inside `embarch-os` (retired 2026-12-02, see 57)
`fixtures/proof-firmware/`: its commits as a patch series and a script building them into a throwaway history with the planted regression. Replaced by 57: with no planted regression there is no proof firmware to keep.

### 56 — `embarch-os` is a private GitHub repo, for now
Owner, 2026-12-02, round 12.

### 57 — The first hunt goes after a real regression in real firmware
Owner, 2026-12-02: "skip my planted regression for a real use case". Supersedes 47's planted proof firmware and retires 55; the nRF54L15 DK stays M5's DUT. The regression is 58's. Round 12. [Card](../notes/embarch-os/bench-box/first-proof/dut-and-plan/card.md).

### 58 — The first hunt's case: the `embarch-outpost` ring regression, first-parent
The trace ring overrunning its RAM budget at its smallest size, bisected with `--first-parent`; the answer is the merge `fd3c9af`. The search that found it: [first-hunt-search.md](../notes/embarch-os/bench-box/first-hunt-search.md). Owner, 2026-12-02, round 12.

## The host tools

### 59 — The Rust `snap` crate owns snapshots and reverts
The shell `embarchos-vm` keeps create, run and stop; the snapshot tree has one owner. Owner, 2026-12-02, round 12.
