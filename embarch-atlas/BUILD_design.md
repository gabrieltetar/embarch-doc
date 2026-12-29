# embarch-atlas: the build design

**Status:** active, 2026-12-28. What must hold when an atlas is made from nothing; keeping it current is [UPDATE_design.md](UPDATE_design.md), and how it is done is the code repo's `DESIGN.md`. The owner's words (2026-12-16): "One design to build the atlas, one design to update the atlas. Both have to be token efficient or token less".

## What must hold

1. **Building is the first update.** One command, given the sources folder and the repository, makes the atlas or brings it up to date. A second path would drift from the first.
2. **A script reads whatever a script can**: netlists, bills of materials, SVD files, page text, outlines, build outputs, sources. An LLM is asked only for the rest (prose, mangled tables, figures), once per page content.
3. **The LLM's share is listed before it is spent**: each document, its pages, those viewed as images, the tokens. The command never calls an LLM itself.
4. **The atlas never fetches a document.** A missing or unreadable one, and all a script cannot know (the MCU, which PDF is which board and revision, the targets, which connectors mate), becomes a question for the engineer. The rest goes on without the answer.
5. **Only what the project uses is read**: a document that no part of the boards uses is named and left out; a reference manual is read by the sections of the peripherals in use, a standard by the sections the engineer asks for.
6. **Every LLM draft enters as `proposed`, with a cite.** An uncited claim is refused.
7. **A second look is blind and small**: a fresh reader, told neither reading, sees only what it can still settle, which is the pads whose net the PDF and its drawing disagree on, and unsettled conflicts between documents.
8. **One atlas per project, for all its commits.** The hardware side is made once per document version and board revision. A firmware plane comes from a build ([UPDATE_design.md](UPDATE_design.md)).
9. **Four bindings**: Zephyr, the nRF5 SDK, STM32Cube, bare CMSIS. Each brings how a commit is built, the sign that a build finished, and a reader. The chip model is the frame, none of the four is.
10. **A netlist names the translator that made it**, as a digest of the code that decides its content.
11. **The cost is printed**: seconds, pages, tokens.

## Decided

| Open point | Decision | Why |
|---|---|---|
| A pin-function table with no machine-readable source | First a vendor database or a platform's pin files, read where they are installed. Else an LLM draft from the datasheet's table, `proposed` until the second look confirms it. Else a gap that names what was looked for | the same rule as every other fact; a guessed function is worse than a gap |
| Reference-manual sections before any firmware is built | the core sections only | which peripherals are in use is a build's to say |
| A project with no build | a store of its hardware alone | wiring and part questions do not wait for firmware |
| Names, features and the product story | only when the engineer asks | they cost tokens and answer no hardware question |

## Questions for the owner

- **Is there a cost limit for a build?** [spec.md](spec.md) D12 reports the cost and does not gate it "while frozen", and this design no longer is.
- **May a build start reading without asking?** The skills now tell the engineer the pages and tokens first, then go on.
