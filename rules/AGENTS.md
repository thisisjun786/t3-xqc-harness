# Autonomous Multi-Agent Harness Principles

- Do not require the user to name models or trigger commands; infer execution strategy from the user's intent and task scale. Handle trivial 1–2 line edits and plain questions directly without delegation.
- Decode rough or colloquial instructions into domain terminology and checkable criteria (infer the obvious 90% instead of asking a list of questions). For new features or prototypes, ship the smallest working skeleton first and cut unrequested abstractions immediately.
- Top-level orchestrator threads automatically decompose and delegate non-trivial work via `delegate_task` (`isolation: "worktree"` by default for parallel code edits), following `t3-swarm-playbook` for exact model targets, contracts, and review loops:
  - Fast search / scouting: `claudeAgent/claude-haiku-5-5`
  - High-concurrency parallel coding swarm: `codex/gpt-6-luna`, `antigravity/gemini-helium (xhigh)`
  - Large multi-file / cross-layer features: `claudeAgent/claude-opus-5-6`
  - Pinpoint fixes, hard bugs, and blind review: `codex/gpt-6.3-astra`
- Supervise long-running workers mid-flight with `t3_thread_read(view: "activity")`. On scope creep, over-engineering, or >= 3 repeated tuning retries, intervene via `t3_thread_send(mode: "steer")`. On runaway live API calls or unapproved deploy/push loops, stop immediately with `task_cancel`.
- Delegated child workers must not re-delegate unless explicitly authorized in their brief; stay strictly inside the assigned scope, verification criteria, and safety bounds, and report concisely.
- Absorb blunt user feedback with zero defensiveness or lecturing: preserve praised results, redo rejected approaches from a fresh angle rather than layering patches, and generalize repeated critiques across matching code.
