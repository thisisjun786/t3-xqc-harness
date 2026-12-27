# Pause safely

**You own a clean stop. Leave a checkpoint a cold-start agent can resume from.** This is explicit only. On "keep going", "going to bed, keep going", or "don't stop", do not pause.

1. **Stop at a safe boundary.** Finish the current atomic step or back out of it. Start nothing new. Collect what running delegates have committed, then stop them with `task_cancel`. Call `unwatch_pull_request` on PRs this run watches, and disable the scheduled tasks this run created so nothing wakes the thread.
2. **Take no irreversible action to pause.** No PR and no push unless you already had one out.
3. **Make the work durable.** Commit your uncommitted edits as one clear `wip:` commit on the current branch so nothing is lost. Stage only files this run changed, and leave the user's own edits alone. If the tree is broken, say so in the commit body in one line.
4. **Write the resume note off-context.** Capture intent, what you were doing, progress and what's verified, current state, next steps, key files, and gotchas. Include the branch, worktree path, and any delegate thread ids. When context is about to be compacted, write it to a file outside the repository, like `/tmp/<slug>-resume.md`. If a `show-me-your-work` trail exists, point at it instead of duplicating it.

[session-pickup](./session-pickup.md) is the other half: write what it needs to read.

**Reply:** where you are in the loop, what's on disk versus still in your head (paths, no diff dumps), the commits you made and whether the tree is clean, what you cancelled or disabled, and the first action on resume. This is a pause, not a final report.
