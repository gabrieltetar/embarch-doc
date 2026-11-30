# boot-image/updates/rollback: undoing an update

**Can an update to the box be rolled back the way the agent's world can, and who decides?**

## What the owner's decisions already fix

- **An OS update boots into the second slot and is kept only if a smoke plan passes**; a sealed host is repaired by slot or reimage, never by login ([kernel/base](../../../kernel/base/card.md)).
- **The host changes only by an image the person approves; the agent is root of its VM only** ([permissions/root](../../../permissions/root/card.md)).
- **Every result names the OS commit beside the firmware commit** ([kernel/base](../../../kernel/base/card.md)).

## The facts that bear on it

- `embarch install-core` refuses a suite older than the installed one unless `--allow-downgrade` is passed, and records it ([umbrella commands](../../../../../embarch-umbrella/spec/commands.md)).
- `systemd-sysupdate` keeps several versions installed, the newest complete one current, and deletes old ones past a set count ([systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html)).
- Core's signing key, run log and confirmations sit in its protected store, and a rolled-back hash chain is seen by the next reader ([hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 3). **Inference**: a host rollback must leave that store as it is, so an older Core must read a store a newer one wrote.
- Recommended: **an update is evidence too**; which base and suite a result ran on is recorded with it ([03-updates.md](../../03-updates.md#bench-box)).
- The note's idea: **a trial update** in the second slot, kept only if a smoke plan passes ([03-updates.md](../../03-updates.md#ideas)), which `kernel/base` took.

## The options

- **A. Only automatic.** The slot falls back when the new image fails to boot or its smoke plan fails; after that, a fault is fixed forward by a new signed commit.
- **B. The person, any time.** The previous slot stays bootable, and one signed act from the person switches back.
- **C. The agent proposes it.** The agent sees a regression after an update and asks the person for the previous slot.
- **D. A trial window.** Automatic fallback for the first plans after an update, the person's call after that.
- **E. Split by part.** The guest image rolls back like the agent's world, the agent's call; the host only by the person.

## Source

[03-updates.md](../../03-updates.md#open), Open item 4: whether an update can be rolled back the way the agent's layer can, and who decides.

The decision card: [card.md](card.md).
