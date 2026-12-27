# Shipping

**You own what lands. Verify each PR independently, land only the verified run from the root, then keep your hands off the stack.**

Run this only when the user asked to land the work. A green [babysit](./babysit.md) is not that request.

1. **Verify each PR independently before it lands.** Get the stack order from `list_thread_pull_requests`, and link missing layers with `link_pull_requests`. Launch one verifier per PR with `delegate_task`, `role: "review"`, and `isolation: "worktree"`. Give it the parent and head SHAs and the goal, not your conclusion.
   - The verifier runs the change the way a user would on the matching surface, parent against head, and returns `PASS`, `PASS+NOTES`, or `FAIL` with the head SHA it ran and the evidence. Post that verdict on the PR with `pull_request_respond`.
   - Only a verdict from an agent that did not write the code counts, because an author checks what it meant to build.
   - Green CI and an approving bot review are not verdicts, because neither runs the change as a user would.
2. **Land only the contiguous verified run rooted at the bottom.** Walk up from the lowest unmerged PR and stop at the first one without `PASS` or `PASS+NOTES`. The PRs below it are the run, and the top one is the ceiling. A verified PR above an unverified one waits, because it cannot land without the code below it. One whose branch neither holds nor needs that code can move onto trunk and land on its own. It needs a fresh verdict first, because its old one ran with that code beneath it and trunk does not have it.
3. **Re-check that the verdicts still describe the code.** A verdict covers a patch, and a chain rebase moves every PR above it to a new SHA without failing any check. Compare the patch at the verdict SHA with the patch at the current head before trusting an older verdict, each against its own parent:

   ```sh
   git diff "$(git merge-base <parent> <head>)" <head> | git patch-id --stable
   ```

   - **Same id:** the verdict survives.
   - **Patches differ only in tests, docs, or lint config:** a lane's result stands if what it ran builds the same at both SHAs apart from noise. Noise is a difference that also shows up between two builds of the verdict SHA, or an embedded commit SHA. Report each kind of noise with its files, so a reader can check the call. The change itself still gets fresh checks and a review, because the old verdict never saw it. A lane with no build output, such as a dev server, cannot show this, so rerun it.
   - **Anything else drifted:** re-verify it.
4. **Land bottom-up, one PR at a time.** Always merge the run's lowest unmerged PR.
   - **Before merging,** call `pull_request_read`. Confirm the base is trunk, the checks pass, there is no conflict, and `headSha` is a head the verdict covers. A PR whose base is still its parent's branch merges into that branch, not trunk. On a conflict, stop and report it before touching anything else.
   - **Merge** with `pull_request_merge`, passing `number`, the repository's merge `method` (default `squash`), and `expectedHeadSha`. Leave `stack` unset, because `stack: true` merges every open layer below at once.
   - **Arm `auto: true` only** on a PR whose verdict covers its current head, and push nothing to it afterwards, because it lands whatever head is ready.
   - **Read it back** with `pull_request_read`. A merge call can succeed when a merge queue only queued the PR, and a requested auto-merge is not a merge. A landed PR reads merged with trunk as its base.
   - **Move the next PR onto trunk.** Note the old parent head SHA before the parent merges. After it lands, fetch, then replay only the next PR's own patch: `git rebase --onto origin/<trunk> <old-parent-head> <branch>`. Push with `--force-with-lease`. Check with `pull_request_read` whether the forge already retargeted the PR base to trunk. If the base was not auto-retargeted and `pull_request_update` has no base field, stop and ask the user to retarget the PR base (or explicitly authorize a forge CLI command) rather than invoking a forge CLI unasked. Step 3 then decides whether the verdict survives. Merge once checks pass and it does.
5. **Leave the stack alone while it lands.** Step 4's move of the next PR is the only change to a branch or base, because a merge lands whatever its branch and base hold at that moment, verdict or not. When the current PR waits on checks or a queue, call `watch_pull_request` on it and end the turn. On wake, read it back and continue from step 4. Use `ci_logs` to diagnose a failure and `ci_rerun` once for a flake. A base that moves to trunk when its parent merges is expected, not damage to repair. If a merge stalls, find out why before you change anything.
6. **Stop at the ceiling.** Extending the run takes new verdicts, so it is a new pass through step 1. Call `unwatch_pull_request` on any PR you still watch.

**Reply:** the verified run and its ceiling, each PR's verdict and who produced it, what landed and how you confirmed it, and what the next gap needs.
