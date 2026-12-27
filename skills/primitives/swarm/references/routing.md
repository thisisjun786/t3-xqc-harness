# T3 Swarm Routing, Briefs & Session Spells

Call `orchestrator_capabilities` once per thread before the first `delegate_task`.

## Model Targets

| Role | `providerInstanceId` | `model` | `options` | Default Isolation |
|---|---|---|---|---|
| Scout / Search | `claudeAgent` | `claude-haiku-5-5` | `{"effort": "medium", "ultracode": false}` | `shared` (read-only) |
| Parallel Swarm A | `codex` | `gpt-6-luna` | `{"reasoningEffort": "high", "serviceTier": "default"}` | `worktree` |
| Parallel Swarm B | `antigravity` | `gemini-helium` | `{"thought_level": "xhigh"}` | `worktree` |
| Large Feature | `claudeAgent` | `claude-opus-5-6` | `{"effort": "high", "ultracode": false}` | `worktree` |
| Pinpoint Fix / Review | `codex` | `gpt-6.3-astra` | `{"reasoningEffort": "xhigh", "serviceTier": "default"}` | `worktree` or `shared` |

- For tightly coupled pinpoint fix batches, authorize Astra in its brief to spawn internal subagents with explicit file bounds.
- Scale wave concurrency to host headroom (start 4-8 workers per wave and ramp while responsive).

## Worker Brief Shape

```text
[BRIEF]
- Mode: read-only | execute
- Goal: <observable outcome + verification command>
- Owned Slice: <exclusive files/paths or audit lens>
- Rules: stay inside owned slice; do not re-delegate unless authorized here.
- Report: DONE | ISSUES | BLOCKED + changed/inspected files + exact proof.
```

## xQc Session Spells

| Spell | Action |
|---|---|
| `hold` / `tell everyone to hold` | Let active workers finish their current atomic step, then pause; do not destroy progress |
| `freeze` | Stop new features; stabilization and fixes only |
| `checkpoint` | Hold teams, merge into one tested build, report a one-screen summary, then resume |
| `tell the other guys` | Relay the update via `t3_thread_send` to every affected worker and confirm who got it |
| `hash that` / `never ...` | Broadcast a session-wide ban or cancel a prior instruction across active workers |
