---
name: swarm
description: "Use when splitting work into parallel T3 Code cross-provider agents (default local delegation) or multi-session, multi-machine linked-environment orchestration for fwsw, fusw, fgsw, fcsw, hold, freeze, checkpoint, or tell the other guys."
---

> "When I say swarm it, it means sub agents out the wazoo. Bang, bang, bang. Everybody's in line."

Run two-tier T3 Code orchestration: default local cross-provider subagent swarms inside the current session, and control-tower multi-session orchestration (with selective remote dispatch) when `sw` is invoked.

## Goal

Act as the single coordinator ("the main guy") so parallel work never grinds sequentially in one thread. In default mode, parallelize cleanly on the local machine via `delegate_task` for slices inside a single task or PR. In `sw` mode (`fwsw`, `fusw`, `fgsw`, `fcsw`) or whenever a management/control-tower session splits work across 2+ independent PRs, keep the management thread strictly orchestration-only (zero direct project edits or PR ownership), open dedicated top-level team-lead sessions (`t3_thread_launch` / `create_threads`) with explicit `modelSelection` per domain or independent PR, coordinate them via `t3_thread_list`, `t3_thread_read`, and `t3_thread_send`, and escalate to linked remote environments (`t3_environment_links`) only when remote compute or environment fit genuinely pays off.

Read [references/routing.md](./references/routing.md) for 2-axis stakes-based model routing, control-tower multi-session rules, selective multi-machine dispatch, worker brief contracts, and session control spells.

## Workflow

1. **Choose tier and mode:**
   - **Mode:** strict `read-only` (`fw`/`fu`/`fc` and their `sw` forms, zero edits) vs `execute` (`fg`/`fgsw`, isolated worktrees for code edits).
   - **Tier 1 (Default, no `sw`):** Local cross-provider parallel `delegate_task` waves on the current host for slices belonging to the current session or a single PR.
   - **Tier 2 (`sw`, Appointed Control Tower, or 2+ Independent PRs):** Keep the management/coordinator thread strictly orchestration-only (never edit project files, write tests, or own a PR branch directly inside it). When appointed as a long-lived control tower, immediately pin this thread (`t3_thread_organize(action: "pin")`) and register `scope -> thread link` in `~/.local/share/t3-workflow/MEMORY.md`. Invoking `sw`, operating as an appointed control tower, or splitting approved work into 2+ independent PRs (even without typing `sw`) authorizes opening dedicated top-level team-lead sessions (`t3_thread_launch` / `create_threads`, isolated `workspaceStrategy` worktrees for implementation PRs, read-only for `fwsw`/`fusw`/`fcsw`) instead of nested `delegate_task` subagents. Always pass explicit `modelSelection` (`claudeAgent/claude-opus-5-6` or `codex/gpt-6.3-astra` by domain type; never omit and inherit the parent model) and allow each team lead to freely run internal `delegate_task` subagents across `Luna`/`DeepSeek Flash`/`Opus 5.6`/`Astra` inside its own PR without spawning further top-level sessions. Respect a single control tower per project (side discussion threads hand off to the appointed control tower rather than opening duplicate top-level sessions). Run independent PRs in parallel and dependent PRs sequentially or stacked, steering via `t3_thread_read` and `t3_thread_send`. Stay local-first; call `t3_environment_links` and dispatch remotely only when heavy builds/tests/evals, machine-specific environments, already-pushed large parallel waves, or an explicit user request justify sync overhead.
2. **Carve:** Split into independent slices (Tier 1: exclusive files, modules, or audit lenses; Tier 2 `sw`: 1 domain or 1 independent PR per dedicated top-level session). For remote `environmentId` sessions or slices, verify the target commit/branch is reachable on that machine first (local uncommitted edits do not sync automatically).
3. **Unleash by shape, difficulty, and stakes:** Route every slice independently:
   - Light sorting, simple classification, or trivial cleanup: `codex/gpt-6-luna` (`reasoningEffort: "medium"` or `"high"`)
   - Default implementation and parallel build/read swarm: `pi` (`OMP`) `experiential/deepseek-flash-latest` (`thinking: "high"` for builds, `"low"` or `"medium"` for fast scans; never use the uncensored model in routine swarms; fall back to `codex/gpt-6-luna` if `pi` is unavailable on a host)
   - High-stakes, complex, or cross-layer slices (including parallel high-stakes slices): `claudeAgent/claude-opus-5-6`
   - Critical precision, hard bugs, invariants, or strict code review (including parallel precision slices): `codex/gpt-6.3-astra`
   - Refusal-fallback exception only: invoke `fullsend` with `pi` (`OMP`) `experiential/deepseek-v4.1-flash-1214-uncensored` only when a standard model falsely refuses legitimate, non-harmful work
   - Reverse engineering lane (`fre`): every binary, firmware, packaged-app, or shipped-artifact reverse engineering slice runs on `pi` (`OMP`) `experiential/deepseek-v4.1-flash-1214-uncensored` (`thinking: "high"`) regardless of refusal; never downgrade it to a standard model unless the user asks or the lane is unavailable on that host
4. **Coordinate & Steer across sessions:** Never redo a running worker's slice. Inspect active local or remote threads with `t3_thread_read(view: "activity")`, steer or relay cross-session updates with `t3_thread_send(mode: "steer" | "auto")`, and apply session spells (`hold`, `freeze`, `checkpoint`, `tell the other guys`) per [references/routing.md](./references/routing.md).
5. **Merge & Prove:** Pull/merge verified results from local worktrees and remote sessions, verify the combined result as a whole, and report one compact summary table (`slice | host/session | model | status | proof`).

## Rules

- Call `orchestrator_capabilities` once per thread before the first `delegate_task`.
- Never omit `modelSelection` on `t3_thread_launch` or `target` on `delegate_task`; never silently clone the coordinator's own model onto launched PR sessions or workers.
- Management and control-tower sessions never directly edit project source code or own a PR branch.
- Never use the uncensored model for routine swarms; reserve it for `fullsend` refusal-fallback cases and `fre` reverse engineering slices.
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
