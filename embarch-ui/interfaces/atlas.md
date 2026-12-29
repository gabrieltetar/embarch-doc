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

`#atlas?ask=…` is a fragment and never reaches the server. The scripts are `/atlas-facts.js`, `/atlas-findings.js` and `/atlas-switch.js`, which shows the old map.

## The old map's

Still served, for the map behind "Old map" ([../spec/atlas-map.md](../spec/atlas-map.md)); they go with it. Why: [decisions/atlas-tab.md](../decisions/atlas-tab.md) (52-54, 118-125), [decisions/atlas-rule-check.md](../decisions/atlas-rule-check.md) (126-128), [decisions/atlas-code-plane.md](../decisions/atlas-code-plane.md) (129-135) and [decisions/atlas-flight.md](../decisions/atlas-flight.md) (136).

The old map's three scripts, `/atlas.js` (the layered view and the shared inspector), `/atlas-map.js` (the map of a file with a `map`) and `/atlas-planes.js` (the firmware planes' registry, 132), are compiled into the binary like every asset. `#atlas?focus=<address>` and its parameters (121), `cfg` (127), `panel` (126) and `flight` (136) among them, are a fragment and never reach the server. A hardware configuration other than the primary is fetched as its patch (127); the map itself is `graph.json`, and no query or config key is added for it.

All `GET`, all files in the open project. Ids are validated before they touch the filesystem (`<target>@<hex>`; a doc id has no separators).

| Path | Notes |
|---|---|
| `atlas` | The atlases under `embarch/atlas/atlases/`, newest first: commit, whether it has a `graph.json`, at HEAD or how many commits behind, the default to open, the page render DPI |
| `atlas/{id}/graph` | `graph.json` byte for byte |
| `atlas/{id}/flight` | `flight.json` byte for byte, the unmerged branches' work and the overlay the atlas laid; `404` naming `embarch-atlas flight` when the atlas has none, and the tab then draws no overlay (136) |
| `atlas/{id}/config/{key12}` | One computed hardware configuration's `overlay.json` byte for byte, a patch of the atlas's `graph.json`; `key12` is the first 12 hex digits of its content key, else `400`; a configuration not computed is a `404` naming `embarch-atlas config build` (127) |
| `atlas/{id}/platform/{key12}` | One platform preview's `overlay.json` byte for byte, a patch of the atlas's `graph.json` in the same form; `key12` is the preview's lock key, else `400`; a preview with no overlay is a `404` naming `embarch-atlas platform preview` (138) |
| `atlas/doc/{doc}/{file}` | A translated document's `card.md`, `toc.md` or `s/<section>.md`, nothing else |
| `atlas/{id}/page/{doc}/{n}` | Page `n` as a PNG, `pdftoppm` on first request, cached under `cache/pages/` (54) |
| `atlas/{id}/pdf/{doc}` | The source PDF, for the browser's viewer at `#page=N` |
| `atlas/code?id&root&path&line` | The cited lines at the atlas's commit (`git show`), `unchanged`/`changed` since (`git diff --quiet`), a VS Code link |
