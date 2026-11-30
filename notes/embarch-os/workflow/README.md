# notes/embarch-os/workflow: two lanes, research and decisions

How every aspect of EmbArchOS gets explored and decided. **The process is the owner's** ([round 6](../01-interview.md#round-6-the-process-from-here)): a research lane splits each folder into leaves that hold one decision each and writes a **decision card** for every leaf, two agents argue each card before it reaches the owner, and a decision lane asks the owner the cards in dependency order. **The owner picked the pass shape and where cards live, 2026-11-29**: explore, argue, judge, four agents per folder; cards in the leaf folders, the queue generated.

## Files

| File | What it is |
|---|---|
| [card-template.md](card-template.md) | The shape of a decision card, and the rating scales |
| [map.md](map.md) | The coverage tree: every note's Open items and every leaf, with its state. **Generated** |
| [queue.md](queue.md) | Every card not yet decided, in dependency order, ready ones first. **Generated** |
| [build.py](build.py) | Writes `map.md` and `queue.md` from the tree; `--check` fails when either is stale |
| [research-pass.js](research-pass.js) | The research lane as a Workflow script, run by path with one or two folder names |
| `passes/<date>-<folder>/` | One pass's working files: the explorer's question list and the two advocates' briefs |

## The research lane

A pass takes **one or two folders** and runs **four agents per folder**, so a two-folder pass is eight agents, inside the owner's cap of ten ([round 6](../01-interview.md#round-6-the-process-from-here)). **The owner starts every pass by asking for it; no pass runs unasked.**

1. **Explorer.** Reads the folder, the notes it links and the suite docs they cite. Splits each numbered note's Open items into **leaves**: a subfolder per decision, `<folder>/<leaf>/`, nested when a topic holds more than one (`boot-image/snapshots/when/`). Writes each leaf's `README.md`: the question, what the suite already fixes, the facts that bear on it, and every option it can find. Writes the pass's `questions.md`: one entry per leaf, with what it depends on. May look up **hardware and tool facts** on the web and cites each one; **never prior art about other agent operating systems** ([round 6](../01-interview.md#round-6-the-process-from-here)).
2. **Innovative advocate** and **buildable advocate**, in parallel. Each reads every leaf of the folder and argues every question: the first for the most innovative design, the second for the most buildable one. Either may add an option the explorer missed. Each writes its brief to the pass folder and rates every option on its own scale.
3. **Judge.** Reads the leaves and both briefs, and writes one `card.md` per leaf from [card-template.md](card-template.md): 2–4 options, both cases, both ratings, a recommendation, and what the card depends on and unblocks. In each numbered note it replaces a carded Open item's text with a link to the card, so the map can tell carded from unexplored. It never decides: every card leaves the judge as `draft`.

The judges run one at a time, because each edits shared files ([01-interview.md](../01-interview.md), `map.md`, `queue.md`) and checks its cards against the cards the other judge wrote. A card's Depends on and Unblocks name only leaves that already have a card; a dependency on an uncarded leaf goes in the card's Open list until that leaf is carded.

**Running a pass.** The owner asks for it by folder name. The session calls the Workflow tool with `scriptPath` set to this folder's `research-pass.js` and `args` set to the folders, e.g. `["bench-box", "boot-image"]`, and watches each pass folder's `progress.log`. **Workflows are the owner's choice of runner (2026-11-29)**: on a login where they are off, the owner switches Dynamic workflows on in `/config`. The script writes only under `notes/embarch-os/` and never commits. **A two-folder pass of eight runs on any login (owner, 2026-11-29)**, a login whose workflow size guideline is "small" included: the owner's cap of ten sets the scale.

After a pass, in the owner's session: run `python3 workflow/build.py`, run the gate, commit, push.

**The keystone questions the notes already held were argued first (owner, 2026-11-29)**: both advocates argued them and a judge wrote their cards before the owner saw them, as [the keystone pass](passes/2026-11-29-keystones/questions.md), with plain agents rather than this script.

## The decision lane

1. **Take the queue top-down.** [queue.md](queue.md) lists `ready` cards first: those whose dependencies are all decided or kept open.
2. **Ask up to four cards per AskUserQuestion round**, recommendation first, each question standing on its own: it names the card's subject, never a label the owner would have to look up. **Ask from the card's "In plain words" section, and ask cards needed by the first proof before the rest** (owner, 2026-11-29). A card the owner finds premature is kept open with the reason, and returns once what it waits for has happened.
3. **Record each answer in its card**, dated and marked the owner's, and set the card's state to `decided`, or to `kept-open` when the owner keeps it open. An answer that picks something no option offered is recorded as given, and the judge's options stay beside it.
4. **Fold the answer upward**: the leaf's parent note moves the item from Open into its Decided list, and [01-interview.md](../01-interview.md) gets one row per round naming the cards it answered.
5. Run `build.py`, the gate, commit, push.

## Rules every agent follows

- **Say whose a claim is** ([notes/README.md](../../README.md)). An owner's answer is decided; an agent's preference is "recommended"; anything not read in a doc or a datasheet is "inference". **A claim about hardware or tool behaviour that nobody measured is inference**, whoever makes it.
- **Innovation first.** The owner weighs options by innovation ([round 6](../01-interview.md#round-6-the-process-from-here)). The recommendation favours the most innovative option the buildable case cannot sink, and says what the buildable case costs it.
- **Public repo.** No client names, client projects, client issue keys or client internals; `check-client-names.py` runs in the gate.
- **"LLM agent", never "AI".**
- **Write only under `notes/embarch-os/`.** No agent commits, pushes or touches hardware.

## When a folder is done

A folder is **done** when every Open item in every note it holds is either carded and `decided`, or carded and `kept-open` by the owner, and no leaf is unexplored. [map.md](map.md) shows it as done; nothing else does. The whole of EmbArchOS is explored and decided when every folder is done ([round 6](../01-interview.md#round-6-the-process-from-here): "every aspect explored and decided").

## Open

1. Whether a decided card that a later card contradicts reopens automatically, or waits for the owner.
2. Whether the advocates' briefs stay in `passes/` after their cards are decided, or are deleted then.
