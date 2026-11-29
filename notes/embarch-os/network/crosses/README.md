# network/crosses: what the remote pipeline carries

**What does the remote pipeline carry between the box and the workstation: typed requests, a shell, the suite's own HTTP, or something else?**

## What the owner's decisions already fix

- **The question is open**: "later on we'll have a better idea of what to pick here"; "intents and evidence, no remote shell" was recommended and not taken ([round 4](../../01-interview.md#round-4-the-fork)).
- **EmbArchOS owns its remote pipeline, on the LAN first and over the internet after** (the owner's own proposal, [round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)); it joins the two roles ([round 4](../../01-interview.md#round-4-the-fork)).
- **The engineer's agent hands the box's agent work, agent to agent** ([round 4](../../01-interview.md#round-4-the-fork)), so something has to carry a task and its report.
- **Plans run, reasoning waits** ([round 5](../../01-interview.md#round-5-the-box-on-its-own)): the box keeps working while the network is down.
- **The suite runs unchanged** ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)): Core's HTTP API with its bearer token keeps working as it does today; the pipeline is the transport under it or beside it.
- **Permissions follow consequences** ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)): what crosses decides how much of a request the consequence model can see.

## The facts that bear on it

- **Core binds `127.0.0.1` by default**; widening is `embarch-umbrella setup`'s job ([Core spec](../../../../embarch-core/spec.md) §2).
- **The token crosses in cleartext**: "There is no TLS anywhere in this path" ([embarch-token.md](../../../../embarch-token.md) §3). A Core on a real LAN box has no local token file, so a client needs explicit config (§2), which `embarch-api` takes as `[core] base_url` and a token ([embarch-api config](../../../../embarch-api/interfaces/config.md)).
- **Before sending a token, a client has Core sign a fixed-frame challenge** (`POST /auth/challenge`) so it knows which Core answers ([embarch-token.md](../../../../embarch-token.md) §3, Core decision 110). That this works the same through a tunnel is inference.
- **One rule is kept from today**: no cloud model between the owner and real hardware without the owner's identity on the request ([embarch-remote-surfaces.md](../../../../embarch-remote-surfaces.md), as carried in [network/01](../01-remote-pipeline.md#how-this-differs-from-today)).
- **The pipeline's recommended shape**: pair once in person, sign every request with who sent it, encrypt on the LAN too, no inbound port on the internet ([network/01](../01-remote-pipeline.md#bench-box), recommended). The pipeline maps a paired identity onto Core's agent or person token, so Core never sees a remote caller ([network/02-pairing.md](../02-pairing.md#bench-box), inference).
- **The HIL exchange door**: the agent pushes to a bare `exchange.git` the person fetches from, because a fetch runs nothing the other side holds ([hil/12-prevention.md](../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot)).
- **From the web** (cited in the briefs): WireGuard has been in the mainline Linux kernel since 5.6 ([announcement](https://lists.zx2c4.com/pipermail/wireguard/2019-December/004704.html)); a git bundle moves objects and refs offline, can be incremental, verified with `git bundle verify`, and fetched from ([git-bundle](https://git-scm.com/docs/git-bundle)).
- **EmbArch runs with no EmbArch cloud service or account**, so a relay EmbArch hosted would be one ([15-idea-own-remote-pipeline.md](../../15-idea-own-remote-pipeline.md)).

## Links

- Source note: [network/03-what-crosses.md](../03-what-crosses.md), Open item 1; the pipeline itself: [network/01-remote-pipeline.md](../01-remote-pipeline.md), [network/02-pairing.md](../02-pairing.md).
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md#networkcrosses), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md#networkcrosses).
