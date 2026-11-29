# permissions: who is asking

**Status:** draft, 2026-11-29.

A consequence that asks first needs to know who is asking and who answers. **EmbArchOS has more actors than one engineer at one computer**, and the box is a separate machine from the workstation, which changes how the suite's tokens work today.

## Decided

- **The box has its own agent, and the engineer's agent hands it work agent-to-agent** (round 4, [01-interview](../01-interview.md#round-4-the-fork)).
- **Consequences ask first** (round 3), so there is always a person who answers.
- **The suite runs unchanged** (round 2): Core keeps its own token check.
- **The owner's bench first** (round 3): one person.
- **What the pipeline carries is open** (round 4). Signing every request with who sent it was recommended in the round-4 discussion and has not been answered.

## The actors

| Actor | Where it runs | What it may do (recommended) |
|---|---|---|
| **The engineer** | A paired device, or at the box | Grant, approve, declare which board is which |
| **The box's agent** | On the box, with reasoning in the cloud | Everything free; consequences ask |
| **The workstation's agent** | On the workstation, across the pipeline | Hand the box tasks; read results |
| **The plan runner** | On the box, with no model | Run an approved plan's acts, under the person's grant |
| **Core** | On the box | Owns the bench; signs its own records |

## Today

**Core holds two tokens, the agent's and the person's, and each request carries the scope its token names** ([embarch-token.md](../../../embarch-token.md) §1, [Core decision 109](../../../embarch-core/decisions/auth.md)). **On an installed service Core, the routes that declare which board, probe, instrument or signal is which refuse the agent's token** (Core decision 132, same file). **Two tokens is current**: Core's decisions are its current truth, and the line "one token still serves agent and person alike" under goal 2 of the goals notes ([goals](../../goals/00-goals.md)) predates them.

The tokens are opaque strings: not signed, with no expiry. **A Core on a real LAN box has no local token file for a client to discover**, so that case needs explicit configuration ([embarch-token.md](../../../embarch-token.md) §2). The bench box is that case.

## Bench box

What changes on the box:

1. **Two agents, not one.** Core's scopes say *agent* or *person*. EmbArchOS adds *which* agent: the box's or the workstation's. The two may deserve different rights. The box's agent works inside the disposable box; the workstation's agent asks from outside it (inference).
2. **The person is not at the box.** Their acts arrive over the [pipeline](../network/README.md), so their identity has to travel with each act.

**Signing each request** (recommended): every actor holds a key, made at [pairing](../network/02-pairing.md), and every request through the pipeline is signed. **The OS checks the signature in front of Core and maps the sender to the matching Core token**, the person's scope or the agent's. Core stays unchanged, keeps checking bearer tokens, and never needs to know a pipeline exists (inference).

**The plan runner acts under the person's grant, not the agent's** (recommended): when a person approves a plan, its flashes are the person's acts carried out later, and the record says so.

## Workstation

Not designed yet: the box comes first (owner, round 4). The workstation's agent is a new client of the box. Today the suite has no notion of an agent on another machine. The nearest is embarch-api reaching a Core it was configured for ([embarch-token.md](../../../embarch-token.md) §2).

## Ideas

- **The person's key never sits on the box** (recommended): it stays on a paired phone or laptop, or in hardware (a passkey). That is what keeps a root agent on the box from acting as the person ([03-approvals.md](03-approvals.md)).
- **Every record names the actor** (recommended): the bench journal and Core's records say person, box agent, workstation agent or plan runner, not only "a token".
- **Keys that expire** (inference): unlike today's tokens, a pairing key could carry a lifetime and be renewed over the LAN.

## Open

1. Whether the box's agent and the workstation's agent get different rights, and which.
2. Signing at the pipeline, in front of Core, or a change to Core itself (which round 2's "unchanged" rules out).
3. Whether the plan runner is an actor of its own or the person's grant replayed.
4. Key lifetime, rotation, and what happens when a paired device is lost.
5. How a second engineer would fit later, beyond the owner's bench.
6. Whether the cloud model provider's account is an identity the OS tracks (who is paying for the tokens).
