# embarch-atlas: the update design

**Status:** active, 2026-12-28. What must hold when something changed: a document, a board, the translator, a build. Making an atlas from nothing is [BUILD_design.md](BUILD_design.md), and how it is done is the code repo's `DESIGN.md`. The owner's words (2026-12-16): "Both have to be token efficient or token less".

## Documents and boards

1. **One command says what changed, redoes what a script can, and lists the pages an LLM has to read**, with the seconds it took and the pages and tokens still to read. With nothing changed it changes nothing.
2. **An LLM sees only pages whose content changed.** Content is what a page says without its number and running header. A record or section whose pages all say the same stays, its cites moved to the pages they are on now.
3. **What rested on a changed page leaves the atlas** until it is read again, and its old text is kept as the draft. A gap is honest; an old value under a new revision is not.
4. **A board made by an older translator is translated again by itself**, on an update and on every load. When the PDF is gone the atlas says so, and that a pad may be on the wrong net; it does not guess.
5. **What a person or a second look said is never written over**: pin names, reworks, groups, answers, verdicts. One that rested on a pad that moved is named, to be confirmed again.
6. **A file that cannot be read leaves what was there**, and is named. One failed step does not stop the others.

Known limits: a reference manual's sections are kept by the hash of the page's text, so a revision that changes the running header is read again; a figure redrawn with the same words and as many strokes is not noticed.

## Firmware

7. **A firmware state** is a commit, or a commit and the content of the files that differ from it, for one target. Two trees with the same edits share one store.
8. **No LLM makes a firmware plane.** The same build read twice gives the same bytes, for each binding.
9. **Every build by EmbArch's tool refreshes the atlas**, for all four bindings (owner). A tree with edits is covered once it is built. The atlas never builds one itself (owner, 2026-12-09: "I would wait for the build to update the atlas").
10. **The atlas builds only a commit someone asks about** (owner), in a worktree of its own, on the platform versions it pins. Both ways give the same store.
11. **Between the edit and the build**, a fact the edit touches reads stale and names the file. No value is read from edited text.
12. **A changed board or document reaches the held stores** from their build folders, where those are still that state's. A store whose build is gone stays, and what changed under it reads stale.

## Decided

| Open point | Decision | Why |
|---|---|---|
| Push, pull or both | both, as 9 and 10 | the usual case costs no second build, and any commit can still be asked about |
| What a build regenerates | the whole plane, not only what moved | it takes no LLM, and a partial plane is one more way for two paths to differ |
| The state that answers when none is named | the session's working tree; outside every checkout, the project's main checkout. Every answer names its state | it is the tree the question is about, and a wrong guess shows |
| What is kept | the 8 stores loaded last, any a checkout answers from, any a signed report cites | a store can be made again from its commit; a signed one must not change |
| A PDF replaced under a board | translated in place, and the update says that a new board revision is declared instead | the file alone cannot say which of the two it is |

## Questions for the owner

- **Should a replaced schematic PDF wait for an answer** (the same revision, or a new one) instead of being translated in place?
- **Do questions across commits matter** ("which commit changed this pin")? If so, how far back? Today an evicted state is built again when asked about.
- **Should a second look on a datasheet value count in 1.0?** The fact store reads verdicts for disputed pads and for conflicts between documents. A verdict that contradicts a datasheet limit is kept and changes nothing.

## Not measured yet

The time from the end of a build to its answers, per binding, on real projects; and the pages and tokens of one real revision.
