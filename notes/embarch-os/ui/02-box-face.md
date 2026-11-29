# ui: the box's own face

**Status:** draft, 2026-11-29.

**The box's face** is whatever a person at the bench can see and touch on the box itself: status lights, perhaps a small display, and one or more buttons. Everything in this note is a recommendation or an inference; the owner has not answered any of it. It exists because two decisions point at it: **an act that is the person's should stay the person's**, and **the box already has pins of its own**.

## Decided

- **The box is an instrument**, with its own pins wired to the DUT ([round 5](../01-interview.md#round-5-the-box-on-its-own)). It already has GPIO (general-purpose input/output pins), so lights and a button cost little extra (inference).
- **The box is disposable and consequences ask** ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)). The face is one place where they can ask.

## Bench box

| Element | What it does | Why |
|---|---|---|
| **Status lights** (recommended) | Alive, busy, waiting on a person, model link down, error | A person passing the bench knows at a glance whether the box needs them |
| **A small display** (inference) | One line saying what the box is doing; the pairing code; its address on the LAN | Pairing in person needs something to read ([../network/02-pairing.md](../network/02-pairing.md)) |
| **An approval button** (recommended) | One press approves the pending consequence: a flash, a publish, a pairing | **An agent cannot press a button.** It is the strongest proof that a person was present ([../permissions/03-approvals.md](../permissions/03-approvals.md)) |
| **A physical stop** (inference) | Halts every hardware act now and holds the bench, like a machine's emergency stop | The bench can be made safe without a phone, a network or a model |

**A press proves presence, not intent** (inference): the display, or the remote surface, must say what the press approves, or the button approves whatever happens to be pending.

**The face shares the box's pin budget** with the instrument pins wired to the DUT ([../bench-box/03-instrument-pins.md](../bench-box/03-instrument-pins.md)). How many pins the face takes is a hardware question ([../bench-box/02-hardware.md](../bench-box/02-hardware.md)).

## Workstation

There is no face: the workstation has a screen. An approval that needs presence at the workstation would use whatever the workstation offers for that, such as a passkey (inference; the HIL notes have a passkey design on hold, [notes/hil](../../hil/README.md)).

## Ideas

- **A second approval path for the phone**, used only when the person is away from the bench, and recorded as remote (inference).
- **The button is the pairing button too**, so the box has one physical way to say "a person is here" ([../network/02-pairing.md](../network/02-pairing.md)) (recommended).
- **The stop is wired in hardware**, not through the OS, so it works when the OS is stuck (inference).
- **A light per bench role** (DUT, dev bench, probe) that shows which board the box is acting on right now (inference).

## Open

1. Which elements the box has: lights only, lights and a button, or a display as well.
2. Whether some consequences need the physical button and others accept a remote approval, and which.
3. Whether the stop is part of the OS or below it.
4. What the box does when an approval waits and no one comes: time out, keep waiting, or ask through the pipeline.
5. Whether the face is part of every box or an add-on board.
