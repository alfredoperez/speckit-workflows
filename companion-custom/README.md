# companion-custom

SpecKit Companion with a pipeline shaped by hand in `.specify/companion.yml`, on a tiny todo module (`src/todos.js`) with a three-rule constitution.

| Change | Where it sits | Kind |
|---|---|---|
| `house-check` skill runs after `draft-spec` | specify | skill hook (`.claude/skills/house-check/`) |
| An instruction before plan's `handoff`: name a test file per new function | plan | instruction hook (`type: prompt`) |
| `house-review` node runs after `implement-exec` | implement | node hook (`.specify/companion/nodes/house-review.md`) |
| `quality-checklist` moved from the `author` phase to `wrap-up` | specify | phase move (the run order is unchanged) |
| A second workflow, `skill-only`, with just the house-check hook | `.specify/companion/workflows/skill-only.yml` | saved workflow |

There is no custom step. The trial showed that a step added after implement is drawn in the run but never dispatched by auto, so this folder leaves steps alone rather than show one that silently does nothing.

What to look for in the Workflow Builder: specify, plan and implement are marked changed; each hook sits inside the card of the node it hangs on, with whether it ran last time; specify's `author` phase holds only `draft-spec`; and the Workflow menu in the header offers `skill-only` beside this project's own. Switching rewrites `companion.yml`'s `workflow:` key, and the build bar at the bottom asks you to build again.

After editing `companion.yml` by hand, rebuild so the commands the assistant reads pick it up:

    python3 .specify/extensions/companion/scripts/build-pipeline.py

Runs to paste are in [RUNS.md](RUNS.md).
