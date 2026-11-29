# Idea: the bench journal

**Status:** draft, 2026-11-29.

**Kept open by the owner**: what the box's agent remembers between sessions was left undecided in round 5 ([01-interview.md](01-interview.md#round-5-the-box-on-its-own)). This is the option recommended there. **Every claim below is recommended or inference.**

## The idea

The OS keeps an append-only record of everything done to that bench: every build, flash, test, failure and pin act. The box's agent reads it as its long-term memory, and the same record serves as evidence. One record, two uses.

## Why it is new

An agent's memory today is a set of files the agent curates itself, with no link to what actually happened at the bench. The evidence of a run is designed separately, as signed records in the HIL notes ([hil/12-prevention.md](../hil/12-prevention.md)). A journal joins them: what the agent remembers is what the bench recorded.

## How it could work

**The two options from round 5, plus a blend:**

1. **A bench journal** (recommended).
2. **Agent memory files**: notes the agent writes and curates itself.
3. **Both**: the journal holds the facts, and memory files hold the lessons drawn from them, each lesson linked to the journal entries behind it (inference: the blend most likely to be wanted).

**Mechanisms**, all recommended:

- **Written by the OS and Core, never by the agent.** The agent cannot rewrite its own history; it may add notes beside an entry.
- **It survives a rollback.** It lives outside the disposable part of the box ([12](12-idea-disposable-box.md)).
- **It is read through views, not raw**: "the last five failures of this plan", "what changed since the last green commit" ([shell/02-context-shaping.md](shell/02-context-shaping.md)).
- **Signed entries**, sharing the format of the HIL notes' signed records (inference: the two can share a format).

## Where it lands

[filesystem/02-memory.md](filesystem/02-memory.md), [filesystem/03-evidence.md](filesystem/03-evidence.md), [boot-image/02-snapshots.md](boot-image/02-snapshots.md), [shell/02-context-shaping.md](shell/02-context-shaping.md).

## Risks

- **The DUT's output is untrusted text.** A serial log can contain a line that reads like an instruction; an agent reading the journal as memory could follow it. Journal text is data, never instructions.
- **Growth.** Serial and trace logs are large. Inference, to be checked: flash storage such as an SD card wears out under heavy writes, which affects the storage choice ([bench-box/02-hardware.md](bench-box/02-hardware.md)).
- **Private data in logs** leaves the box whenever the journal is read over the pipeline.

## Open

1. A journal, memory files, or both (round 5, open).
2. Who writes it: the OS, Core, or both.
3. How long entries are kept, and what is summarised before it is dropped.
4. Whether entries are signed.
5. Whether the journal leaves the box, and to whom.
6. How DUT output is marked as untrusted inside it.
7. Whether the workstation keeps a journal of its own.
