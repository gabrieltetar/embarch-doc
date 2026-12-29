# embarch-ui: the Atlas tab's platform

**Status:** active, 2026-12-09.

What the tab draws of the Zephyr and modules an atlas was built on, and of its platform previews. Why: [decisions/atlas-platform.md](../decisions/atlas-platform.md) (137, 138). What the atlas writes: [embarch-atlas/design/platform.md](../../history/archive/atlas/platform.md). Drawn on the map of [atlas-map.md](atlas-map.md); the configuration bar it shares: [atlas-rule-check.md](atlas-rule-check.md#hardware-configurations). With no `platform` section in `graph.json` nothing here is drawn.

## The row, the panel, the banner

**The platform row** (137), on the MCU tile's panel (the origin's tile), is `platform.row` as served: its text and a chip coloured by `build`, `exact`, `mixed` or `unverified`. A click opens the platform panel on the row's `sw:` address, as does `#atlas?focus=sw:<project>`.

**The platform panel** opens on the backend's headline, MAP.md's `Platform:` line without its word, and the warning line when the build is not exact. Then one row per west project used, from `sw[]`: name, version or short revision, patch count, status, and what the build drew from it (`N TUs`, `headers only`); the unused projects folded. Then the patch list, each patch with its class, state, reason and drop condition as the patch list wrote them. Then the timeline strip and the previews.

**The timeline strip**: `platform.timeline`, oldest left, each run as wide as its commits, the atlas's own run marked. **A built preview's candidate run is drawn dashed** (138), at the right of the atlas's own, named after the revision tried; its click shows that preview, and again the atlas as built.

**The platform-moved banner** opens Changed since when `changes.platform` says the platform moved since the base: each project's from and to, and how many binding differences.

## A preview as a configuration

**The previews list** (138), from `platform.previews`, newest first: the label (`zephyr=v4.5.0`, or `platform of <atlas>` for the cross build `diff --isolate` made), `candidate` or `cross build`, its error, warning, new and gone counts and where its findings came from, its headline; a preview that did not build says why. One with an overlay and not stale has Show; a stale one says `stale` and has none.

**The configuration bar gains a Platform menu** (138), beside Hardware, or alone when the atlas has no hardware bar: the atlas as built, then each selectable preview with its error and warning counts. Choosing one fetches `GET /api/atlas/{id}/platform/{key12}`, the preview's `overlay.json` byte for byte, and patches the primary `graph.json` as a hardware configuration's patch does: the camera and selection kept, nothing moved. The map then shows the preview's platform row, panel and findings; the panel says it is a preview, with an As built button, and the bar names it. A stale or missing preview prints the command that makes it again, and the map stays. Choosing a hardware configuration returns to the platform as built. **The tab writes nothing.**

## Tests

`tests/browser/drive_atlas_platform.py`: the row, the panel, the timeline and the banner in the three states `exact`, `mixed` and `unverified`, from `tests/fixtures/atlas/platform-states.json` on the invented PL-1 v4 fixture. `drive_atlas_platform_preview.py`: the route serving a preview's overlay and refusing a bad key, the dashed candidate drawn last, the previews list with a stale cross build, the bar's menu, the candidate's click, the panel's As built and the menu each switching the map and its violation counter, and a network log holding only reads, from `tests/fixtures/atlas/platform-preview.json`, whose patch `embarch-atlas`'s own `graphpatch.diff` made. Not looked at on a real atlas.
