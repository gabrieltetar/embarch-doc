# embarch-doc: running a Fable pass

**Status:** active, 2026-12-05. Two commands, with the owner's strikes between them. **`/fable-scope`** interviews the owner, sends Claude Fable agents to review and scope a stretch of work and to design what it needs, and merges their work into a proposal. **`/fable-build`** takes a struck proposal and builds it with a contract agent on Fable and builders on Opus, ending in something the owner can open. This file is the method. The commands and agents are rendered from the framework repo's templates.

## 1. What this is, and why

**A pass for work that needs judgement more than throughput**: a stretch nobody has scoped, a design nobody has drawn, a feature that crosses three repos. The fleet runs well-cut units. This pass cuts them, and can build the first slice of them while the owner watches.

**First run, 2026-12-04 and 05**, on the atlas. One interview. Two Fable agents scoped the atlas rework and designed a multi-plane map in parallel, and the merge became `embarch-atlas-stretch-proposal.md`. The owner accepted every recommendation, and the build went contract, then three builders in parallel, then integration on a real client atlas. Its numbers and failures are §8 and §9.

**Only the owner starts a pass, from an interactive session.** The fleet never does: a pass interviews the owner and ends at the owner's gate, and the listener has no hands.

## 2. Models

| Step | Model | Why |
|---|---|---|
| Interview, brief, merge, leak checks, doc folding | the owner's session (Opus) | The interview's questions shape every later step and cost little |
| Scope, design, critic, red team, the build contract | **Fable** | Judgement: what to build, how it should look, what will fail, which formats bind |
| Builders, integration, review | **Opus** | Execution against a spec the contract fixed |

Each agent pins its model in its frontmatter. A pass never runs Sonnet.

## 3. The pass folder

**Every working file lives outside every repo**, in `/home/gabriel/Github/embarch/.passes/<yyyy-mm-dd>-<slug>/`, mode 700: the interview's brief, each agent's raw output, its progress and state files, and any evidence drawn from client data. Only public-safe text leaves that folder, and it leaves through the merge (§4 step 6).

| File | Who writes it |
|---|---|
| `brief.md`, `build/brief.md` | the owner's session |
| `<agent>.md` (scope), `<agent>.progress`, `<agent>-state.md` with a `## Resume` section, `<agent>-doc-notes.md` | each agent |
| `contract.done` | the contract agent, holding its commit SHA |
| `questions.md` | every agent appends its owner questions here, with an ID, its source and a recommendation; the session asks them only at a gate |
| `owner-answers.md` | the owner's session, after each gate; every later agent reads it |

## 4. `/fable-scope`

1. **Preflight.** Is the pump latched? If so, don't start: a pass reading a moving tree scopes against files a leg changed twenty minutes ago. Are the repos clean? Name the dirty ones in the brief.
2. **Read before asking.** [embarch.md](embarch.md), [notes/goals/](notes/goals/README.md), the roadmap, and every proposal and notes folder that touches the subject. **Ask only what they leave open**, and start from what they say.
3. **Interview.** Use AskUserQuestion, up to four questions a call, each self-contained, with the recommendation first. Cover: what "next" means, the coverage, the outcome and how success is judged, the owner's bench time, debt, where the output lands, and whether a design question needs its own agent. **An answer with a question mark is the owner asking for a view**: give one, then ask again.
4. **Write `brief.md`**: the vision and goals as confirmed, the owner's answers as a table, the owner's own words verbatim where they describe a design, where everything lives, and the hard rules (§6).
5. **Spawn `embarch-fable-scoper`**, and **`embarch-fable-designer`** when the interview found a design question, in parallel and in the background. Arm a monitor on their progress files (§7).
5a. **Critic.** For a design, spawn `embarch-fable-critic`: it writes its rubric from the owner's words *before* reading the design, scores every concept, and names a curated champion or sends at most two bounded reworks, which the designer answers in its own context.
5b. **Red team.** Spawn `embarch-fable-redteam` on the champion: a pre-mortem that ranks findings as blocks the build, fix during the build, or later. The designer answers the blockers in an amendment, and that amendment's final unit list is the builder's single spec.
6. **Merge**, in a worktree on a branch:
   - Run the denylist check on each agent's body above its local-only section.
   - Put the public-safe bodies in `notes/<slug>/` with a README holding the owner's answers.
   - Write one proposal, `embarch-<slug>-proposal.md`, under its 15 KB cap and outside its reserve. It is **one strike sheet with merged IDs**, each row naming the agent's own ID it came from. List the design decisions the agents reached separately; turn their disagreements into questions with a recommendation; state every choice the merge itself made.
   - Run `scripts/check-docs.py` green, then push the branch.
7. **Put the questions in the chat** from `questions.md`, self-contained, grouped, with the recommendation in bold, and a one-line reply format. Questions are asked at two gates only, here and before a build, never as they arrive.

**The gate.** The owner strikes and answers. A reply that is one letter, or anything else ambiguous, is confirmed before anything is filed or built: filing many issues is hard to take back.

## 5. `/fable-build`

1. **Record the answers** in the proposal ("owner, `<date>`") and the notes README, on the branch.
2. **Write `build/brief.md`**: what "done" looks like for the owner, the units in scope, the decided answers as a table, the agents with their models, worktrees and branches, and the hard rules (§6).
3. **Preflight, then worktrees.** Make the pass folder, check each repo's dev dependencies, give each scratch server its own port, and stamp §6 into every brief from one template. **Give `git -C <repo> worktree add` an absolute path**: a relative one lands inside the main clone. One branch name across every repo the build touches. **One writer per worktree:** a second writer in the same repo gets its own worktree on a sub-branch, merged later. Run the atlas from a worktree with `PYTHONPATH=$PWD/src`, because the shared venv's editable install points at the main clone.
4. **`embarch-fable-contract` first.** It fixes every format the builders share (files, schemas, the address scheme) as schemas, an invented fixture and contract tests, commits, and writes `contract.done`. A builder whose work does not depend on the formats may start beside it on algorithms only.
5. **`embarch-pass-builder` agents in parallel**, one per repo or per non-overlapping slice. Builders read each other's **files**, never each other's code, through the contract.
6. **Merge the sub-branches** and run every suite. A red merge goes back to its builder. **After each merge**, run the reviewer on it, push the leak-checked branch for backup, and fold that milestone's doc notes; built work never waits locally for the end of the pass.
7. **`embarch-pass-integrator`**: the real data (a client atlas read locally, a real repo), any LLM drafting step played as the session LLM with everything left `proposed`, a scratch instance on a free port, screenshots it judges itself, fixes, and an owner guide one screen long. It leaves the instance running.
8. **`embarch-pass-reviewer`**: an independent read of every branch's diff for correctness and for client data, given the code and not the builders' conclusions.
9. **The owner's session**: the leak checks on every branch, the agents' doc notes folded into the living docs and the built pieces folded out of the proposal, then the branches pushed. **Landing waits for the owner's ask**, as every branch does ([embarch-dev-workflow.md](embarch-dev-workflow.md) §6).

## 6. The hard rules every brief carries

- **Write only in your worktree and the pass folder.** Never touch a main checkout or another agent's worktree.
- **No comments in code.** Commit by path, locally, as `Gabriel Tetar <tetar.gabriel@gmail.com>`, after every working step. **Never push.**
- **Client data stays in the pass folder.** Fixtures are invented: new nouns, new numbers, never a real case renamed. Part numbers and MCU families are fine. Before every commit, run `.atlas-local/tools/check_public.py` on the changed files and `check-client-names.py` on the worktree.
- **No web, no Linear, Slack or desk tools, no `embarch-api` hardware tools, no `west`, no `claude -p`.** A hook that asks for a Linear filing is answered by the owner's session, not the agent.
- **No `cargo fmt`.** Tests and clippy clean before reporting done. Scratch servers use their own ports and are killed by PID only.
- **Measured or read, never inferred and stated as fact.** "LLM agent", never "AI agent".
- **Progress lines** `HH:MM — <milestone>`, ending in `DONE — …` or `BLOCKED — …`, plus a current `## Resume` section.

## 7. Watching it

Arm a Monitor on the progress files when the agents start: one line per milestone, and a STALL line after 25 minutes of silence. Add a background until-loop that fires when every agent has written DONE or BLOCKED, because completion notifications have gone missing. **Keep the session open**: closing it stops every agent it started.

## 8. The spend limit

**Measured on the first run:** the owner's 5-hour individual limit stopped Fable agents twice. The first time was after about 400k Fable tokens, two agents in parallel. The second was after about 1M, across four agents. Each Fable agent used 190k–320k tokens in 10–21 minutes. **The limit is the owner's, not Fable's**: the third stop, at 21:02, took three Opus builders at once, about 40 minutes into a window they shared. In one window, put the critical path first and hold work whose result nothing waits on.

**Measured cost per Fable role:** critic 140k tokens, red team 190k, designer 215k–300k, contract 209k, graph builder 323k, integrator 478k. **Plan each 5-hour window from those numbers** before spawning: about 1M Fable tokens fit, so start the agents whose output unblocks the most, and keep Opus agents running through a wait.

**On a 429:** the notification names the reset time. The session runs a background wait until that time, then resumes the stopped agent with SendMessage, so its context survives. Opus agents keep working meanwhile. **Before resuming or re-running anything, read the stopped agent's files**: on the first run, an agent stopped by the limit had already written its whole output.

## 9. Failure signatures from the first run

| What happened | The rule it became |
|---|---|
| An agent stopped by a 429 had already written its output | Read the files before re-running (§8) |
| A worktree's tests imported the main clone's code | `PYTHONPATH=$PWD/src` (§5 step 3) |
| A declared dev dependency was missing from the shared venv, and eight tests errored | Install it before the builders start |
| The proposal landed 1.4 KB inside its reserve | Trim the merge to under 90 % of the cap before the gate |
| Every agent got a hook asking it to file its throwaway scripts in Linear | The brief forbids Linear; the session files them |
| The contract agent took 13 minutes and unblocked three builders | Contract first, always (§5 step 4) |
| The harness refused a subagent's write of a file named `report.md` | Name an agent's output for its role (`critic.md`, `redteam.md`), and ask for the findings in its final reply too |
| A relative `git -C … worktree add` path put two worktrees inside a main clone | Absolute worktree paths (§5 step 3) |
| Questions arrived from five agents one at a time | One `questions.md`, asked at two gates (§4 step 7) |
| The red team found seven build-blockers in a design the critic had passed | Critic, then red team, before any build (§4 steps 5a–5b) |
| An owner's answer named a rail's input pin as its source | Check an answer against the netlist before recording it; show the conflict and let the owner withdraw it |
| "Find it yourself" came back as an answer | Trace it from the documents and record it as derived, for a yes or no, never as the owner's word |
| The engineer's tracked hardware issues held what the atlas should have caught | Seed a hardware pass's evaluation with them, read-only |

## 10. What the pass must never do

- **Start from the fleet**, or run while the pump is latched.
- **File Linear issues for the units it scopes.** The scope ends in a proposal; the build builds.
- **Land on `main`**, or push anything before the leak checks pass.
- **Touch hardware**, or edit the fleet's rules, `scripts/`, `.claude/` or any reserved path.
- **Confirm a draft on the engineer's behalf.** What an LLM drafted stays `proposed` until the owner confirms it.
