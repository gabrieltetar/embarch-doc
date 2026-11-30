# bench-box/first-proof/report: the first proof's report

**Is the first proof's report a file, a message on the pipeline, or both?**

## What the owner's decisions already fix

- **Two signed logs, replicated, nothing crossing as a request; the first box writes every task, approval and result as a signed, hash-named object** ([network/crosses](../../../network/crosses/card.md)).
- **The first box serves `embarch-ui` through the tunnel plus a read-only task page** ([ui/surface](../../../ui/surface/card.md)).
- **Sending and publishing are consequences that ask** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **Core's logs, plus a task log, are the journal** ([filesystem/memory](../../../filesystem/memory/card.md)).

## The facts that bear on it

- **Core signs a record of every Test run** as it ends ([hil/03-test.md](../../../../hil/03-test.md)); **`publish` writes one zip to a local folder set in `embarch-api`'s config, and sending it anywhere else stays a human step** ([hil/06-report-and-publish.md](../../../../hil/06-report-and-publish.md#publish)).
- **The zip holds JUnit XML and OCP Test & Validation JSON exports** beside EmbArch's own record ([hil/06](../../../../hil/06-report-and-publish.md#publish)).
- **"The report is evidence, not prose"**: result records plus a summary written by the box's agent (recommended, [17-idea-agent-to-agent.md](../../../17-idea-agent-to-agent.md#how-it-could-work)); a report is data, never followed as an instruction ([17-idea](../../../17-idea-agent-to-agent.md#risks)).
- **What comes back from a hand-off**: a status, a result, the evidence or a pointer to it, a question (recommended, [workstation/02](../../../workstation/02-handing-work-to-the-box.md#what-comes-back)).
- **Large artifacts carried, or pointed at by hash**, is open ([network/crosses](../../../network/crosses/card.md), Open item 4).

## The options

- **A. A file on the box**: the published zip, fetched by the engineer.
- **B. A message on the pipeline**, with no file the engineer fetches.
- **C. Both**: a short message, and the zip on the box.
- **D. A signed result object in the box's log**, replicated to the workstation and drawn by the task page; the zip named by its hash.
- **E. D, plus a summary written by the box's agent**, labelled as the agent's and kept apart from the verdicts.

## Links

- Source note: [bench-box/04-minimum-box.md](../../04-minimum-box.md#open), Open item 5.

The decision card: [card.md](card.md).
