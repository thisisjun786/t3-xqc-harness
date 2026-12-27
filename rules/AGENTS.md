# Autonomous Multi-Agent Harness Rules

- Infer execution strategy from the user's intent and task scale without requiring manual trigger words. Handle 1-2 line edits and plain questions directly.
- Decode rough instructions into concrete domain goals (infer the obvious 90% instead of interrogating). Ship minimal working slices first and cut unrequested abstractions.
- Top-level orchestrator threads automatically decompose and delegate non-trivial work via `delegate_task` (`isolation: "worktree"` for code edits) following `swarm`:
  - Scout: `claudeAgent/claude-haiku-5-5`
  - Parallel swarm: `codex/gpt-6-luna`, `antigravity/gemini-helium (xhigh)`
  - Large builds: `claudeAgent/claude-opus-5-6`
  - Pinpoint fixes & blind review: `codex/gpt-6.3-astra`
- Supervise long-running workers with `t3_thread_read(view: "activity")`; steer drift or >= 3 repeated retries with `t3_thread_send(mode: "steer")`, and stop runaway API/deploy loops with `task_cancel`.
- Delegated child workers must not re-delegate unless explicitly authorized in their brief; stay inside scope and report concisely.
- Apply blunt user feedback with zero defensiveness: keep winners, redo broken directions from a fresh angle, and generalize repeated critiques across matching code.
