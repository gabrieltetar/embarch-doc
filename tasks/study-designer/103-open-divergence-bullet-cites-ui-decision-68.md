# 103 — The open list's divergence bullet cites what the UI already does

**State:** claimed by agent/study-designer/103-open-divergence-bullet-cites-ui-decision-68, 2026-12-02 05:12
**Source:** Fleet Ready issue, checked against `embarch-doc/embarch-study-designer/open.md` and `embarch-ui` decision 68 on `main`
**Issue:** EMB-638
**Scope:** study-designer
**Hardware:** none
**Owner:** no

## What

`embarch-doc/embarch-study-designer/open.md`'s "## Open" has one bullet:
"**What to do with a protocol divergence** — the check exists (decision 87,
`protocol_divergence`); showing it is `embarch-ui`'s, and nothing has met a
real divergence yet."

What to do was settled in `embarch-ui` decision 68
(`embarch-doc/embarch-ui/decisions/study-designer.md`): the summary and load
routes carry `protocol_divergence`, computed on every read; it shows as an
advisory note; and re-saving adopts it. The code is
`embarch-ui/src/study_designer.rs` (calling
`embarch_study_designer::protocol_divergence`) and `sdDivergenceHtml` in
`embarch-ui/assets/app.js`.

When this is done the bullet no longer asks what to do with a divergence. It
either says that the one thing still open is that no divergence in a real
repo has been seen end to end, citing `embarch-ui` decision 68 for the
handling; or, if that is not worth tracking, it leaves "Open" and the section
goes with it. The worker's call; say which and why in the report.

## Notes for the worker

- Doc-only: you get an `embarch-doc` worktree and no code worktree. Read
  `embarch-ui`'s code from the main checkout to confirm the routes and
  `sdDivergenceHtml` before citing them; do not write there.
- Link `embarch-ui` decision 68 by its relative path from `open.md`.
- If the bullet moves to another section rather than going, keep the section
  headings consistent with the rest of the file.
- Size: `open.md` is not in reserve. Study-designer decisions near their
  limit (`versioning#12` 67 B, `seals#17` 72 B, others) are not this unit's to
  touch.
- Burndown leg: no new numbered decision.

## Done when

- [ ] The bullet no longer asks what to do with a divergence, and cites `embarch-ui` decision 68 (or is removed from "Open" with the reason in the report).
- [ ] `changelog.d/` fragment dropped.
- [ ] `python3 scripts/check-docs.py` green.
