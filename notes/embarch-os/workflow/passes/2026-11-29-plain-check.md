# passes/2026-11-29: the 29 answers in plain words

**Status:** draft, 2026-11-29.

The owner's 29 answers to [the bench-box](2026-11-29-bench-box/questions.md) and [boot-image](2026-11-29-boot-image/questions.md) cards, restated in plain words for a check, because they were asked in the cards' own wording. Each line says what was decided and what the first box does. **Mark any line ✕ that is not what you meant**; its card goes back to `draft` and is asked again in plain words. "The agent's machine" is the virtual machine the box's LLM agent works in; "the base system" is the sealed Linux underneath it that runs Core.

## The first proof

1. [scope](../../bench-box/first-proof/scope/card.md): The first proof is an overnight hunt. You plant a bug at a known commit; the box, handed the job from your main PC, finds the first bad commit on its own with no model, keeps going when the network is cut and when its own machine breaks, and reports in the morning. Before that, a simple build-and-flash on the T14.
2. [dut-and-plan](../../bench-box/first-proof/dut-and-plan/card.md): The board is an nRF54L15 DK running a small public test firmware written for the proof, about sixteen commits with your planted bug; its first commit is the Zephyr shell sample.
3. [plan-format](../../bench-box/first-proof/plan-format/card.md): A job handed to the box is a signed task of a kind the box already knows: run this test, find the bad commit, repeat until the result changes, re-check a lesson. No scripts.
4. [rollback-step](../../bench-box/first-proof/rollback-step/card.md): During the hunt the agent breaks its own machine on purpose, and the box notices it will not start and restores it by itself. The first time, this is done on cue after the report.
5. [report](../../bench-box/first-proof/report/card.md): The morning report is a signed result that lists everything needed to repeat it (firmware commit, OS version, board), with the agent's own summary kept apart from pass and fail. Later you can ask for any result to be re-run and compared.

## What the box does

6. [submitters](../../bench-box/role/submitters/card.md): Only your key is trusted outright. Your agent, and later a CI job or a teammate, can hand the box work only under a permission you signed: which kinds of job, which boards, how much a day, until when. The first box takes tasks signed by you or your agent.
7. [self-start](../../bench-box/role/self-start/card.md): The box may start work on its own within a budget you sign (hours, tokens, a time window, kinds of job), and writes down each job and why before it starts it. The first box only builds each new commit by itself and proposes anything that touches the board.
8. [duts-per-box](../../bench-box/role/duts-per-box/card.md): Later, a box gets two identical boards so a failure can be re-run on the twin: failing on both points at the firmware, on one at that board. One board until the first proof has run.
9. [project-knowledge](../../bench-box/role/project-knowledge/card.md): A hand-off carries your project's `embarch/` folder (settings, saved benches, tests) as a snapshot beside the commit, so a result says exactly which settings it ran with. The first box keeps its own copy of each project's settings.
10. [sorting/classes](../../bench-box/role/sorting/classes/card.md): A result is labelled three ways: pass or fail exactly as Core says (plus "did not build" and "did not flash"); seen before or new; and what is to blame (the code, the board, the bench, the box), marked "confirmed" only when a check proved it and "suspected" otherwise.
11. [sorting/without-model](../../bench-box/role/sorting/without-model/card.md): Each time the model works out a new kind of failure, it must leave behind a rule and a check, and from then on the box sorts that failure itself, without the model. The first box sorts only pass, fail and bench faults without the model.

## The hardware

12. [processor-class](../../bench-box/hardware/processor-class/card.md): The computer is a replaceable part: any x86 PC that can run virtual machines can be a box, and nothing about the bench is stored on it. The T480 now; a small N100-class mini PC is the one to buy later.
13. [enclosure](../../bench-box/hardware/enclosure/card.md): A small box sits at the board, a "bench head" holding the pin chip, the gate, a USB hub, the lights and button, and the board's connector; the computer can be anywhere on one USB cable. Each board design plugs in through a small adapter card that describes the board.
14. [storage](../../bench-box/hardware/storage/card.md): One SSD, split into partitions. (You chose this over two drives split by trust.)
15. [network-link](../../bench-box/hardware/network-link/card.md): The first box is on Ethernet only, Wi-Fi off, and every run records that the radio was off. Later any link may carry the box's records, Wi-Fi, a phone or even a USB stick, because everything on it is signed.
16. [pins/first-set](../../bench-box/pins/first-set/card.md): The first pin board drives only the board's reset line. (You chose this over every line, each checked after it is driven.)

## The agent's machine and its snapshots

17. [layers](../../boot-image/layers/card.md): The agent's machine keeps its saved states as a tree: going back never deletes the state it left, and every result says which state it came from. The first box gives it two disks, one that is snapshotted and one for your code and caches that no rollback touches.
18. [placement/journal](../../boot-image/placement/journal/card.md): The box's task log and the agent's lessons live outside the agent's machine, as an append-only signed log the agent can read but not rewrite.
19. [placement/agent-runtime](../../boot-image/placement/agent-runtime/card.md): Claude Code runs inside the agent's machine, but it reaches the model only through a gateway on the base system, which holds the login, counts tokens, enforces the budget and logs every exchange. For the first proof, Claude Code's version is pinned.
20. [placement/toolchains](../../boot-image/placement/toolchains/card.md): The commit names the toolchain it needs; the box fetches it once, checks it, and plugs it in read-only, so each build records exactly which toolchain built it. The first box caches it on the disk no rollback touches.
21. [per-project](../../boot-image/per-project/card.md): One agent machine serves every project, and a project may add a small recipe on top (its toolchain versions, extra packages). The first box runs one machine for every project.
22. [build-site](../../boot-image/build-site/card.md): The box's system images are built and signed in CI, not on the box. When the agent proposes a change to its own machine, the box builds and tests that change first and shows you the result. The first box uses stock Debian, no custom image.
23. [identity](../../boot-image/identity/card.md): Each image is shown to you as a few words that the laptop's security chip vouches for, beside the version name and its fingerprint. The first box shows a version name, and every result carries the OS commit and fingerprint.
24. [snapshots/when](../../boot-image/snapshots/when/card.md): The box takes a snapshot whenever something is about to be recorded (a build sent to Core, a flash, a proposal, a result), so every record points at the exact state. The first box snapshots on request, on a timer, at each job and before an update.
25. [snapshots/workspace](../../boot-image/snapshots/workspace/card.md): The base system checks out the code for a test and hands it to the agent's machine read-only; builds write to a scratch space of their own. (You chose this over the recommended split.)
26. [snapshots/build-cache](../../boot-image/snapshots/build-cache/card.md): A build that counts as evidence runs in a fresh, sealed, throwaway machine, never the agent's, with a cache only such builds may write. The first box builds evidence from clean, with no cache.
27. [snapshots/retention](../../boot-image/snapshots/retention/card.md): A snapshot is kept as long as anything in the log points at it; the rest are cleared when space runs low; an expensive old one can be cut down to a recipe and rebuilt when needed.
28. [snapshots/during-plan](../../boot-image/snapshots/during-plan/card.md): The agent may roll its machine back at any time without asking, even during a test, because tests run from inputs outside its machine. The first box waits only while a step inside the agent's machine is running.
29. [updates/trigger](../../boot-image/updates/trigger/card.md): A task says which version of the agent's machine it was written for, and the box runs that version. The base system updates only when the agent proposes it after a trial and you sign. The first box updates only when you ask.

## Open

1. Which lines the owner marks ✕.
