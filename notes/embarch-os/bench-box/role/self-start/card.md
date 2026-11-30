# bench-box/role/self-start: May the box start work on its own, or only on a request?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/role/self-start` |
| State | decided |
| Depends on | `bench-box/role/submitters`, `permissions/root`, `drivers/pins`, `filesystem/memory`, `processes/unit` |
| Unblocks | `bench-box/role/sorting/without-model`, `bench-box/role/source-edits` |
| Recommended | F |

Whether the box may start a nightly run, a bisect after a failure, or a test of each new commit without someone handing it the task. Round 3 says touching hardware asks; the box is also meant to keep testing while the engineer is away. The answer decides what a standing order is, what the gate later enforces, and what a sort may start on its own. The leaf: [README.md](README.md); the Open item it answers: [01-role.md](../../01-role.md#open) item 2.

## The options

The leaf's A and B keep their letters; F is the innovative brief's, and G the buildable brief's, which that brief calls F, relettered so the two new options do not share a letter. The leaf's **C, the box proposes and the person approves each** (innovation 3, buildability 4), and **D, free without hardware, asked with it** (innovation 2, buildability 4), are composed in G; its **E, free inside a signed budget** (innovation 4, buildability 2), is F's base.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Only on a request** | Nothing starts unless someone hands it over | Nothing to build | The box idles the moment the engineer stops typing; a failure at 02:00 waits for 09:00 | 1 | 5 |
| **B. Standing orders** | The person signs a schedule or a trigger once ("nightly", "each new commit on main"), and the box starts each instance | Covers nightly runs and a bisect on failure as declared triggers | A nightly Test cannot start without a person: Core's go takes **the person's token only**, with a single-use nonce that expires in ten minutes and the lease of the session that prepared the run ([Core test-run routes](../../../../../embarch-core/interfaces/test-runs.md), [decision 135](../../../../../embarch-core/decisions/test-run-go.md)). Needs a grant over several runs, which is open | 2 | 2 |
| **F. A signed budget, held to it by the gate, announced before it acts** | The person signs one budget object: tokens, bench hours, a time window, and the kinds of act it covers (read-only checks, studies, flashes of commits from named branches). The box's agent spends it on work it chooses: a nightly run, a bisect after a failure, a lesson's check, a re-run to tell flaky from fail. **Every self-started task is appended to the log, with its reason and its expected outcome, before it starts**, so the person can cancel it. Staged: the runner and Core's lease enforce the budget first, with the gate held open; the gate holds the window once its grant check is on | A failure at 02:00 starts its bisect at 02:01; a lesson's check runs while the bench is idle, which [filesystem/memory](../../../filesystem/memory/card.md) D needs ("inside a grant"); announcing keeps the person able to steer without approving each instance; the stated expected outcome makes each task a hypothesis the box later scores. Pushing, sending and publishing stay outside any budget | A Test needs a go per run, so until Core takes a grant self-started bench work is builds and host studies with no prompt; tokens can be spent on a dead end, and recording them assumes the runtime reports usage ([processes/unit](../../../processes/unit/card.md) Open item 2); a flash can leave a DUT unbootable (inference: rare on a development kit) | 5 | 2 |
| **G. Builds on its own, bench work proposed** | The box fetches and builds each new commit by itself and reports what does not build; anything on the bench is a proposal the person starts, with Core's go for a Test run or a signed approval object for a host study | A build touches no hardware and sends nothing, so it is no consequence under round 3; the morning's broken builds are reported with no model and no approval (inference: a timer and a fetch, a day of work); Core's go is used as it is | Every bench act waits for a person; the signed approval for a host study is the box layer's check, not Core's: until the gate closes, nothing below the runner stops the agent's token from starting a host study | 3 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the innovative brief did not rate G; the judge does.** F is 2: the budget's software half is runner code, but the grant format ([permissions/root](../../../permissions/root/card.md) Open item 3), a grant Core accepts over several runs, and per-run token accounting are each unproven. G is 3, the innovative brief's rating for the leaf's C, which G contains: the bench computer raising its own next experiment. The briefs agree that B and E are buildability 2 and disagree on what follows: the buildable brief stops at what exists, the innovative brief makes the unbuilt grant the point.

## The innovative case

Under A the box is a queue that idles the moment the engineer stops typing; under F a failure at 02:00 starts its bisect at 02:01, not when someone reads the report. The leaf's E treats a budget as a promise the box keeps; the decided gate ([permissions/root](../../../permissions/root/card.md) E, [drivers/pins](../../../drivers/pins/card.md) F) can hold the box to its window, and the decided log can show each spend before it happens. B is F with an empty list of kinds the agent may choose: F starts there and widens as the hit rate earns it. Consequences still ask: the budget covers hardware only, the one consequence a grant can bound in time.

## The buildable case

Building a commit touches no hardware, pushes nothing and sends nothing, so a box that builds every new commit overnight already reports the morning's broken builds with no model and no approval. Every bench act stays behind a person: a Test run behind Core's own go card, unchanged, and a host study behind a signed approval the runner checks. A budget needs a grant format and its expiry with no trusted clock on the chip, a Test-run go under a grant (either a host-side runner holding the person's token, or Core gaining a grant-checked go, a suite change that relaxes round 2), budget accounting, and the probe power-cut measurement before the gate may close during a lease: about 2–4 weeks after the key type is settled (inference).

## Recommendation

**F** (recommended), **reached through G**: the first box builds each new commit on its own and proposes every bench act, and from the start it appends each self-started task, with its reason and expected outcome, before it runs, which costs one object and nothing else. The signed budget replaces approval per instance for the kinds it names once [permissions/root](../../../permissions/root/card.md) settles the grant, and the gate holds the window once its grant check is on. It is the most innovative option the buildable case cannot sink: that case's objection is the unbuilt grant, which is F's later stage, and its pick is F's first. **What choosing it costs:** a grant format and an expiry counted with no trusted clock on the chip; a Test go under a grant, either a host-side mapper holding the person's token or a Core change that relaxes round 2; per-run token accounting; a box that may spend bench hours on dead ends inside its window; and the owner's answer to Open item 1.

## Decision

Owner, 2026-11-29: **F, reached through G.** The person signs one budget (tokens, bench hours, a time window, the kinds of act it covers), and the box's agent spends it on work it chooses; every self-started task is appended to the log with its reason and expected outcome before it starts, and the gate holds the window. The first box builds each new commit on its own and proposes every bench act.

## Open

1. **Whether a budget the person signed counts as the ask** that round 3 requires before the box touches hardware, or each bench act still asks on its own. F assumes the first; the owner has not said.
2. **A grant over several runs** ([permissions/01-consequences.md](../../../permissions/01-consequences.md#open) item 5, [permissions/root](../../../permissions/root/card.md) Open items 3 and 6).
3. **Whether the runtime reports per-run token use** ([processes/unit](../../../processes/unit/card.md) Open item 2).
4. **Whether a host study started on the agent's token, with only the box layer checking the person's approval, is acceptable as "touching hardware asks"** until the gate closes (buildable brief).
5. **The same question is open in two other places**: [processes/01](../../../processes/01-unit-of-work.md#open) item 2 and [17-idea](../../../17-idea-agent-to-agent.md#open) item 7. Whether those link this card is left to the owner's session.
