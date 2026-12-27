# T3 Swarm Routing, Multi-Machine Orchestration & Session Spells

Call `orchestrator_capabilities` once per thread before the first `delegate_task`.

## Two Orchestration Tiers

1. **Tier 1 (Default, Local Parallel Subagents):** Used automatically by `fw`, `fu`, `fg`, `fc` whenever a task splits into independent local slices. Runs `delegate_task` on the current host (`isolation: "worktree"` for code edits, `isolation: "shared"` for read-only scouts).
2. **Tier 2 (`sw`, Multi-Session & Multi-Machine Orchestration):** Activated by `fwsw`, `fusw`, `fgsw`, `fcsw` or explicit multi-session requests:
   - Call `t3_environment_links` to list reachable linked machines and their `environmentId`s.
   - Check authenticated providers and project paths on each remote host before assigning a model.
   - Because local uncommitted edits do not sync automatically across machines, push/sync the base branch or pass explicit patches for read-only reviews before remote dispatch.
   - Fan out across local + remote `environmentId`s via `delegate_task` (or top-level threads via `t3_thread_launch` / `create_threads` when independent long-lived sessions are requested), and coordinate across sessions with `t3_thread_list`, `t3_thread_read`, and `t3_thread_send`.
   - Respect per-host operational limits (for example, excluded infrastructure nodes, build/GPU conflict checks, or worker caps).

## 2-Axis Model Routing (Shape x Difficulty/Stakes)

Route each slice independently by both its shape and how hard or high-stakes it is. Parallelism never forces a slice onto a weaker model.

| Tier / Role | `providerInstanceId` | `model` | `options` | Default Isolation | When to Use |
|---|---|---|---|---|---|
| Scout / Search | `claudeAgent` | `claude-haiku-5-5` | `{"effort": "medium", "ultracode": false}` | `shared` (read-only) | Codebase mapping, call graphs, log collection |
| Default Parallel Swarm | `codex` | `gpt-6-luna` | `{"reasoningEffort": "xhigh", "serviceTier": "default"}` | `worktree` | Standard independent build/test/port slices (drop to `"medium"` or `"high"` for genuinely trivial edits) |
| High-Stakes / Complex Build | `claudeAgent` | `claude-opus-5-6` | `{"effort": "high", "ultracode": false}` | `worktree` | Core domain logic, multi-file features, complex refactors (also parallelizable across hard slices) |
| Critical / Pinpoint / Review | `codex` | `gpt-6.3-astra` | `{"reasoningEffort": "xhigh", "serviceTier": "default"}` | `worktree` or `shared` | Race/concurrency bugs, security/auth/invariants, surgical fixes, strict review (`"max"` for reviews) |

- For tightly coupled pinpoint fix batches, authorize Astra in its brief to spawn internal subagents with explicit file bounds.
- Scale wave concurrency to host headroom (start 4-8 workers per wave locally and spread heavy loads across linked machines in `sw` mode).

## Worker Brief Shape

```text
[BRIEF]
- Mode: read-only | execute
- Goal: <observable outcome + verification command>
- Owned Slice: <exclusive files/paths, branch/commit base, or audit lens>
- Rules: stay inside owned slice; do not re-delegate unless authorized here.
- Report: DONE | ISSUES | BLOCKED + changed/inspected files + exact proof.
```

## xQc Session Spells

| Spell | Action |
|---|---|
| `hold` / `tell everyone to hold` | Let active workers finish their current atomic step, then pause; do not destroy progress |
| `freeze` | Stop new features; stabilization and fixes only |
| `checkpoint` | Hold teams, merge into one tested build, report a one-screen summary, then resume |
| `tell the other guys` | Relay the update via `t3_thread_send` to every affected local or remote session and confirm who got it |
| `hash that` / `never ...` | Broadcast a session-wide ban or cancel a prior instruction across active sessions |
