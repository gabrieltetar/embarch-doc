# 147 — Decision 101 and the spec name what keeps WSL up

**State:** open — the setup step landed as `umbrella/139` (embarch-umbrella `690dfd6`, decision 78 in `embarch-umbrella/decisions/setup-reversal.md`).
**Source:** EMB-603 — WSL stops with the last VS Code window and takes the user services with it
**Issue:** EMB-603
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

Decision 101 (`decisions/launcher.md`) says "lingering is on, so the user
manager outlives every window". Measured on the owner's machine on 2026-12-01,
that holds only while something keeps the WSL instance running: WSL stops the
instance once no Windows process holds a `wsl.exe` session, and lingering
cannot prevent that. On WSL, what keeps it up is the logon task
`tasks/umbrella/139` makes `embarch setup` register (`conhost.exe --headless
wsl.exe -d <distro> -e sleep infinity`). When this is done decision 101 and
`spec.md`'s service paragraph say that, citing the umbrella decision that task
writes. Docs only; no code changes.

## Done when

- [ ] Decision 101 and the spec's service paragraph name the keep-alive task
      as what keeps the instance up on WSL.
- [ ] `check-docs.py` green; `changelog.d/` fragment.
