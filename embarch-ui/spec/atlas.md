# embarch-ui: the Atlas tab

**Status:** active, 2026-12-29. Built on the branch `atlas-1.0-p10-ui`, not landed. It needs embarch-atlas 1.0.

**The tab asks the atlas's six lookups what the agent asks them, and draws the reply.** It works out no provenance, freshness, count or label, never writes and never calls the bench. Why: [decision 140](../decisions/atlas-tab.md); the design, and what was dropped: [embarch-atlas/UI_design.md](../../embarch-atlas/UI_design.md). Routes: [interfaces/atlas.md](../interfaces/atlas.md).

## The views

| View | Asks | Shows |
|---|---|---|
| Overview | `about("")`, `search("feat:", plane="product")` | boards, chips, part types and images; what the product does |
| A reply | `about`, `net`, `fw`, `code`, `search` | the call, how it ends, the walks drawn, 12 rows a page, the notes, the next call |
| Findings | `findings`, every page up to 25 | raised, lapsed, fixed, waived, not run, in the server's order; both sides with their cites |
| Waiting | `relay open` | drafts, disputed pads, inferred values, lapsed waivers, answers no store holds yet |
| Source pane | a row's cite | the document's page, or the code lines with the cited ones marked |

- **The ask box**: Enter runs `about`, or the lookup picked beside it for this once. `/` focuses it. Names are offered from `names --json`, so typing logs no miss.
- **The strip** names the working tree, commit, changed files, image and hardware configuration, the reply's weakest source, what is stale and what could not be compared. The engineer changes the tree and the image.
- **A row** says its provenance in words; `proposed` reads "draft" and is dashed. `unknown` reads "not compared", never fresh. `stale` names the files.
- **A walk** is drawn from its `edges` only, each a claim. Under the drawing stand its hops and steps in the agent's order, the parts it goes through with pads, nets and record, and where it stops. A stopped path ends in an open box, with nothing past it.
- **"In part" and "Not covered"** stand above the rows with the server's reason. Rules that did not run have their own heading: they are not a pass.
- **An answer is given in the chat.** "Copy for the chat" hands over a sentence with the id and room for the engineer's words.

**A link**: `#atlas?ask=<tool>&<its arguments>&tree=<worktree>&state=<fs-id>`. If the tree has moved to another state, or is not one of the project's, the tab says so.

**A link of the old map**, `#atlas?focus=<address>`, opens the thing by the name the atlas has for it now, or the overview with a sentence when it holds none; the map's other parameters open the overview (140).

## The same answer

`tests/browser/drive_atlas_same_answer.py` puts twelve questions, every lookup among them, to `embarch-atlas mcp` and to the tab. Addresses, values, cites, provenance, freshness, walk steps and end state must be equal and in the same order. The tab adds to the agent's words:

- every cite of a finding's side, where the agent has the best one, and none for a rule that did not run;
- the end of a value cut short for the agent, and the configurations of a finding that holds in all of them;
- where a walk under an answer that ran none stops or goes through a part. The agent's text leaves that out by contract; the tab says that it does.

Findings are read page after page as one view, so the strip names no weakest source there.

## Verified

`tests/atlas_facts.rs`, `tests/atlas_routes.rs`, and in a browser `drive_atlas_facts.py` (views, source pane, links and the old map's, keyboard, markup shown as text, nothing written in the project) and `drive_atlas_same_answer.py`, on an invented project. Run in headless Edge through a stand-in for geckodriver, not in Firefox. Not measured: time and memory on a full-size store.
