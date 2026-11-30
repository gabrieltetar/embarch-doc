# bench-box/role/submitters: Does the box take work only from the engineer's agent, or also directly from the engineer?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/role/submitters` |
| State | decided |
| Depends on | `network/crosses`, `permissions/root` |
| Unblocks | `bench-box/role/self-start` |
| Recommended | E |

Who may hand the box work, and how the box knows who did. Round 4 decided the engineer's agent hands the box's agent work; the first proof's step 1 has the engineer hand it over directly, and since round 8 the engineer may also work inside the box's own guest. The answer decides what a task object carries, which of Core's two scopes it maps to, and what a standing order would be. The leaf: [README.md](README.md); the Open item it answers: [01-role.md](../../01-role.md#open) item 1.

## The options

The leaf's A, B and D keep their letters; E is the innovative brief's. The leaf's **C, two doors** (the engineer through `embarch-ui` or the task page, the agent through the task route; innovation 1, buildability 3) is left off: it is two write paths for one act, and the second sits in a task page the owner decided is read-only for the first box ([ui/surface](../../../ui/surface/card.md)).

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. The engineer's agent only** | The engineer asks their agent, which hands the box work | One key, one sender; round 4's agent-to-agent hand-off as the only door | The proof's step 1 is the engineer's own hand-off, so the workstation agent's side must exist before the proof starts; an engineer working inside the box's guest cannot hand it work at all | 2 | 4 |
| **B. Both, as one kind of signed task object** | The engineer and the engineer's agent call the same small CLI, which hashes the task, signs it with `ssh-keygen -Y sign` and posts it to the route; the key that signed it says who asked | [network/crosses](../../../network/crosses/card.md) already writes every task as a signed, hash-named object, so B is a second public key in the allowed-signers file (inference: about a hundred lines). One code path serves the proof's step 1 and the main-PC trial `processes/unit` waits on | While both keys are files in the engineer's workstation account, "who asked" is the signer's claim, the limit Core's unattested label already states ("person's acts not protected", [hil/12-prevention.md](../../../../hil/12-prevention.md)). Says who, never how much | 3 | 4 |
| **D. Any holder of a paired key** | The engineer, the engineer's agent, or an automated source such as a CI job on a push | Admits the third submitter a bench will meet | A paired key is all or nothing; a CI job asking for bench time is work nobody asked for per run, which is [self-start](../self-start/card.md)'s question | 2 | 3 |
| **E. Delegated capabilities** | **The engineer's key is the only root.** Every other submitter (the engineer's agent, a CI job, later a teammate) holds a key for which the engineer signed a capability: which task kinds, which projects and benches, how many bench hours and tokens a day, until when. A task carries its chain; the box checks it before queueing and keeps it with the result. A revocation is one signed object | One record answers who may submit, how much, and which of Core's two scopes a task maps to: a delegated task maps to the agent's scope and only the person's own signature to the person's, so a go can never arrive through a delegated key. It makes a task typed inside the guest tell-apart only when signed off the box, and a standing order safe: a capability the person signed for the box itself | A capability format, its revocation and a chain check in the runner; expiry needs a clock (the host has one, the gate chip has no trusted one, [permissions/root](../../../permissions/root/card.md) Open item 3); a revoked key keeps working until the revocation is copied; a budget in tokens rests on per-run usage nobody has checked the runtime reports ([processes/unit](../../../processes/unit/card.md) Open item 2) | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate E, and the judge does.** E is 3: the capability and its chain check are new code in one place, the runner, but its budget half rests on token accounting nobody has checked, and the first box runs a task route, not the replication a revocation travels by. The briefs do not disagree on a number they both gave; they disagree on whether B is the answer (buildable) or E's first stage (innovative).

## The innovative case

The leaf asks who may submit, which is a list. The decided signed logs let it ask how much each may submit, which is a capability in the classic OS sense: a token naming what its holder may do. E adds one thing to what [network/crosses](../../../network/crosses/card.md) and [permissions/root](../../../permissions/root/card.md) already decided: the person's key can sign a bounded right for another key. That one record closes the gap the leaf names, where a task typed in the guest looks like one the box's agent wrote, and it is how [self-start](../self-start/card.md) becomes safe: a standing order is a capability the person signed for the box itself, and a budgeted delegation is what keeps the agent's night bounded.

## The buildable case

The first box writes every task as a signed, hash-named object anyway, so B is that decision with a second public key: the engineer and the engineer's agent call the same CLI, sign with stock `ssh-keygen -Y sign`, and the box verifies against an allowed-signers file ([ssh-keygen(1)](https://man7.org/linux/man-pages/man1/ssh-keygen.1.html)). It serves the proof as written and the main-PC trial with one code path. Its honest limit is that "who asked" is a claim while both keys sit in one account; the strong form needs a different key, not a different object, since OpenSSH's `ecdsa-sk` keys live on a FIDO token and sign with a tap ([OpenSSH 8.2](https://www.openssh.com/txt/release-8.2)). A delegation format is premature with one engineer and one agent, and B closes nothing.

## Recommendation

**E** (recommended), **reached through B**: the first box runs B, one object type, one route and an allowed-signers file holding the engineer's key and the engineer's agent's key; the agent's entry becomes the first capability, signed by the engineer's key with kinds, benches, a window and an expiry, the day [self-start](../self-start/card.md) gives the box its first budget. It is the most innovative option the buildable case cannot sink: that case's objection is that delegation is premature, and its own pick is E's first stage, writing the same object E later wraps in a chain. **What choosing it costs:** a capability format and a chain check in the runner; revocation that waits on replication; an expiry counted on the host's clock until the gate has one it trusts; budget fields that only mean something once token use is recorded; and, until the person's key leaves the workstation account for a token or a phone, a "who asked" that remains a claim.

## Decision

Owner, 2026-11-29: **E, reached through B.** The engineer's key is the only root; every other submitter, the engineer's agent first, holds a capability the engineer signed (task kinds, projects, benches, a daily budget, an expiry). The first box runs B: one signed task object, with the engineer's key and the agent's key in an allowed-signers file.

## Open

1. **The person's key type** ([permissions/root](../../../permissions/root/card.md) Open item 2), and whether `ssh-keygen -Y sign` signs with an `ecdsa-sk` key held on a FIDO token (buildable brief, unchecked).
2. **Where the engineer's key lives** so that a signature means a person acted: a FIDO token or a phone, not a file beside the agent's key.
3. **The same question is open in two other folders**: [workstation/02](../../../workstation/02-handing-work-to-the-box.md#open) item 2 and [17-idea](../../../17-idea-agent-to-agent.md#open) item 4. Whether those items link this card is left to the owner's session.
