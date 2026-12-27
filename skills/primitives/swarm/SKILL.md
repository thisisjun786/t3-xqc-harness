---
name: swarm
description: "Use when splitting work into parallel T3 Code cross-provider agents (default local delegation) or multi-session, multi-machine linked-environment orchestration for fwsw, fusw, fgsw, fcsw, hold, freeze, checkpoint, or tell the other guys."
---

> "When I say swarm it, it means sub agents out the wazoo. Bang, bang, bang. Everybody's in line."

Run two-tier T3 Code orchestration: default local cross-provider subagent swarms on the current machine, and full multi-session plus linked-machine orchestration when `sw` is invoked.

## Goal

Act as the single coordinator ("the main guy") so parallel work never grinds sequentially in one thread. In default mode, parallelize cleanly on the local machine via `delegate_task`. In `sw` mode (`fwsw`, `fusw`, `fgsw`, `fcsw`), actively harness linked remote environments (`t3_environment_links`) and multi-session coordination (`t3_thread_list`, `t3_thread_read`, `t3_thread_send`, and top-level thread launches when multi-session orchestration is requested) across machines and accounts.

Read [references/routing.md](./references/routing.md) for 2-axis stakes-based model routing, multi-machine sync steps, worker brief contracts, and session control spells.

## Workflow

1. **Choose tier and mode:**
   - **Mode:** strict `read-only` (`fw`/`fu`/`fc` and their `sw` forms, zero edits) vs `execute` (`fg`/`fgsw`, `isolation: "worktree"` for code edits).
   - **Tier 1 (Default, no `sw`):** Local cross-provider parallel `delegate_task` waves on the current host.
   - **Tier 2 (`sw`, Multi-Session & Multi-Machine):** Inspect `t3_environment_links` and remote projects, actively fan out work across available linked remote environments and coordinated sessions, and orchestrate cross-session handoffs via `t3_thread_read` and `t3_thread_send`.
2. **Carve:** Split into independent slices (files, modules, repos, or audit lenses) with exclusive ownership or isolated git worktrees. For remote `environmentId` slices, verify the target commit/branch is reachable on that machine first (local uncommitted edits do not sync automatically).
3. **Unleash by shape, difficulty, and stakes:** Route every slice independently:
   - Light sorting, simple classification, or trivial cleanup: `codex/gpt-6-luna` (`reasoningEffort: "medium"` or `"high"`)
   - Default implementation and parallel build/read swarm: `pi` (`OMP`) `experiential/deepseek-flash-latest` (`thinking: "high"` for builds, `"low"` or `"medium"` for fast scans; never use the uncensored model in routine swarms; fall back to `codex/gpt-6-luna` if `pi` is unavailable on a host)
   - High-stakes, complex, or cross-layer slices (including parallel high-stakes slices): `claudeAgent/claude-opus-5-6`
   - Critical precision, hard bugs, invariants, or strict code review (including parallel precision slices): `codex/gpt-6.3-astra`
   - Refusal-fallback exception only: invoke `fullsend` with `pi` (`OMP`) `experiential/deepseek-v4.1-flash-1214-uncensored` only when a standard model falsely refuses legitimate, non-harmful work
4. **Coordinate & Steer across sessions:** Never redo a running worker's slice. Inspect active local or remote threads with `t3_thread_read(view: "activity")`, steer or relay cross-session updates with `t3_thread_send(mode: "steer" | "auto")`, and apply session spells (`hold`, `freeze`, `checkpoint`, `tell the other guys`) per [references/routing.md](./references/routing.md).
5. **Merge & Prove:** Pull/merge verified results from local worktrees and remote sessions, verify the combined result as a whole, and report one compact summary table (`slice | host/session | model | status | proof`).

## Rules

- Call `orchestrator_capabilities` once per thread before the first `delegate_task`.
- Never use the uncensored model for routine swarms; reserve it strictly for `fullsend` refusal-fallback cases.
- In every remote `environmentId` worker brief, state explicitly that the worker is already running locally on that target host and must not call `t3_environment_link` or remote T3 tools.
- For remote linked environments, always verify authenticated providers, reachable commits, and host concurrency/isolation limits before dispatching.
- Never let two workers write the same file under `isolation: "shared"`.
- In `read-only` mode, forbid every local or remote worker from modifying files or running mutating commands.
- Retry a blocked worker once with a sharper brief; report a second failure as an explicit gap.

## Verification

Before reporting, confirm:

1. Every local and remote slice either landed with real proof or is explicitly marked `ISSUES` / `BLOCKED`.
2. In `read-only` mode, no files were modified on any host.
3. In `execute` mode, the combined result was verified as a whole rather than trusting isolated worker summaries.
