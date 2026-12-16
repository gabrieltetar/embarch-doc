# embarch-atlas: the update design

**Status:** paused, 2026-12-16. Open and frozen until the backend in [spec.md](spec.md) is built. The owner's words (2026-12-16): "One design to build the atlas, one design to update the atlas. Both have to be token efficient or token less but just like the UI it is open and frozen until the backend is implemented". Building is [BUILD_design.md](BUILD_design.md).

## What it will cover

Keeping an atlas current: a new firmware commit, a changed hardware document, a changed platform, and an uncommitted edit in the engineer's working tree.

## What already holds

- **Token-efficient or token-less** (the owner's words above): only what changed is read again, and an LLM sees only pages whose content changed.
- **Every fact knows its source's version**, so an answer says per fact whether the working tree still agrees ([spec.md](spec.md) §1).
- **An uncommitted edit shows in the answers it touches after the next build; until then they read stale, naming the file** ([spec.md](spec.md) §5, D10).
- **Its cost is measured**: tokens and dollars per update, reported and not gated while this design is frozen ([spec.md](spec.md) §5, D12).

## Open

- **Which build makes an edit answerable when no bench is installed**: the atlas building the working tree itself in its own worktree, stale marks only until an update at a commit, or a bench build when the bench tools are present.

## Where it starts when it thaws

The atlas being migrated: [design/freshness.md](design/freshness.md), [design.md](design.md) "Bumping when HEAD moves", [design/work-in-flight.md](design/work-in-flight.md) and the `atlas-update` skill. Each part is kept, changed or cut against the new backend, in the migration's rows ([spec.md](spec.md) §6).
