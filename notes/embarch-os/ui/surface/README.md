# ui/surface: how the engineer watches and steers a box with no screen

**How does the engineer watch and steer a bench box that has no screen, from a laptop, a phone or the workstation?**

## What the owner's decisions already fix

- **The question is open.** In round 3 the owner answered it with the two-role fork rather than a pick; "a browser surface, chat-first" was recommended and not taken ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The box may host the engineer's development as well as run tests** ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines), revising [round 4](../../01-interview.md#round-4-the-fork)). This question is about the times the engineer is not at it.
- **The person is reached through the OS's own remote pipeline**, on the LAN first and over the internet after ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience), [round 4](../../01-interview.md#round-4-the-fork)).
- **The engineer's agent hands the box's agent work, agent to agent** ([round 4](../../01-interview.md#round-4-the-fork)).
- **The suite runs unchanged**, so `embarch-ui` runs on EmbArchOS as it does today ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)).

## The facts that bear on it

- **`embarch-ui` is one Rust binary**, run as the systemd user service `embarch-ui.service`, started and stopped by its launcher through `systemctl --user` ([embarch-ui/spec.md](../../../../embarch-ui/spec.md)). It is the person's client of Core and holds the person's token ([embarch-token.md](../../../../embarch-token.md) §2). Everything live reaches the browser as server-sent events ([embarch-ui/spec.md](../../../../embarch-ui/spec.md)).
- **Its Confirm tab draws Core's own cards** for each pending definition and for a Test run's go, and posts them with the person's token and the card's nonce ([embarch-ui decisions 110 and 111](../../../../embarch-ui/decisions/confirm-tab.md)); both record the page as not measured in a browser. **The go starts a whole Test run, the person's token only** ([Core test-runs routes](../../../../embarch-core/interfaces/test-runs.md)).
- **A tab comes from a folder the config names**, drawn into the page when it is served ([embarch-ui decision 100](../../../../embarch-ui/decisions/tab-folders.md)).
- **`embarch-chat` runs one `claude` per chat** over Claude Code's stream-json wire ([embarch-chat/spec.md](../../../../embarch-chat/spec.md)).
- **What any surface must show** (recommended in the note): whether the box is alive and its model link up; what it is doing; what it is waiting for; the latest results with their commits; the bench ([ui/01](../01-human-surface.md#bench-box-three-candidates)).
- **The box's face**: status lights, a small display, an approval button and a stop are proposed; a press proves presence, not intent; a button read by the OS can be faked by root, while one read and signed by a separate small chip cannot (inference) ([ui/02-box-face.md](../02-box-face.md#bench-box), [permissions/03-approvals.md](../../permissions/03-approvals.md#bench-box)).
- **No cloud model between the owner and real hardware without the owner's identity on the request** ([embarch-remote-surfaces.md](../../../../embarch-remote-surfaces.md), as carried in [network/01](../../network/01-remote-pipeline.md#how-this-differs-from-today)).
- **A phone's secure hardware**: Apple's Secure Enclave works only with NIST P-256 keys ([Apple](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave), read from a search summary by the innovative brief).

## Links

- Source note: [ui/01-human-surface.md](../01-human-surface.md), Open item 1; the face: [ui/02-box-face.md](../02-box-face.md).
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md#uisurface), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md#uisurface).
