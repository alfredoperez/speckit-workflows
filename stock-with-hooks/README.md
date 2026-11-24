# stock-with-hooks

Stock Spec Kit (no Companion), customized the stock way. A tiny todo module in `src/todos.js` gives the prompts something to change.

| What | Where |
|---|---|
| A project skill, `house-note`, that appends a line to `SKILL-LOG.md` | `.claude/skills/house-note/SKILL.md` |
| That skill hooked after plan | `.specify/extensions.yml`, `hooks.after_plan` |
| A spec template override that adds a `## House rules` section | `.specify/templates/overrides/spec-template.md` |

The override is placeholder-style on purpose: a bracketed prompt under the heading, like the rest of the template. In the trial, an override that gave an order ("write X under it") was refused as untrusted template text.

In the Workflow Builder this project draws as a stock board. The hook shows on plan (labelled with its description, not the skill name) and its checkbox switches it off. The board cannot add a hook here, and template overrides do not show on it at all.

Runs to paste are in [RUNS.md](RUNS.md).
