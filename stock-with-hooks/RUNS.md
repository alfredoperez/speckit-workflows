# Runs to paste

Stock Spec Kit runs one step at a time. Paste these in Claude Code, one after the other:

    /speckit-specify Let a reader mark any todo as starred, and add a Starred filter to the list view.
    /speckit-plan

What to check afterwards: `spec.md` ends with a `## House rules` section (the template override), and `SKILL-LOG.md` at the project root has the line `house-note ran after plan` (the hook).
