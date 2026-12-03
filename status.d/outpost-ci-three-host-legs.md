**Target:** suite/decisions/tooling.md — decision 2, first paragraph
**Was:** "running the two host-only legs of `tests/run-all.sh` — `decoder_unit.py` (31 tests) and `vocab_check.py` (11 record kinds, 8 header flag bits)"; and "two host legs ... already written" in the "Why not" paragraph
**Now:** three host-only legs — `decoder_unit.py`, `vocab_check.py` and `cmake -P tests/build_id_compose.cmake` (added by `embarch-outpost` `67e6eaa`, `outpost/030`); "the host legs needing nothing but `python3`" becomes "needing nothing but `python3` and `cmake`".
