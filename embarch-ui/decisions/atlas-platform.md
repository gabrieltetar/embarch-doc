# embarch-ui decisions: the Atlas tab's platform

**Status:** active, 2026-12-09.

What the tab draws of the Zephyr and modules an atlas was built on, from the sections `embarch-atlas` writes for it ([embarch-atlas/design/platform.md](../../history/archive/atlas/platform.md)). Decision 52 stands: the tab draws what the atlas wrote and decides nothing.

Index: [../decisions.md](../decisions.md). Current truth: [../spec/atlas-platform.md](../spec/atlas-platform.md).

### 137 — The platform is a row, a panel and a banner drawn from backend fields only

Owner, 2026-12-08: "How are different Zephyr versions handled in the atlas ? How is Zephyr represented in the atlas ? Propose a better design if needed", then "A+B+C, use Fable to scope it first", and at the gate "all recommended". The MCU tile's panel carries `platform.row` (its text and a chip coloured by `exact`, `mixed` or `unverified`); its click opens the platform panel on an `sw:` address: the headline and warning MAP.md prints, one row per west project used with the unused folded, the patch list with each patch's class, state, reason and drop condition, the timeline strip, oldest left, the atlas's own run marked. Changed since opens with a platform-moved banner when `changes.platform` says so. **The tab computes no text**: `headline`, `warning` and `row` are the atlas's, so MAP.md, an LLM agent's lookup and the tab say the same words. *Rejected:* a platform section of the map, which the MAP.md head's one line stands for (the review's AM7), and the tab deriving `exact` from the projects' statuses.

### 138 — A platform preview is selected like a configuration, and its candidate run is drawn dashed

A built preview (`platform preview`, `diff --isolate`) is a served patch of the atlas's `graph.json` in the form a hardware configuration's is (127): `GET /api/atlas/{id}/platform/{key12}` serves its `overlay.json` byte for byte, and the tab applies it to the primary graph, the camera kept and nothing moved. The configuration bar's Platform menu, the previews list's Show and the candidate run's click choose it; As built and the menu's first entry return. A `--set` preview's candidate run is drawn dashed at the right of the timeline. A preview a later join made stale has no Show and prints the command that makes it again. *Rejected:* drawing the candidate solid (a dashed line already means a draft, 119, and a preview is what the commit would be, not what it was); the tab running `platform preview` on a click (the first atlas command the UI server would run, against 52); a preview mixed with a hardware configuration in one view (each patch is of the primary graph, so choosing one returns the other to the primary).
