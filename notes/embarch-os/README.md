# notes/embarch-os: an operating system for LLM agents at the bench

Research into **EmbArchOS**: an operating system whose main user is an LLM agent, running EmbArch on a small box at the bench, with the engineer's normal computer as its second role. Gathered in an interview with the owner on 2026-11-29. **Every answer recorded in these files is the owner's, 2026-11-29, unless it sits under Open or is marked "recommended" or "inference".** **The design was accepted on 2026-12-01** ([round 12](01-interview.md#round-12-the-proposal-accepted-three-of-its-open-items-answered)) and lives in [embarch-os/](../../embarch-os/spec.md); its decisions link the cards here, which keep each question's options and reasoning, so this folder stays while they do.

**Start with [00-goal.md](00-goal.md).** [01-interview.md](01-interview.md) holds every answer; [02-method.md](02-method.md) holds how the folders were derived and how the research continues.

## Top-level files

| File | Subtopic |
|---|---|
| [00-goal.md](00-goal.md) | **The goal**, what is decided, what would make it worth building, what it is not |
| [01-interview.md](01-interview.md) | Every interview round, the folder-architecture choice and the process from here, every answer dated |
| [02-method.md](02-method.md) | Agent needs first, the classic-OS cross-check, the order of the rounds |
| [10-idea-llm-native.md](10-idea-llm-native.md) | The agent is the main user |
| [11-idea-one-os-two-roles.md](11-idea-one-os-two-roles.md) | A bench box and a workstation, one OS |
| [12-idea-disposable-box.md](12-idea-disposable-box.md) | Root on a box that rolls back; consequences ask |
| [13-idea-plans-run-reasoning-waits.md](13-idea-plans-run-reasoning-waits.md) | Running a plan needs no model; reasoning about it does |
| [14-idea-box-is-an-instrument.md](14-idea-box-is-an-instrument.md) | The box's own pins on the DUT |
| [15-idea-own-remote-pipeline.md](15-idea-own-remote-pipeline.md) | The OS owns remote access: LAN first, internet after |
| [16-idea-builds-from-a-commit.md](16-idea-builds-from-a-commit.md) | Every result traces back to source |
| [17-idea-agent-to-agent.md](17-idea-agent-to-agent.md) | The engineer's agent hands the box's agent work |
| [18-idea-tokens-are-a-resource.md](18-idea-tokens-are-a-resource.md) | Open: tokens, context and bench time scheduled like CPU |
| [19-idea-self-describing-state.md](19-idea-self-describing-state.md) | Open: one live model of the OS, with a change feed |
| [20-idea-bench-journal.md](20-idea-bench-journal.md) | Open: an append-only record as the agent's memory |

## Folders

**The machines**, one folder per role:

| Folder | What it holds |
|---|---|
| [bench-box/](bench-box/README.md) | The simple box at the bench: its role, hardware, instrument pins, the smallest useful box. **Designed first** |
| [workstation/](workstation/README.md) | The engineer's normal computer, its agent, and how it hands the box work |

**The process**: [workflow/](workflow/README.md) holds the research and decision lanes, the card template, and the generated [coverage map](workflow/map.md) and [decision queue](workflow/queue.md).

**The one OS**, one folder per classic layer, each note covering the bench box first and the workstation after:

| Folder | Classic part | What it becomes |
|---|---|---|
| [kernel/](kernel/README.md) | Kernel | The base the OS boots on, left open |
| [boot-image/](boot-image/README.md) | Boot, image, packages | One image, snapshots, rollback, updates |
| [processes/](processes/README.md) | Processes, scheduler | The unit of work, plans against reasoning, budgets |
| [filesystem/](filesystem/README.md) | Filesystem | A workspace at a commit, memory, evidence |
| [shell/](shell/README.md) | Shell, `/proc` | What the agent sees, shaped for a context window |
| [permissions/](permissions/README.md) | Users, permissions | Consequences ask; person and agent told apart; approvals |
| [drivers/](drivers/README.md) | Drivers | Probes and serial through Core; the box's own pins |
| [network/](network/README.md) | Network | The remote pipeline, pairing, what crosses it, the link to the model |
| [ui/](ui/README.md) | UI, display | How the person watches and steers a box with no screen |
| [apps/](apps/README.md) | Applications | The suite hosted unchanged, builds, the agent runtime |

## Reading paths

- **The bench box**: [00-goal](00-goal.md) → [bench-box/](bench-box/README.md) → each layer folder's bench-box sections → [network/](network/README.md).
- **The workstation**: [workstation/](workstation/README.md) → [17-idea-agent-to-agent](17-idea-agent-to-agent.md) → [network/](network/README.md) → each layer folder's workstation sections.
- **What is still open**: the Open list at the end of every file; [02-method.md](02-method.md) says which folder is next.

## Vocabulary

Written for a reader new to EmbArch, so each word is the plain one.

- **LLM agent**: a coding agent driven by a large language model; Claude Code is one. "LLM", never "AI" ([goals](../goals/README.md#vocabulary)).
- **DUT**: the device under test, the board running the engineer's firmware.
- **Bench**: the DUT, plus the probes, boards and instruments wired to it.
- **Core**: `embarch-core`, the service that owns the debug probes and serial ports; every hardware call goes through it.
- **Bench box**: the small computer at the bench that runs EmbArchOS, owns the bench, builds, tests and has its own agent.
- **Workstation**: the engineer's normal computer, where firmware is developed; EmbArchOS's second role.
- **Remote pipeline**: the box's own channel to the workstation and the engineer, on the LAN first and over the internet after.
- **Plan**: work the box can run without the model, such as a test plan at a commit. **Reasoning**: work that needs the model.
- **Consequence**: an act that reaches outside the disposable box: the hardware, a push, a message, a publish.
