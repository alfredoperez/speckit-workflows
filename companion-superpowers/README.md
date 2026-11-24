# companion-superpowers

SpecKit Companion with three skills from [obra/superpowers](https://github.com/obra/superpowers) hooked into its pipeline, on the same tiny todo module as `companion-custom`.

| Hook | Where | Earns its place hands-off? |
|---|---|---|
| `brainstorming` | before specify's `draft-spec` | No |
| `writing-plans` | after plan's `plan-doc` | No |
| `test-driven-development` | before implement's `implement-exec` | Yes |

**test-driven-development is the one to keep.** It is a discipline the assistant applies alone, task by task, so nothing in it waits for a person. In the trial it was the only one of the three actually followed. Companion's tasks were already test-first, so how much it adds is not proven yet.

**brainstorming and writing-plans are better used interactively.** Brainstorming is a conversation: it asks questions and waits for answers, and with nobody there the trial's run loaded it and set it aside within seconds. It also ends by handing off to writing-plans, which in an interactive run would likely take over the pipeline. Writing-plans wants to write a second plan under `docs/superpowers/`, beside Companion's `plan.md`. The hook texts in `companion.yml` ask both to run hands-off, but that is a request, not a guarantee. Use them yourself before `/speckit-companion-specify` instead.

The three skill bodies add roughly 34k characters that the assistant carries for the rest of the run.

## What is vendored

`.claude/skills/` holds the three hooked skills plus the three that writing-plans names: `executing-plans`, `subagent-driven-development` and `using-git-worktrees`. Those three name further superpowers skills (code review, debugging, finishing a branch) that are not copied. Copied unchanged from obra/superpowers at commit `22f0b46`, MIT licensed: see [THIRD-PARTY/superpowers-LICENSE](THIRD-PARTY/superpowers-LICENSE).

In the Workflow Builder: three skill hooks, one each on specify, plan and implement. After editing `companion.yml`, rebuild with `python3 .specify/extensions/companion/scripts/build-pipeline.py`.

Runs to paste are in [RUNS.md](RUNS.md).
