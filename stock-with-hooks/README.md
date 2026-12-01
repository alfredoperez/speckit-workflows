# stock-with-hooks

Stock Spec Kit (no Companion), customized the stock way. A tiny todo module in `src/todos.js` gives the prompts something to change. Every customization here was made with the `specify` CLI (1.4.5) or by hand in a file Spec Kit reads, and each one was checked with a real Claude Code run. What those runs showed is in [EVIDENCE.md](EVIDENCE.md).

## What you can customize, and where it lives

| What you want to do | What Spec Kit gives you | Where it lives in this project |
|---|---|---|
| Run your own step after a core step, every time | A mandatory hook (`optional: false`) pointing at a project skill | `.specify/extensions.yml`, `hooks.after_plan` → `.claude/skills/house-note/SKILL.md` |
| Start every feature on its own git branch | The bundled `git` extension (`specify extension add git`): a mandatory `before_specify` hook | `.specify/extensions/git/`, `.claude/skills/speckit-git-*`, hooks in `.specify/extensions.yml` |
| Offer an extra step the agent asks about, not forces | Optional hooks (`optional: true`), here from `specify extension add agent-context` | `.specify/extensions/agent-context/`, `.claude/skills/speckit-agent-context-update/`, `after_specify` and `after_plan` in `.specify/extensions.yml` |
| Change one template in this project only | A project override, which replaces the whole template | `.specify/templates/overrides/spec-template.md` (adds `## House rules`) |
| Add a section to a template in a way you can reuse in other projects | A preset with a composing strategy (`append` here) | Source in `presets/rollout/`, installed copy in `.specify/presets/rollout/` (adds `## Rollout` to the plan) |
| See which layer wins for a template | `specify preset resolve <name>` and `specify artifact info template:<name> --json` | Read-only commands, nothing stored |

The `git` extension also registers optional commit hooks before and after most steps. Its `git-config.yml` keeps auto-commit off, so the agent only prints those as prompts.

## Layer order

For any one template or command, Spec Kit looks in this order and the first `replace` wins:

1. Project override: `.specify/templates/overrides/<name>.md`
2. Presets, lowest priority number first
3. Extensions, lowest priority number first
4. Core: `.specify/templates/` and the bundled defaults

Layers that `append`, `prepend`, `wrap` or `replace-section` stack on top of the nearest `replace` below them. So `spec-template` resolves to the project override alone, and `plan-template` resolves to core with the `rollout` preset appended.

Hooks are a separate system. They live in `.specify/extensions.yml`, and the core command skills read that file and run them. A preset that replaces a core command with one that does not read the file turns every hook off for that step. The `lean` run in EVIDENCE.md shows it.

## Notes

The spec override is placeholder-style on purpose: a bracketed prompt under the heading, like the rest of the template. In an earlier trial, an override that gave an order ("write X under it") was refused as untrusted template text.

In the Workflow Builder this project draws as a stock board: the same four lanes as Companion, with what Companion would add shown in place. The `house-note` hook sits inside plan's card, marked yours. Every card has **+ before** and **+ after**, which write a new hook into `extensions.yml`; changes apply at once, with no build. The overridden `spec-template.md` is listed under Documents, marked yours.

Runs to paste are in [RUNS.md](RUNS.md).
