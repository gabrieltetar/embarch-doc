# notes/embarch-os/ui: how the person watches and steers a box with no screen

In a classic OS the UI layer is the display server, the desktop, the window manager and the login screen: a person sitting in front of the machine. **The bench box has no one in front of it.** Its UI becomes **a remote surface** that the person reaches through the [remote pipeline](../network/01-remote-pipeline.md), plus **the box's own small face**: lights, perhaps a display, and a button for the acts that must stay a person's. The desktop and the login screen are dropped ([02-method.md](../02-method.md#step-2-the-classic-cross-check)). This layer serves **N6** (be reached, and report, without a screen), and **N5** wherever a person's approval has to be told apart from an agent's.

## Files

| File | Subtopic |
|---|---|
| [01-human-surface.md](01-human-surface.md) | How the person reaches the box: browser and chat-first, a remote dev host, or controls on the box. All three stay open; `embarch-ui` already serves a browser surface |
| [02-box-face.md](02-box-face.md) | The box's own face: status lights, a small display, a physical approval button, a physical stop |
