# 253 — `flash` output names `reset` where the target is left halted

**State:** done — nRF54L flash and build-and-flash name reset (CLI and MCP); decision 164; hardware debt written
**Source:** EMB-657 — flash leaves an nRF54L15 halted and the output does not say so
**Issue:** EMB-657
**Scope:** api
**Hardware:** verify-only
**Owner:** no

## What

After a successful `embarch-api flash <project>` on an nRF54L15 (Core
programming it through nrfutil and a J-Link) the new image does not run: a
firmware that advertises over BLE at boot is not seen in a 15 s scan, and
`embarch-api reset <project>` starts it within 5 s. Measured by the owner. The
dev-bench commands already say flashing halts the core (hence
`reset-dev-bench`); the DUT `flash` command, the MCP `flash` tool and
`build_and_flash` do not, and `build_and_flash` finishing reads as "the new
image is running".

**Chosen remedy (the leg's, on the owner's behalf): the output says so, Core
is not changed.** When this is done the success output of `flash` and
`build-and-flash`, CLI and MCP, names `reset` as the step that starts the image
wherever the target is left halted. Say it only where it is known: the
nrfutil-programmed targets, whose halt is measured. Find what in Core's flash
response or the project's resolved plan tells the api which programmer ran; if
nothing does, say in the decision what would, and do not print the line for
every target. Where the dev-bench commands already phrase this, reuse that
wording. A reset-after-program in Core's nrfutil path is the other remedy the
issue offers; it changes what the hardware does after every flash, so it is
not this task, and the decision names it as the alternative.

## Hardware-verification debt

On a bench with an nRF54L15 board (needs the lease): run `embarch-api flash <project>` and read the output, which must say the target is left halted and name `reset <project>` (JSON: `next_step: "reset"`); then run `embarch-api reset <project>` and confirm the image starts (a BLE advertiser seen within 5 s). Run `build-and-flash` once the same way. A non-nRF54L board's output must carry neither.

## Why now

The owner lost time waiting on BLE for an image that was never started.

## Done when

- [x] `flash` and `build-and-flash` (CLI and MCP) on an nrfutil-programmed
      target name `reset` in their success output; other targets' output is
      unchanged; tests pin both.
- [x] Hardware-verification debt written: one `flash` on an nRF54L15 board,
      reading the output, then `reset` starting the image.
- [x] Gate green (`gate.md`); decision naming the rejected Core-side reset;
      `spec.md` where the output contract is described; `changelog.d/` fragment.
