# network: pairing

**Status:** draft, 2026-11-29.

**Pairing** is how the bench box learns which people, machines and agents may reach it through the [remote pipeline](01-remote-pipeline.md), and how it tells them apart afterwards. It is the trust root of the pipeline: everything a request may do starts from the pairing that let it in.

## Decided

- **The box is disposable and consequences ask** ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)), so the pairing decides who is asked, and who may answer.
- **The owner's bench first**, inside one engineer, one Core, one machine ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)): a handful of pairings, not a directory of users.
- **The pipeline is the OS's own** ([round 4](../01-interview.md#round-4-the-fork)).

## Bench box

Three ways a device could be let in:

| Option | How | For | Against |
|---|---|---|---|
| **In person, once** (recommended) | A button press on the box, a short code on the box's face typed on the workstation ([../ui/02-box-face.md](../ui/02-box-face.md)), or a cable between the two. Keys only after that | Presence at the bench is proof an agent cannot fake; no third party; no password to leak | Pairing a new phone means a trip to the bench |
| **An account** | Both ends sign in to a service that vouches for them | Pair from anywhere | A third party sits in the trust chain; the service is a new dependency the box cannot run without |
| **Copied keys** | The engineer copies a public key file onto the box, as with SSH | Familiar, no new mechanism | Copying a key onto a box with no screen needs a way in first; easy to get wrong |

**What gets its own key** (recommended): the person, each of the person's devices, the workstation's agent, and the box's own agent. Core today has two scopes, the agent's token and the person's, and no identity within a scope ([embarch-token.md](../../../embarch-token.md) §3). Separate keys would let the box say *which* agent asked, and let an approval prove that the person gave it rather than an agent ([../permissions/02-identity.md](../permissions/02-identity.md)).

**How a key meets Core** (inference): the pipeline ends on the box, and Core's tokens stay on the box's loopback. The pipeline maps a paired identity onto the agent's or the person's token. Core then runs unchanged ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)) and never sees a remote caller.

**Unpairing**: revoking one key, such as a lost phone or a retired laptop, must not need the others re-paired (recommended).

## Workstation

Not designed yet: the box comes first ([round 4](../01-interview.md#round-4-the-fork)). The workstation would keep its keys where the person's and the agent's cannot be swapped: two stores, not one file (inference).

## Ideas

- **Pairing is a consequence**: the act that adds a key is itself approved on the box's face, never through the pipeline it extends (recommended).
- **A pairing expires** unless the person renews it at the bench, for a box that travels between labs (inference).
- **An agent can be paired for one task only**, with its key retired when the task ends ([../processes/01-unit-of-work.md](../processes/01-unit-of-work.md)) (inference).

## Open

1. Which of the three options, or which mix (in person for the person's keys, a copied key for an agent's).
2. Whether a rollback to a snapshot keeps the pairings, which it should if the box is to stay reachable after one ([../boot-image/02-snapshots.md](../boot-image/02-snapshots.md)); where the pairings live so that it does.
3. Whether a factory reimage forgets every pairing, as a deliberate "start over".
4. How many keys the person holds: one per device, or one person key that devices borrow.
5. Whether the box's own agent needs a pipeline key at all, or only acts locally.
6. What the box shows when an unknown device tries to pair.
