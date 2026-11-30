# boot-image/build-site: where the images are built

**Where are the host and guest images built from their definition: on the box itself, on the workstation, or in a CI service from which the box downloads a signed result?**

## What the owner's decisions already fix

- **EmbArchOS is a repository**: the sealed host image and the guest image are built from one pinned definition at a commit; **an OS update is a commit the person signs**, booted into the second slot and kept only if a smoke plan passes; the first proof runs a stock host and guest, and the definition is written after ([kernel/base](../../kernel/base/card.md)).
- **The host has no login and changes only by an image the person approves** ([permissions/root](../../permissions/root/card.md)).
- **Nothing crosses the pipeline as a request**: two signed logs, replicated ([network/crosses](../../network/crosses/card.md)).
- **The model is in the cloud** ([round 1](../../01-interview.md#round-1-method-scope-layout-model)); an update is never needed to change it ([03-updates.md](../03-updates.md#decided)).

## The facts that bear on it

- **The suite's own releases are built and signed in CI**: Sigstore keyless signing from GitHub Actions, one signed manifest per suite release, decided 2026-11-16 ([release-signing proposal](../../../../embarch-release-signing-proposal.md)); `embarch install-core` checks a release in an admin-only staging folder before installing ([umbrella commands](../../../../embarch-umbrella/spec/commands.md)).
- The images are pinned, not bit-identical, so each result records the image hash beside the commit ([kernel/base](../../kernel/base/card.md)); the tool that defines them is open (its Open item 2).
- `systemd-sysupdate` updates an OS by A/B slots, keeps several versions, and verifies downloads by default ([systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html)).
- The note's idea: **the image is a manifest, not a disk dump**; two boxes with the same manifest are the same box ([01-image.md](../01-image.md#ideas)).
- **Inference**: building an image on the box needs its package sources reachable, and time on a laptop-class CPU nobody has measured.

## The options

- **A. On the box.** The box builds its own next images from the definition at a signed commit.
- **B. In CI.** EmbArch's CI builds and signs the images as it does suite releases; the box downloads and checks them.
- **C. On the workstation.** The engineer's machine builds them and sends them over the pipeline as objects.
- **D. Both, compared.** Built in CI and rebuilt on the box; installed only when the two hashes agree.
- **E. Split by image.** The host downloaded whole and signed; the guest built on the box from its definition.

## Source

[01-image.md](../01-image.md#open), Open item 3: whether the image is built locally from a manifest or downloaded whole.

The decision card: [card.md](card.md).
