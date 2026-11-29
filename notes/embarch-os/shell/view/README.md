# shell/view: how the box agent sees the OS's state

**How does the box agent see what is attached, what is running and what changed?**

## What the owner's decisions already fix

- **The view is open**; "one self-describing state with a change feed" was recommended and not taken ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The OS is LLM-native**: the view is designed for the agent first ([round 1](../../01-interview.md#round-1-method-scope-layout-model)).
- **The model is in the cloud**: every token of state the agent reads travels to the model and is paid for ([round 1](../../01-interview.md#round-1-method-scope-layout-model)).
- **The suite runs unchanged**: Core and `embarch-api` keep their own surfaces, and whatever view the OS adds sits beside them ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)).
- **The box has its own agent, and plans keep running while reasoning waits** ([round 4](../../01-interview.md#round-4-the-fork), [round 5](../../01-interview.md#round-5-the-box-on-its-own)): the agent often returns to a box that changed without it.

## The facts that bear on it

- **Core returns the bench in one call.** `GET /status` reports the probes (re-enumerated on every call, so a UI can poll it), the live lease, the last image flashed per chip, `mode`, `keyid` and the study in flight ([Core hardware routes](../../../../embarch-core/interfaces/hardware.md)).
- **What changed is already appended, in order, by Core**: every call to a lease-gated route, a refused one too, is chained into `call-log.jsonl`; a hash-chained run log sits beside it ([Core spec](../../../../embarch-core/spec.md) §2, decisions 111, 116 and 122); `flashed-images.jsonl` holds one line per successful flash or bootload ([Core hardware routes](../../../../embarch-core/interfaces/hardware.md)).
- **Core has no push route for its status** (the buildable brief's reading of Core's interfaces), so a live model of the bench polls or Core changes.
- **The shaping rules already recommended**: summary first with the full output kept by handle; what changed since the last turn; stable names; shaping applied to what the agent reads, never to what is recorded ([shell/02-context-shaping.md](../02-context-shaping.md#the-mechanisms)).
- **"Errors as data"**: a failure carries the acts that are still allowed ([10-idea-llm-native.md](../../10-idea-llm-native.md)).
- **The agent is outside the evidence chain** ([hil/09-trust-model.md](../../../hil/09-trust-model.md#the-claim)).

**Inferences, marked in the notes:** "what changed since my last turn" is the most valuable read on the box ([shell/01](../01-agent-view.md#bench-box)); LLMs are trained on shells and files, so `cat` and `grep` work on the first try ([shell/01](../01-agent-view.md#the-three-options)); teaching a new schema costs prompt tokens per session, a cost nobody has measured ([shell/01](../01-agent-view.md#open) item 3).

## Links

- Source note: [shell/01-agent-view.md](../01-agent-view.md), Open item 1; the idea behind option A: [19-idea-self-describing-state.md](../../19-idea-self-describing-state.md).
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md#shellview), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md#shellview).
