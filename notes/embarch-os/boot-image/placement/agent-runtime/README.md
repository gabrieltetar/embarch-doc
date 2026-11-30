# boot-image/placement/agent-runtime: where the agent runtime sits

**Does the agent runtime, the program that is the box's agent and calls the model, sit in the sealed host, where only an approved image changes it, or in the guest, where the agent can change it?**

## What the owner's decisions already fix

- **The box has its own agent, reasoning on a cloud model** ([round 4](../../../01-interview.md#round-4-the-fork), [round 1](../../../01-interview.md#round-1-method-scope-layout-model)); **plans run, reasoning waits** ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)).
- **The agent is root of its VM; the host is sealed**, with no login, changed only by an image the person approves ([permissions/root](../../../permissions/root/card.md)).
- **Images from one definition**; the agent's guest changes are a diff it can propose ([kernel/base](../../../kernel/base/card.md)). The host there carries the plan runner and the view compositor (its option E, which F builds on).
- **The OS composes the agent's opening context**, first as a digest tool ([shell/view](../../../shell/view/card.md)); **the unit of work is kept open** ([processes/unit](../../../processes/unit/card.md)).

## The facts that bear on it

- The worry behind the item: **an agent that can update its own runtime can change its own limits** ([03-updates.md](../../03-updates.md#open), item 2).
- The candidates are Claude Code headless, any MCP agent, or an OS-native loop; recommended there: the runtime holds no credential but the model's ([apps/03-agent-runtime.md](../../../apps/03-agent-runtime.md)).
- Claude Code reads managed settings from `/etc/claude-code/managed-settings.json` on Linux, above every other settings level, but **an administrator of the machine can edit the managed source itself** ([managed settings](https://code.claude.com/docs/en/managed-settings.md)). Inference: root in the guest can rewrite any limit kept in the guest.
- Claude Code can send its model requests through a gateway set by `ANTHROPIC_BASE_URL`; a gateway keeps the provider key server-side, tracks usage and enforces budgets ([LLM gateways](https://code.claude.com/docs/en/llm-gateway)). Inference: a gateway on the host puts the credential and the budget out of the guest's reach.
- A native install of Claude Code updates itself in the background; `DISABLE_AUTOUPDATER` stops only the background check, `DISABLE_UPDATES` blocks every update path, and the native installer takes a version number ([setup](https://code.claude.com/docs/en/setup), read on the page 2026-11-29; corrected by the judge, since this line first said `DISABLE_AUTOUPDATER` alone stops updates).

## The options

- **A. In the agent's layer.** The agent updates its runtime like any tool; a rollback undoes a bad update.
- **B. Pinned in the guest image.** The definition fixes the version and only a signed guest image moves it; the agent is still root over the running copy (inference: pinned at boot, not protected).
- **C. Runtime in the guest, limits on the host.** A model gateway on the host holds the credential, meters tokens and enforces the budget; the task runner and the digest are host services too.
- **D. Runtime on the host.** It runs sealed on the host and acts into the guest through one narrow channel, so nothing in the guest can change it.
- **E. Two runtimes.** An OS-native loop on the host for unattended work, and Claude Code in the guest for work beside the engineer.

## Source

[01-image.md](../../01-image.md#open), Open item 2 (whether the agent runtime sits in the base), and [03-updates.md](../../03-updates.md#open), Open item 2 (whether the agent runtime counts as the base).

The decision card: [card.md](card.md).
