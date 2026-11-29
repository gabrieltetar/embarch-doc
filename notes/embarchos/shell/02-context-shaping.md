# shell: shaping output for a context window

**Status:** draft, 2026-11-29.

**A conventional computer prints what a person can scroll past. An agent cannot scroll past anything**: every line of output it reads takes context and costs tokens. This note collects ways the OS could shape its output for an agent before the agent reads it. **Everything below is recommended or inference.** The owner has not been asked about it.

## Decided

- **LLM-native** (round 1, [01-interview](../01-interview.md#round-1-method-scope-layout-model)): output is designed for the agent first.
- **The model is in the cloud** (round 1): what the agent reads is sent over the network and paid for.
- **Builds run on the box** (rounds 2 and 4): a firmware build's output, which can run to thousands of lines, is produced where the agent works.
- **Plans run while reasoning waits** (round 5): results pile up while the network is down, and the agent meets them all at once when it returns.

## The mechanisms

1. **Summary first, the full output kept.** Every command answers with a short head: the exit status, counts, the first error with its file and line. The full output is stored and named by a handle. **Nothing is thrown away**, and the agent asks for more by handle (recommended).
2. **Paging by handle.** The agent reads lines 400 to 450 of a stored output instead of running the command again (recommended).
3. **What changed since the last turn.** The OS keeps each agent's last-read point and answers with the difference ([01-agent-view.md](01-agent-view.md), open).
4. **Noise kept out, by rules.** A build log is reduced to its errors and warnings with locations. A serial log is deduplicated, with repeat counts ("`<line>` ×340 between 14:02 and 14:09"). Progress bars and colour codes are stripped (recommended).
5. **Stable names.** Every probe, task, output and result has an identifier that stays the same across turns, so a later turn can point back without reading it again (recommended).
6. **Output that knows the budget.** Once the OS knows how much context the agent has left, it can shorten its summaries as the agent runs low ([processes/03-resources.md](../processes/03-resources.md)) (inference).

## Bench box

The box runs long and unattended: **a night of planned tests can leave hours of serial log and dozens of results waiting** (inference from round 5). The agent's first read after that should be a digest, not the logs: what passed, what failed, the first failure's evidence and its handle.

The shaping must never decide what counts as evidence. **The full output goes to the evidence store untouched** ([filesystem/03-evidence.md](../filesystem/03-evidence.md)). Shaping applies only to what the agent reads, never to what is recorded (recommended).

## Workstation

Not designed yet: the box comes first (owner, round 4). One idea: **the box's reports reach the workstation's agent already shaped**, with the full output left on the box and its handles sent over the [remote pipeline](../network/03-what-crosses.md) (inference).

## Ideas

- **Who writes a summary** (recommended): fixed rules first. They need no model, so they work offline, cost nothing and give the same digest for the same output. A summary written by the model is reserved for what the rules cannot reduce.
- **The agent can ask for the raw output on any line it doubts** (recommended). A summary that hid the clue is the main risk of this whole layer.
- **Shaping rules as part of the image** (inference): versioned with the OS, so a change to a digest is visible in the [image](../boot-image/01-image.md) and not a silent behaviour change.
- **Measure it** (recommended): the tokens per useful act, with and without shaping, on the same task. That is one of the tests in [00-goal.md](../00-goal.md).

## Open

1. Whether shaping lives in the OS, or in the agent runtime ([apps/03-agent-runtime.md](../apps/03-agent-runtime.md)), which already shortens tool output in today's agents (inference).
2. Rules, model, or both for summaries, and who maintains the rules.
3. How a summary marks what it left out, so the agent knows to look.
4. How long full outputs are kept on a box with limited storage ([bench-box/02-hardware.md](../bench-box/02-hardware.md)).
5. Whether the suite's own outputs (embarch-api tool results, Core's logs) are shaped too, given that the suite runs unchanged (round 2).
6. How shaping is tested, so that a digest never drops the line that mattered.
