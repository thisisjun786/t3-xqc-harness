# Session pickup

**You own the resume point. Read the prior trail, don't redo it.**

1. **Locate the prior trail.** It is a T3 thread, a pushed branch, or a resume note.
   - Given a thread id, call `t3_thread_read`. Otherwise find it with `t3_thread_list` (`titleContains`) or `t3_thread_search`. Stay inside the current project unless the user names another, because other projects' threads are unrelated private work.
   - Read the newest messages first, then page back with `beforePosition` for the decision points. Use `view: "activity"` when you need the commands and edits behind a message.
   - To look back past a compaction in this thread, read this thread the same way. Never open a transcript file.
   - Parse a long thread in a read-only delegate, given the thread id, and keep the reduced timeline in the main thread (the devkit `guard-the-context-window` principle).
2. **Reconstruct operational state.** The branch and worktree, what already landed (`git log`, `git diff` against the base, `list_thread_pull_requests`), the open todos, the decisions made, and any delegate still running. The prior trail is authoritative input. Resist the bias to re-derive it.
3. **Diff done vs pending.** Compare what shipped against what was planned and name the resume point. Do not re-run the prior repro or redo completed work. A "let me verify from scratch" pass means you're treating the trail as untrustworthy when it's authoritative.
4. **Route the remaining work** to the matching playbook and pick the verdict: continue the execution, ship a finished recommendation, ratify or override a prior conclusion, or postmortem a failed run. The routed playbook owns the rest.
5. **Verify the inherited claims against the original goal** on the real artifact before you report them as done (the devkit `prove-it-works` principle). A passing prior self-report is not the proof. This checks the outcome once. It does not repeat the work.

**Reply:** where the prior agent stopped (with the thread's link), what you inherited vs redid (ideally nothing redone), the resume point, and the outcome.
