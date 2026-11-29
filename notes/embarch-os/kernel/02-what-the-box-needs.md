# kernel: what the bench box needs from any base

**Status:** draft, 2026-11-29.

The test the base options in [01-base-options.md](01-base-options.md) are held to. Each line states what the bench box needs and which decision asks for it. **The list is recommended; the owner has not reviewed it.**

## Decided

The decisions the list is derived from, all the owner's:

- **The box owns the probes and serial ports, and runs the suite unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds), [round 4](../01-interview.md#round-4-the-fork)).
- **Its own pins are wired to the DUT** ([round 5](../01-interview.md#round-5-the-box-on-its-own)).
- **It builds from a commit** ([round 4](../01-interview.md#round-4-the-fork)).
- **It is disposable**: root, snapshots, rollback ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **It runs Linux twice** ([kernel/family](family/card.md), 2026-11-29): a host Linux kernel owns the bench, and the agent's world is a virtual machine with its own Linux kernel. **The agent is root of that machine, and nobody is root of the host** ([permissions/root](../permissions/root/card.md), 2026-11-29), which is how K6 is met.
- **It has its own remote pipeline** ([round 3's fork](../01-interview.md#round-3-human-view-agent-view-trust-audience)) **and reaches a cloud model** ([round 1](../01-interview.md#round-1-method-scope-layout-model)).

## The needs

| # | The base must give | Asked for by | Note |
|---|---|---|---|
| K1 | **USB host with the probe and serial drivers** the bench uses: debug probes, USB serial bridges, USB CDC ACM (the standard USB serial class) | Core, unchanged | Inference: the hardest to reproduce on a new kernel |
| K2 | **Stable device names** across reboots and replugs, so "the DUT's console" stays the same port | Core and `embarch-topology` ([embarch-topology/spec.md](../../../embarch-topology/spec.md)) | Today's suite already works around unstable names (inference) |
| K3 | **GPIO** with a safe state at boot | The box's pins ([bench-box/03-instrument-pins.md](../bench-box/03-instrument-pins.md)) | Outputs must stay inputs until the OS takes them |
| K4 | **Edge timestamps** on a clock the rest of the run uses | The pins as an instrument | Precision to be decided |
| K5 | **Snapshots of the whole system, and rollback** | The disposable box ([boot-image/02-snapshots.md](../boot-image/02-snapshots.md)) | Inference: a copy-on-write filesystem or an image with a writable overlay |
| K6 | **Isolation** between the agent's work and the services that own the bench | The disposable box: root for the agent must not mean root over Core's lease | The agent being root and Core being protected pull against each other; see Open |
| K7 | **The vendor flashing tools** Core delegates to | Core, unchanged ([embarch.md](../../../embarch.md) §3) | Inference: closed-source vendor tools usually need a Linux userland |
| K8 | **The toolchains** for an on-box build | Builds from a commit | Inference: the same constraint as K7 |
| K9 | **Fast boot to a working bench** | Plans run while reasoning waits; a rollback that is quick to recover from | A target in seconds, to be set |
| K10 | **Networking for the pipeline and the model link**, with nothing listening on the internet | The remote pipeline ([network/01-remote-pipeline.md](../network/01-remote-pipeline.md)) | Outbound only, as recommended in the interview |

## Bench box

K1, K7 and K8 decide most of the question: they are the needs a Linux userland meets as it is, and a new kernel meets only after a port (inference). **K6 is the need no option meets for free**: the box's agent is root, yet the bench lease and Core's state must survive the agent's mistakes.

## Workstation

**Not designed yet: the box comes first** (owner, [round 4](../01-interview.md#round-4-the-fork)). Inference: the workstation needs K10 and little else from this list, since it does not own the bench.

## Ideas

- **Score each base option against K1–K10** in the round that decides the base, and record the score in [01-base-options.md](01-base-options.md) (recommended).
- **Run Core outside the agent's reach**: Core and the pipeline in a protected part of the system the agent cannot change, and everything else the agent's to break (recommended answer to K6).
- **Rollback excludes the bench record**, which survives every rollback (recommended; see [filesystem/03-evidence.md](../filesystem/03-evidence.md)).

## Open

1. Whether K1–K10 is the full list, and which are must-haves for the first proof.
2. How K6 is met: what "root" means for the agent when Core must stay protected. → see [permissions/root](../permissions/root/card.md)
3. The boot-time target for K9.
4. The timestamp precision for K4, and whether the base can meet it without a real-time core.
5. Whether K7 rules out a processor family for the box ([bench-box/02-hardware.md](../bench-box/02-hardware.md)).
