# 057 — The webview font check passes whichever way the browser serializes the family name

**State:** done — font check accepts either quote serialization
**Source:** Linear EMB-658; found gating `chat/055` on its merge result.
**Issue:** EMB-658
**Scope:** chat
**Hardware:** none
**Owner:** no

## What

`npm run test:webview` on `main` ends with 163 passed and 1 failed in the gate's headless Firefox. The failing check is "UI text is IBM Plex Sans from the page's own origin, a 600 is a 600, and code keeps the editor's font" (`test/webview.e2e.mjs`, ~4672). Its assertion (~4692) is `/^"IBM Plex Sans", sans-serif$/`, and the computed `font-family` it read was `IBM Plex Sans, sans-serif`, without the quotes. A computed family name may be serialized with or without quotes, so the check reads the font as wrong when it may be right.

Make the check accept either serialization of the same family list. If, while there, you find the page really is not set in IBM Plex Sans (the check's other halves read `document.fonts` and a rendered width), fix that instead and say so.

## Why now

The gate runs `test:webview` on every chat unit; a check red on `main` teaches whoever gates them to discount a red.

## Done when

- [x] `npm run test:webview` passes the font check on `main` in the gate's headless Firefox.
- [x] The check still fails when the page's text is not set in IBM Plex Sans (show it once, for example by pointing the assertion at another family locally, and say so in the task file).
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped.

## Dispatch note

`embarch-chat/open.md` is in reserve (4,058 of 5,120 B) and parked under `tasks/chat/056-compact-chat.md` (`In flux: yes`): leave it alone. Near-limit decisions, if you edit one: `launcher#123` 36 B, `promptu#96` 204 B left. If your work pushes a file into reserve, file `tasks/chat/<NNN>-compact-chat.md` in the same commit.

## Result

Assertion is now `/^"?IBM Plex Sans"?, sans-serif$/`. The page was set in IBM Plex Sans; only the serialization differed. Negative shown locally: pointing it at `Inter` failed the check (1 FAILED), then reverted. `npm run test:webview` all checks passed; `npm test` 461 pass, 0 fail, 3 skipped.
