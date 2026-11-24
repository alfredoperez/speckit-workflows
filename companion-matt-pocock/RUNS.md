# Runs to paste

    /speckit-companion-auto Let a reader mark any todo as starred, and add a Starred filter to the list view.

    /speckit-companion-auto Let a reader delete a todo, with an undo that lasts five seconds.

What to check afterwards: the session transcript, for a Skill call to `grilling` before the spec is drafted (the trial saw this one run), then `tdd` and `code-review` around implement. If code-review finds an empty diff, nothing was committed before it ran.

A run classified `simple` folds plan and tasks into specify. These hooks sit on specify and implement, so they still fire.
