# boot-image/updates: updating the box, one decision per leaf

The leaves split the Open list of [03-updates.md](../03-updates.md#open). Its items 1 and 2, whether the toolchains and the agent runtime are base, are the same decisions as part of [01-image.md](../01-image.md#open) item 2, and sit under [placement/](../placement/README.md).

| Leaf | The question |
|---|---|
| [trigger/](trigger/README.md) | Does the box update on a schedule, on request, or when its agent proposes? |
| [offline/](offline/README.md) | How does an update reach a box with the LAN but no internet? |
| [rollback/](rollback/README.md) | Can an update be rolled back, and who decides? |
| [version-skew/](version-skew/README.md) | What does the box do when its suite version differs from the workstation's? |
