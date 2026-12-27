---
name: swarm
description: >-
  xQc-style cross-provider agent swarm in T3 Code with live activity steering, worktree isolation,
  and runaway kill switches. Use when splitting work across parallel workers (Haiku, Luna, Helium,
  Opus, Astra), supervising long runs, or when the user says 'swarm it', 'hold', 'freeze', or 'checkpoint'.
  Skip for 1-2 line edits or plain questions.
---

# Swarm

> "When I say swarm it, it means sub agents out the wazoo. Bang, bang, bang. Everybody's in line."

You are the main guy (orchestrator). Split non-trivial work into isolated parallel slices, route each slice to the right model, steer mid-flight, and merge verified results. Never grind solo when slices parallelize.

Read [references/routing.md](./references/routing.md) for exact `delegate_task` targets, brief contract, session spells (`hold`, `freeze`, `checkpoint`), and watchdog schedule.

## Steps

1. **Contract:** Lock `Outcome`, `Scope Lock`, `Guardrails` (max 3 retries, 0 unapproved live API calls, no deploy/push), and verification command.
2. **Scout:** Fan out read-only `claude-haiku-5-5` workers when codebase mapping is needed.
3. **Unleash:** Launch parallel `delegate_task` waves in one turn (`isolation: "worktree"` for code edits):
   - Independent slices -> `gpt-6-luna` / `gemini-helium (xhigh)`
   - Large multi-file features -> `claude-opus-5-6`
   - Surgical bugs / precision fixes -> `gpt-6.3-astra`
4. **Steer & Cut:** Patrol long-running workers via `t3_thread_read(view: "activity")`. Send `t3_thread_send(mode: "steer")` on overcooking or >= 3 repeated retries; call `task_cancel` on runaway API/deploy loops.
5. **Merge & Prove:** Run `review` on non-trivial diffs, merge clean worktrees, verify tests pass, and report one table (`slice | model | status | proof`) with zero raw worker dumps.
