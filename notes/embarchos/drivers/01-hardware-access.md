# drivers: what Core needs from the box

**Status:** draft, 2026-11-29.

**Core runs unchanged, so the bench box does not get new probe drivers. It gets an OS that gives Core everything Core expects from a host, plus a few things around Core that only an agent-first OS would add.**

## Decided

- **The suite runs unchanged** (round 2, [01-interview](../01-interview.md#round-2-base-suite-unit-of-work-builds)). Core keeps owning the debug probe, the DUT's USB bootloader, the DUT serial console and the dev-bench serial link, behind its HTTP API ([embarch-core spec](../../../embarch-core/spec.md) §1).
- **What the box boots on is open** (round 2) → [kernel/](../kernel/README.md).
- **Builds run on the box, from a commit** (round 4), so the toolchains live beside the probes.
- **The box is disposable** (round 3): the agent may install anything, and a rollback undoes it.

## What Core expects from a host

Taken from Core's own docs. Whether each holds on the box is inference until it is tried.

| Core expects | From | On the box |
|---|---|---|
| USB access to probes and serial adapters, under Core's own service account | [Core spec](../../../embarch-core/spec.md) §1, §3 | Device rules that give Core's account the devices and no other account (inference, Linux) |
| An OS service that starts Core at boot, under its own account | [Core spec](../../../embarch-core/spec.md) §3 | The image's init system runs Core before anything else (recommended) |
| The vendor flashing tools Core delegates to for chip families where it does not use probe-rs | [Core decision 36](../../../embarch-core/decisions/flash-backend.md) | Installed in the image at pinned versions (recommended) |
| A data folder and, for an installed service, a protected store it never creates itself | [Core spec](../../../embarch-core/spec.md) §3 | Kept outside the snapshot the agent can roll back ([boot-image/02-snapshots.md](../boot-image/02-snapshots.md)) |

**Whether each vendor flashing tool and probe library ships for the box's processor is unknown** (inference). If the box is an ARM board, every tool Core delegates to needs a build for 64-bit ARM Linux. Check this tool by tool before the hardware is chosen ([bench-box/02-hardware.md](../bench-box/02-hardware.md)).

## Bench box

**On the box, Core and its clients share one host** (inference, if the base is Linux). The bridging between a Windows Core and a WSL2 client that the token and topology code carry today ([embarch-token.md](../../../embarch-token.md) §2) has nothing to bridge there. **The real network hop moves to the box–workstation link**, which is the case embarch-token.md says no file convention can cover.

What an agent-first OS adds around an unchanged Core (recommended):

1. **Device events in the agent's view.** "Probe `<serial>` unplugged at 14:02" appears in the change feed ([shell/01-agent-view.md](../shell/01-agent-view.md)), so the agent stops guessing why a flash failed.
2. **The flashers ship in the image.** The agent never installs a flasher, so a vendor tool is the same version on every run, and the [evidence](../filesystem/03-evidence.md) can name it.
3. **Power to a probe without a person.** Some USB hubs can switch a port's power (inference). The OS could power-cycle a hung probe as a consequence that asks, with no one unplugging a cable.
4. **A health check at boot.** The box confirms every enrolled probe and port answers before it accepts work, and reports what is missing.

## Workstation

Not designed yet: the box comes first (owner, round 4). In the two-role layout the workstation may have no bench attached at all (inference). Whether it keeps a Core of its own, for a second bench on the engineer's desk, is open.

## Open

1. Which vendor flashers and probe libraries have builds for the box's processor; this decides between an ARM and an x86 box.
2. Whether the image pins tool versions, and who updates them ([boot-image/03-updates.md](../boot-image/03-updates.md)).
3. Whether power-switching hubs are part of the box, and whether a power cycle is a consequence.
4. Whether the workstation keeps its own Core.
5. Where Core's protected store lives relative to the agent's root ([permissions/01-consequences.md](../permissions/01-consequences.md)).
6. Whether device events come from the OS or from Core's `GET /status`, given that Core runs unchanged.
7. How many probes and serial adapters one box serves before USB bandwidth or power becomes the limit (inference; to measure).
