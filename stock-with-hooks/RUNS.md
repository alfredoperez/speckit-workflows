# Runs to paste

Run these in a copy of this folder that is its own git repo with one commit, so the `git` extension has something to branch from:

    cp -R stock-with-hooks /tmp/stock && cd /tmp/stock && git init -b main && git add -A && git commit -m initial

Stock Spec Kit runs one step at a time. Paste these in Claude Code, one after the other:

    /speckit-specify Let a reader give any todo an optional due date, and show overdue todos first in the list view.
    /speckit-plan

## After `/speckit-specify`

- The first thing the agent prints is an **Automatic Pre-Hook: git** block, and it runs `/speckit-git-feature` before writing anything. `git branch` shows a new `001-...` branch, checked out.
- `specs/001-.../spec.md` ends with `## House rules` (the project override).
- At the end the agent prints two **Optional Hook** blocks, `git` (commit) and `agent-context`, and runs neither.

## After `/speckit-plan`

- The agent prints an **Automatic Hook: house** block and runs `/house-note`. `SKILL-LOG.md` gets the line `house-note ran after plan`.
- It prints **Optional Hook** blocks for `git` and `agent-context`, and runs neither.
- `plan.md` ends with `## Rollout` (the `rollout` preset).

## Check the layers without a run

    specify preset resolve plan-template      # rollout appended to core
    specify preset resolve spec-template      # project override
    specify artifact info template:spec-template --json

## The gotcha, if you want to see it

    specify preset add lean
    # paste /speckit-plan again, then look at SKILL-LOG.md and the end of plan.md
    specify preset remove lean

With `lean` installed, no hook runs or is offered, `SKILL-LOG.md` gets no new line, and `plan.md` has no `## Rollout`.
