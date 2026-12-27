---
name: swarm
description: "Use when splitting work into parallel T3 Code cross-provider agents (default local delegation) or multi-session, multi-machine linked-environment orchestration for fwsw, fusw, fgsw, fcsw, hold, freeze, checkpoint, or tell the other guys."
---

> "When I say swarm it, it means sub agents out the wazoo. Bang, bang, bang. Everybody's in line."

Run two-tier T3 Code orchestration: default local cross-provider subagent swarms inside the current session, and control-tower multi-session orchestration (with selective remote dispatch) when `sw` is invoked.

## Goal

Act as the single coordinator ("the main guy") so parallel work never grinds sequentially in one thread. In default mode, parallelize cleanly on the local machine via `delegate_task` for slices inside a single task or PR. In `sw` mode (`fwsw`, `fusw`, `fgsw`, `fcsw`) or whenever a management/control-tower session coordinates work, enforce the 4-role session model (Control Tower, Dialogue, Execution Team-Lead, Read-Only Audit): keep the control tower responsive with zero direct code edits or slow audits, open dedicated top-level sessions (`t3_thread_launch` / `create_threads`) with explicit `modelSelection`, place GitHub branch/PR execution and audit sessions on linked remote worker hosts (`t3_environment_links`) by default while keeping Control Tower and Dialogue local, and settle finished sessions promptly.

Read [references/routing.md](./references/routing.md) for 2-axis stakes-based model routing, control-tower multi-session rules, selective multi-machine dispatch, worker brief contracts, and session control spells.

## Workflow

1. **Choose tier and mode:**
   - **Mode:** strict `read-only` (`fw`/`fu`/`fc` and their `sw` forms, zero edits) vs `execute` (`fg`/`fgsw`, isolated worktrees for code edits).
   - **Tier 1 (Default, no `sw`):** Local cross-provider parallel `delegate_task` waves on the current host for slices belonging to the current session or a single PR.
   - **Tier 2 (`sw`, Appointed Control Tower, or 2+ Independent PRs):** Enforce the 4-role model (Control Tower pinned 1 per project; Dialogue; Execution Team-Lead 1 per independent PR; Read-Only Audit/Investigation). Keep the Control Tower strictly orchestration-only and fast to talk to (zero direct project edits, PR branches, or slow investigations; delegate slow audits to a read-only audit session), pin it (`t3_thread_organize(action: "pin")`), and register `scope -> thread link` in `~/.local/share/t3-workflow/MEMORY.md`. Invoking `sw`, operating as an appointed control tower, or splitting approved work into 2+ independent PRs (even without typing `sw`) authorizes opening dedicated top-level sessions (`t3_thread_launch` / `create_threads`, isolated `workspaceStrategy` worktrees for implementation PRs, read-only for audits) instead of nested `delegate_task` subagents. Always pass explicit `modelSelection` (`antigravity/gemini-4-neon` with `thought_level: "high"` for Dialogue sessions; `claudeAgent/claude-opus-5-6` or `codex/gpt-6.3-astra` by domain type for Execution and Audit sessions; never omit and inherit the parent model) and allow each team lead to freely run internal `delegate_task` subagents inside its own PR without spawning further top-level sessions. Execution team leads auto-merge without extra merge approval as soon as required CI checks and automated review gates (including Codex 0-finding) pass cleanly, then clean up the branch, settle, and report to the control tower (stopping only on failures, review findings, conflicts, or irreversible boundary changes). Respect a single control tower per project. Keep Control Tower and Dialogue sessions on the local coordinator host, and by default distribute GitHub branch/PR Execution Team-Lead and Audit sessions to linked remote worker hosts (`t3_environment_links`, checking repo availability and avoiding build conflicts; keep local only for uncommitted local work, OS-specific tools, missing remote repos, or remote tool limits). Settle merged, decided, or reported sessions immediately (`t3_thread_organize(action: "settle")`) to keep the sidebar clean.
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
- Management and control-tower sessions never directly edit project source code, own a PR branch, or run slow investigations directly; delegate slow checks to a read-only audit session and settle concluded sessions promptly.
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
