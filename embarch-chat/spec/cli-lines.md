# embarch-chat spec: what the CLI sends

**Status:** active, 2026-12-02.

Split verbatim from [../spec.md](../spec.md) §2 on 2026-12-02, under [DOC-COMPACTION.md](../../DOC-COMPACTION.md) §2: `spec.md` was in reserve. The two bullets are unchanged. Current truth: [../spec.md](../spec.md). Why: [../decisions.md](../decisions.md).

- **What the CLI sends Claude is not the owner's** (89): a `user` line whose `origin.kind` is not `human` is no bubble — a background task's end is a one-line row (`Agent "…" completed`) that opens its card, one that ends while idle gets its row ahead of the turn the CLI starts, another session's message folds to `Message from <name>`; a reload restores them from the transcript.
- **A background agent's card shows its report** (90): the hand-back the CLI sends Claude, else the subagent's last reply, under a collapsed "Report"; never the launch reply. The hand-back is not yet seen on the wire.
