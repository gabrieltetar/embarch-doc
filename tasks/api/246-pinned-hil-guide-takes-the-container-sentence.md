# 246 — The pinned HIL guide takes the suite guide's container sentence

**State:** done — pinned guide copied; skeleton sentence fixed
**Source:** `embarch-api/decisions/guide.md` — decision 108: "the edit lands in `suite/hil-guide.md` (an `embarch-doc` unit), then the same text is copied over `guide/hil-guide.md` in an `embarch-api` unit"; `doc/103` (2026-12-03) rewrote `suite/hil-guide.md`'s "What the engineer's container statement excludes is not settled yet" paragraph and no `embarch-api` unit followed.
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`guide/hil-guide.md` in the `embarch-api` repo is a pinned copy of `embarch-doc`'s `suite/hil-guide.md`, and the two now differ by one paragraph: `doc/103` replaced the "not settled yet" paragraph with a sentence saying an agent in the engineer's own account can reach what that account can, and in a container it cannot, linking the agent guide's §1.2. Copy `suite/hil-guide.md` over `guide/hil-guide.md` byte for byte. The link in that sentence is relative (`agent-guide.md#12-in-the-agents-container`) and resolves in `embarch-doc`, not in a binary's printout; say in the commit whether that matters for what `guide hil` prints, and do not reword the suite's text to fix it here (a wording change is an `embarch-doc` unit first, per decision 108).

`tests/guide_cli.rs` compares the two files wherever a sibling `embarch-doc` is reachable, so `cargo test` on this repo's `main` fails on this machine until the copy lands. Confirm that before the copy and say so in the commit.

While here: `embarch-api/open/unmeasured-details.md` still says "The guide it points at is a skeleton until `suite/hil-guide.md` (M1.13) is copied over `guide/hil-guide.md`". M1.13 wrote it on 2026-11-23 and the copy exists. Rewrite that sentence to what is true; keep the rest of the bullet (the skill's install path unconfirmed in a live session).

## Why now

Found by a refill sweep on 2026-12-03: the drift test decision 108 relies on is red on `main` wherever `embarch-doc` is a sibling, which is every fleet worktree, so the next `api` unit's gate would fail on a file it did not touch.

## Done when

- [x] `guide/hil-guide.md` equals `suite/hil-guide.md`; `tests/guide_cli.rs` passes against the sibling `embarch-doc`.
- [x] `open/unmeasured-details.md` no longer calls the guide a skeleton.
- [x] Gate green; `changelog.d/` fragment dropped.

## What shipped

`guide/hil-guide.md` is now byte-equal to `suite/hil-guide.md`; `guide_cli` was red before the copy (confirmed on this machine against the sibling `embarch-doc`) and is green after. The container sentence's link (`agent-guide.md#12-in-the-agents-container`) is relative: it resolves in `embarch-doc`, not in `guide hil`'s printout, so a reader of the printout sees a dead link; the wording is an `embarch-doc` unit first (decision 108). `open/unmeasured-details.md` no longer calls the guide a skeleton.
