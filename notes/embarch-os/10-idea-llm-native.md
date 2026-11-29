# Idea: the LLM agent is the main user

**Status:** draft, 2026-11-29.

The idea every other note rests on, and the owner's answer in round 1 ([01-interview.md](01-interview.md#round-1-method-scope-layout-model)).

## The idea

EmbArchOS is designed for an LLM agent first and a person second. The agent's limits set the shape of the OS: a context window of fixed size, a cost in tokens for everything it reads, tool calls as its only hands, and no eyes on a screen. A desktop OS is shaped the same way by a person's eyes, hands and memory.

## Why it is new

A conventional computer at the bench assumes a person at a screen. Output is formatted for eyes, state is found by browsing, permissions are granted to a login, and an error waits for someone to read it. An agent works around each of these and pays tokens to do so: it runs `ls` and `ps` to learn what a person would see at a glance, and it reads a thousand lines of build log to find one error.

## How it could work

Each mechanism below is recommended unless marked otherwise; the folders develop them.

- **Output shaped for a context window.** Every OS surface returns structured, bounded output: the summary first, the detail on request ([shell/02-context-shaping.md](shell/02-context-shaping.md)).
- **State the agent asks for, not state it browses** ([19](19-idea-self-describing-state.md), kept open).
- **Errors as data.** A failure carries its cause, the evidence behind it, and the acts that are still allowed, so the agent's next step is a choice and not a search.
- **Self-describing interfaces.** Each surface carries its own description, which the agent reads when it starts, instead of a manual written for a person.
- **Permissions on consequences, not on files** ([12](12-idea-disposable-box.md), decided).
- **The person's surface is a view on the agent's work**: tasks, results and approvals rather than a desktop ([ui/01-human-surface.md](ui/01-human-surface.md)). Inference: the desktop, the window manager and multi-user login serve no agent need ([02-method.md](02-method.md#step-2-the-classic-cross-check)).

## Where it lands

Everywhere, but chiefly [shell/](shell/README.md), [permissions/](permissions/README.md), [processes/](processes/README.md) and [ui/](ui/README.md). The list of needs it produces is [02-method.md](02-method.md#step-1-what-the-agent-needs).

## Risks

- **Designing for today's limits.** Context windows and prices change quickly; a design built around a small window may be wrong within a year.
- **One agent's habits taken for all agents.** EmbArch is built for any agent that speaks MCP, tested with Claude Code ([goals](../goals/00-goals.md#built-for)). An OS tuned to one agent's habits may suit no other.
- **A person debugging the box finds no familiar tool.** When the agent's surfaces fail, someone still has to look inside.

## Open

1. Whether a classic shell stays on the box as the person's last-resort access, and through what path.
2. Which agent the OS is tuned for: Claude Code alone, or any MCP agent as the goals say.
3. How "LLM-native" is measured. Recommended: tokens and tool calls per useful act, on today's host against the box, the test [00-goal.md](00-goal.md#what-would-make-it-worth-building) proposes.
4. Which designs depend on today's context-window size, and what changes if it grows tenfold.
5. Whether the self-describing interfaces are MCP tool descriptions, files, or something new.
