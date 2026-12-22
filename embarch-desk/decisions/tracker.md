# embarch-desk decisions: The time tracker

**Status:** active, 2026-12-22.

Which service a tile's ✓ writes to, and what moved when it changed. The tile's own rules (the gap, the hand, folds, continuations) are in [hand.md](hand.md), [tiles-after-send.md](tiles-after-send.md) and [day-list.md](day-list.md); every one of them that says Harvest holds for Clockify unless 95 says otherwise.

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md).

### 95 — Clockify replaces Harvest as the time tracker
The owner's company stopped using Harvest and moved to Clockify; the week of 2026-12-15 was the last Harvest week. **The desk now reads and writes Clockify only, and reads no Harvest entry, past days' included.** Settled with the owner on 2026-12-21 and 2026-12-22:

- **Tracker-neutral names outside the client.** `src/clockify.rs` is the one module that knows Clockify, imported as `tracker`; the routes are `/time/targets`, `/time/entries` and `/time/entry/{workspace}/{id}`, the agent tools `time_entries` and `time_projects`, and a tile's or desk's choice is `target` (`workspace_id`, `project_id`, `task_id` or null, `label`). The next tracker swap touches the client module and the connector kind, not the routes or the Desk tab.
- **One entry per tile, at the real session time.** ✓ makes one entry that starts at the item's first session that day (09:00 when the tile has no session that day, as a moved or typed tile may not) and runs for the tile's hours, moved earlier when it would end after now or after midnight. A continuation's ✓ (64) and an edit from the day list keep the entry's start and move its end. **Rejected:** one entry per session (the gap and the day list pair one entry with one tile), and an entry ending at ✓'s click (it would claim the hours of whatever the owner did last).
- **Always billable.** A Clockify entry made through the API is not billable unless it says so, where Harvest took billing from the project; ✓ sends `billable: true`, and an edit keeps whatever the entry holds.
- **The issue key leads the description**, replacing 63's `external_reference`, which Clockify has no field for: `KEY: note`, unless the note already names the key. The day list's join of an entry to its card (41) already reads the key from the note.
- **Targets** are each workspace's projects not archived, each active task and the project alone, the project alone left out where the workspace forces tasks.
- **The switch ran once, with a backup.** On the first start of this build the desk copied `state.json` to `state.pre-clockify-<date>.json`, archived every tile dated before the current week's Monday to `history/` with its lines moved onto its item, dropped those days' session spans so no earlier day deals a tile again, and dropped the Harvest entry cache and every Harvest target; this week's waiting tiles stayed, to be sent to Clockify. **Rejected:** converting Harvest ids (no Clockify id matches one), and keeping the Harvest-era tiles live (each would have needed Harvest to stay connected to stay covered).
- **A `[[harvest]]` table in `connectors.toml` is kept and never read**, as a retired kind is (66): the desk does not delete a token it was not asked to.
