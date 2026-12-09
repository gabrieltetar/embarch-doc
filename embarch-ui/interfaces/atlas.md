# embarch-ui interfaces: the Atlas tab's routes

**Status:** active, 2026-10-01.

Reference for [decisions/atlas-tab.md](../decisions/atlas-tab.md) (52-54, 118-125), [decisions/atlas-rule-check.md](../decisions/atlas-rule-check.md) (126-128), [decisions/atlas-code-plane.md](../decisions/atlas-code-plane.md) (129-135) and [decisions/atlas-flight.md](../decisions/atlas-flight.md) (136). Index: [../interfaces.md](../interfaces.md).

The tab's three scripts, `/atlas.js` (the layered view and the shared inspector), `/atlas-map.js` (the map of a file with a `map`) and `/atlas-planes.js` (the firmware planes' registry, 132), are compiled into the binary like every asset. `#atlas?focus=<address>` and its parameters (121), `cfg` (127), `panel` (126) and `flight` (136) among them, are a fragment and never reach the server. A hardware configuration other than the primary is fetched as its patch (127); the map itself is `graph.json`, and no query or config key is added for it.

Under `/api/atlas`, all `GET`, all files in the open project (`404` naming the project control when none is open). Ids are validated before they touch the filesystem (`<target>@<hex>`; a doc id has no separators).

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
