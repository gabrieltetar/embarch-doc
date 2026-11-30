# boot-image/placement: which side of the split each part sits on

[01-image.md](../01-image.md) splits the box into a base the agent cannot change and a layer it owns; the owner's decisions make the base a sealed host image and the agent's layer a guest VM ([kernel/base](../../kernel/base/card.md), [permissions/root](../../permissions/root/card.md)). Its Open item 2 names three parts whose side is a choice; each is one leaf.

| Leaf | The question |
|---|---|
| [agent-runtime/](agent-runtime/README.md) | Does the agent runtime sit in the sealed host or in the guest the agent can change? |
| [journal/](journal/README.md) | Where do the task log and the lessons live so that no rollback undoes them? |
| [toolchains/](toolchains/README.md) | Do the firmware toolchains live in the host image, the guest image, the agent's layer, or per project? |
