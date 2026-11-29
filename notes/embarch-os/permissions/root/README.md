# permissions/root: root on the box against Core's root of trust

**The agent is root on the box, yet the HIL notes keep Core under its own OS account so that the agent cannot read its token: how are the two reconciled?**

## What the owner's decisions already fix

- **The disposable box**: the agent is root on the box, the box rolls back to a snapshot, and only acts with real consequences ask first; permissions follow consequences, not files ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)). **What "root on the box" covers was not asked**: [boot-image/02-snapshots.md](../../boot-image/02-snapshots.md#open) item 1 records that the owner has not confirmed it.
- **The HIL root of trust is decided** (owner, HIL review round 1): Core runs as a service under its own OS account, its binary where the engineer's account cannot write, its protected store (signing key, run log, confirmations, registered passkeys and, on an attested install, the identity store) readable and writable by Core's account alone ([hil/12-prevention.md](../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).
- **The agent in its own boundary** is the HIL notes' answer to a person's act: a dev container or an OS user of its own, holding an agent-scoped token only; the person's token is never mounted into it ([hil/12-prevention.md](../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot)).
- **An unattested Core is allowed**, and every report from it says so ([hil/12-prevention.md](../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).
- **The suite runs unchanged** ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)).

## The facts that bear on it

**From the suite's docs:**

- Against an agent that can act as the engineer's OS user, only something outside its reach separates the person from it: "a key held in hardware …, another device, or another OS account" ([hil/12-prevention.md](../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot)).
- Core holds two tokens, the agent's and the person's ([Core decision 109](../../../../embarch-core/decisions/auth.md)); an attested Core takes identity declarations from the person's token only (decision 132, same file).
- `install --service` registers only a binary a signed release listed, under Core's own account ([Core decision 157](../../../../embarch-core/decisions/platform.md)); a service Core keeps its key, logs and identity store in its own store (decision 129, [auth.md](../../../../embarch-core/decisions/auth.md)).
- The native Linux service path "ships as code and is not service-validated" ([embarch-token.md](../../../../embarch-token.md) §5).
- The HIL agent container is rendered by pure functions and has never been started; its image is assumed `x86_64` only, and an `aarch64` host is open ([embarch-umbrella decisions 62–64](../../../../embarch-umbrella/decisions/agent-container.md)). Today its agent half drops to uid 1000 with no capabilities after a root entrypoint applies the firewall (decision 63).
- The consequence gates the box already has: Core's HTTP API for the bench, the box's network egress for push, send, publish and the model link, and the stores kept outside the snapshot ([permissions/01-consequences.md](../01-consequences.md#how-the-os-tells-them-apart)).

**From the web** (cited in the briefs; the innovative brief's were read from search summaries, to be confirmed against each page):

- Rootless Podman maps a container's root to the first uid of the user's subordinate range on the host ([Red Hat](https://www.redhat.com/en/blog/rootless-podman-user-namespace-modes)).
- Firecracker gives a guest a virtio-vsock device whose ports map onto host Unix sockets, so a guest's only path to Core can be one socket ([vsock.md, a fork's copy](https://github.com/roypat/firecracker/blob/main/docs/vsock.md)).
- The TS3USB221 switches high-speed USB 2.0 lines and its OE pin disables it ([TI datasheet](https://ti.com/lit/pdf/scds220)).
- Ed25519 verification takes 174.1 ms on an RP2040 at 125 MHz with CycloneCRYPTO ([Oryx benchmark](https://www.oryx-embedded.com/benchmark/raspberrypi/crypto-rp2040.html)), and 40 ms with Monocypher on an nRF52840 ([arXiv 2106.05577](https://arxiv.org/pdf/2106.05577)).
- Apple's Secure Enclave works only with NIST P-256 keys ([Apple](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave)). P-256 verification time on a small chip was not measured by either brief (inference that it differs from Ed25519's).

**Inferences, marked in the notes:** a root agent on the same OS as Core can read and write Core's store ([permissions/01-consequences.md](../01-consequences.md#bench-box)); whether a firewall can sit outside a rootless container so that root inside cannot change it is unmeasured ([buildable brief](../../workflow/passes/2026-11-29-keystones/buildable.md#open), item 6).

## Links

- Source note: [12-idea-disposable-box.md](../../12-idea-disposable-box.md#the-tension), Open item 1; the same question as [kernel/02-what-the-box-needs.md](../../kernel/02-what-the-box-needs.md#open) item 2 (K6), [permissions/01-consequences.md](../01-consequences.md#open) item 6 and [boot-image/02-snapshots.md](../../boot-image/02-snapshots.md#open) item 1.
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md#permissionsroot), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md#permissionsroot).
