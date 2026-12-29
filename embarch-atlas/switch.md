# embarch-atlas: switching to 1.0, and going back

**Status:** active, 2026-12-29. Prepared, not run: the owner asks for the switch. Why it is one sitting: [build-plan.md](build-plan.md) §4. Commands run from `~/embarch`; delete this file once 0.x is gone.

## Before

- E3's gates are green, or the owner has decided on the red one ([build-plan.md](build-plan.md) §8).
- The Atlas tab's new pages are on `atlas-1.0-p10-ui` and open by default. The old map is gone from it, by the owner's call (2026-12-29), so the tab needs a 1.0 atlas: a 0.x one shows only in the binary kept in step 1. Old `#atlas?focus=` links open the lookups.
- `atlas-1.0-p12-switch` is joined to `atlas-1.0` in `embarch-atlas`. Here `atlas-1.0-p10-ui-docs` holds it, and `atlas-1.0-p10-chat`.
- Close every Claude session: `embarch-atlas` on `PATH` runs from the checkout, so it changes as soon as `main` moves.

## Switch

1. **Tag**, then keep the two binaries that get replaced:
   `for r in embarch-api embarch-atlas embarch-ui embarch-chat embarch-doc; do git -C $r fetch origin && git -C $r tag atlas-0.x origin/main && git -C $r push origin atlas-0.x; done`
   `cp -p ~/.local/share/embarch/bin/embarch-{api,ui} ~/atlas-0x/` (`mkdir ~/atlas-0x` first).
   Check: `git -C <repo> ls-remote --tags origin atlas-0.x` prints a line for each.
2. **`embarch-api`**: `git switch main && git merge --ff-only origin/atlas-1.0-builds && cargo test && cargo build --release && git push`, then `install -m 755 target/release/embarch-api ~/.local/share/embarch/bin/`. Check: `embarch-api --version`.
3. **`embarch-atlas`**: `git switch main && git merge --squash origin/atlas-1.0 && git commit`. Check: `git diff HEAD origin/atlas-1.0` is empty. Then `./install.py`, once per Claude login (`CLAUDE_CONFIG_DIR=<login> ./install.py`). Check: `./install.py --check` says `current`, and `.venv/bin/pytest -q` is green but for the known `test_dtprops` failure. Then `git push`.
4. **`embarch-ui`**: as step 2 with `origin/atlas-1.0-p10-ui` and `embarch-ui`, then `systemctl --user restart embarch-ui`. Check: the Atlas tab opens.
5. **`embarch-chat`**: `git switch main && git merge --ff-only origin/atlas-1.0-p10-chat && npm test && git push && ./reinstall.sh`, then reload the VS Code window. Check: a chat opens, with no line that the atlas is older than 1.0.
6. **`embarch-doc`**: `git switch main && git merge --ff-only origin/atlas-1.0-p10-ui-docs && python3 scripts/check-docs.py && git push`.
7. **Each firmware project**, in its main checkout:
   - `tar -C embarch/atlas --exclude=./states --exclude=./worktrees --exclude=./atlases -czf ~/atlas-0x/$(basename $PWD).tgz .` The first load translates again each board an older translator made, and writes over its files in `boards/`.
   - `cat embarch/atlas/waivers.json`, where there is one: 1.0 does not read 0.x's waivers, so the engineer gives those that still matter again (`embarch-atlas relay waive`).
   - `embarch-atlas hook uninstall`: 0.x's git hooks would go on building a 0.x atlas at each commit.
   - `embarch-atlas init .`: the session loads the small map `STORES.md` in the place of `MAP.md`. `.mcp.json` stays as it is.
   - `embarch-atlas update`, then a build with the EmbArch build tool. Check: `embarch-atlas states check` says `passes`, and in a new session `about` answers with a fresh row, the label line under it.

## Go back

When a wrong answer under a trusted label is not fixed at once, or lookups fail in real sessions. `main` stays where it is.

1. `embarch-atlas/install.py --remove-plugin`, once per login. **First**: 0.x's installer does not know the plugin. Check: `claude plugin list` names no `embarch-atlas`.
2. `git -C embarch-atlas checkout atlas-0.x && embarch-atlas/install.py`. Check: `embarch-atlas/install.py --check` says `current`.
3. `install -m 755 ~/atlas-0x/embarch-{api,ui} ~/.local/share/embarch/bin/ && systemctl --user restart embarch-ui`; `git checkout atlas-0.x` in both repos.
4. `cd embarch-chat && git checkout atlas-0.x && ./reinstall.sh`, reload the window.
5. Each project: `cat embarch/atlas/engineer/*.jsonl` lists the answers given since, which 0.x does not read. `(cd embarch/atlas && rm -r boards docs inventory && tar xzf ~/atlas-0x/<project>.tgz)`, `sed -i '\#^@embarch/atlas/STORES.md$#d' CLAUDE.local.md`, `embarch-atlas init .`, and `embarch-atlas hook install <target>` where it was on. `states/` may stay. Check: a new session lists `part_card`.

**1.0 again**: `git switch main` in each repo, then the install commands of steps 2 to 5 and step 7.

## Measured, 2026-12-29

- Both versions installed for real in a temporary home, from two checkouts and from one: 0.x, 1.0, 0.x, 1.0. No skill, hook or plugin was left over, and no file of a synthetic project changed by installing. The first load rewrote five files of a board it could draw again; the archive gave them back byte for byte.
- Each branch merges without conflict on its `origin/main`; all but the atlas fast-forward. **`atlas-1.0` does not rebase**: conflicts from its 119th commit on, in `DESIGN.md` and `tests/test_unbuilt.py`. A squash gives the tree of a merge and keeps `main` linear. Keep the branch: the harness reads its commits.

## 0.x code to delete

- **At the switch**: the verb `refs`; the 46-tool server behind `mcp`'s flags, with the eval's 0.x arms; `q` and what only it uses (`nearq`, `card`, `crop`, `decode`, `cmsisalias`, `walks`, `cases`), once `load` no longer makes 0.x's build layer.
- **Free to go too, its reader the old map being gone**: what writes `graph.json` and its overlays: `join`, `graph`, `update <target>`, `hook`, `config build`, `platform preview`, `flight`, `diff`, `drc`, and the 46 modules, 27,000 lines, that only they and `q` reach. The `live` verbs are among them: the owner says whether they stay.
- **Kept, old atlases are read with it**: `answers`, `boardfiles`, `bomfile`, `hw`, `hwissues`, `interfaces`, `overlay`, `rework`, `measured`, the document pipeline, and the old schemas.
