# Runs to paste

Paste one in Claude Code. Auto runs the whole pipeline hands-off.

    /speckit-companion-auto Let a reader mark any todo as starred, and add a Starred filter to the list view.

    /speckit-companion-auto Let a reader delete a todo, with an undo that lasts five seconds.

What to check afterwards: `HOUSE-LOG.md` at the project root (house-check and house-review each append a line), `plan.md` naming a test file per new function (the instruction hook), and the session transcript for a real Skill call to `house-check`. A line in a log proves only that the assistant wrote it, not that the skill ran.

The first prompt may be classified `simple`, which folds plan and tasks into specify, so the plan hook would not fire. The second is more likely to run every step.
