# bench-box/first-proof/report: Is the first proof's report a file, a message on the pipeline, or both?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/first-proof/report` |
| State | decided |
| Depends on | `network/crosses`, `ui/surface`, `bench-box/first-proof/scope`, `bench-box/first-proof/plan-format`, `bench-box/role/project-knowledge`, `bench-box/role/sorting/classes`, `bench-box/role/sorting/without-model` |
| Unblocks | — |
| Recommended | F |

What the engineer gets back from the first proof, and whether it can be checked rather than read. The owner decided two signed logs with nothing crossing as a request, the first box writing every task, approval and result as a signed, hash-named object and running a tunnel and a task route ([network/crosses](../../../network/crosses/card.md)), with `embarch-ui` and a read-only task page as its surface ([ui/surface](../../../ui/surface/card.md)); sending and publishing ask (round 3). Core signs a record of every Test run, and `publish` writes one zip to a local folder set in `embarch-api`'s config, where `embarch-api` runs ([hil/06-report-and-publish.md](../../../../hil/06-report-and-publish.md#publish)), which on the box is the guest, within reach of a rollback (inference). The leaf: [README.md](README.md); the Open item it answers: [04-minimum-box.md](../../04-minimum-box.md#open) item 5.

## The options

The leaf's C and E keep their letters; F is the innovative brief's and G the buildable brief's, which that brief also calls F, relettered here. The leaf's **A, a file on the box** (innovation 1, buildability 3), and **B, a message on the pipeline** (innovation 1, buildability 3), are left off as C's halves; its **D, a signed result object replicated to the workstation** (innovation 3, buildability 3), is E without the agent's summary.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **C. Both: a short message, and the zip on the box** | What a CI server sends | Familiar | No shell crosses the pipeline, so fetching the zip needs the route to serve files; the zip sits in the guest, within reach of a rollback; the first box's route carries tasks and their state, not messages, so evidence would cross as prose | 2 | 3 |
| **E. A signed result object in the box's log, plus the agent's summary** | Replicated to the workstation and drawn by the task page; the zip named by its hash; a summary by the box's agent, labelled as the agent's and kept apart from the verdicts | Evidence that replicates as data; HIL's labelled prose; a report is data, never followed as an instruction ([17-idea](../../../17-idea-agent-to-agent.md#risks)) | Replication is [network/crosses](../../../network/crosses/card.md) E's later stage, not the first box's | 3 | 3 |
| **F. A result that can be re-run and re-judged** | E, plus **the result names every input needed to reproduce it** (firmware commit, `embarch/` tree, OS commit, bench and unit, task, Core's key fingerprint) and carries the digests the agent was given ([shell/view](../../../shell/view/card.md)). The engineer can append one object, "re-run result h", and get a second result to compare, and can run `verify` on the zip on the workstation to recompute every verdict without trusting the box's agent. A bisect's result carries each step as a child object | The first proof's report is the moment the engineer decides whether to trust the box, and F lets that trust be tested instead of given; HIL already has `verify` and Core's signed records, so F adds an input list and a re-run object; the path to the first bad commit is evidence, not narrative | The input list leans on other cards: the `embarch/` tree ([project-knowledge](../../role/project-knowledge/card.md)) and the OS commit, which on the first proof's stock host is an image hash or "stock, unpinned" (inference); re-running a whole bisect is expensive, so a re-run may name one step; the task page must draw child objects | 4 | 3 |
| **G. D and E in the first box's form** | A signed result object kept on the host, read over the task route and drawn by the read-only task page, pointing by hash at Core's signed run record and its publish files (kept under `study_results/<id>/publish/r<N>/` and served by revision, [Core publish routes](../../../../../embarch-core/interfaces/publish.md)); the agent's sort as a second object, labelled as its own | The route and the page are decided for the first box; evidence on the host survives a guest rollback; the engineer pulls the result, the box sends nothing, so no consequence asks (inference: reading is not sending under round 3); when replication arrives it copies these same objects | Read only where the route reaches; says what happened, not what would reproduce it | 3 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F and the innovative brief did not rate G; the judge does.** F is 3: G's objects with more fields, plus a re-run object the runner understands and child objects the page draws. G is 3, the innovative brief's rating for D, which G is in the first box's form. The briefs agree that the agent's summary is a separate, labelled object and that the zip is named by hash; **the buildable brief's point that the zip is written in the guest moves the evidence pointer to Core's copies on the host**, which F should follow too.

## The innovative case

Under [network/crosses](../../../network/crosses/card.md) E the transport is settled; what is open is what a result must carry to be checked rather than read. F lets the engineer's trust in the box be tested instead of given: every input named, the agent's digests kept so what it knew when it sorted is visible, a re-run one appended object away, and `verify` recomputing every verdict on the workstation. A bisect's steps as child objects make the path to the first bad commit evidence. The zip stays, named by hash inside F.

## The buildable case

The owner decided that the first box writes every result as a signed, hash-named object and serves a read-only task page, so the report is that object, read where the page already reads. Its evidence points at Core's own signed run record and publish files on the host by hash, which survive a guest rollback, rather than at the zip in the guest. Step 6 needs the agent's sort anyway, so it is a second object, labelled and never folded into the verdicts. The engineer pulls; the box sends nothing; and when replication arrives it copies these objects unchanged.

## Recommendation

**F** (recommended), **in G's form**: the first box writes G's objects on the host, read over the route and drawn by the task page, pointing at Core's host-side records; from the start the result object also lists its inputs and carries the agent's digests, which are fields, not machinery; "re-run result h" and `verify` on the workstation come once the evidence can cross, fetched by hash over the route or replicated. It is the most innovative option the buildable case cannot sink: that case's pick is the form F's objects take on the first box, and F's additions are fields the same object can carry. **What choosing it costs:** input fields filled from [project-knowledge](../../role/project-knowledge/card.md) and the OS commit; child objects for a bisect and a page that draws them; a runner that understands a re-run object; and a way for the evidence to reach the workstation before `verify` can run there.

## Decision

Owner, 2026-11-29: **F, in G's form.** The result is a signed object kept on the host that names every input needed to repeat it (the firmware commit, the `embarch/` tree, the OS commit, the bench and unit, the task) and carries the digests the agent was given; the task page draws it, and the agent's own summary is a second object, labelled as its own. Re-running a result and checking its verdicts from the main PC come once evidence can cross.

## Open

1. **Large artifacts**: carried, or pointed at by hash and fetched on request ([network/crosses](../../../network/crosses/card.md) Open item 4).
2. **What the OS-commit field holds** while the first proof runs a stock host: an image hash, or "stock, unpinned".
3. **What comes back from a hand-off** is also asked in [workstation/02](../../../workstation/02-handing-work-to-the-box.md#what-comes-back). Whether that note links this card is left to the owner's session.
