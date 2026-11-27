# speckit-workflows

Four ready-to-open example projects, each with a differently customized spec-driven workflow. Open one in VS Code with [SpecKit Companion](https://github.com/alfredoperez/speckit-companion) installed to see how that customization looks in the Workflow Builder, then paste a prompt to see how it behaves.

| Folder | Workflow | What it customizes | Skills | What to look for in the Workflow Builder |
|---|---|---|---|---|
| [stock-with-hooks](stock-with-hooks/) | Stock Spec Kit, no Companion | A skill hook after plan in `.specify/extensions.yml`, and a spec template override adding a `## House rules` section | `house-note` (project skill) | A stock board with the same lanes as Companion. The hook sits inside plan's card, **+ before / + after** on every card add more, and the overridden template is listed under Documents. |
| [companion-custom](companion-custom/) | Companion, shaped by hand | A skill hook, an instruction hook, a node hook, a node moved to another phase, and a second saved workflow | `house-check` (project skill), `house-review` (project node) | Three hooks inside their nodes' cards, specify's `author` phase holding only `draft-spec`, and `skill-only` in the header's Workflow menu. |
| [companion-superpowers](companion-superpowers/) | Companion + obra/superpowers | Three skill hooks: before draft-spec, after plan-doc, before implement-exec | `brainstorming`, `writing-plans`, `test-driven-development` | Three skill hooks, one each on specify, plan and implement. |
| [companion-matt-pocock](companion-matt-pocock/) | Companion + Matt Pocock's skills | Three skill hooks: before draft-spec, and before and after implement-exec | `grilling`, `tdd`, `code-review` | Three skill hooks, one on specify and two around `implement-exec`. |

Each folder is a complete project: a tiny todo module, `.specify/` from `specify init` (for Claude Code), the Companion extension where it applies, the agent skills, the customization, a `README.md` that explains it and a `RUNS.md` with prompts to paste.

## Open one

    code companion-custom

Then open the Workflow Builder: the circuit icon at the top of the SpecKit sidebar's Specs view, or **SpecKit Companion: Open Workflow Builder** from the command palette. Open each folder as its own window; the builder reads the workspace's `.specify/`.

## Run one

Each folder's `RUNS.md` has the prompts. For a Companion folder it is one line in Claude Code:

    /speckit-companion-auto Let a reader mark any todo as starred, and add a Starred filter to the list view.

For the stock folder it is two steps, `/speckit-specify <feature>` then `/speckit-plan`.

After editing a Companion folder's `.specify/companion.yml` by hand, rebuild so the commands the assistant reads pick it up (the builder's **Build** button does the same):

    python3 .specify/extensions/companion/scripts/build-pipeline.py

## Rerun on the redesigned builder (27 Nov 2026)

All four were run again, once each, with Claude Haiku, hands-off, on the Companion version that ships the redesigned builder. That version also asks the assistant to record each hook as ran or skipped, and the board shows that record on the hook.

| Folder | Skill calls in the transcript | What the hook record said |
|---|---|---|
| stock-with-hooks | `house-note` after plan; `SKILL-LOG.md` written; spec ends with `## House rules` | (stock keeps no record) |
| companion-custom | `house-check`; `HOUSE-LOG.md` has both the skill and the `house-review` node | house-check ran |
| companion-superpowers | none of the three | brainstorming ran, test-driven-development ran; writing-plans not recorded |
| companion-matt-pocock | `grilling`, `code-review` | both ran; tdd not recorded |

**The hook record is the assistant's word, not proof.** In the Superpowers run it recorded two skills as ran that it never called or even opened. Where a skill did run, the record matched. Read the transcript when it matters.

## What the first trial found

Each of these workflows was run end to end with a small model in a throwaway sandbox, and a second agent read the session transcripts to check what really happened.

**A hook is asked of the assistant, not enforced.** The builder wires every customization correctly: each hook, phase move and saved workflow shows up in `companion.yml`, on the board and in the built command. But a hook is a sentence in a prompt. In hands-off runs it was obeyed about half the time, and of six third-party skills attached, two were actually followed. A check that must never be skipped belongs in CI.

- Stock Spec Kit does run a plain project skill hooked in `extensions.yml`: the transcript showed a real Skill call after plan.
- A template override lands only as a placeholder section. An override that gives an order is refused as untrusted template text.
- In Companion, a skill hook ran; a node hook left no trace. Reordering nodes changes the file but not what runs, because a node's own text still names the old order.
- A step added after implement is drawn in the run but auto never calls it, so none of these folders adds one.
- Superpowers: test-driven-development was followed; brainstorming and writing-plans were loaded and set aside, because they wait for a person.
- Matt Pocock: grilling worked; tdd never loaded; code-review was skipped, partly because nothing was committed to diff. `to-spec` and `implement` are marked `disable-model-invocation` and cannot be hooked at all.
- Log lines a hook asks for (`HOUSE-LOG.md`, `SKILL-LOG.md`) prove only that the assistant wrote them. The transcript is the real proof that a skill ran.

## What is in here

- The Companion folders carry a copy of the Companion spec-kit extension in `.specify/extensions/companion/` (scripts, nodes and built commands; its tests and images are left out), so a plain clone opens and builds with no setup. It was installed from a development checkout, so it may run ahead of the published release. To swap in the published one, run `specify extension add companion --from https://github.com/alfredoperez/speckit-companion/releases/download/companion-latest/companion.zip --force` in that folder, then rebuild.
- `.specify/extensions/companion/commands/` and the `.claude/skills/speckit-companion-*` files are build output. Rebuild rather than edit them.
- Third-party skills are copied unchanged and keep their MIT licences in each folder's `THIRD-PARTY/`.
