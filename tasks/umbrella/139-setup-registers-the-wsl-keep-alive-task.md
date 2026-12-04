# 139 — `setup` registers the WSL keep-alive logon task; `doctor` and uninstall know it

**State:** done — setup registers or adopts the WSL keep-alive task, doctor check 21 reads it, uninstall removes it; hardware debt in open.md
**Source:** EMB-603 — WSL stops with the last VS Code window and takes the user services with it
**Issue:** EMB-603
**Scope:** umbrella
**Hardware:** verify-only
**Owner:** no

## What

On Windows with the suite under WSL, every systemd user service (`embarch-ui`,
`embarch-desk`, the rest) stops when the last VS Code window closes: WSL shuts
the instance down once no Windows process holds a `wsl.exe` session, and VS
Code's remote connection was the only one. Lingering keeps the user manager
alive inside a running instance and cannot keep the instance itself up.
Measured on the owner's machine on 2026-12-01.

The owner chose the remedy (2026-12-01): a Windows scheduled task at the
user's logon runs `conhost.exe --headless wsl.exe -d <distro> -e sleep
infinity`, only while the user is logged on, with no execution time limit
(Task Scheduler's default of 72 h would end it) and a second instance ignored.
Rejected by him: WSL's idle timeout in `.wslconfig` (does not start WSL after a
reboot), and moving the UI to Windows. He installed it by hand as `EmbArch WSL
keep-alive`, so `setup` must adopt a task already present under that name
rather than fail or duplicate it.

When this is done, `embarch setup` on Windows under WSL registers that task
with those settings, `doctor` reports it missing (a check, with a fix that
names `setup`), and uninstall removes it. Off WSL none of this runs. Reuse
however `setup` already calls out to Windows from WSL; EMB-666 notes that
PowerShell-to-`wsl.exe` quoting has never run anywhere, so pin the exact
command line you build in a unit test and keep the quoting in one place.

## Why now

The owner's services die every time he closes VS Code; he has a hand-installed
workaround and asked for setup to own it.

## Not this task

- `embarch-ui` decision 101 and its spec, and `embarch-desk` decision 27, are
  `tasks/ui/147` and `tasks/desk/050`, which unpark when this lands.
- The fleet's kill-switch paragraph is the owner's own doc; the leg has told him.

## Done when

- [x] `setup` under WSL registers the task (logon trigger, this user only,
      no time limit, ignore a new instance), adopting one already present under
      the same name; the command line is pinned by a test.
- [x] `doctor` reports the task missing under WSL and says nothing off WSL.
- [x] Uninstall removes it.
- [x] Hardware-verification debt written: on the owner's Windows machine, with
      the task running, close every VS Code window for 2 minutes and reopen:
      same WSL boot id, `embarch-ui` not restarted, and no `claude` process older
      than the reopen.
- [x] Gate green (`gate.md`; the native Windows build is a recorded debt, not
      a gate item); decision and `spec.md`; doctor-chain row in `interfaces/`
      if a check was added; `changelog.d/` fragment.

## Hardware-verification debt

Never run on Windows; the native Windows build of `embarch-umbrella` is also unverified (not buildable from WSL or a worktree, `gate.md`). On the owner's Windows machine, with the task running: close every VS Code window for 2 minutes and reopen: same WSL boot id, `embarch-ui` not restarted, no `claude` process older than the reopen. Also: `embarch setup` unelevated registers or adopts the task (unelevated `Register-ScheduledTask` is assumed permitted); `doctor` check 21 passes, warns `missing` with it deleted; `setup --uninstall` removes it. Recorded in `embarch-umbrella/open.md`.
