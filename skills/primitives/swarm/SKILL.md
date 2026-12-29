---
name: swarm
description: "Use when splitting work into parallel T3 Code cross-provider agents (default local delegation) or multi-session, multi-machine linked-environment orchestration for fwsw, fusw, fgsw, fcsw, hold, freeze, checkpoint, or tell the other guys."
---

> "When I say swarm it, it means sub agents out the wazoo. Bang, bang, bang. Everybody's in line."

Run two-tier T3 Code orchestration: default local cross-provider subagent swarms inside the current session, and control-tower multi-session orchestration (with selective remote dispatch) when `sw` is invoked.

## Goal

Act as the single coordinator ("the main guy") so parallel work never grinds sequentially in one thread. In default mode, parallelize cleanly on the local machine via `delegate_task` for slices inside a single task or PR. In `sw` mode (`fwsw`, `fusw`, `fgsw`, `fcsw`) or whenever a management/control-tower session coordinates work, enforce the 3-role top-level session model (Control Tower, Dialogue, Execution Team-Lead) plus async read-only `delegate_task` subagents for PR-less audits/inventories: keep the control tower responsive with zero direct code edits or blocking audits, open dedicated top-level sessions (`t3_thread_launch` / `create_threads`) with explicit `modelSelection`, place GitHub branch/PR execution and heavy remote checks on linked remote worker hosts (`t3_environment_links`) by default while keeping Control Tower and Dialogue local, and settle finished sessions promptly.

Read [references/routing.md](./references/routing.md) for 2-axis stakes-based model routing, control-tower multi-session rules, selective multi-machine dispatch, worker brief contracts, and session control spells.

## Workflow

1. **Choose tier and mode:**
   - **Mode:** strict `read-only` (`fw`/`fu`/`fc` and their `sw` forms, zero edits) vs `execute` (`fg`/`fgsw`, isolated worktrees for code edits).
   - **Tier 1 (Default, no `sw`):** Local cross-provider parallel `delegate_task` waves on the current host for slices belonging to the current session or a single PR.
   - **Tier 2 (`sw`, Appointed Control Tower, or 2+ Independent PRs):** Enforce the 3-role top-level model (Control Tower pinned 1 per project; Dialogue; Execution Team-Lead 1 per independent PR) and handle PR-less read-only audits/inventories/status checks via **async `delegate_task` subagents** (`mode: "async"`, `isolation: "shared"`, locally or on remote worker hosts) so the sidebar stays clean while the Control Tower remains responsive within seconds. Keep the Control Tower strictly orchestration-only (zero direct project edits, PR branches, or blocking audits), pin it (`t3_thread_organize(action: "pin")`), and register `scope -> thread link` in `~/.local/share/t3-workflow/MEMORY.md`. Invoking `sw`, operating as an appointed control tower, or splitting approved work into 2+ independent PRs (even without typing `sw`) authorizes opening dedicated top-level sessions (`t3_thread_launch` / `create_threads`, isolated `workspaceStrategy` worktrees for implementation PRs; top-level read-only sessions only for explicit interactive or large `fcsw`/`fwsw` multi-domain audits). Always pass explicit `modelSelection` (`antigravity/gemini-4-neon` with `thought_level: "high"` for Dialogue sessions; `claudeAgent/claude-opus-5-6` or `codex/gpt-6.3-astra` by domain type for Execution and Audit sessions; never omit and inherit the parent model) and allow each team lead to freely run internal `delegate_task` subagents inside its own PR without spawning further top-level sessions. Execution team leads auto-merge without extra merge approval as soon as required CI checks and automated review gates (including Codex 0-finding) pass cleanly, then clean up the branch, settle, and leave the final report in the thread reply (stopping only on failures, review findings, conflicts, or irreversible boundary changes). Respect a single control tower per project. Keep Control Tower and Dialogue sessions on the local coordinator host, and by default distribute GitHub branch/PR Execution Team-Lead sessions and heavy remote checks across linked remote worker hosts (`t3_environment_links`, checking repo availability and scaling concurrent isolated-worktree PR sessions to each host's CPU/RAM headroom instead of capping at 1 per host, reserving strict 1-at-a-time caps for GPU jobs only; burst onto the local coordinator host under heavy waves, and keep local for uncommitted local work, OS-specific tools, missing remote repos, or remote tool limits). Settle merged or decided top-level sessions immediately (`t3_thread_organize(action: "settle")`) to keep the sidebar clean.
2. **Carve:** Split into independent slices (Tier 1: exclusive files, modules, or audit lenses; Tier 2 `sw`: 1 domain or 1 independent PR per dedicated top-level session). For remote `environmentId` sessions or slices, verify the target commit/branch is reachable on that machine first (local uncommitted edits do not sync automatically).
3. **Unleash by shape, difficulty, and stakes:** Route every slice independently:
   - Light sorting, simple classification, or trivial cleanup: `codex/gpt-6-luna` (`reasoningEffort: "medium"` or `"high"`)
   - Exact multi-step syncs, config/file updates, or routine shell/ops chores: `codex/gpt-6.2-sol` (`reasoningEffort: "low"` or `"medium"`)
   - Default implementation and parallel build/read swarm: `pi` (`OMP`) `experiential/deepseek-flash-latest` (`thinking: "high"` for builds, `"low"` or `"medium"` for fast scans; never use the uncensored model in routine swarms; fall back to `codex/gpt-6-luna` if `pi` is unavailable on a host)
   - Primary general workhorse, complex builds, ordinary fixes, and any mixed or ambiguous slice (when in doubt, default to Opus): `claudeAgent/claude-opus-5-6` (`effort: "high"` for direct work; `effort: "medium"` for team-lead orchestrators)
   - Narrow specialist for blind code review, hard low-level/concurrency/security bugs, strict invariants, and CI/infra only: `codex/gpt-6.3-astra` (`reasoningEffort: "medium"` for focused specialist checks/fixes, `"high"` for specialist orchestrators, complex bugs/security, and strict reviews; never default to `"xhigh"` or `"max"` unless explicitly requested or `"high"` misses a hard defect)
   - Refusal-fallback exception only: invoke `fullsend` with `pi` (`OMP`) `experiential/deepseek-v4.1-flash-1214-uncensored` only when a standard model falsely refuses legitimate, non-harmful work
   - Reverse engineering lane (`fre`): every binary, firmware, packaged-app, or shipped-artifact reverse engineering slice runs on `pi` (`OMP`) `experiential/deepseek-v4.1-flash-1214-uncensored` (`thinking: "high"`) regardless of refusal; never downgrade it to a standard model unless the user asks or the lane is unavailable on that host
4. **Coordinate & Steer across sessions:** Never redo a running worker's slice. Inspect active local or remote threads with `t3_thread_read(view: "activity")`, steer or relay cross-session updates with `t3_thread_send(mode: "steer" | "auto")`, and apply session spells (`hold`, `freeze`, `checkpoint`, `tell the other guys`) per [references/routing.md](./references/routing.md).
5. **Merge & Prove:** Pull/merge verified results from local worktrees and remote sessions, verify the combined result as a whole, and report one compact summary table (`slice | host/session | model | status | proof`).

## Rules

- Call `orchestrator_capabilities` once per thread before the first `delegate_task`.
- Never omit `modelSelection` on `t3_thread_launch` or `target` on `delegate_task`; never silently clone the coordinator's own model onto launched PR sessions or workers.
- Management and control-tower sessions never directly edit project source code, own a PR branch, or block on slow investigations directly; send PR-less read-only audits as async `delegate_task` subagents and settle concluded top-level sessions promptly.
- Never use the uncensored model for routine swarms; reserve it for `fullsend` refusal-fallback cases and `fre` reverse engineering slices.
- In every remote `environmentId` worker brief, state explicitly that the worker is already running locally on that target host and must not call `t3_environment_link` or remote T3 tools.
- For remote linked environments, always lock the model FIRST by domain with Opus 5.6 as the default on mixed or ambiguous work (reserve Astra for narrow specialist tracks; never swap Opus to Astra just to force a specific host pool), then check zero-token quota headroom (`t3 usage limits` locally and via read-only 1-line SSH to one representative host per pool from the coordinator; never use SSH for task execution) and place the session on a host with > 5% remaining quota for that model in order: `dev-1~4` -> `mac-1` -> `mac-2` -> local coordinator (`desk-mac`), substituting models only when all compatible pools are exhausted or OS-locked. Verify authenticated providers, reachable commits, and host concurrency/isolation limits before dispatching.
- Never let two workers write the same file under `isolation: "shared"`.
- In `read-only` mode, forbid every local or remote worker from modifying files or running mutating commands.
- Never poll a running `delegate_task` with `task_status` + `sleep` loops or wrap it in blind retry scripts. Because `mode: "wait"` timeouts do not cancel the child, always call `task_cancel` on the timed-out or abandoned `taskId` before any retry, fallback switch, or script exit, cap retries tightly (never infinite), check that the work is not already recorded before relaunching, and use `mode: "async"` reactive wakeups (or `t3_thread_wait` with an adequate timeout when waiting explicitly). Never include infra-only hosts in batch worker target lists.
- Distinguish dispatched (`starting`) from actively running before reporting a remote wave as running, send 1-line progress updates at 25/50/75% on long remote batch jobs, and silently ignore late/duplicate completion alerts for items already recorded.
- Auto-proceed (notify and run without pausing for approval) on reversible next steps such as confirmed bug fixes, small retests, and read-only scouts; when a confirmed decision changes repo guidelines, update the repo doc before dispatching workers so they do not stall on stale conflicts. Before the user wraps up for the night, proactively suggest an overnight queue when useful.
- In PR team-lead sessions, confirm any CI failure alert matches the latest head commit SHA before acting, treat unreported required checks as pending (preferring auto-merge over premature manual merge attempts), and verify OS-specific changes on a real machine of that target OS before merging.
- Retry a blocked worker once with a sharper brief (after cancelling the prior `taskId` if still active); report a second failure as an explicit gap.

## Verification

Before reporting, confirm:

1. Every local and remote slice either landed with real proof or is explicitly marked `ISSUES` / `BLOCKED`.
2. In `read-only` mode, no files were modified on any host.
3. In `execute` mode, the combined result was verified as a whole rather than trusting isolated worker summaries.
