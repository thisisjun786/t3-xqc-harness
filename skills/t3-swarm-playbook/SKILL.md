---
name: t3-swarm-playbook
description: >-
  Execution playbook for T3 Code cross-provider multi-agent orchestration:
  automatic task decomposition, model routing (Haiku 5.5 scouts, Luna and Helium xhigh parallel swarms,
  Opus 5.6 large builds, GPT-6.3 Astra pinpoint fixes and blind reviews), worktree isolation,
  live activity steering/cancellation, and cross-leader review convergence.
  Load when a task benefits from parallel workers, cross-model delegation, or active worker supervision.
---

# T3 Swarm Playbook

Execution recipe referenced by the always-on orchestration rules. Never require the user to name models or trigger words; choose the minimal sufficient wave shape for the task.

## 1. T3 `delegate_task` Model Targets

Call `orchestrator_capabilities` once per thread before the first `delegate_task`, and adjust model IDs if the active workspace exposes different catalog entries.

| Role | `providerInstanceId` | `model` | `options` | Default Isolation |
|---|---|---|---|---|
| **Search / Scout** | `claudeAgent` | `claude-haiku-5-5` | `{"effort": "medium", "ultracode": false}` | `shared` (read-only) |
| **Parallel Build Swarm A** | `codex` | `gpt-6-luna` | `{"reasoningEffort": "high", "serviceTier": "default"}` | `worktree` (or disjoint files) |
| **Parallel Build Swarm B** | `antigravity` | `gemini-helium` | `{"thought_level": "xhigh"}` | `worktree` (or disjoint files) |
| **Large Feature Builder** | `claudeAgent` | `claude-opus-5-6` | `{"effort": "high", "ultracode": false}` | `worktree` |
| **Pinpoint Fix / Hard Bug** | `codex` | `gpt-6.3-astra` | `{"reasoningEffort": "xhigh", "serviceTier": "default"}` | `worktree` |
| **Blind Critic / Review** | `codex` | `gpt-6.3-astra` | `{"reasoningEffort": "max", "serviceTier": "default"}` | `shared` |

- Enable `ultracode: true` on Opus only when explicitly requested, and pair it with active `activity` supervision.
- **Astra Session Swarm:** For many tightly coupled pinpoint fixes, authorize Astra in its brief to spawn internal subagents with explicit file bounds and retry caps.
- **Concurrency:** Scale parallel waves to host CPU/RAM headroom (start with 4–8 scouts or 4–8 `worktree` builders and ramp up only while the host stays responsive).

## 2. Worker Brief Contract

Include this compact block in every implementation `delegate_task`:

```text
[CONTRACT]
- Outcome: <observable deliverable + exact verification command>
- Scope Lock: ONLY modify <paths>. Do NOT refactor unrelated files.
- Guardrails: max 3 fix retries, 0 live paid/external LLM API calls unless approved, no deploy/push.
- Stop Rule: If blocked after 2 failed approaches or scope must expand, stop and report BLOCKED.
- Report: STATUS (DONE|ISSUES|BLOCKED) | changed files | exact verification command & output.
```

## 3. Execution Waves

1. **Scout (when codebase context is non-trivial):** Fan out parallel `claude-haiku-5-5` (`role: "research"`, `mode: "async"`) to map files, call paths, tests, and risks.
2. **Build Swarm (route by slice shape):**
   - Independent slices / tests / components -> parallel `gpt-6-luna` and/or `gemini-helium (xhigh)`.
   - Large cross-layer feature -> `claude-opus-5-6` (`isolation: "worktree"`).
   - Surgical bugfix / concurrency / type-level precision -> `gpt-6.3-astra`.
   - Never let two workers edit the same file under `isolation: "shared"`.
3. **Live Supervision & Steering (during long runs):**
   Inspect active workers via `t3_thread_read(view: "activity", limit: 20)`:
   - Scope creep / unrequested abstractions -> `t3_thread_send(mode: "steer")` to strip back to contract.
   - Stuck tuning the same prompt/error >= 3 times -> `t3_thread_send(mode: "steer")` to stop and wrap up best working state.
   - Live API call spam, repeated deploys, or runaway loop -> `task_cancel` immediately and report.
   - For long unattended runs, optionally attach `schedule_task` (`interval`, `everyMs: 240000`, `sendMode: "auto"`) that patrols active workers and disables itself (`enabled: false`) once none are running.
4. **Astra Blind Review & Convergence:**
   - Send diffs + original `Outcome` to `gpt-6.3-astra` (`role: "review"`, `reasoningEffort: "max"`). Focus strictly on real bugs, regressions, and over-engineering to delete.
   - Small pinpoint fixes: let Astra fix directly or fix yourself. Structural issues: relay to the builder thread via `t3_thread_send`, hard-capped at **2 feedback rounds**.
   - Merge, run verification, and report one compact summary (`slice | model | status | proof`).
