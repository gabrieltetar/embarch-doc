# 218 — `open.md`'s old-schema-key item names the one condition still unmet

**State:** claimed by agent/core/218-open-schema-key-item-names-the-one-condition-left, 2026-12-04 07:46
**Source:** `embarch-core/open.md` — "**`study_designer_schema_version` on `/status` goes** once `embarch-core-client` and `doctor` read `host_type_schema_version` and a released Core serves it (162)." Two of those three conditions have held since 2026-11-27 and earlier: `embarch-core-client`'s `status()` reads `host_type_schema_version` and falls back to the old key (`embarch-api` `62b28ff`, 2026-11-27, `crates/embarch-core-client/src/client.rs`), and `embarch doctor` reads `host_type_schema_version` off `/status` with the same fallback (`embarch-umbrella/src/doctor.rs`, `AuthedStatus`). The newest Core release tag is `v0.1.4`, cut 2026-08-23, before decision 162 landed, so no released Core has served the new key yet [measured 2026-12-04]. Found by the refill sweep at this task's filing.
**Scope:** core
**Hardware:** none
**Owner:** no

## What

A reader deciding whether the old key may go has to re-derive that two of the item's three conditions already hold. Make the bullet say what is left.

Read decision 162 (`decisions/status-schema-key.md`) and confirm both readers yourself: `embarch-api`'s `crates/embarch-core-client/src/client.rs` (`StatusResponse`'s `host_type_schema_version`) and `embarch-umbrella/src/doctor.rs` (`AuthedStatus`). Read them from the main checkouts beside yours; do not edit either repo. Then rewrite the bullet so it says the readers already read the new key, naming each in a few words, and that the old key goes once a released Core has served `host_type_schema_version`. Keep the pointer to decision 162. If you find a reader that still reads only the old key, keep that condition in the bullet and name the reader instead.

Touch only `embarch-core/open.md`. Leave decision 162's body alone: it records what was decided on 2026-11-27, and the follow-up it names is this bullet. No code change in `embarch-core`; the old key stays served.

Doc size: `open.md` is 3,753 B against a 5,120 B cap, not in reserve. This edit should leave it about the same size.

## Done when

- [ ] `embarch-core/open.md`'s bullet names a released Core serving `host_type_schema_version` as the condition left, and says both readers already read the new key, or names any reader that does not.
- [ ] No other bullet changed.
- [ ] Gate green; `changelog.d/` fragment dropped.
