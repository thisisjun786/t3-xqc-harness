# Swarm Routing, Spells & Supervision Reference

Call `orchestrator_capabilities` once per thread before the first `delegate_task`.

## Model Targets

| Role | `providerInstanceId` | `model` | `options` | Isolation |
|---|---|---|---|---|
| Scout | `claudeAgent` | `claude-haiku-5-5` | `{"effort": "medium", "ultracode": false}` | `shared` |
| Swarm A | `codex` | `gpt-6-luna` | `{"reasoningEffort": "high", "serviceTier": "default"}` | `worktree` |
| Swarm B | `antigravity` | `gemini-helium` | `{"thought_level": "xhigh"}` | `worktree` |
| Large Build | `claudeAgent` | `claude-opus-5-6` | `{"effort": "high", "ultracode": false}` | `worktree` |
| Pinpoint Fix | `codex` | `gpt-6.3-astra` | `{"reasoningEffort": "xhigh", "serviceTier": "default"}` | `worktree` |

- Set `ultracode: true` on Opus only when explicitly requested, paired with active `activity` checks.
- For tightly coupled pinpoint batches, authorize Astra in its brief to use internal subagents with explicit file and retry limits.
- Scale wave concurrency to host headroom (start 4-8 workers per wave; never share a writable file under `isolation: "shared"`).

## xQc Session Control Spells

| Cue | Action |
|---|---|
| `hold` / `tell everyone to hold` | Finish current atomic step, then pause; do not destroy good progress |
| `freeze` | Stop new features immediately; fixes and stabilization only |
| `checkpoint` | Hold workers, merge into one tested baseline, report summary, then resume |
| `overcooking` / `hash that` | Immediately `steer` workers to strip scope or `task_cancel` dead-end runs |
| `tell the other guys` | Relay the update via `t3_thread_send` to every affected worker and confirm |

## Worker Brief Contract

```text
[CONTRACT]
- Outcome: <deliverable + exact verification command>
- Scope Lock: ONLY edit <paths>. No unrelated refactors.
- Guardrails: max 3 retries, 0 unapproved live paid API calls, no deploy/push.
- Stop: If blocked after 2 approaches or scope must expand, stop and report BLOCKED.
- Report: STATUS (DONE|ISSUES|BLOCKED) | files | verification command & result.
```

## Optional Watchdog (`schedule_task`)

Use only for long unattended runs: `interval` `everyMs: 240000`, `sendMode: "auto"`, `bindToCurrentThread: true`.
Prompt: list running subagents (`t3_thread_list`), disable self (`enabled: false`) when none are active, otherwise inspect `t3_thread_read(view: "activity", limit: 20)` and `steer` drift or `task_cancel` runaway loops.
