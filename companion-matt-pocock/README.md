# companion-matt-pocock

SpecKit Companion with three of [Matt Pocock's skills](https://github.com/mattpocock/skills) hooked into its pipeline, on the same tiny todo module as `companion-custom`.

| Hook | Where | In the trial |
|---|---|---|
| `grilling` | before specify's `draft-spec` | Invoked its skill |
| `tdd` | before implement's `implement-exec` | Never loaded |
| `code-review` | after implement's `implement-exec` | Skipped without a word |

**Grilling is the one that works.** Its hook text tells it to take its own recommended answer to each question, so it runs without a person.

**code-review needs a commit to diff.** It reviews the changes since a fixed point, and a run that has committed nothing gives it an empty diff. The hook text asks the assistant to commit first and use the commit before implement as the fixed point. It also expects an issue tracker set up by Matt's `setup-matt-pocock-skills`, which is not vendored here.

**to-spec and implement cannot be hooked.** Both are marked `disable-model-invocation`, so the assistant refuses to call them from a hook and the run gets stuck. The build does not warn about it. They are not vendored.

## What is vendored

`.claude/skills/grilling`, `tdd` and `code-review`, copied unchanged from mattpocock/skills at commit `d653911`, MIT licensed: see [THIRD-PARTY/mattpocock-skills-LICENSE](THIRD-PARTY/mattpocock-skills-LICENSE). `tdd` points at `code-review`, which is included.

In the Workflow Builder: three skill hooks, one on specify and two around `implement-exec`. After editing `companion.yml`, rebuild with `python3 .specify/extensions/companion/scripts/build-pipeline.py`.

Runs to paste are in [RUNS.md](RUNS.md).
