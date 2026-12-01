# rollout preset

A one-file project preset. It appends a `## Rollout` section to the plan template, so every `plan.md` asks for a flag, an order and an undo.

Install it from the project root:

    specify preset add --dev presets/rollout

It uses `append`, not `replace-section`: `replace-section` only replaces the body of a heading the template already has, and the core plan template has no `## Rollout` heading (see EVIDENCE.md, step 3).
