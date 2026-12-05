# umbrella: history

**Status:** active, 2026-09-02. Assembled from `changelog.d/` fragments by `scripts/build_changelog.py`; newest window first. Capped at 20 KB: over that, whole windows roll off the end, oldest first — never the newest, so a single over-cap window stays and says so — into [archive/](archive/).

## 2026-12

### Added
- Under WSL, setup registers the EmbArch WSL keep-alive logon task, doctor check 21 reads it and uninstall removes it, so closing VS Code no longer stops the services (umbrella decision 78).
- `embarch revoke-grant` removes the `--agent-in-container` grant and clears its record; `doctor` check 20 names it: embarch-umbrella decision 77
- `init --container` and `install-core --agent-in-container` record the container statement; `doctor` check 20 compares it with the grant and `down` stops unelevated only with it (decision 75).
- The elevated install writes every `core-fingerprint` copy and `embarch fingerprints --refresh` rewrites them ([decision 74](../embarch-umbrella/decisions/install-core.md)).
- umbrella: `embarch doctor` check 19 prints the last ten lines of Core's log over `/logs/recent`; informational, never fails the run.

### Changed
- `embarch setup` now installs the UI's user service (`embarch-ui service install`) when `embarch-ui` is found, and `--uninstall` removes it; umbrella decision 14.
- umbrella: install-core open items split verbatim into open/install-core.md; open.md out of reserve.
- doctor reads ProjectConfig from embarch-firmware-build; the hand copy and its shadow drift test are gone (mirrors 20).

### Fixed
- doctor check 13's messages name dev_bench_version, the key it reads, not firmware_version.
- Check 13's debt in embarch-umbrella/open.md and decision 47 now name `dev_bench_version`, the key doctor reads; the unresolvable half waits on Core decision 108.
- doctor check 20's fix names the container statement, the step that clears it; no command removes the grant yet (decision 76).
- The umbrella README now names embarch-core as a fourth required build sibling, with why, and in its layout line.
## 2026-11

### Added
- `install-core --agent-in-container` grants the engineer start and stop of the Core service only; `down` refuses under a study, `--cancel-run` cancels it first. Decision 72.
- `embarch install-core` on Linux now installs Core as the `embarch` system user with a protected store, by one generated root script (umbrella decision 70).
- `embarch agent up|down|status|shell` start, stop, check and enter the agent's container over Docker or Podman, tested against a fake runtime (umbrella decision 67).
- The agent container's entrypoint half renders: first start clones the repo, links embarch/, installs the skill, registers MCP ([decision 66](../embarch-umbrella/decisions/agent-clone.md)).
- Umbrella `embarch init` registers every repo and, with `--container`, writes the agent's container definition and exchange folder outside it (decision 65).
- The agent container image is a rendered Containerfile tagged by its own hash, with the west projects as read-only mounts: [decision 64](../embarch-umbrella/decisions/agent-container.md).
- The agent container gets a rendered root firewall script, an allowlist in container.toml and a per-topology Core address; see embarch-umbrella decision 63.
- `embarch-umbrella` renders the agent container's mounts, hardening and `container.toml` as pure functions (decision 62); nothing starts one yet.
- `embarch install-core` verifies a signed suite release in an admin-only staging folder, refuses a downgrade, and writes installed-release.json (decision 61).
- Umbrella gains scripts/cut-release.py: a dry-run-by-default script that tags changed components, tags the suite, and verifies the release; see interfaces/cut-release.md.
- Umbrella verify-release also checks the certificate's source repository, ref and build config extensions as exact strings ([interface](../embarch-umbrella/interfaces/verify-release.md)).
- `embarch init` on a repo whose config exists now installs the missing skill and exclude entries, leaves the config alone and exits 0 (umbrella decision 60).
- embarch init now installs the embarch-hil skill into a firmware repo (excluded locally, removed by --uninstall) and gains --dry-run.
- Suite release workflows sign every archive and a per-file SHA-256 manifest with cosign, verify component bundles first, and attest each archive; not yet run on a tag (EMB-190).
- `embarch verify-release [DIR]` checks a suite release offline: manifest signature under the exact workflow identity, then each file SHA-256 ([spec](../embarch-umbrella/spec.md)).

### Changed
- Moved umbrella decision 52 (deleted-doc guard test) out of reporting.md into its own topic file, verbatim.
- embarch doctor and status take --config and honour EMBARCH_API_CONFIG; status reads its token through that config ([decision 73](../embarch-umbrella/decisions/config-discovery.md)).
- doctor check 16 and the umbrella's WSL helpers use embarch-topology's resolver: a relocated ProgramData is measured, a resolver error named ([decision 39](../embarch-umbrella/decisions/reporting.md))
- doctor check 11 reads Core's /status `host_type_schema_version`, falling back to the older `study_designer_schema_version`; the new key wins.
- `setup`/`doctor` name `install-core`, then `install --service --bind`, to register Core; plain `install` registers nothing (decision 71).
- install-core on Windows now installs Core under its own account by one elevated script, and the record carries binary_sha256 (umbrella decision 69).
- `deploy-core` installs a development Core beside the service instead of replacing it; `--cancel-run` and `--restore-service` added (decision 68).
- umbrella: the command table moved verbatim to embarch-umbrella/spec/commands.md; spec.md links it.
- umbrella: status --json and doctor --json carry schema_version; status --json also carries success (decision 11).
- The doctor chip fix line and the `embarch.toml` that `init` scaffolds now name `embarch-core chip-list <soc-substring>` instead of a `probe-rs-tools` install.
- The umbrella README no longer carries a command or binary list; it points at the interface docs and the user guide (EMB-297).
- Umbrella's embarch init now reads the api's HIL skill file at build time; the pinned copy that drifted is gone (decision 59).
- umbrella: README says LLM coding agent, not AI coding agent (EMB-194)
- doctor check 13 reads `dev_bench_version`; a Core older than embarch-core decision 108 is a warn that compares nothing (19).

### Fixed
- `install-core` on Linux now creates the data dir's `logs/` for the `embarch` service user (`embarch-users` can read it), so a service Core keeps its log files; see decision 70.
## 2026-10

### Added
- `embarch setup` installs embarch-desk's service and Claude plugin when the desk is found, skipping each by name when not; `--uninstall` reverses both (umbrella decision 58).

### Changed
- doctor check 13 reads hello's 503/409 as `busy` (Warn, code `busy`, Core's body quoted), not a broken bench; see embarch-umbrella decision 19.
- embarch-umbrella open.md compacted 4,048 -> 3,672 B; no item retired, hardware debts intact.
- Split out decision 26 (verbatim) from projects.md into new prune-policy.md, which now carries the --prune deferral.
- Umbrella decisions 21 and 25 moved verbatim from `decisions/install.md` to `decisions/setup-reversal.md`; install.md 12,071 -> 9,660 B (78.6%).
- Compacted embarch-umbrella decisions/bind.md 11,555 -> 10,904 B (retired 22(b)/(c) and split history); decision 22's live reasoning untouched.

### Fixed
- The install-over-a-running-binary test retries its own spawn on ETXTBSY (a sibling fork race, 1 in 80 parallel runs); install code unchanged.
- Check 17 fix lines now say `install` rewrites a registered service (Core 106); `bound-narrow` says "stopped and bound narrow" when stopped ([decision 22](../embarch-umbrella/decisions/bind.md)).
- umbrella: `setup --uninstall` exits 1 on a failed step; check 1 mismatch warns; check 13 dirty checkout is `dirty-checkout`, not stale; check 2 fix carries `--bind`.
## 2026-09

### Added
- `list-targets`'s wire shape (exit 0/1, both on stdout, log line on stderr) restored next to check 8 in `projects.md`#17.
- Check 16's first live reading: study_results/ is 809 MiB across 50 entries — the sweep bounds count, not size, which is the argument for decision 26's deferred --prune half.
- `doctor` check 5 fails on a Linux probe that is attached but not permitted, instead of calling it unplugged: [decision 18](../embarch-umbrella/decisions.md).
- `doctor` check 16 reports `study_results/` size and per-project build directories; `--prune` stays deferred ([decision 26](../embarch-umbrella/decisions.md)).
- `embarch setup --dry-run` runs every detection step and prints the whole plan — install, `PATH`, service call — changing nothing.

### Changed
- `doctor` check 15 now compares `binary_sha256` too, closing its same-version stale-deploy blind spot when both sides have one (decision 56).
- open.md's check-15 bullet: `binary_sha256` is built, not "not yet built"; consuming it is tasks/umbrella/089.
- `open.md` and decision 26 now say `build_dir_name` shipped (api decision 77) for the default combo only; `target.json` still needed for the rest.
- umbrella's singular-wrapped citation census run: 9 lines / 9 instances, 0 mis-cited, 0 fixed.
- Re-checked 13 plural-form decision-citation lines (30 instances) in embarch-umbrella, invisible to the singular-only census; 0 wrong, 0 false.
- Decisions 49 (probe-vendors) and 42 (locate-api) compacted under the 4,096 B per-decision cap: 6,962→3,956 B and 5,157→4,019 B.
- 11 src files' ~114 decision citations outside doctor.rs checked: 0 wrong numbers, 0 false sentences, all cross-repo citations already labelled.
- `embarch init` no longer writes `artifact_path_for_core` and `doctor` check 9 drops its UNC half, keeping its number: it now only asks that `artifact_path` names a file that exists.
- Decision 42 moved verbatim out of `decisions/doctor.md` into new `decisions/locate-api.md`; `doctor.md` is out of reserve.
- Checks 4 and 12 now split into `judge_token`/`judge_dev_bench`, so the stray-space guard covers them.
- `doctor.rs` and `tasks/umbrella/045` now cite `embarch-core` decision 57, not 54, for the enrolled-label rule.
- `CoreConfig` now comes from `embarch-core-client`; `ProjectConfig` keeps a fixture-parse drift test (decisions/mirrors.md 20).
- The `doctor` chain table moved verbatim out of spec.md into interfaces/doctor-chain.md.
- `doctor` check 6 verdicts from the located `embarch-api` itself, not the permissive config mirror; `CoreConfig`/`ProjectConfig` mirrors closed their known field gaps (task 036).
- - `embarch-umbrella`: 75 `design.md` citations rewritten to bare/cross-repo `decision N` form; 5 real miscitations fixed along the way.
- spec.md/Cargo.toml now name doctor check 5's sysfs USB read as umbrella's one hardware exception.
- `embarch-umbrella` drops its own token mirror; depends on `embarch-core-client` for `resolve_token`.
- decision 43 split out of decisions/reporting.md into decisions/message-rendering.md (reserve).
- Check 14's per-class skip wording documented as one skip phrased three ways, not flashing verdicts.
- `embarch status` now authenticates to report the probe count spec.md promised; no-token/unauthorized/unreachable are distinct states, never a probe count of `0` (decision 46).
- `spec.md` and `open.md` compacted out of reserve; each duplicated clause now sits only in the decision or task that owns it.
- `doctor`'s one-line message rule is now stated as a runtime property, with the live check-1 counter-example — [decision 43](../embarch-umbrella/decisions.md).
- A live doctor run after the Core redeploy closes check 11's core_version unknown (Core answers 0.1.4) and decision 38's wsl-host arm: check 14 answers here, nRF54L15=jlink.
- `init` writes an inferred board as CHANGE-ME with the value and build age in a comment, and names every candidate rather than picking one of several recorded builds: decision 41.
- `doctor` check 17 tells a Core that is down from one bound where you cannot reach it; decision 22's firewall and disk-space checks are retired unbuilt.
- `doctor` check 8 asks `embarch-api list-targets` instead of umbrella's own scanner, which is deleted: [decision 17](../embarch-umbrella/decisions.md).
- Decision 37 cites spec.md's table for which checks carry `code` instead of listing them; check 10's MCP entries split into [decisions/mcp.md](../embarch-umbrella/decisions/mcp.md).
- `doctor` check 16 names the `study_results/` directory it resolved, in its detail line and in `--json`'s new `path` field; `tasks/umbrella/014`'s three stale decision lines rode along.
- `embarch doctor` check 10 now spawns the registered MCP command and completes an `initialize`; registered-but-broken reads Fail, not Pass.
- `doctor` check 11 reads the located `embarch-api`'s `versions`, not `embarch`'s own constant; unaskable is its own warn.
- umbrella spec.md, open.md and decisions/doctor.md off their caps; "is it built" now lives once, in spec.md's table.
- Seven `embarch-umbrella` decisions audited against the source: 18, 21, 22, 23, 26, 27/29 and 17's amendment are all unbuilt — [spec.md](../embarch-umbrella/spec.md) claimed four shipped.
- `doctor` check 11 compares real schema versions instead of a hardcoded warn, and new check 15 catches a cross-version stale Core deploy.
- embarch-umbrella compacted to spec/decisions/open, 116 KB to 54 KB; design.md and milestone-6.md deleted.

### Fixed
- decisions/locate-api.md no longer claims checks 8 and 11 have never run in a live `doctor`; decision 44's 2026-09-07 bench run shows both did.
- Check 5's USB scan now also weighs the located core binary, not winner_class alone, under WSL2 (decision 53).
- deploy-core, uninstall, up and down now print failures on stderr, matching spec.md's exit-code promise.
- open.md's check-5 settling protocol named an unreachable outcome; corrected to Pass probes-present.
- spec.md's Token handling section no longer claims `setup` confirms `embarch-api` can discover the token; that's `doctor` check 4/`status`'s job, and only `local` actually starts Core.
- Swept 27 citations outside src/: fixed 8 stale/false ones (4 dead milestone-6.md refs, a missing-checkout bug in release.yml).
- Decision 42 no longer credits decision 35 with check 8's list-targets shape; that citation now points to decision 17, which actually records it.
- `embarch-umbrella` decisions 16 and 48 compacted under the per-decision cap; no claim lost.
- `locate_core`'s doc comment no longer credits decision 7 with a precedence order it never states.
- doctor.rs's 116 decision citations checked: 2 wrong numbers fixed, 0 false sentences found.
- `decisions/mirrors.md` repointed a stale `embarch-api` shape.md citation and disambiguated two bare cross-repo decision numbers; all five of its own citations checked, all five held.
- `locate.rs`/`config.rs` doc comments corrected: 2 stale claims fixed (decision 38 omitted, decision 20 miscited as 16), 1 wrong number (51/53 → embarch-api 53/13); rest of ~37 checked and held.
- Four more `../embarch-doc` links in `embarch-umbrella/src/` were one level too shallow; now `../../embarch-doc`.
- doctor.rs's two `fix` strings and two rustdoc links to embarch-doc pointed one level too shallow; now `../../`.
- `doctor.rs`: six stale citations (moved spec.md table, two wrong decision pointers) fixed.
- `bind.md`/`sticky-host.md` no longer claim `saved.host` is sticky for every class; decision 51 cited.
- - fixed: `umbrella`'s deleted-doc guard test now scans every `src/*.rs`, comments included, not just `doctor.rs` with comments skipped ([decision 52](../embarch-umbrella/decisions.md)).
- `apply_plan` now clears `saved.host` on a non-`remote` `setup` conclusion (decision 51, sticky-host.md).
- umbrella spec.md: `setup`/`init` end with next-step pointers, not `doctor` — [spec.md](../embarch-umbrella/spec.md)
- `spec.md` now says seventeen `doctor` checks, matching the code; eighteenth named as designed and unbuilt.
- `deploy-core` compares content digests, not byte counts, and fails on a missing elevated transcript instead of reporting "landed".
- `decisions/doctor.md`'s "Current truth" pointer now points at `interfaces/doctor-chain.md`, not `spec.md`.
- `manifest.rs`'s doc comment cites both decision 14 and 24 for the warn-on-mismatch clause, not 14 alone.
- `doctor`/`init`/`setup` no longer print `design.md`/`milestone-*.md`; `ensure_not_sourced` keeps the legacy marker.
- `schema-skew.md`'s decision 52 citation points at `embarch-api/decisions/tool-wrapping.md`, not the split-away `surface.md`.
- `doctor` check 2's Fail now names the host input it inferred `remote`/`wsl-host`/`local` from, and is test-covered.
- doctor normalises another program's raw text at every interpolation point, not just check 1 (decision 43).
- doctor check 13: no checkout configured now fails with a fix; an unresolvable firmware id reports as that, not stale (decision 47).
- `status --json`'s `probes.state` gains `bad-response`: a 200 with no `probes` array no longer reads as `request-failed`.
- `doctor` gives `/dev-bench/hello`'s serial handshake its own 10 s budget, not `GET /status`'s 500 ms, and a call that fails says whether it timed out or never connected (decision 44).
- `doctor` check 14's `remote` skip loses eighteen stray spaces, and every check's text is now guarded against a wrapped literal ([spec.md](../embarch-umbrella/spec.md)).
- `doctor` check 1 finds `embarch-api` by the agent CLI's registration and `setup`'s install dir, not `PATH` alone (decision 42).
- check 17's `bound-narrow` fix line now names the class a bare `embarch setup` really infers, and withdraws the offer where that is `remote`.
- `doctor` check 17 withdraws `embarch setup` where it would reinstall the narrow bind, and no longer judges a `remote` Core by this host: [decision 22](../embarch-umbrella/decisions.md).
- doctor's two spawn tests retry past ETXTBSY: another test thread's fork inherits the just-written fake's write fd, so Linux refuses the exec. Both flaked ~1 run in 20 (task umbrella/019).
- `doctor` check 17's `bind-too-narrow` now needs the service registration, not a loopback hit, and its fix no longer offers the `setup` that would green it.
- Decision 26 stops saying `target.json` is unwritten: it exists now, and absence means "unattributable", never "orphaned" ([decisions/projects.md](../embarch-umbrella/decisions/projects.md)).
- `doctor` check 10 reads the agent CLI's own config for the command to spawn: the `claude mcp get` format it parsed does not exist, so its handshake was unreachable code.
- `doctor` check 1 finds the Windows service's own Core on `wsl-host` instead of failing, so check 14 runs there: [decision 38](../embarch-umbrella/decisions.md).
- First live `doctor` run on the real installed suite: check 16's data dir and check 11's api-versions read confirmed; checks 1, 10 and 16 filed as defects.
- Decisions 27 and 29 are one entry an insertion renumbered, not a deletion; same for api 31 and 33.

### Decided
- Decision 55 moved verbatim from `decisions/projects.md` to new `decisions/serial-port.md`.
- `init` never writes `serial_port`, deliberately (decision 55): discover it per call via `list_serial_ports`.
- Decision 54: a user-level service is rejected, decision 3's system-level service stands (see `decisions/install.md`).
- `doctor` check 5's nine debug-probe vendor IDs stay here, not routed to `embarch-core`: `embarch-topology`'s three VIDs pick a serial port, not a probe (decision 49).
- Decision 48: `saved.host` attests only to a past `--host`, not the machine's current class.
- umbrella: `doctor.rs` records that `confirmed_at_utc_ms` must read "Enrolled", not "Validated" — `tasks/umbrella/045`.
- `doctor`'s two GET budgets are measured, not assumed: `/dev-bench/hello` takes 0.73 s against 10 s, `/dev-bench/port` 5–13 ms against 500 ms. Check 11 read `compatible: true` off a bench at last.
