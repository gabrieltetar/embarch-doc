# embarch-atlas: the UI design

**Status:** active, 2026-12-28. Built on branches, not landed. §7's first question is answered; the other two wait for the owner. Package P10 of the [build plan](build-plan.md): the Atlas tab and the chat's use of the atlas.

**The tab asks the server's six lookups what the agent asks them, and draws the reply.** It computes nothing of its own ([spec.md](spec.md) §2), is read-only and never calls the bench.

## 1. The questions, and what shows them

| The engineer asks | Call | The tab shows |
|---|---|---|
| What does the atlas hold here, and for which code? | `about("")` | **Overview**: boards, chips, part types, images |
| What does the product do, and what implements it? | `search("feat:", product)`, then `about` | a list on the Overview, then a Thing page |
| What is this part, pin or net, and where does it go? | `about`, `net` | **Thing page**: the walk drawn, then the rows |
| What powers, clocks, interrupts or shares a bus with it? | `about` with `via` | the same page, one button a walk |
| What did the image configure? What does this function touch? | `fw`, `code` | Thing page |
| Where does it say so? | the row's cite | **Source pane**: the document's page, or the code lines |
| What disagrees? What was not checked? | `findings` | **Findings** (§4) |
| What waits for me? | `relay open` | **Waiting** (§5) |

One ask box serves all. Enter runs `about`; when it finds nothing, the tab offers its `next`, a `search`. Suggestions come from the names list (§3), so typing logs no miss.

**Dropped from 0.x's tab:**

| Dropped | Why |
|---|---|
| The floor map: planes, zoom levels, tiers, lanes, the key moves between neighbours | The 1.0 contract holds no positions, tiers or neighbour table, and drawing is not the atlas's (spec §1) |
| Changed since, work in flight, platform preview | No claim or lookup states them |
| The atlas picker | The server picks the state; the engineer picks the working tree (§4) |
| Switching the hardware configuration | No lookup takes one; the tab would answer what the agent cannot ask (§7) |

## 2. How the tab gets its data

**`embarch-atlas serve --data` replaces `graph.json`.** It is the same server, asked with the same `tools/call`. Each result also carries MCP's `structuredContent`:

```json
{"tool": "net", "args": {"net": "LAMP_EN"}, "total": 16, "offset": 0,
 "rows": [{"a": "pad:hull:U1:56", "kind": "pad", "value": "pad 56 (PB4) net=…", "prov": "deterministic",
           "mark": "fresh", "files": [], "image": null, "names": ["net:hull:LAMP_EN"],
           "cites": [{"src": "src:doc:hull-schematic-a", "page": 2, "text": "hull-schematic-a p2", "file": "…"}]}],
 "walks": [{"name": "signal", "asks": "…", "path": ["…"], "edges": [["pad:hull:U1:56", "on-net", "net:hull:LAMP_EN"]],
            "crossed": [], "stops": [{"part": "…", "pad": "…", "why": "…", "cite": null}]}],
 "absent": [], "notes": [], "end": {"state": "answered", "why": null}, "next": "…",
 "foot": {"weakest": "deterministic", "stale": [], "unchecked": [], "config": "hwc:hull-a", "images": ["img:app", "…"],
          "state": {"id": "fs-…", "commit": "…", "changed": [], "matched": true, "not_covered": []}}}
```

- **One code path.** A lookup returns an `Answer`; one function makes this object; the text reply is printed from it.
- **`edges` are new.** Today a walk keeps a flat list, and neighbours in it need not be related. The tab draws only edges, each a claim, and places the boxes.
- **A finding's row** also has its `key`, state, severity, two sides and waiver.
- **Only with `--data`.** A client may hand structured content to the model, which would pay for it. The agent's definitions and replies do not change by a byte.
- **The tab leaves no printed record**: no agent answer rests on it. Its misses are logged as the tab's.

**The process.** `embarch-ui` keeps one server per working tree, two at most, and stops one after ten idle minutes. The browser calls `POST /api/atlas/ask` with the tool, its arguments and the tree. The UI accepts only the six names and a worktree of the open project, and opens only files a reply cited.

**Measured** on the made-up store (208 facts), with a prototype of the object above:

| | Result |
|---|---|
| 39 sample calls, as text | median 0.8 KB, largest 2.9 KB |
| The same, structured | median 2.0 KB, largest 10.7 KB (`findings`) |
| Time a call | median 10 ms, slowest 14 ms |
| Process start, then its first answer | 160 ms, then 60 ms |
| Its memory | 55 MB |
| 0.x's `graph.json`, for a made-up product of 106 parts | 1.2 MB, read whole |

A reply is paged at 12 rows, so a larger store barely changes its size. **Time and memory on a full-size store are not measured**; U1 has a bar for them.

## 3. What replaces `refs --json` in the chat

**`embarch-atlas names --json`**: one row a fact, `[address, [names], cite]`, from the table `about` resolves names with. So a lookup answers whatever the chat offers. The linker matches a draft locally, so it needs the whole list. It reads it again only when the stores or HEAD changed. Without cites the sample gives 11 KB, 53 bytes a fact.

Two losses: the store holds no Kconfig prompts and no document section titles. A symbol matches by its name; document facts with their page replace sections.

**Links in a reply.** The chat links an address, a finding's id or a page only when a record of that chat printed it: the reply's last line names the record in `session/printed/`. The first click previews the thing (`about`, by a one-shot `serve --data`), the second opens the tab, as chat decision 127 has it.

**The link**: `#atlas?ask=<tool>&<its arguments>&tree=<worktree>&state=<fs-id>`. If the tree has moved to another state, the tab says so.

## 4. Showing what 1.0 adds

- **Provenance**: a word on every row, never colour alone. `proposed` is dashed and reads "draft".
- **The computed label** belongs to an agent's answer, so the chat shows it: the label hook's line, unchanged. The tab shows a reply's `weakest` as "weakest source", never as a label.
- **Freshness**: `stale` names the files; `unknown` reads "not compared", never fresh; the strip lists what could not be compared.
- **The strip**, on every view: working tree, commit, changed files, image, hardware configuration. The engineer can change the tree and the image. A target with no store reads "not covered", with the reason.
- **Hardware configuration**: the active one is named. A finding that holds only in another names it.
- **Findings**, in the server's order: raised, lapsed, fixed, waived, not run. Both sides stand next to each other with their cites. A waiver shows who, when and their words; a lapsed one, what changed. `fixed` names the rework.
- **Rules that did not run** have their own heading, count and reasons. The view never says "no problems".
- **A path that stops** ends in an open box with the part, the pad and the server's reason. Nothing is drawn past it. "In part" and "not covered" stand above the rows.

## 5. Where an engineer answers

**In the chat, in their own words. The tab never writes.** Each waiting item and raised finding has "Copy for the chat": a sentence with the id and room for the reason. The engineer sends it; the session relays it.

| Item | What the session runs |
|---|---|
| A draft | `relay answer`, kind `draft`, confirmed or refused |
| A disputed pad | `relay answer`, kind `confirm`, with the pad and the sheet's page. The tab shows that page beside it. |
| A finding | `relay waive`, `accepted` or `wrong` |

- **An agent cannot answer unseen.** The blocking hook returns "ask" for `relay answer` and `relay waive`; the chat shows who, verdict and words on a card, and the engineer allows or denies it.
- **`relay open` is the one list**, text for the agent and `--json` for the tab: open drafts, disputed pads, lapsed waivers, answers no store holds yet.
- **When it counts**: a waiver at once; any other answer at the next load. Until then the item reads "answered, waits for a build".

Faults to fix in A3 (the first two seen on the sample, the others read in the code):

- `relay waive` refuses the `finding:` id that a reply prints. It wants the full key, which replies do not print.
- `findings` suggests `about("finding:…")` next, which ends "not covered".
- Confirming a draft that moves a disputed pad to another net leaves the pad `proposed`.
- An inferred firmware value cannot be confirmed, though spec §1 says it can. Until then Waiting lists it with no action.

## 6. Work packages

| # | Scope | Files | Accepted when | Size |
|---|---|---|---|---|
| A1 Structured reply | §2 | atlas: `serve/{data (new),answer,server,walks,crossing,findings}.py`, `schemas/factstore/reply.schema.json` | text printed from the object equals the agent's reply on every golden call; the size test is unchanged; every step a walk prints has an edge | M |
| A2 Names | `names --json` | atlas: `serve/names.py` (new) | `about` answers every name listed; no miss is logged | S |
| A3 Answers | §5 | atlas: `relay.py`, `steer.py`, `factstore/{settled,waivers}.py`, `serve/lookups.py` | a pad, a draft and a waiver go from the list to a settled store; a relayed answer always asks | M |
| U1 Routes | the process, `ask`, `waiting`, page and code | ui: `src/atlas.rs`, `src/main.rs` | an unknown tool, tree or file is refused; on a full-size store, the first answer takes under 2 s, later ones under 200 ms | M |
| U2 Ask, Thing, Source | ask box, strip, walks, rows, sources, links | ui: `assets/atlas.js` (rewritten), `index.html`, `style.css` | in a browser, a stale row, a stopped path and a miss read as in §4 | L |
| U3 Findings, Waiting | §4's findings, §5's list | ui: `assets/atlas-findings.js` (new) | the counts equal the reply's; no request writes | M |
| C1 Linker | names instead of `refs` | chat: `src/assistant/refsAtlas.ts` | the gating tests, rewritten for names and facts, pass | S |
| C2 Links, label, answers | links from records, preview, label line, relay card | chat: `src/atlas.ts`, `webview/chat/atlas.tsx`, `src/views/chatHost.ts`, `src/wire/reducer.ts` | an address no reply printed stays text; the label line equals the hook's | M |
| X1 Same answer | the fixed check; old map removed | ui: `tests/browser/`, `atlas-map.js`, `atlas-planes.js`, old fixtures; `embarch-doc` | below | S |

**The fixed check.** For twelve questions on the sample, every lookup among them, a test asks the server as the agent does and drives the tab in a browser. Addresses, values, cites, provenance, freshness, walk steps and end state are equal, in the same order. One question follows an edit, one stops at a part, one is not covered.

**Order.** A1's schema and sample replies come first, alone. Then A1's code, A2, A3, U1, U2, U3 and C2 run in parallel on those samples. C1 follows A2; X1 is last. P12 removes the `graph` and `refs` verbs.

**Tried first, both hold** ([chat decision 127](../embarch-chat/decisions/readouts.md)): the chat's stream carries the label hook's line, and "ask" shows a card in every permission mode; auto mode is still to be seen with the API's own safety check.

## 7. The owner's questions

1. **May the floor map go?** Yes, at the switch (owner, 2026-12-29): [embarch-ui decision 140](../embarch-ui/decisions/atlas-tab.md). A map could come back later as a drawing over claims.
2. **Is it enough to show one hardware configuration, the project's default?** Recommended: yes. An engineer with a reworked board sets the default in `atlas.toml`, and the agent follows. The alternative, a `config` argument on the lookups, costs tokens on every agent turn.
3. **May "changed since" and work in flight wait until after 1.0?** Recommended: yes. The contract holds no claim for either.
