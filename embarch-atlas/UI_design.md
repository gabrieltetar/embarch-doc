# embarch-atlas: the UI design

**Status:** paused, 2026-12-16. Open and frozen until the backend in [spec.md](spec.md) is built. The owner's words (2026-12-16): "Let's create a separate UI_design.md, I don't want to spend time on the UI before we implement the new backend". Nothing here is designed yet.

## What it will cover

The Atlas tab and the map it draws for people: the layout (footprints, zoom levels, the floor laid around the MCU), the product story and its tiers, circuit groups and features on the map, moving between neighbours, the connectors between boards, what changed since a base atlas, the hardware configuration bar, the rule check's badges and panel, and the work of unmerged branches.

## What already holds

- **The tab draws the backend's claims and walks and computes nothing of its own**, so a person and an LLM agent see the same answer ([spec.md](spec.md) §2).
- **It is read-only**: it reads the atlas's files and never calls the bench.

## Where it starts when it thaws

The atlas being migrated describes today's map in [design/map.md](design/map.md) and [design/firmware-planes.md](design/firmware-planes.md), and the tab in [embarch-ui/spec/atlas.md](../embarch-ui/spec/atlas.md). Each part is kept, changed or cut against the new backend then, in the migration's rows ([spec.md](spec.md) §6).
