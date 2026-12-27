---
name: swarm
description: >-
  Orchestrates cross-provider parallel coding agents in T3 Code with live activity steering,
  worktree isolation, and runaway kill switches. Use when splitting a task across parallel workers,
  delegating to specialized models (Haiku, Luna, Helium, Opus, Astra), or supervising long runs.
  Skip for 1-2 line edits or plain questions.
---

# Swarm

Split non-trivial work into isolated parallel slices, route each slice to the right model, supervise mid-flight, and merge verified results.

Read [references/routing.md](./references/routing.md) for exact `delegate_task` targets, brief contract, and watchdog schedule.

## Steps

1. **Contract:** Lock `Outcome`, `Scope Lock`, `Guardrails` (max 3 retries, 0 unapproved live API calls, no deploy/push), and verification command.
2. **Scout:** Fan out read-only `claude-haiku-5-5` workers when codebase mapping is needed.
3. **Dispatch:** Launch parallel `delegate_task` waves in one turn (`isolation: "worktree"` for code edits):
   - Independent slices -> `gpt-6-luna` / `gemini-helium (xhigh)`
   - Large multi-file features -> `claude-opus-5-6`
   - Surgical bugs / precision fixes -> `gpt-6.3-astra`
4. **Steer:** Check long-running workers via `t3_thread_read(view: "activity")`. Send `t3_thread_send(mode: "steer")` on scope creep or >= 3 repeated retries; call `task_cancel` on runaway API/deploy loops.
5. **Verify & Merge:** Run `review` on non-trivial diffs, merge clean worktrees, execute verification tests, and report a compact table (`slice | model | status | proof`).
