# 110 — `open.md` cites the bench picks `embarch-dev-bench` records

**State:** done — open.md bullet now cites dev-bench decisions 4, 10, 43 (radio) and 24 (PPK2, provisional) and points to dev-bench open.md; kept as a shortened bullet
**Source:** `embarch-study-designer/open.md`, the first bullet: "**The physical bench design** — what BLE radio, what power-sampling hardware, connector and form factor. No decision records this pick; none is cited." `embarch-dev-bench`'s decisions record two of those picks: the BLE radio is the nRF54L15 DK (decisions 4 and 10, and 43, which made it the bench again after the ESP32-C5 interim of decision 26, all in `embarch-dev-bench/decisions/boards.md`), and the power front end is a Nordic PPK2 as an external instrument, provisional (decision 24, same file). `embarch-dev-bench/open.md` carries what is still open: "**Power-sampling hardware and the DUT connector**, at the owner's call; decision 24's PPK2 pick is provisional, unordered." The bullet dates from the 2026-09-02 split and has not been revisited.
**Scope:** study-designer
**Hardware:** none
**Owner:** no

## What

The bullet says no decision records the pick, which sends a reader to look for a choice that already exists. Correct it: name the dev-bench decisions that record the radio and the provisional power pick, and keep open only what is genuinely open from this crate's side (the final power hardware, the DUT connector, the form factor), or, if the bullet then says nothing `embarch-dev-bench/open.md` does not, replace it with a one-line pointer to that item. Read the four dev-bench decisions before writing; do not restate their reasoning. Say in the commit message which you chose.

Touch only `embarch-study-designer/open.md`. Leave the other bullets alone, including the clock-resync one, and do not edit `embarch-dev-bench`'s docs.

Doc size: `open.md` is 3,857 B, 63 B under the reserve line (5,120 B cap). Keep the bullet about its current length; if the edit puts the file in reserve, trim your own words first, and if it still sits in reserve, file `tasks/study-designer/<NNN>-compact-study-designer.md` in the same commit (`tasks/README.md` has the shape).

## Done when

- [x] The bullet no longer says no decision records the pick, and cites the dev-bench decisions that do.
- [x] Gate green; `changelog.d/` fragment dropped.
