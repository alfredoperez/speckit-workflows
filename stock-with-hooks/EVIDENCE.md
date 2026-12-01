# Evidence

What the runs showed, step by step. All runs used `specify` 1.4.5.dev0 and Claude Code 2.1.332 in a scratch copy of this folder (`/private/tmp/claude-501/stock-customize/proj`, its own git repo). Each run was `claude -p "<prompt>" --permission-mode bypassPermissions --output-format stream-json --verbose`. The proof is the tool calls in the transcript, not the agent's summary. Excerpts are in [`evidence/`](evidence/): `*.tools.txt` lists each run's tool calls in order, then the hook blocks the agent printed, word for word.

Four runs in total:

| Run | Prompt | Installed at the time |
|---|---|---|
| 1 | `/speckit-specify Let a reader mark any todo as starred, and add a Starred filter to the list view.` | git |
| 2 | `/speckit-specify Let a reader give any todo an optional due date, and show overdue todos first in the list view.` | git, agent-context, rollout |
| 3 | `/speckit-plan` (`--continue` from run 2) | git, agent-context, rollout |
| 4 | `/speckit-plan` (fresh session, same feature) | git, agent-context, rollout, **lean** |

## 1. `specify extension add git`: a branch before the spec

**Command**: `specify extension add git`. It added a mandatory `before_specify` hook (`speckit.git.feature`) and optional `speckit.git.commit` hooks before and after most steps.

**Run 1 showed**: the agent printed `**Automatic Pre-Hook**: git`, called the `speckit-git-feature` skill, which ran `.specify/extensions/git/scripts/bash/create-new-feature-branch.sh --json --short-name "starred-todos" ...`. Only after that did it resolve the template and write `specs/001-starred-todos/spec.md`.

**Proof**: `evidence/run1-specify.tools.txt`, lines 2 to 9 (skill call, then branch script, then the `Write` of `spec.md`). In the scratch repo, `git branch` lists `001-starred-todos` (`evidence/scratch-state.txt`). Run 2 did the same and made `002-todo-due-dates`.

**Also seen**: after the spec, the agent printed `**Optional Hook**: git ... Prompt: Commit specification changes?` and did not commit. `auto_commit` is off in `git-config.yml`.

## 2. `specify extension add agent-context`: hooks the agent offers

**Command**: `specify extension add agent-context`. It added `speckit.agent-context.update` under `after_specify` and `after_plan`, both `optional: true`.

**Runs 2 and 3 showed**: at the end of specify and of plan, the agent printed `**Optional Hook**: agent-context ... Prompt: Execute speckit.agent-context.update?` and did not run it. In run 3, the mandatory `house-note` ran first (`**Automatic Hook**: house`, then the `house-note` skill call, then `echo "house-note ran after plan" >> SKILL-LOG.md`), and the two optional blocks (git, agent-context) followed.

**Proof**: `evidence/run2-specify.tools.txt` and `evidence/run3-plan.tools.txt`, the "Hook blocks" section at the end of each. No `speckit-agent-context-update` skill call appears in either transcript. `SKILL-LOG.md` had one line after run 3.

In `claude -p` nobody answers, so "the agent asks" means it prints the prompt and stops there.

## 3. A project preset, `rollout`

**Command**: `specify preset add --dev presets/rollout` (run from the project root; in the scratch copy the path was `../presets/rollout`).

**What did not work first**: `replace-section` cannot add a section the template does not have. Three tries, all in `evidence/step3-replace-section-try.txt`:

- `section: "Rollout"`, as the docs in `spec-kit/docs/presets/` say: install refused, "replace-section selector must be a non-empty lowercase anchor".
- `section: "rollout"`: same refusal. The installed CLI reads the key `selector`, not `section` (`specify_cli/presets/_manifest.py`).
- `selector: "rollout"`: install succeeded, but `specify preset resolve plan-template` failed with `SECTION_NOT_FOUND`, `match_count: 0`, `candidates: []`.
- `selector: "complexity-tracking"` (a heading that exists) resolved fine. So `replace-section` works, but only on an existing heading.

The committed preset uses `append` instead.

**`specify preset resolve plan-template`** showed `top layer from: rollout v1.0.0`, composition chain `1. [base] core`, `2. [append] rollout`. **`specify preset resolve spec-template`** still showed `top layer from: project override`.

**Run 3 showed**: `plan.md` ends with `## Rollout`, filled in by the agent (flag, order, undo). Headings are in `evidence/scratch-state.txt`.

## 4. `specify artifact info template:spec-template --json`

Without `--json` it prints "specify artifact requires --json for now; text output is not yet implemented."

With `--json` (`evidence/step4-artifact-info-spec-template.json`), the stack has two entries: the project layer, `active: true`, `strategy: replace`; and a second entry with `layer: null`, `sourcePath: null`, `active: false`, `hidden: true`. That second entry is the core template, hidden by the override, but the JSON does not name it.

For `plan-template` (`evidence/step4-artifact-info-plan-template.json`) the top entry is `layer: preset`, `presetId: rollout`, `strategy: append`, `active: true`, and the second is again a nameless entry, here `hidden: false` because the append keeps it.

## 5. The gotcha: `specify preset add lean`

**Command**: `specify preset add lean` (installed from the bundled copy, priority 10). It rewrote five skills in `.claude/skills/` (constitution, specify, plan, tasks, implement). The new `speckit-plan` has no "Pre-Execution Checks" or "Mandatory Post-Execution Hooks" sections at all (`evidence/step5-lean-plan-skill.diff`).

**Run 4 showed**:

- `house-note` did **not** run. No `Skill` call for it, and `SKILL-LOG.md` still had one line (`evidence/run4-plan-lean.tools.txt`, `evidence/scratch-state.txt`).
- No hook block was printed: no git prompt, no agent-context prompt.
- `plan.md` had **no** `## Rollout`. Lean's plan writes its own outline and never resolves `plan-template`, so the preset had nothing to append to.
- The agent did read `.specify/extensions.yml` and `house-note/SKILL.md`, and its summary said "No hooks ran ... The slimmed-down plan skill (the 'lean' version) has no step that runs hooks". It noticed, but did not run them.

**Removing it**: `specify preset remove lean` restored the five skills from the bundled core. The text was the same, but the YAML frontmatter was re-quoted and a `# Speckit Plan Skill` heading was added. The committed project keeps the original files.

## Not verified

- The optional hooks were never accepted, so these runs do not show `/speckit-agent-context-update` or `/speckit-git-commit` doing anything.
- Run 3 used `--continue`. Run 4 was a fresh session, so it did not depend on run 3's context.
- Only the Claude integration in skills mode was tested.
