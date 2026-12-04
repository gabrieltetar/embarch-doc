# 050 — Decision 27 names what keeps WSL up

**State:** open — the setup step landed as `umbrella/139` (embarch-umbrella `690dfd6`, decision 78 in `embarch-umbrella/decisions/setup-reversal.md`).
**Source:** EMB-603 — WSL stops with the last VS Code window and takes the user services with it
**Issue:** EMB-603
**Scope:** desk
**Hardware:** none
**Owner:** no

## What

Decision 27 (`decisions/service.md`) runs the desk as a systemd user service
beside Claude Code. Measured on the owner's machine on 2026-12-01, a user
service under WSL stops with the instance once no Windows process holds a
`wsl.exe` session, which happens when the last VS Code window closes; lingering
cannot prevent it. On WSL, what keeps the instance up is the logon task
`tasks/umbrella/139` makes `embarch setup` register. When this is done
decision 27 says that, citing the umbrella decision that task writes. Docs
only; no code changes. `check-doc-size.py --pressure` lists `access-point#56`
over its limit; this task does not edit it.

## Done when

- [ ] Decision 27 names the keep-alive task as what keeps the instance up on
      WSL.
- [ ] `check-docs.py` green; `changelog.d/` fragment.
