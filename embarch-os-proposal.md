# Proposal: EmbArchOS and its first proof on the T480

**Status:** proposal, 2026-12-01.

Spans two new repos and hosts three existing ones unchanged, so it sits at the root ([DOC-PROTOCOL.md](DOC-PROTOCOL.md) §3). Built from the decided cards in [notes/embarch-os/](notes/embarch-os/README.md): **a card holds the options, the reasoning and the staging; this file holds how they fit.** As in the notes, **every claim is the owner's decision unless marked "recommended" or "inference"**.

## What EmbArchOS is

An operating system whose main user is an LLM agent, built to run EmbArch at the bench: the model is in the cloud, the suite runs on it unchanged, the agent's world is disposable, and only acts with real consequences ask ([00-goal.md](notes/embarch-os/00-goal.md)). **The first box is a spare ThinkPad T480** ([round 8](notes/embarch-os/01-interview.md#round-8-the-keystone-cards-and-the-first-machines)), wiped to a stock Debian host with QEMU and KVM and measured on 2026-12-01 ([t480-measured.md](notes/embarch-os/bench-box/t480-measured.md)): a firmware build in a guest costs about 1 s over the host, a guest boots from a prepared image in 12 s, and a revert to an older snapshot takes 11 s. The owner also develops on it: a desktop on the host is the window, the work stays in the guest ([round 10](notes/embarch-os/01-interview.md#round-10-working-at-the-box-alone)).

## The architecture

Each item: the decided target, then what the first box runs of it.

- **Linux twice.** The host's Linux owns the bench: Core, the flashers, the hypervisor, the pipeline. The agent and the engineer's work live in a virtual machine with its own Linux ([kernel/family](notes/embarch-os/kernel/family/card.md)). The agent is root of its guest; the host runs Core under its own account and changes only by an image the person approves ([permissions/root](notes/embarch-os/permissions/root/card.md)). The guest reaches an unchanged Core through QEMU's user networking ([measured](notes/embarch-os/bench-box/t480-measured.md#core-from-a-guest)).
- **A definition repository.** EmbArchOS is a repository: the host and guest images are built from one pinned definition at a commit, and every result names the OS commit beside the firmware commit ([kernel/base](notes/embarch-os/kernel/base/card.md)). The first box runs stock Debian on both sides, set up by a script that becomes the definition's first draft; CI-signed images come later ([boot-image/build-site](notes/embarch-os/boot-image/build-site/card.md)).
- **The model gateway.** The agent runtime sits in the guest, and a gateway on the host is its only door to the model: it holds the credential, meters tokens, opens and closes each reasoning step with a budget, and logs every request and reply ([placement/agent-runtime](notes/embarch-os/boot-image/placement/agent-runtime/card.md)). The first proof pins Claude Code in the guest; the gateway follows.
- **The snapshot tree.** The guest's disk is a tree of copy-on-write states: **a rollback starts a new branch on an older node and deletes nothing**, and every result names its node ([boot-image/layers](notes/embarch-os/boot-image/layers/card.md)). A snapshot is taken whenever the world is about to be cited ([when](notes/embarch-os/boot-image/snapshots/when/card.md)) and kept while cited ([retention](notes/embarch-os/boot-image/snapshots/retention/card.md)); a rollback never asks ([during-plan](notes/embarch-os/boot-image/snapshots/during-plan/card.md)). The first guest has a system disk kept as a tree and a kept disk outside it.
- **The journal.** The task log and the agent's lessons are hash-named objects in the box's own log, each stamped with its writer, a lesson superseded and never edited ([placement/journal](notes/embarch-os/boot-image/placement/journal/card.md)); a lesson carries a check the box re-runs with no model ([filesystem/memory](notes/embarch-os/filesystem/memory/card.md)). The first box appends hash-chained entries to a host folder through the runner, read-only to the guest, signed once the runner holds a box key.
- **Toolchains named by the commit.** The host fetches the set the commit names, checks its hash and attaches it to the guest read-only, outside both images and every snapshot ([placement/toolchains](notes/embarch-os/boot-image/placement/toolchains/card.md)); the first box caches it on the kept disk. The host checks the commit out and gives it to the guest read-only ([snapshots/workspace](notes/embarch-os/boot-image/snapshots/workspace/card.md)), and an evidence build runs pristine ([build-cache](notes/embarch-os/boot-image/snapshots/build-cache/card.md)).
- **The plan.** A signed task object of a closed kind, `run`, `bisect`, `repeat` or `check`, each carrying a declared rule table and nothing else; new behaviour arrives as a new kind in reviewed runner code ([first-proof/plan-format](notes/embarch-os/bench-box/first-proof/plan-format/card.md)). `run` comes first, `bisect` next. The first box takes a task signed by the engineer's or the agent's key, from an allowed-signers file ([role/submitters](notes/embarch-os/bench-box/role/submitters/card.md)). The runner sits on the host (inference: [kernel/base](notes/embarch-os/kernel/base/card.md)'s E puts it there and no card moves it).
- **The result.** A signed, re-runnable object on the host that names every input needed to repeat it (the firmware commit, the project's `embarch/` tree by hash, the OS commit, the bench and unit, the task) and carries the digests the agent was given; the agent's summary is a second object, labelled as its own ([first-proof/report](notes/embarch-os/bench-box/first-proof/report/card.md), [role/project-knowledge](notes/embarch-os/bench-box/role/project-knowledge/card.md)). The verdict is decided by code, Core's outcome first ([sorting/classes](notes/embarch-os/bench-box/role/sorting/classes/card.md)); the box concludes the verdict and a bench fault with no model ([sorting/without-model](notes/embarch-os/bench-box/role/sorting/without-model/card.md)).
- **Two signed logs.** Each side appends its own objects and copies the other's when it can reach it; nothing crosses as a request, except a live window for `embarch-ui` under a signed, expiring grant ([network/crosses](notes/embarch-os/network/crosses/card.md)). **The first box runs a WireGuard tunnel and the runner's task route**, writing every task, approval and result as a signed object from the start.
- **The task page.** The person's devices draw the two logs and steer by appending signed objects ([ui/surface](notes/embarch-os/ui/surface/card.md)). The first box serves `embarch-ui` through the tunnel plus a read-only task page: the tasks, their state, what each waits for, and each result with its commit. Each reasoning step opens on a digest the OS composes, first built as a tool the agent calls ([shell/view](notes/embarch-os/shell/view/card.md)).

## The first proof

**The overnight hunt, laddered** ([first-proof/scope](notes/embarch-os/bench-box/first-proof/scope/card.md)): between a good and a bad commit, find the first commit where a study fails, bisected as a plan with no model, the model link cut for most of the night, the guest broken once and rolled back, and the agent sorting and reporting in the morning. The DUT is an nRF54L15 DK running a small public Zephyr proof firmware of about sixteen commits, the first the Zephyr shell sample; the owner plants the regression at a known commit, so the answer is right or wrong ([first-proof/dut-and-plan](notes/embarch-os/bench-box/first-proof/dut-and-plan/card.md)). Mid-hunt the agent breaks its guest; the host's plan finishes its run, the OS restores the guest from the task's start snapshot, and the next reasoning step is told; its first run is cued, after the report ([first-proof/rollback-step](notes/embarch-os/bench-box/first-proof/rollback-step/card.md)). The reset runs through the probe until the pin chip lands ([pins/first-set](notes/embarch-os/bench-box/pins/first-set/card.md): reset only).

**The owner's answers, 2026-12-01** ([round 11](notes/embarch-os/01-interview.md#round-11-the-proposal-a-stand-in-dut-rust)):

1. **This proposal is written before any code.**
2. **Until a board is attached to the T480, the DUT is a native_sim stand-in**: each commit of the proof firmware is built and run as a Linux program. The nRF54L15 DK replaces it for the flash and the host study. This adds a step before the DK; the DK decision stands.
3. **The box's host tools, the snapshot tree, the journal and the plan runner, are written in Rust**, like the rest of the suite.

**What the stand-in proves** (inference): the bisect, the cut link, the rollback, the journal and the result object, with no hardware. It does not exercise the flash, Core's lease, the reset or Core's outcome record; the DK milestone adds those.

## The repos

| Repo | What it holds | State |
|---|---|---|
| `embarch-os` | **New.** The definition repository: first the host setup scripts, then the Rust host tools (the snapshot tree, the journal, the plan runner; later the gateway and the task route) | Local only, one initial commit; no GitHub repo yet |
| `embarch-proof-firmware` | **New, working name.** The public Zephyr proof firmware: the shell sample, then a history of about sixteen commits holding the planted regression, built for native_sim and the nRF54L15 DK | Local only, one initial commit; no GitHub repo yet |
| `embarch-core`, `embarch-api`, `embarch-ui` | Hosted unchanged: Core on the host, `embarch-api` in the guest classing Core as remote, so it uploads the image ([measured](notes/embarch-os/bench-box/t480-measured.md#core-from-a-guest)) | — |

Recommended: each new repo gets a `CLAUDE.md` and a `check-client-names.py --history` run before its first public push ([DOC-PROTOCOL.md](DOC-PROTOCOL.md) §6); `embarch-os` gets a sub-project directory here once accepted.

## Milestones

Recommended. The order follows the decided staging: `run` before `bisect`, the stand-in before the DK, the gateway after the first proof.

| | Milestone | Done when |
|---|---|---|
| M1 | **`embarch-os` reproduces the T480's setup** | A wiped T480 reaches [the measured setup](notes/embarch-os/bench-box/t480-measured.md#the-setup) from the repo's scripts alone, and the OS commit it ran from answers the report card's Open item 2 |
| M2 | **The snapshot tree and the journal** | A revert as a new branch with every node kept, as the T480 showed by hand; the hash-chained journal on a host folder, read-only to the guest, unsigned until M3 gives the runner a key (inference) |
| M3 | **The runner's `run`, then `bisect`, and the result object** | A signed task object runs on the host with no model; `bisect` wraps `git bisect run`; the result object names every input and its node |
| M4 | **The hunt on native_sim** | The runner finds the owner's planted commit with the model link cut (inference: a host firewall rule, until the gateway exists) and the guest rolled back mid-hunt |
| M5 | **The nRF54L15 DK** | The same hunt flashes through Core from the guest and runs each candidate as a host study with no prompt, the lease taken per run, until Core takes one grant over several runs ([scope](notes/embarch-os/bench-box/first-proof/scope/card.md) Open item 1); the shell sample baselined from today's host |
| Later | **The model gateway; the tunnel, task route and task page; the pin chip** | Each as its card stages it |

## Open

1. **[processes/unit](notes/embarch-os/processes/unit/card.md), kept open by the owner** until handing work to the box has been tried. The task route is Later, so M4 and M5 take a task signed on the box itself (recommended), and the main-PC hand-off this card waits on is not tried before then (inference).
2. **[boot-image/workstation](notes/embarch-os/boot-image/workstation/card.md)**, a draft: what the main PC runs after its first test. The scope card's rung 1, build and flash on the main PC in a virtual machine under Windows, is not in M1 to M5; the T480 has shown the build in a guest and the path to Core, not a flash (inference). Dropping rung 1 or folding it into M5 is the owner's.
3. **[permissions/root](notes/embarch-os/permissions/root/card.md) Open item 7**: its decided host has no login; round 10 gave the first box a desktop and the person's login on the host. Whether "no login" becomes "no login for the agent" is the owner's.
4. **Found contradicting**: [boot-image/layers](notes/embarch-os/boot-image/layers/card.md) puts the test workspaces on the guest's kept disk, [snapshots/workspace](notes/embarch-os/boot-image/snapshots/workspace/card.md) on the host, read-only to the guest. This file follows the later answer, the workspace card (recommended).
5. **What runs and judges the stand-in**: [sorting/classes](notes/embarch-os/bench-box/role/sorting/classes/card.md) takes Core's outcome first and the DUT card runs a host study; native_sim has no probe, so either Core drives the program's pseudo-terminal as a serial port or the runner judges it alone (inference; untried).
6. **Smaller items the first proof meets**: the rule table's vocabulary ([plan-format](notes/embarch-os/bench-box/first-proof/plan-format/card.md) Open item 2; its item 3 is answered above); which regression to plant ([dut-and-plan](notes/embarch-os/bench-box/first-proof/dut-and-plan/card.md) Open item 2); the tool that defines the images ([kernel/base](notes/embarch-os/kernel/base/card.md) Open item 2); and the nine cards kept open until the first proof has run ([round 9](notes/embarch-os/01-interview.md#round-9-the-bench-box-and-boot-image-cards), row 8).
7. **Fold**: an accepted piece moves into `embarch-os`'s docs and is deleted here; the file goes once all of it has.
