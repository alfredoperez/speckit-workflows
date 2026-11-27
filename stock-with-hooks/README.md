# stock-with-hooks

Stock Spec Kit (no Companion), customized the stock way. A tiny todo module in `src/todos.js` gives the prompts something to change.

| What | Where |
|---|---|
| A project skill, `house-note`, that appends a line to `SKILL-LOG.md` | `.claude/skills/house-note/SKILL.md` |
| That skill hooked after plan | `.specify/extensions.yml`, `hooks.after_plan` |
| A spec template override that adds a `## House rules` section | `.specify/templates/overrides/spec-template.md` |

The override is placeholder-style on purpose: a bracketed prompt under the heading, like the rest of the template. In the trial, an override that gave an order ("write X under it") was refused as untrusted template text.

In the Workflow Builder this project draws as a stock board: the same four lanes as Companion, with what Companion would add shown in place. The `house-note` hook sits inside plan's card, marked yours. Every card has **+ before** and **+ after**, which write a new hook into `extensions.yml`; changes apply at once, with no build. The overridden `spec-template.md` is listed under Documents, marked yours.

Runs to paste are in [RUNS.md](RUNS.md).
