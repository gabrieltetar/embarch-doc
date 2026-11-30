export const meta = {
  name: 'embarch-os-research-pass',
  description: 'EmbArchOS research lane: explore, argue and judge one or two folders of notes/embarch-os/ into draft decision cards',
  whenToUse: 'Only when the owner asks for a research pass by name. args: one or two folder names, e.g. ["bench-box", "boot-image"]. Writes only under notes/embarch-os/ and never commits.',
  phases: [
    { title: 'Explore', detail: 'one explorer per folder: split Open items into leaves, write each leaf README and the questions list' },
    { title: 'Argue', detail: 'an innovative and a buildable advocate per folder, in parallel, each writing a brief' },
    { title: 'Judge', detail: 'one judge per folder, one at a time: a draft card per leaf, carded Open items, build.py' },
  ],
}

// The research lane of notes/embarch-os/workflow/README.md, as a script.
// Per folder: an explorer, then the two advocates in parallel, then a judge;
// four agents per folder, eight for a two-folder pass (the owner's cap is ten).
// The folders move through the stages independently. The judges run one at a
// time, because each one edits shared files (01-interview.md, map.md, queue.md)
// and checks its cards against the cards the other judge has already written.

// The folders build.py knows, in notes/embarch-os/README.md's order.
const FOLDERS = [
  'bench-box', 'workstation',
  'kernel', 'boot-image', 'processes', 'filesystem', 'shell',
  'permissions', 'drivers', 'network', 'ui', 'apps',
]

function parseFolders(raw) {
  let list = raw
  if (raw && !Array.isArray(raw) && typeof raw === 'object') list = raw.folders
  if (typeof list === 'string') list = list.split(/[\s,]+/)
  if (!Array.isArray(list)) throw new Error('args must be one or two folder names, e.g. ["bench-box", "boot-image"]')
  const folders = [...new Set(list.map(f => String(f).trim().replace(/\/+$/, '')).filter(Boolean))]
  if (folders.length < 1 || folders.length > 2) throw new Error(`a pass takes one or two folders, got ${folders.length}`)
  const unknown = folders.filter(f => !FOLDERS.includes(f))
  if (unknown.length) throw new Error(`unknown folder ${unknown.join(', ')}; known: ${FOLDERS.join(', ')}`)
  return folders
}

const folders = parseFolders(args)

// ---------------------------------------------------------------- shared text

const NOTES = 'notes/embarch-os'

const WHERE = `The repo is the git checkout you were started in; its root holds \`scripts/check-docs.py\` (\`git rev-parse --show-toplevel\` finds it). Every path below is relative to that root. The EmbArchOS notes are in \`${NOTES}/\`.`

const CONTEXT = `EmbArchOS is an operating system whose main user is an LLM agent. It runs on a small bench box that owns debug probes, builds firmware from a commit, runs tests on a device under test (DUT), and has its own LLM agent; a workstation is the engineer's normal computer, and a remote pipeline joins the two.`

const READ_FIRST = `**Read first:**
- \`${NOTES}/README.md\`: the vocabulary;
- \`${NOTES}/00-goal.md\`;
- \`${NOTES}/01-interview.md\`: every owner decision. **These are fixed: never argue against one**;
- \`${NOTES}/02-method.md\`;
- \`${NOTES}/workflow/README.md\`: the two lanes and the roles;
- \`${NOTES}/workflow/card-template.md\`: the card shape and the two rating scales, 1–5.`

const RULES = `### Rules
- **Web lookups are for hardware and tool feasibility facts only**, such as what a chip, a board, a kernel feature or a filesystem does; load WebSearch through ToolSearch, and cite every fact with its URL. **Never use anything about other agent operating systems, or other "LLM OS" projects, as a reason.** That is the owner's rule.
- **Mark everything you did not read in a doc or a datasheet as "inference".** Never state guessed hardware or tool behaviour as fact.
- Say "LLM agent", never "AI". This repo is public: no client names, client projects, client issue keys or client internals.
- **Write only under \`${NOTES}/\`**, and only the files your role names. Run no git command that changes anything (no commit, push, stash, checkout, reset or add), and touch no hardware.`

function progressRule(passDir, role) {
  return `**Progress:** append one line per finished leaf to \`${passDir}/progress.log\` as \`HH:MM ${role} <leaf id> done\` (the time from \`date +%H:%M\`), and \`HH:MM ${role} DONE\` when your file is complete. Append with \`>>\`; never rewrite the log, since other agents write to it too.`
}

function leafList(leaves) {
  return leaves.map(l => `- \`${l.id}\`: ${l.question}`).join('\n')
}

// ---------------------------------------------------------------- schemas

const EXPLORE_SCHEMA = {
  type: 'object',
  properties: {
    passDir: { type: 'string', description: 'The pass folder, relative to the repo root' },
    leaves: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'The leaf id, e.g. boot-image/snapshots/when' },
          question: { type: 'string' },
          source: { type: 'string', description: 'The note and Open item number it came from, e.g. boot-image/02-snapshots.md item 3' },
          dependsOn: { type: 'array', items: { type: 'string' } },
        },
        required: ['id', 'question', 'source', 'dependsOn'],
      },
    },
    skipped: { type: 'array', items: { type: 'string' }, description: 'Open items not split into a leaf, each with the reason' },
  },
  required: ['passDir', 'leaves', 'skipped'],
}

const BRIEF_SCHEMA = {
  type: 'object',
  properties: {
    brief: { type: 'string', description: 'The brief file, relative to the repo root' },
    picks: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          option: { type: 'string', description: 'The picked option letter and name' },
          rating: { type: 'integer', minimum: 1, maximum: 5 },
        },
        required: ['id', 'option', 'rating'],
      },
    },
    open: { type: 'array', items: { type: 'string' } },
  },
  required: ['brief', 'picks', 'open'],
}

const JUDGE_SCHEMA = {
  type: 'object',
  properties: {
    cards: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          recommended: { type: 'string', description: 'The recommended option letter and name, in one line' },
          dependsOn: { type: 'array', items: { type: 'string' } },
          unblocks: { type: 'array', items: { type: 'string' } },
        },
        required: ['id', 'recommended', 'dependsOn', 'unblocks'],
      },
    },
    buildCheck: { type: 'string', description: 'What `build.py --check` printed at the end, or "clean"' },
    gate: { type: 'string', description: 'Each RED check-docs.py line at the end, or "green"' },
    open: { type: 'array', items: { type: 'string' } },
  },
  required: ['cards', 'buildCheck', 'gate', 'open'],
}

// ---------------------------------------------------------------- prompts

function explorerPrompt(folder) {
  return `You are the **explorer** in an EmbArchOS research pass over the folder \`${NOTES}/${folder}/\`. ${CONTEXT} After you, an innovative and a buildable advocate argue every question you find, and a judge writes a decision card per question for the owner. **Your job: split the folder's open questions into leaves, one decision each, and write each leaf's research.** You decide nothing.

### Where to work
${WHERE}

${READ_FIRST}

Then read \`${NOTES}/${folder}/README.md\`, every note in \`${NOTES}/${folder}/\`, the notes they link, and the suite docs they cite (they live at the repo root, e.g. \`embarch.md\`, \`embarch-token.md\`, \`embarch-core/spec.md\`).

### The pass folder
Run \`date +%F\` once. The pass folder is \`${NOTES}/workflow/passes/<that date>-${folder}/\`. If it already holds a \`questions.md\`, use \`-2\`, \`-3\` … after the folder name instead. Create it.

### What to write
1. **The leaves.** Take every numbered note in \`${NOTES}/${folder}/\` (\`NN-*.md\`, nested ones included) and every item in its \`## Open\` list. **Skip an item that already links a \`card.md\`**: it is carded. Split every other item into one or more leaves, each holding exactly one decision:
   - a leaf is a folder \`${NOTES}/${folder}/<leaf>/\` holding a \`README.md\` and no subfolders; nest when a topic holds more than one decision (\`boot-image/snapshots/when/\`), and give a nesting folder its own short \`README.md\` that lists its leaves;
   - the leaf id is the folder's path under \`${NOTES}/\`, e.g. \`${folder}/<leaf>\`: short, lower-case, hyphenated, naming the subject, not the answer;
   - never reuse an existing leaf folder, and create leaves only inside \`${NOTES}/${folder}/\`;
   - an item that is not a decision (a fact still to measure, a note to tidy) is skipped and reported, not made a leaf.
2. **Each leaf's \`README.md\`:**
   - an H1 \`# <leaf id>: <topic>\`;
   - the question, in one sentence;
   - what the owner's decisions already fix, each with a link into \`01-interview.md\` or the note that records it;
   - the facts that bear on it, each cited (a repo path, or a URL for a hardware or tool fact), inferences marked;
   - **every option you can find**, lettered A, B, C …, keeping the source note's letters where it has them; one line each, with no rating and no pick;
   - a link back to the source note and its Open item.
   It carries **no Status line, no \`## Open\` list, and no link to \`card.md\`** (the judge adds that link once the card exists). Keep each README under about 3.5 KB.
3. **\`<pass folder>/questions.md\`**, shaped like \`${NOTES}/workflow/passes/2026-11-29-keystones/questions.md\`:
   - \`# passes/<pass folder name>: the questions\`, a blank line, then \`**Status:** draft, <date>.\`;
   - one paragraph saying which folder this pass covers;
   - a table with the columns **Leaf id | The question | Source note and Open item | Likely depends on**, one row per leaf, in the order the owner should meet them (what frames the others first). "Likely depends on" names leaf ids in backticks, from this pass or already carded elsewhere, or —;
   - a \`## Skipped\` list: each Open item you did not split, with the reason;
   - \`## Open\`: a numbered list of anything you could not settle.
4. Edit **no** numbered note: the judge cards the Open items.

${RULES}
- ${progressRule(`${NOTES}/workflow/passes/<pass folder>`, 'explorer')}

Return the pass folder, every leaf with its question, source and likely dependencies, and every skipped item with its reason.`
}

function advocatePrompt(kind, folder, passDir, leaves) {
  const innovative = kind === 'innovative'
  const job = innovative
    ? `**Your job: for every question, argue for the most innovative design that could still work.** The owner weighs options by innovation, so make the innovative case as strong as it can honestly be.`
    : `**Your job: for every question, argue for the design that is most buildable while keeping what the owner already decided.** The owner weighs options by innovation, so your case must show concretely what an innovative option would cost: time, parts, the suite changing, or risk to the board.`
  const extraRead = innovative
    ? ''
    : `\n- also \`embarch-core/interfaces.md\`, and keep in mind that **the existing suite runs on EmbArchOS unchanged** (round 2 of the interview).`
  const scale = innovative ? 'innovation' : 'buildability'
  const ratingReason = innovative ? 'a one-clause reason' : 'a one-clause reason naming the concrete work or part'
  const pickArg = innovative
    ? `the strongest argument for it in 3–6 sentences: what it lets the agent or the engineer do that nothing at a bench does today.`
    : `the argument for it in 3–6 sentences, on what gets a first box working soonest without closing off the design.`
  const costs = innovative
    ? `3. **What it costs.** Be honest: the main risk, and what the buildable advocate will say against it.`
    : `3. **What the innovative option costs.** What has to be written, changed in the suite, bought or proven, with a time in concrete units where you can, marked inference.`
  const webExtra = innovative ? '' : ' Web facts may also cover a board\'s USB and GPIO, a filesystem\'s snapshot support, and a part\'s price.'
  return `You are the **${kind} advocate** in an EmbArchOS research pass over the folder \`${NOTES}/${folder}/\`. ${CONTEXT} An explorer has split the folder's open questions into leaves. The ${innovative ? 'buildable' : 'innovative'} advocate argues the same questions in parallel, and a judge then writes a decision card per leaf from both briefs for the owner. ${job}

### Where to work
${WHERE}

${READ_FIRST}
- \`${passDir}/questions.md\`: **the questions, their leaf ids and their order**;${extraRead}

Then read every leaf's \`README.md\` in full, its source note, and whatever they link that bears on the question. The leaves:
${leafList(leaves)}

### What to write
Write exactly one file: \`${passDir}/${kind}.md\`. Shape:
- \`# passes/<pass folder name>: the ${kind} brief\`, a blank line, then \`**Status:** draft, <date from date +%F>.\`
- One \`## <leaf id>\` section per leaf, in the order of questions.md. Each section holds:
  1. **Options.** Keep the leaf's options and their letters. Add any more ${innovative ? 'innovative' : 'buildable'} option you can defend, lettered next, and say in one line why the leaf missed it. Rate every option for **${scale}, 1–5**, on the card template's scale, with ${ratingReason}.
  2. **Pick.** Your option, and ${pickArg}
  ${costs}
  4. **Depends on / unblocks.** Which other leaf ids your pick needs settled first, and which it settles: leaves of this pass, or cards that already exist elsewhere in \`${NOTES}/\`.
  5. **Facts used.** Each with its source: a repo path, or a URL for a hardware or tool fact.
- End the file with \`## Open\`: a numbered list of anything you could not settle.
If the file already exists (a resumed run), keep every finished section and write only the missing ones.

${RULES}${webExtra}
- Write only your brief and the progress log. Edit no note and no leaf.
- ${progressRule(passDir, kind)}

Return the brief's path, your pick and its ${scale} rating per leaf, and your Open list.`
}

function judgePrompt(folder, passDir, leaves, picks) {
  const pickLines = leaves.map(l => {
    const i = picks.innovative.find(p => p.id === l.id)
    const b = picks.buildable.find(p => p.id === l.id)
    return `- \`${l.id}\`: innovative picks ${i ? `${i.option} (${i.rating})` : 'nothing'}; buildable picks ${b ? `${b.option} (${b.rating})` : 'nothing'}`
  }).join('\n')
  return `You are the **judge** in an EmbArchOS research pass over the folder \`${NOTES}/${folder}/\`. ${CONTEXT} Two advocates have argued every leaf the explorer found. **Your job: write one decision card per leaf, for the owner to decide. You never decide anything yourself.**

### Where to work
${WHERE}

${READ_FIRST} **Follow card-template.md exactly**, because \`build.py\` parses its field table.
- \`${passDir}/questions.md\`: the leaves;
- \`${passDir}/innovative.md\` and \`${passDir}/buildable.md\`: the two briefs;
- every leaf's \`README.md\` and its source note.

The picks, as the advocates reported them:
${pickLines}

### What to write, per leaf
1. **\`${NOTES}/<leaf id>/card.md\`**, from the template:
   - the Id is exactly the leaf id, and the State is \`draft\`;
   - 2–4 options, merged from the leaf and both briefs, keeping the leaf's letters where they exist;
   - both ratings for every option, reconciling the two briefs' numbers and saying so where they disagree;
   - "The innovative case" and "The buildable case", each in its strongest form;
   - a **Recommendation** that favours the most innovative option the buildable case cannot sink, and says what choosing it costs;
   - a **Needed by** row: \`first proof\` when the first proof cannot run without the answer (\`bench-box/04-minimum-box.md\` says what it is), otherwise \`after the first proof\`;
   - an **"In plain words" section**, the one the owner is asked from: the question in one sentence and each option in one sentence, for someone who has not read the briefs. No part numbers, protocols, tool or file names, and no option letter standing alone. The owner stopped a round whose questions read as jargon (2026-11-29);
   - **Depends on and Unblocks name only leaf ids that have a \`card.md\`**, in backticks, or —: a card of this pass, or one that already exists elsewhere in \`${NOTES}/\` (\`find ${NOTES} -name card.md\`). A dependency on a leaf that has no card yet goes in the card's \`## Open\` list instead, because \`build.py\` fails on a dependency with no card. Never edit a card outside this folder. Avoid cycles: if two cards seem to need each other, decide which one frames the other and say why in the card.
2. **In the leaf's \`README.md\`**, add a last line linking the card: \`The decision card: [card.md](card.md).\` Correct any fact the briefs showed to be wrong, and say so in your final message.
3. **In the source note's \`## Open\` list**, turn the item the card answers into \`<n>. Carded → [<leaf id>](<relative path to card.md>): <the original question text>\`. Keep the item's number and leave the other items as they are. When one item was split into several leaves, the one item links every card: \`Carded → [a](…), [b](…): …\`. Also link the card from the matching item in \`${NOTES}/01-interview.md\`'s Open list, where one exists.

### After every card
- Run \`python3 ${NOTES}/workflow/build.py\`, then \`python3 ${NOTES}/workflow/build.py --check\`. Fix any ERROR it prints about this folder's cards or notes, such as a wrong Id, a dependency with no card, or a cycle.
- Run \`python3 scripts/check-docs.py --quiet\`. Fix every RED that names a file this pass wrote. Leave any other RED alone and report it.

${RULES}
- Write only the cards, the leaves' README.md links and fixes, the carded Open items, and the progress log; \`build.py\` writes \`map.md\` and \`queue.md\`.
- ${progressRule(passDir, 'judge')}

Return every card with its recommendation, Depends on and Unblocks; what \`build.py --check\` printed at the end; each RED gate line at the end; and anything you could not settle.`
}

// ---------------------------------------------------------------- the pass

// Judges run one at a time, in the order their folders reach them.
let judgeQueue = Promise.resolve()
function oneAtATime(run) {
  const turn = judgeQueue.then(run, run)
  judgeQueue = turn.catch(() => null)
  return turn
}

log(`research pass over ${folders.join(' and ')}: ${folders.length * 4} agents`)

const results = await pipeline(
  folders,

  (folder) => agent(explorerPrompt(folder), {
    label: `explore:${folder}`, phase: 'Explore', schema: EXPLORE_SCHEMA, agentType: 'general-purpose',
  }).then(found => {
    if (!found) throw new Error(`explorer for ${folder} returned nothing`)
    log(`${folder}: ${found.leaves.length} leaves in ${found.passDir}, ${found.skipped.length} items skipped`)
    return found
  }),

  (found, folder) => {
    if (!found.leaves.length) return { found, picks: null }
    return parallel(['innovative', 'buildable'].map(kind => () =>
      agent(advocatePrompt(kind, folder, found.passDir, found.leaves), {
        label: `${kind}:${folder}`, phase: 'Argue', schema: BRIEF_SCHEMA, agentType: 'general-purpose',
      })
    )).then(([innovative, buildable]) => {
      const missing = [!innovative && 'innovative', !buildable && 'buildable'].filter(Boolean)
      if (missing.length) throw new Error(`${folder}: the ${missing.join(' and ')} advocate returned nothing`)
      return { found, picks: { innovative: innovative.picks, buildable: buildable.picks }, open: { innovative: innovative.open, buildable: buildable.open } }
    })
  },

  (argued, folder) => {
    if (!argued.picks) return { folder, passDir: argued.found.passDir, leaves: [], skipped: argued.found.skipped, judged: null }
    return oneAtATime(() => agent(judgePrompt(folder, argued.found.passDir, argued.found.leaves, argued.picks), {
      label: `judge:${folder}`, phase: 'Judge', schema: JUDGE_SCHEMA, agentType: 'general-purpose',
    })).then(judged => ({
      folder,
      passDir: argued.found.passDir,
      leaves: argued.found.leaves.map(l => l.id),
      skipped: argued.found.skipped,
      advocatesOpen: argued.open,
      judged,
    }))
  },
)

const dropped = folders.filter((f, i) => !results[i])
if (dropped.length) log(`no cards for ${dropped.join(', ')}: a stage failed; the pass folder holds what was written`)

return {
  folders: results.filter(Boolean),
  dropped,
  next: 'In the owner\'s session: python3 notes/embarch-os/workflow/build.py --check, python3 scripts/check-docs.py, then commit and push the pass folder, the leaves, the cards and the carded notes.',
}
