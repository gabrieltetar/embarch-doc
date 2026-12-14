# embarch-umbrella decisions: Setup's dry run and uninstall

**Status:** active, 2026-10-26.

What `embarch setup` shows before acting and how it is reversed. Split verbatim out of [install.md](install.md) on 2026-10-26 (`umbrella/079`).

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md).

### 21 — `embarch setup --dry-run` prints the plan before an elevated run executes it

The elevation friction decision 7 flags is partly a **"what is this about to do to my machine" problem, worse when the answer requires trusting a binary you just downloaded.** It runs every detection step exactly as `setup` does, then prints the concrete actions — which service calls, which files, whether elevation is needed — **reusing `setup`'s own detection path, not a second parallel implementation.**

**Built 2026-09-04, and it was not the one-flag-and-an-early-return it looked
like.** `make_plan` did already run every detection step before anything acted —
but two of the three side effects, decision 28's copy and `PATH` write,
**post-date this decision's text and only ever printed *while* acting**, so an
early return would have silently omitted them. So: every location a run may
write to is resolved once into a `Locations` passed down rather than read at
each write; `install.rs` gained a read-only `plan_install` built from the same
constants and predicates the real `install_into` uses, so the two cannot drift;
and one `apply_plan` walks both modes. A dry run names the canonical directory
and each binary as copy / already-there / absent, the env file and rc file
`PATH` would gain, the `install-core` route it names instead of a registration (decision 71), and
the state file it would write — and calls a Core it would put there **"would be
installed by this run"**, never "just installed here".

**What establishes that it changes nothing is a test, not the early return:**
`apply_plan` driven with every writable location pointed at a sandbox and
`embarch-core` a script that would leave a sentinel if ever executed, then the
sandbox asserted untouched. `--dry-run` conflicts with `--uninstall` rather than
being quietly ignored by it.

### 25 — `embarch setup --uninstall` reverses a machine setup

`init --uninstall` already reversed a repo integration; **nothing symmetric existed for `setup` itself.** It stops and unregisters the Core service, removes the machine-wide token file (a fresh `setup` regenerates one, matching normal first-run behaviour), and — per decision 28 — **removes the canonical install directory and the real `PATH` additions**, where it originally only printed the line to remove. It does not touch a firmware repo's own integration; that stays `init --uninstall`'s job. **It exits `1` when any step it attempted failed, naming each in a final line** (so `setup --uninstall && …` stops with Core still installed); `setup` does the same when its own service install fails, per decision 7's "print the exact command, exit nonzero".

### 58 — `setup` installs `embarch-desk`'s service and plugin when the desk is found, skips each by name when not, and `--uninstall` reverses both

**The plugin half moved to the agent-layer step** ([79](agent-layer.md)), which installs it in every recorded login; this step keeps the service.

**Decided 2026-10-28**, `umbrella/093`. **Why:** both were hand steps in `embarch-desk`'s README that nothing reminded anyone of, and `doctor` cannot see a desk that was never installed.

**Located** by `locate_desk`: `EMBARCH_DESK_BIN` (not existence-checked, like the other overrides), `PATH`, then the canonical install directory. **`SUITE_BINARIES` is unchanged**: the desk ships from its own repo, not the release archive, so `setup` does not copy it. **Two steps, run after Core's, each reported by name:** `embarch-desk service install` (the desk's systemd user unit; skipped off Linux) and `claude plugin install embarch-desk@embarch` (skipped when `claude` is not on `PATH`). **No desk found: both skipped, naming why, exit unaffected.** `--dry-run` prints "would run" and runs neither.

**Failure:** a step that ran and failed is printed and makes `setup` exit `1`, but never stops the rest; the first does not gate the second. **The `embarch` marketplace is not added by `setup`**: its source was an `embarch-desk` checkout, a path `setup` would have had to guess, so a failed plugin install prints the line that adds it — since 2026-10-29 `claude plugin marketplace add gabrieltetar/embarch-umbrella`, this repo (`embarch-promptu` decision 20). That source is fixed now, so the guess that kept the step out is gone; whether `setup` should add it is unasked. **`--uninstall`** runs `embarch-desk service uninstall` **before** the install undo, because the unit names a binary that undo may delete, and `claude plugin uninstall` only when `claude plugin list` names the plugin, so a machine that never had it is not a failure.

**Unmeasured:** neither command has run through `setup` on a real machine, and whether `claude plugin install` needs the marketplace already added was read from the README, not tried. *Rejected:* adding the desk to `SUITE_BINARIES` (no archive carries it); guessing the marketplace source.

### 78 — `setup` under WSL registers the `EmbArch WSL keep-alive` logon task, `doctor` check 21 reads it, and `--uninstall` removes it (EMB-603)

**Decided 2026-12-01 by the owner; built 2026-12-04, `umbrella/139`.** **Why:** WSL shuts the instance down once no Windows process holds a `wsl.exe` session, and VS Code's remote connection was the only one, so every systemd user service stopped with the last window (measured 2026-12-01). Lingering keeps the user manager alive inside a running instance and cannot keep the instance up. *Rejected by the owner:* `.wslconfig`'s idle timeout (does not start WSL after a reboot) and moving the UI to Windows.

**The task** runs `conhost.exe --headless wsl.exe -d <WSL_DISTRO_NAME> -e sleep infinity` at this user's logon only, interactive and unelevated, with no execution time limit (Task Scheduler's 72 h default would end it) and a second instance ignored. `setup` registers it through `powershell.exe -Command -` with the script on stdin, so no quoting crosses a command line; the script, the holder argument and the three `schtasks.exe` vectors (`/Query`, `/End`, `/Delete /F`) are built in `wsl_keepalive.rs` and pinned by tests. A task already present under the name is **adopted as it is, not replaced**: the owner's hand install keeps its definition and any running instance. A fresh registration is started at once. A failed registration prints and makes `setup` exit `1`, like the desk's steps (decision 58); `--dry-run` calls nothing.

**Off WSL none of it runs**: `setup` and `--uninstall` print nothing for it and `doctor` emits no check 21, so the chain is 20 checks there and 21 under WSL. Check 21 **warns** `missing` (fix: `embarch setup`), passes `present`, and warns `unreadable` when `schtasks.exe` cannot run. `schtasks /Query` failing for any reason other than not running is read as missing. `--uninstall` ends then deletes a present task, skips a missing or unaskable one, and fails the run only if the delete fails.

**Measured vs assumed:** host side only: the script, argument and vectors as text, every outcome against a mock. Nothing ran on Windows. Assumed: an unelevated `Register-ScheduledTask` of the user's own logon task is permitted; deleting the definition lets a running instance end. Debt: [open.md](../open.md).
