# embarch-atlas: design, the card and the board side

**Status:** retired, 2026-12-16. Archived during the atlas redesign, for reference: the truth is [spec.md](../../../embarch-atlas/spec.md). Split by mission from [design.md](design.md), which stays the index. The detail is in the `embarch-atlas` repo's `DESIGN.md`, "The card" and "The side of the board"; the chat's preview chip shows it ([embarch-chat decision 127](../../../embarch-chat/decisions/readouts.md)). Unresolved: [open.md](open.md).

## One entity as a glance

**The card is the cheap answer to "how do I probe X"**: `embarch-atlas card <address>`, also `q card` and the MCP lookup `card` (text only), takes any map address, an alias (the card then says `was`) or a bare refdes, and reads `graph.json` (kept in memory per file stamp), the board netlists and, when present, `flight.json` ([work-in-flight.md](work-in-flight.md)) and the board's `placement.json`. **It is the atlas's own command** (owner, 2026-12-06), so the chat's preview is made by the atlas of the chat's own repository: it shows the right board and works with embarch-ui down. `--json` answers `schemas/card.schema.json`, and `refs --json` lists `card` among its verbs, so a reader knows the installed binary has it.

| Block | What |
|---|---|
| Head | label, kind and a title (a part's role sentence, a group's or feature's purpose tagged when drafted, a net's kind and size); the atlas and its commit, the stale reasons and each source plane's state |
| Why | the why ladder's top rung first, at most five lines, each with its provenance and cite |
| Probing | for a part, a net or an MCU pin: the net and its kind; the other part pins on it, six and then a count; the MCU pin and peripheral it reaches, directly or through its group's ports, with the pin's function and devicetree node; the nearest ground test point on the same board, or a sentence that there is none; the three nearest parts on the same schematic sheet; quirk and limit records naming it, with cites |
| Side | top or bottom and the three nearest parts on the same side in mm, once a placement file was read (below); else "not known: the atlas has read no board layout" |
| In flight, problems | the in-flight lines with their tag; the first two problems marking it |
| Actions | `open`, the tab's `#atlas?focus=&mark=&atlas=&note=` fragment; `board_entry`, the board file line naming it |

**Nothing in Probing is a runtime claim**: it says what is wired and what the build binds. The text form stays under 250 tokens for a test point.

## The crop

`--json` carries `svg`, one self-contained 320 × 200 picture of at most 16 kB, and `svg_view`, the one scale and offset every position was moved by: **every position is a `graph.json` position, so the crop computes no layout**, and a test checks each drawn position against the graph. What is in it is decided here: a part with the other parts on its signal nets inside its group (twelve at most, nearest first), the group's outline and name, and edge chips for where its ports lead; a net with every part on it; a group with its members and ports; a feature with its tile and blocks; a peripheral or pin with its block; a problem through the first entity it marks; a small inset of the whole floor with a dot. A closed list of tokens is drawn with `svg`, `g`, `rect`, `circle`, `line`, `path` and `text` only, every string escaped, no script, link, external reference or event attribute, in a dark and a light palette.

**No card file is precomputed**: the command answers in about 0.2 s on a 160-part private atlas and 0.65 s on a 2,000-part synthetic board [measured 2026-12-06], inside the chip's first click.

*Rejected:* embarch-ui painting the crop (a second painter in a binary that only serves files, the wrong board when the UI has another project open, nothing with it stopped); the chat drawing `graph.json` itself (a third copy of the drawing rules); the live tab in a frame (frame permission in a page that allows none, and the UI up on the right project); a screenshot from a headless browser (seconds a card); crops precomputed by `graph`, kept as the answer had the first click measured too slow.

## The side of the board

The atlas read no board layout, so top or bottom was not a fact it had, and it is the first thing a hand with a probe needs. **Pick-and-place ingest was built in the same round as the card** (owner, 2026-12-06: "Yes right now"). `[[boards]] placement` in `atlas.toml` names the board's pick-and-place (centroid) export in the project's sources folder, the plain file every EDA tool writes: an Altium-style CSV with metadata lines before its header, a KiCad `.pos`, comma, semicolon or tab separated; units from the value, the column header or a `Unit =` line, millimetres by default. `join` reads it again whenever its hash moves, and `embarch-atlas placement [--board <label> --file <file>]` reads one by hand.

It writes `boards/<label>/placement.json`, derived: per designator its side, x and y in mm and rotation, the source file and its hash, the board's bounding box, and `not_in_netlist[]` and `not_placed[]`. A file with no layer column takes every part as top and says so. The card then prints "Side: bottom; nearby on the board, same side: R1 (1.1 mm), …" and its crop gains the board's outline with the part and its side. A designator in one file and not the other is the check `placement-netlist-differ`, at `info` (a fiducial has no net and is expected there); with no placement file the check is "not run" with its reason, and the card says "not known".
