# boot-image/placement/journal: Where do the task log and the agent's lessons live, so that no rollback undoes them?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/placement/journal` |
| State | decided |
| Depends on | `filesystem/memory`, `network/crosses`, `permissions/root`, `kernel/base`, `boot-image/layers` |
| Unblocks | `boot-image/placement/agent-runtime`, `boot-image/snapshots/when`, `boot-image/snapshots/retention`, `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state`, `boot-image/updates/rollback`, `bench-box/first-proof/rollback-step` |
| Recommended | D |

Where the box keeps its memory so that a rollback of the agent's world never reaches it. [filesystem/memory](../../../filesystem/memory/card.md) decided that the journal is Core's logs plus a task log, with lessons that cite entries, and named its cost: a store outside every rollback and outside the agent's reach. This card says where that store sits. The leaf: [README.md](README.md); the Open item it answers: [01-image.md](../../01-image.md#open) item 2, its journal part.

## The options

The leaf's A, C and D keep their letters. The leaf's **B, a guest disk of its own** (innovation 1, buildability 5), is left off: the agent could rewrite or delete it, which gives up the cost the owner accepted at `filesystem/memory`. **E, in the guest and copied out** (2, 3), is left off as A with a lag: a copier inside the agent's root, and a window between the write and the copy.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. A host store, append-only through a host service** | The host's task runner owns a journal folder on the host's data partition; it appends task-log entries itself, and lessons, checks and retirements when the agent asks over its socket; the guest mounts the folder read-only | libvirt does not snapshot files shared over virtiofs ([libvirt virtiofs](https://libvirt.org/kbase/virtiofs.html)), so no guest rollback reaches it; the runner already writes the task log; one new call and a read-only share (libvirt 11.0 or later, read from a search summary) | The record lives only on the box until something copies it; unsigned | 2 | 4 |
| **C. Split by writer** | The task log on the host, written by the OS; the lessons on a guest disk out of snapshots, since the agent writes them | Right about who writes what | Two places to read; the lessons are back in the agent's reach and die with the guest's disk | 2 | 4 |
| **D. The box's signed log is the journal** | The task log and the lessons are signed objects in the box's own log from [network/crosses](../../../network/crosses/card.md), appended by the host, named by hash, copied off the box. The host stamps every entry's writer (the OS, Core, the agent, the person); a lesson is never edited, only superseded | One record for the task log, the lessons and the evidence; once copied to the workstation side, not even a reimage of the box undoes it; a reader never mistakes a lesson for an observation, because the signature says who wrote it | A per-box signing key held by the host service; object types for steps, lessons, checks and retirements; the copy off the box is `network/crosses`' replication, its later stage; the digest has to fold each superseded lesson to its current form | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; both briefs rated every option shown, and they do not disagree on any number. **They agree on the first build**: the innovative brief calls A "D's first build", and the buildable brief picks A "written in D's entry format", one JSON line per entry carrying its own hash and the previous entry's, the shape Core's call log already uses ([call-log](../../../../../embarch-core/interfaces/call-log.md)).

## The innovative case

`network/crosses` decided that the box appends its task steps, results, evidence, state changes and questions to its own signed log, and `filesystem/memory` decided that Core's logs plus a task log are the journal. D makes them one record: the task log is the box's log, and a lesson is an object in it. Every entry is named by its hash, so no rollback of the guest reaches it, and once copied to the workstation side not even a reimage does. What keeps the agent's lessons apart from the OS's facts is not where they sit but who signed them. With each entry naming the world node it was written in ([layers](../../layers/card.md)), "what did the agent's machine look like when it learned this" is one read, and the engineer holds the box's memory on their own devices with the box switched off.

## The buildable case

A host folder written by the task runner, mounted read-only in the guest, is all the memory card asked for: the agent adds lessons and cannot rewrite them, and a retirement is a new entry. libvirt never snapshots a virtiofs share, and a later host-image update leaves the data partition alone (inference). Writing each entry in D's hash-chained format now makes D a change of encoding later, not of content; the key and the object types are 1 to 2 weeks in the runner (inference), and replication is already `network/crosses`' cost.

## Recommendation

**D** (recommended), **reached through A in D's entry format**: the first box appends hash-chained entries to a host folder through the task runner, read-only to the guest; the same entries become signed objects in the box's log when the runner holds a box key, and leave the box when replication runs. It is the most innovative option the buildable case cannot sink: that case's own pick is D's content in A's place, and it prices D's remaining step rather than arguing against it. **What choosing it costs:** a per-box signing key held by a host service; object types and a schema for task steps, lessons, checks and retirements; replication before the record survives the box itself; a digest that folds superseded lessons; and growth, since the log also holds every model exchange if [agent-runtime](../agent-runtime/card.md) F is chosen, which large-object handling in `network/crosses` (its Open item 4) has to absorb.

## Decision

Owner, 2026-11-29: **D, reached through A.** The task log and the agent's lessons are signed, hash-named objects in the box's own log, each stamped with its writer, a lesson never edited, only superseded. The first box appends hash-chained entries in D's format to a host folder through the task runner, read-only to the guest; they become signed objects once the runner holds a box key, and leave the box when replication runs.

## Open

1. **Whether the journal is also the evidence store, and who may edit or strike memory**: [filesystem/02-memory.md](../../../filesystem/02-memory.md#open) items 2 and 3, which this card leans on and does not decide; whether those items link this card is left to the owner's session.
2. **The task log's signature on the first box**: `filesystem/memory`'s Open item 2 records it as a plain unsigned file in the buildable form; under this card it is hash-chained from the first entry and signed once the box key exists.
3. **`bench-box/first-proof/rollback-step` names this leaf** in its Open item 1 (where the runner and the journal live) and does not list it in its Depends on; the owner's session adds it there.
