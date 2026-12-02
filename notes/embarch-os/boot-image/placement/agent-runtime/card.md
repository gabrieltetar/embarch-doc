# boot-image/placement/agent-runtime: Does the agent runtime sit in the sealed host, or in the guest where the agent can change it?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/placement/agent-runtime` |
| State | decided |
| Depends on | `permissions/root`, `kernel/base`, `shell/view`, `network/crosses`, `boot-image/placement/journal` |
| Unblocks | `boot-image/updates/trigger`, `boot-image/updates/rollback` |
| Recommended | F |

Where the program that is the box's agent, and calls the model, sits. The worry behind the item: **an agent that can update its own runtime can change its own limits** ([03-updates.md](../../03-updates.md#open), item 2). The answer decides where the model credential, the token budget and the record of what the model was asked live, and whether the decided digest ([shell/view](../../../shell/view/card.md)) holds for any runtime. The leaf: [README.md](README.md); the Open items it answers: [01-image.md](../../01-image.md#open) item 2, its agent-runtime part, and [03-updates.md](../../03-updates.md#open) item 2.

## The options

The leaf's B, C and D keep their letters; F is the innovative brief's. The leaf's **A, in the agent's layer** (innovation 2, buildability 5), is left off: a native install updates itself, and every limit kept in the runtime sits within the agent's reach; F keeps A's freedom and moves the limits. **E, two runtimes** (3, 2), is left off as D's unbuilt host loop plus Claude Code in the guest: two runtimes to keep current.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. Pinned in the guest image** | The definition names the runtime's version; Claude Code is installed at that version with `DISABLE_UPDATES` set; only a new guest image moves it | All stock: the native installer takes a version number, and `DISABLE_UPDATES` blocks every update path, where `DISABLE_AUTOUPDATER` stops only the background check ([setup](https://code.claude.com/docs/en/setup), read 2026-11-29) | Pinned at boot, not protected: root in the guest can change the running copy, and an administrator of the machine can edit the managed settings source ([managed settings](https://code.claude.com/docs/en/managed-settings.md)); the credential and the budget sit in the guest | 1 | 5 |
| **C. Runtime in the guest, limits on the host** | A model gateway on the host holds the credential, meters tokens and enforces the budget; a host firewall rule makes it the guest's only route to the model; Claude Code points at it with `ANTHROPIC_BASE_URL` ([LLM gateways](https://code.claude.com/docs/en/llm-gateway)) | The three limits that matter, credential, budget and route, are out of the guest's reach whatever runs there; one new service in the box layer; where `processes/unit`'s spending per task can land | A gateway that does not forward new capabilities breaks the matching features, so it has to keep pace with Claude Code (the gateway docs, as the innovative brief read them); on a sealed host each fix is a host image the person signs (inference) | 3 | 4 |
| **D. Runtime on the host** | The runtime runs sealed on the host and acts into the guest through one narrow channel | Nothing in the guest can change it | Claude Code's tools run where Claude Code runs, so every shell call would cross a channel nobody has built, or the host runs an OS-native loop: 2 to 3 months to reach what Claude Code headless does on its first day (inference), and a bug in the loop is a bug on the sealed side | 3 | 2 |
| **F. The host is the model's only door** | C, and the gateway is also where the OS meets every reasoning step: it opens and closes each step with a budget, adds the OS's digest to the start of each step, and writes every request and reply to the task's log. The runtime in the guest is free to change; a change the agent wants kept is a diff it proposes ([kernel/base](../../../kernel/base/card.md)) | Whatever runtime the agent runs, a newer Claude Code or a loop it writes, the OS sees, bounds and keeps every exchange; the engineer can replay exactly what the model was asked and answered behind any result; the digest holds for a runtime built for a person at a terminal | Adding the digest to a request may disturb the runtime's prompt caching or its expectations (inference, unmeasured); every exchange is stored, and prompts carry code and logs; C's pace problem | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 3.** F is C's gateway (4) plus two features in that same gateway: logging every exchange, which a gateway already does by its docs, and adding the digest to each request, which is unproven but has the decided fallback, the digest as a tool the agent calls first ([shell/view](../../../shell/view/card.md)). The briefs agree that the limits belong on the host; the buildable brief adds B's pin to C, and the innovative brief adds the record and the digest.

## The innovative case

F answers the worry by putting every limit where the runtime is not: the credential, the budget, the step boundaries, the digest and the record of what was asked all sit on the host, and the guest's network reaches the model only through it. The agent may then improve its own runtime and nothing it changes raises a limit. The OS composes the opening context at the wire, so the decided view holds for any runtime without its cooperation (inference: it needs the gateway to add to the request). "The model is a device the OS calls" becomes literal: the model is a device on the host, and the guest holds a driver for it. No bench computer keeps a replayable record of every model exchange behind a result.

## The buildable case

On this box the limits that matter are the model credential, the token budget and the route to the model, and C puts all three on the host, where root of the guest cannot reach. The runtime stays Claude Code in the guest at a named version with `DISABLE_UPDATES` set, so the guest image names its version, and the agent reaches Core through `embarch-api`'s MCP tools as today. For the first proof B alone is enough, an afternoon (inference); the gateway is the next box-layer part. D and E mean an OS-native loop, months of work and a second runtime to keep current with every model change.

## Recommendation

**F** (recommended), **reached through C with B's pin**: the first proof pins Claude Code in the guest image; the host gateway follows with its firewall rule, and logs every exchange from its first day; adding the digest at the wire is tried once the gateway exists, and dropped for the digest tool if it breaks caching or features. It is the most innovative option the buildable case cannot sink: that case's own pick is F's first two stages, and its objections are to D and E, which F does not need. **What choosing it costs:** a gateway on the sealed host that must keep pace with Claude Code, each fix a host image the person signs; a store for every exchange, under the journal's retention; a host network rule that makes the gateway the only route, since the managed-settings lock sits in the guest where root can edit it; and a choice about the engineer's own sessions in the guest.

## Decision

Owner, 2026-11-29: **F, reached through C with B's pin.** The runtime sits in the guest, and a model gateway on the host is its only door to the model: it holds the credential, meters tokens, opens and closes each reasoning step with a budget, and writes every request and reply to the task's log. The first proof pins Claude Code in the guest image; the gateway and its firewall rule follow.

## Open

1. **Whether a host gateway can add the digest to Claude Code's requests** without breaking its features or its prompt caching. The gateway compatibility guide was not read.
2. **Whether a gateway can front the account the box uses**: it fits an API-key account; whether it can stand in front of a subscription login was not checked ([apps/03-agent-runtime.md](../../../apps/03-agent-runtime.md#open), Open item 2).
3. **The engineer's own sessions in the guest**: through the box's credential and the gateway, their usage counts as the box's; with their own credential, root in the guest can read it (inference).
4. **Where the runner runs**, asked by [bench-box/first-proof/plan-format](../../../bench-box/first-proof/plan-format/card.md) Open item 3: `kernel/base`'s E, which its decided F builds on, already puts the plan runner and the view compositor on the host; this card adds the gateway beside them and does not move the runner.
5. **The link cut until the gateway exists**, measured on the T480 by the M4 spike ([t480-measured](../../../bench-box/t480-measured.md#cutting-the-model-link)). Recommended by the spike: two NICs on the guest, a restricted bench NIC carrying only SSH and a `guestfwd` to Core, and a model NIC switched by QMP `set_link` with no host privilege, timed in that section; nftables on the QEMU unit's cgroup is the fallback. The gateway as one more `guestfwd` on the bench NIC, the only door with no firewall rule, is untried (inference).
