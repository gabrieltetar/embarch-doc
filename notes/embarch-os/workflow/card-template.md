# workflow: the decision card

**Status:** draft, 2026-11-29.

The shape every card takes. A card is `card.md` in its leaf folder, beside the leaf's `README.md`, and decides exactly one question. [build.py](build.py) reads the field table, so **the field names and their order are fixed**; everything below the table is prose for the owner.

**Plain words and Needed by are the owner's rule (2026-11-29)**, after a round of questions read as jargon: the decision lane asks a card from its "In plain words" section, and asks cards needed by the first proof before the rest. [build.py](build.py) refuses a card still to be asked without either.

## The rating scales

**Innovation**, the owner's weight ([round 6](../01-interview.md#round-6-the-process-from-here)):

| | Means |
|---|---|
| 1 | What a conventional computer at the bench already does |
| 2 | A known mechanism, newly applied to the agent |
| 3 | Known mechanisms in an arrangement no bench computer has |
| 4 | Changes what the agent or the engineer can do at the bench |
| 5 | No computer does this today |

**Buildability**, the buildable advocate's measure:

| | Means |
|---|---|
| 1 | A research project; nobody knows whether it can be built |
| 2 | Buildable, with a part of it unproven |
| 3 | Buildable with new code across several suite parts |
| 4 | Buildable from parts that exist, with new code in one place |
| 5 | Buildable now, with stock parts and the suite unchanged |

## The template

Copy from the line below; replace every `<…>`.

```markdown
# <folder>/<leaf>: <the question, as one plain sentence>

**Status:** draft, <date>.

| Field | Value |
|---|---|
| Id | `<folder>/<leaf>` |
| State | draft |
| Depends on | `<id>`, `<id>`, or — |
| Unblocks | `<id>`, `<id>`, or — |
| Recommended | <option letter> |
| Needed by | first proof, or after the first proof |

<Two or three sentences: what is being decided, and why it matters to the box. Link the leaf's README.md and the note whose Open item this was.>

## In plain words

<The question in one sentence that someone who has not read the briefs understands: no part numbers, protocols, tool names, file names or option letters standing alone.>

- **<letter>, <short name>:** <the option in one plain sentence>.
- **<letter>, <short name>:** <…>.

## The options

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. <name>** | <…> | <…> | <…> | <1–5> | <1–5> |
| **B. <name>** | <…> | <…> | <…> | <1–5> | <1–5> |

## The innovative case

<The innovative advocate's argument, in its strongest form, two to five sentences.>

## The buildable case

<The buildable advocate's argument, in its strongest form, two to five sentences.>

## Recommendation

**<Option letter>** (recommended). <Why: the most innovative option the buildable case cannot sink, and what choosing it costs.>

## Decision

Not yet asked.

## Open

1. <What this card leaves for a later card, longest-lived first.>
```

## The states

| State | Means | Set by |
|---|---|---|
| `draft` | Written and argued; not yet asked | The judge |
| `asked` | In front of the owner, unanswered | The decision lane |
| `decided` | The owner answered; the Decision section holds the answer, dated | The decision lane |
| `kept-open` | The owner kept it open, dated; it counts as done until reopened | The decision lane |

When the owner answers, the Decision section becomes **"Owner, <date>: <answer>."**, followed by anything the owner added, in the owner's words where they were given.

## Open

1. Whether a card should also carry a cost estimate in days or a parts cost.
2. Whether buildability is rated by the buildable advocate alone, or by the judge after both briefs.
