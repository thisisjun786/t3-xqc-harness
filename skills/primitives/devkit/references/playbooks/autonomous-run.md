# Autonomous run

**You own the exit condition. Define done, then drive to it without stopping.**

1. **State the exit condition as a checkable predicate** before the first iteration: tests green, repro fixed, all N PRs merged, pixel-diff zero.
2. **Pick the wake mechanism.** While there is work you can do now, keep working in the current turn. When the next step waits on something, let an event wake you:

   | Waiting on | Wake mechanism |
   |---|---|
   | A delegate | Its own completion. Follow its `next` |
   | A background shell command | `t3_background_wait`, then end the turn |
   | PR checks, reviews, or a merge | `watch_pull_request`, then end the turn |
   | An external system that can call out | `schedule_task` with a `webhook` schedule |
   | Something with no event | `schedule_task` with an `interval` or `once` schedule, bound to this thread and sized to when the result is worth re-checking |

   `schedule_task` needs the user's go-ahead, so settle it before the run starts. Give the scheduled prompt the predicate and the decision log path, because a later turn may begin with little context. Never sleep, poll in a shell loop, or schedule a wake for work that already reports back.
3. **Iterate small.** Each iteration makes the smallest change the evidence justifies, verifies it against the predicate, commits if it advanced, and discards changes that didn't help. Belt-and-suspenders that "might help" gets reverted, not left to ride. Verify each unit before the next instead of batching checks at the end (the devkit `sequence-verifiable-units` principle).
4. **Own mid-run discoveries that support the goal.** Address broken skills, related bugs, flaky verifiers, review noise, tooling failures, orphaned follow-ups, and fixable drift yourself. Put out-of-band fixes in their own PR. Do not park reversible work for the user or stop to ask about it (the devkit `never-block-on-the-human` principle). Surface only irreversible actions, genuine product or preference calls no experiment can settle, or a real dead end. Keep the predicate as the main drive, and return to it after each side fix.
5. **Checkpoint every iteration** via the `show-me-your-work` skill, with a row for what changed and whether the predicate moved.
6. **Stop when the predicate is met.** A plateau is not a stop, so keep going and pivot your approach to push past it. Surface a genuine dead end rather than spinning, and never relax the predicate to declare victory.
7. **Clean up the wakes.** Call `unwatch_pull_request` on PRs you still watch, and delete or disable the scheduled tasks this run created. Leave every other schedule alone.

**Reply:** the exit condition, iterations run, what landed, what was discarded, final predicate state.
