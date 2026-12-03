**Target:** embarch-core/open.md — the bullet on decision 109's scope (the discard)
**Was:** "no agent-side verb calls it yet (EMB-605)"
**Now:** `embarch-api discard-study` and the `discard_study` tool call it with the agent's token, and `embarch-api --as-person discard-study` with the person's after a typed `yes` ([embarch-api decision 159](../embarch-api/decisions/study-discard-and-log.md)); against a mock Core only.
