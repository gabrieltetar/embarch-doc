# boot-image/placement/journal: where the task log and the lessons live

**Where do the task log and the agent's lessons live so that no rollback undoes them: in the host's stores, written through a host service, or on a guest disk left out of every snapshot?**

## What the owner's decisions already fix

- **The journal is Core's logs plus a task log for what Core never sees; lessons are memory files that cite entries, each carrying a check** ([filesystem/memory](../../../filesystem/memory/card.md)). The recommendation the owner took names its cost: a memory store outside every rollback and outside the agent's reach.
- **Core runs under its own account on the sealed host** ([permissions/root](../../../permissions/root/card.md)).
- **Two signed logs, replicated**: the box appends task steps, results, evidence, state changes and questions to its own ([network/crosses](../../../network/crosses/card.md)).
- **Every digest the agent is given is kept in the task's log** ([shell/view](../../../shell/view/card.md)).

## The facts that bear on it

- Core's run log and call log are hash-chained, with their heads in Core's protected store, which only Core's account may write ([hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), items 2 and 3).
- What a rollback must never undo, recommended: the evidence, the journal, the pairing keys, Core's store, the approvals, the queue waiting for the network, and the record of the rollback itself ([02-snapshots.md](../../02-snapshots.md#bench-box)).
- The task log as the buildable brief described it is a plain append-only file, unsigned ([filesystem/memory](../../../filesystem/memory/card.md), Open item 2).
- A libvirt disk marked `snapshot='no'` takes no part in snapshots ([libvirt domain XML](https://libvirt.org/formatdomain.html)); a btrfs snapshot leaves out nested subvolumes ([btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html)).
- Still open in [filesystem/02-memory.md](../../../filesystem/02-memory.md#open): whether the journal is also the evidence store (item 2) and who may edit or strike memory (item 3).

## The options

- **A. A host store, append-only through a host service.** The guest sees it read-only and adds to it only by asking the service.
- **B. A guest disk of its own**, left out of every snapshot; the agent writes it freely.
- **C. Split by writer.** The task log on the host, written by the OS and never by the agent; the lessons on a guest disk out of snapshot scope, since the agent writes them.
- **D. The box's signed log is the journal.** The task log and the lessons are signed objects in the box's log from `network/crosses`, held by the host and copied off the box.
- **E. In the guest, copied out.** Both live inside the rollback scope, and every entry is copied to the host as it is written; the copy is the record.

## Source

[01-image.md](../../01-image.md#open), Open item 2: what sits in the base, the journal being one of the choices named.

The decision card: [card.md](card.md).
