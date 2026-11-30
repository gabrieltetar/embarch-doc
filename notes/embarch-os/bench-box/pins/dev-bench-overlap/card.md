# bench-box/pins/dev-bench-overlap: Do the box's pins take over simple line stimulus from the dev-bench board?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/pins/dev-bench-overlap` |
| State | kept-open |
| Depends on | `drivers/pins`, `bench-box/pins/first-set`, `bench-box/hardware/enclosure` |
| Unblocks | — |
| Recommended | E |
| Needed by | after the first proof |

Which board presses a button or holds a line for a test. Round 5 says a simple bench needs no extra boards; the dev-bench board plays the DUT's BLE counterpart, and GPIO and analog stimulus on it are future scope, needing a new `Action` variant upstream first ([embarch-dev-bench/open.md](../../../../../embarch-dev-bench/open.md)). The pin chip is reached from a host study's `Instrument` step ([Core decision 104](../../../../../embarch-core/decisions/instruments.md)), the dev-bench board from a dev-bench study, and **Core runs one study at a time and a host study cannot drive the dev bench** ([hil/03-test.md](../../../../hil/03-test.md#a-run) item 8). The leaf: [README.md](README.md); the Open item it answers: [03-instrument-pins.md](../../03-instrument-pins.md#open) item 7.

## In plain words

When a test needs a button pressed or a wake line pulled, does the box's pin board do it, or the separate radio test board on the bench?

- **A, the pin board:** every simple press is done by the box's pin board; the radio test board does radio only.
- **B, the radio test board:** it learns to drive lines too, and the pin board keeps reset and reading.
- **C, both:** the bench description says which board owns each line.
- **E, named buttons:** as A, and a test that says "press the user button" finds the pin board line for it from the board's adapter.

## The options

The leaf's A, B and C keep their letters; E is the innovative brief's. The leaf's **D, one board for both** (innovation 3, buildability 2), is left off: a new board with a radio and the gate role, whose gate boots only signed firmware, so every BLE firmware change would become a signed gate release (inference).

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. The pin chip takes every simple line stimulus; the dev-bench board stays BLE only** | Each stimulus an `Instrument` step on the chip | Core unchanged; the new code is chip firmware; the dev-bench board keeps the one job it was built for | A button press inside a BLE study is not possible this way (one study at a time, and a host study cannot drive the dev bench); a test that waits for a person to press a button still waits | 2 | 4 |
| **B. The dev-bench firmware gains the planned GPIO `Action`** | The chip keeps reset, boot and reads | Stimulus inside a BLE study | A new `Action` variant upstream first, then the dev-bench firmware, Core's wire and the study designer | 1 | 3 |
| **C. Both can, and the bench declaration says which board owns each line** | One declared map across two boards | Any line from either board | Line ownership is new to topology's bench description, Core needs a check that a study does not drive a line another board owns, and one act has two code paths | 3 | 2 |
| **E. Named hooks map to lines** | A, plus **a premade suite's named DUT hooks** ("press the user button", "hold wake") **get a third mapping** beside a shell command and an operator prompt ([hil/04-premade-suites.md](../../../../hil/04-premade-suites.md#decided)): a line on the pin chip, named by the adapter ([enclosure](../../hardware/enclosure/card.md)). The dev-bench board stays the BLE counterpart | A test that today stops for a person to press a button runs unattended on a bench whose adapter names that button; an operator prompt is the one thing in a HIL suite that guarantees a person must be there, and the commonest case goes; one door per act, since a hook mapped to a line expands to an `Instrument` step | The hook mapping gains a kind, a change to HIL's design, whose hook names are still to be drafted with the first suite (inference: cheaper now than once built); a pin is not a finger, so a capacitive button or one with no test point cannot be pressed by a line; observation prompts stay a person's; a press inside a BLE study still needs B | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate E, and the judge does.** E is 3: A's chip firmware, plus a new hook-mapping kind in HIL's design and wherever hooks are expanded into steps (inference: `embarch-api` or Core, unchecked). The briefs agree that the dev-bench board stays BLE and that B is the path for stimulus inside a BLE study when a test needs it.

## The innovative case

The goal is a box that keeps testing while the engineer is away, and an operator prompt is the one thing in a HIL suite that guarantees a person must be there. Mapping a hook to a line removes that for the commonest case, a button. The hook mapping already exists for the DUT's own acts, and it is where a line act plugs in without a new step kind in tests: the chip is reached from an `Instrument` step, so a hook mapped to a line expands to that step, and the dev-bench board keeps its BLE role and its serial link unchanged.

## The buildable case

A delivers round 5's "no extra boards" through the instrument door Core already has, with nothing changed upstream, and the dev-bench board keeps the one job it was built for. The gap is a stimulus inside a BLE study, which no test asks for today; when one does, B is the documented path, and nothing in A blocks it. D is a new board with a radio and the gate circuit, about 4–6 weeks (inference), and C needs line ownership in topology and a check in Core.

## Recommendation

**E** (recommended), **reached through A**: the chip takes every simple line stimulus as `Instrument` steps from the start, and a hook's third mapping, to a line the adapter names, is added to HIL's design while its hook names are still being drafted. It is the most innovative option the buildable case cannot sink: that case's pick is E without the mapping, and its one gap, a press inside a BLE study, is A's too and keeps B as its answer. **What choosing it costs:** a change to HIL's hook mapping and to the code that expands hooks into steps; an adapter that names its buttons; buttons no line can press; and B still to build the first time a test needs stimulus inside a BLE study.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **Where named hooks are expanded into steps today**, and so which repo gains the third mapping; unchecked.
2. **The first test that needs stimulus inside a BLE study**, which starts B.
3. **The same question is open in** [14-idea](../../../14-idea-box-is-an-instrument.md#open) item 6. Whether it links this card is left to the owner's session.
