# 134 — The README names all five build siblings

**State:** done — README names all five siblings and six-directory layout; spec did not restate the list
**Source:** `embarch-ui/README.md` "Running it", checked against `embarch-ui/Cargo.toml`'s path dependencies
**Issue:** EMB-626
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`embarch-ui/README.md` says three sibling repos must sit in the same parent
directory to build: `embarch-study-designer`, `embarch-api` (for
`crates/embarch-core-client`) and `embarch-topology` (through
`embarch-core-client`). It needs five:

- `embarch-desk` — direct: `embarch-user-unit = { path =
  "../embarch-desk/crates/embarch-user-unit" }` in `Cargo.toml` (ui/131).
- `embarch-core` — transitive: `embarch-api/crates/embarch-core-client`
  path-depends on `embarch-core/crates/embarch-core-wire`.
- `embarch-api` — for `crates/embarch-core-client` and
  `crates/embarch-firmware-build`, both direct.
- `embarch-study-designer` and `embarch-topology`, as today.

When this is done the README names all five, says why each is needed, and its
"So the layout cargo expects is …" line lists all six directories. Re-derive
the list from `Cargo.toml` and each path dependency's own manifest rather than
copying it from here.

## Why now

A checkout that follows the README fails its first build.

## Notes for the worker

- README and docs only; no code change is expected. Check whether
  `embarch-doc/embarch-ui/` (`spec.md` or a `spec/` file) restates the
  three-sibling list, and fix it there too if so.
- No file of yours is in the size reserve. Decisions near their limit:
  `trace-view#10` 0 B left, `gatt-capture#17` 4 B, `bench-live#90` 12 B,
  `trace-chart#10` 14 B; do not grow any of them.

## Done when

- [x] The README names all five sibling repos and why each is needed.
- [x] Its layout line lists all six directories.
- [x] `cargo build --locked` in the worktree still resolves (the sibling
      links are already beside it).
- [x] `changelog.d/` fragment dropped.
- [x] Gate green (`../../embarch-fleet/gate.md`).
