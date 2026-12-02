# 130 — The README names embarch-core as a build sibling

**State:** claimed by agent/umbrella/130-readme-names-embarch-core-as-a-build-sibling, 2026-12-02 04:53
**Source:** `embarch-umbrella/README.md` "Building", checked against the Core client's path dependencies
**Issue:** EMB-628
**Scope:** umbrella
**Hardware:** none
**Owner:** no

## What

`embarch-umbrella/README.md` says three sibling repos must sit in the same
parent directory to build: `embarch-topology`, `embarch-study-designer` and
`embarch-api` (for `crates/embarch-core-client`). `embarch-core` is a fourth:
`embarch-api/crates/embarch-core-client/Cargo.toml` path-depends on
`../../../embarch-core/crates/embarch-core-wire` (api/226).
`build-check.yml` and `release.yml` already check out `embarch-core` beside
`embarch-api` for this reason (`ee14efa`).

When this is done the README names `embarch-core` as a required sibling and
says why, lists it in the "So the layout cargo expects is …" line, and the
paragraph explaining that `embarch-api` is a sibling nothing in this repo's
own `Cargo.toml` names covers `embarch-core` the same way.

## Why now

A checkout that follows the README fails its first build.

## Notes for the worker

- README only; no code change is expected. Check whether
  `embarch-doc/embarch-umbrella/` restates the three-sibling list, and fix it
  there too if so.
- **`embarch-umbrella/open.md` is in the size reserve** (4553 / 5120 B, 567 B
  left), filed against the parked `tasks/umbrella/127-compact-umbrella.md`.
  This task should not need to touch it; if it does, do not grow it.
- Decisions near their limit: `agent-runtime#67` 420 B over,
  `install-core-platforms#72` 117 B over, `agent-container#62` 61 B over,
  `prune-policy#26` 19 B left, `deploy#32` 29 B, `mirrors#20` 32 B; do not
  grow any of them.

## Done when

- [ ] The README names `embarch-core` as a required sibling and says why.
- [ ] Its layout line lists `<parent>/embarch-core`.
- [ ] `changelog.d/` fragment dropped.
- [ ] Gate green (`../../embarch-fleet/gate.md`).
