# embarch-ui interfaces: the Atlas tab's routes

**Status:** active, 2026-12-29. The lookups' routes are on the branch `atlas-1.0-p10-ui`, not landed.

What the tab draws: [../spec/atlas.md](../spec/atlas.md). Index: [../interfaces.md](../interfaces.md). Everything is under `/api/atlas`, and `404` names the project control when no project is open.

## The lookups

`tree` is a working tree git lists for the open project, spelled as `trees` spells it, else `403`; left out, the open project. A worktree with no atlas of its own reads its main clone's.

| Path | Notes |
|---|---|
| `GET trees` | `[{path, commit, branch, open}]` |
| `POST ask` | `{tool, args, tree}`. The reply is `embarch-atlas serve --data`'s object, unchanged (`schemas/factstore/reply.schema.json` there). `400`: not one of the six lookups, or the atlas refused the call, with its words |
| `GET waiting?tree` | `relay open --json`, as printed |
| `GET names?tree` | `names --json`, as printed: `[address, [names], cite]` a fact |
| `GET source/page?tree&file&page` | One page of a cited PDF as a PNG, 110 dpi |
| `GET source/code?tree&file&line&end` | The cited lines of a text file as it is now, a few either side, 400 at most, and an editor link |

- **A file opens only when a reply of that tree cited it**, and only inside the tree, the clone, the atlas and the folders its stores were made from. Links are followed first. Otherwise `403`.
- **One server a working tree, two at most**, the one used longest ago ended for a third; each ends after ten idle minutes. One that died is started again, once. A call has 120 s, then `504`. `502` when `embarch-atlas` is missing, too old or ended.
- **Nothing is written in the project**: the server's index cache and the tab's misses lie in the UI's own state folder.

`#atlas?ask=…`, and the old map's `#atlas?focus=…`, are fragments and never reach the server. The scripts are `/atlas-facts.js` and `/atlas-findings.js`. Why: [decision 140](../decisions/atlas-tab.md).
