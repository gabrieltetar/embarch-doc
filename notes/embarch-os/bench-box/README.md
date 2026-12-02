# notes/embarch-os/bench-box: the simple box at the bench

**The first machine EmbArchOS runs on, and the one designed first** (owner, [round 4](../01-interview.md#round-4-the-fork)). It is a small computer that sits at the bench, owns the debug probes and serial ports, builds firmware from a commit, runs tests and has its own LLM agent. Nobody develops firmware on it; the engineer works on the [workstation](../workstation/README.md) and reaches the box through the [remote pipeline](../network/README.md). This folder holds the machine itself: what it is for, what it is made of, the pins it wires to the DUT and the smallest box that proves the idea. The software it runs is described layer by layer in the OS folders, each of which covers the bench box first. It serves N2 (act on hardware), N3 (act on software without fear), N7 (keep working without the model) and N9 (prove what it did) from [02-method.md](../02-method.md#step-1-what-the-agent-needs).

## Files

| File | Subtopic |
|---|---|
| [01-role.md](01-role.md) | What the box is for, what it does on its own, and what it never does |
| [02-hardware.md](02-hardware.md) | The class of computer: memory, storage, USB, power; ARM board or small x86 PC, left open |
| [03-instrument-pins.md](03-instrument-pins.md) | The box's own pins on the DUT: reset, boot lines, reading signals, and protecting both sides |
| [04-minimum-box.md](04-minimum-box.md) | The smallest box that proves the idea, and what it leaves out |
| [first-hunt-search.md](first-hunt-search.md) | The search for the first hunt's real regression, under WSL |
| [t480-measured.md](t480-measured.md) | What the first box measured: its hardware, guest boots, builds, snapshots, guests beside a build |
