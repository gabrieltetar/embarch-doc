# 106 — The HIL guide's container sentence reads without a link an adopter cannot follow

**State:** claimed by agent/doc/106-hil-guide-container-sentence-reads-without-a-link, 2026-12-03 15:39
**Source:** `api/246` (2026-12-03), from its worker and its reviewer: `doc/103` gave `suite/hil-guide.md` its only markdown link, to `suite/agent-guide.md` §1.2 by a relative path, and `embarch-api` decision 108 ships the guide in the binary as a byte-identical copy, so `embarch-api guide hil` prints a relative link an adopter's agent, which has no `embarch-doc`, cannot open.
**Scope:** doc
**Hardware:** none
**Owner:** no

## What

`suite/hil-guide.md` is written for the agent first and travels inside `embarch-api` (decision 108: "An adopter's agent has the binary and no `embarch-doc`"). Until `doc/103` it held no link at all. Rewrite the one sentence in "Every mode" that ends "in a container you cannot, and the agent guide §1.2 says what you have" (the link is on "the agent guide §1.2") so it is complete as printed text: say in a few words what an agent in its container has, or name where it is told, in a form that does not depend on following a relative path. Keep the sentence's claim exactly (own account: every file that account can reach, the Core token files included; container: not). Check `suite/agent-guide.md` §1.2 for the words and do not restate more than one line of it.

`suite/hil-guide.md` must stay byte-identical with `embarch-api`'s `guide/hil-guide.md` once both land, and `tests/guide_cli.rs` in `embarch-api` fails on any difference: `tasks/api/247` makes the copy after this lands. Say in the commit that the copy is owed.

## Why now

A dead link in the one text the binary prints to an adopter's agent is the first thing that agent meets about where it is allowed to read.

## Done when

- [ ] The sentence holds no link and says the same thing; `suite/hil-guide.md` has no relative link left.
- [ ] Gate green; `changelog.d/` fragment dropped.
