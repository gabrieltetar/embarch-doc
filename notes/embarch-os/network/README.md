# notes/embarch-os/network: how the box is reached, and how it reaches the model

In a classic OS the network layer is the sockets and interfaces, plus a remote shell such as SSH for whoever administers the machine. **In EmbArchOS it is two links the OS owns and can reason about**: the **remote pipeline** that joins the bench box to the workstation and the engineer, on the LAN first and over the internet after, and the **model link** that carries the box agent's reasoning to the cloud model. It serves **N6** (be reached, and report, without a screen) and **N7** (keep working without the model) from [02-method.md](../02-method.md), and carries **N5** (the person told apart from the agent) on every request it signs.

## Files

| File | Subtopic |
|---|---|
| [01-remote-pipeline.md](01-remote-pipeline.md) | The OS's own remote access: LAN first, internet after; how it differs from today's four remote surfaces; the recommended shape |
| [02-pairing.md](02-pairing.md) | How the box learns who may reach it: in person once, an account, or copied keys; revoking a pairing |
| [03-what-crosses.md](03-what-crosses.md) | **Open**: intents and evidence, a shell plus a tunnel, or the suite's HTTP alone |
| [04-model-link.md](04-model-link.md) | The link to the cloud model: its states, what the box does offline, whose credentials, what leaves the box |
