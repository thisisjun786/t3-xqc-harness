# T3 Swarm Routing, Multi-Machine Orchestration & Session Spells

Call `orchestrator_capabilities` once per thread before the first `delegate_task`.

## Two Orchestration Tiers

1. **Tier 1 (Default, Local Parallel Subagents):** Used automatically by `fw`, `fu`, `fg`, `fc` whenever a single-PR or short task splits into independent local slices. Runs `delegate_task` on the current host (`isolation: "worktree"` for code edits, `isolation: "shared"` for read-only scouts).
2. **Tier 2 (`sw`, Appointed Control Tower, or 2+ Independent PRs):** Activated by `fwsw`, `fusw`, `fgsw`, `fcsw`, an appointed control tower, or approved work split across 2+ independent PRs (even without typing `sw`):
   - **3 Top-Level Session Roles + Async Read-Only Subagents:**
     1. **Control Tower (1 per project, pinned):** Conversation, decisions, dispatching, and short status summaries only. Never edit project source code, write tests, own a PR branch, or block on slow investigations directly inside the control tower so it stays responsive within seconds. Immediately pin upon appointment (`t3_thread_organize(action: "pin")`) and record `scope -> thread link` in `~/.local/share/t3-workflow/MEMORY.md`; on handoff, update `MEMORY.md` and read the prior thread.
     2. **Dialogue Session (`antigravity/gemini-4-neon`, `thought_level: "high"`):** Deep user-facing design or architecture discussion for a specific module/topic; settle (`t3_thread_organize(action: "settle")`) immediately after agreements are recorded.
     3. **Execution Team-Lead Session (1 independent PR = 1 session, Auto-Merge):** Owns implementation, verification, PR creation, and auto-merge in an isolated `workspaceStrategy` worktree. Before acting on any CI failure alert, verify its commit SHA / run ID matches the latest head commit (ignore stale runs). Treat unreported required status checks as pending and prefer auto-merge over premature manual merge attempts. For OS-specific changes (for example macOS sandboxing or paths built on Linux), run final verification on a real machine of that target OS before merging. Once required CI checks and automated review gates (including Codex 0-finding) pass with zero issues, merge immediately without asking the user for extra merge approval, delete/clean up the branch, settle (`t3_thread_organize(action: "settle")`), and leave the final report in the thread reply (`notifyOnCompletion: true` delivers it back automatically). Stop and escalate only on CI failure, review findings, merge conflicts, or irreversible boundary changes.
     - **PR-less Read-Only Audits / Inventories / Status Checks:** Do not clutter the sidebar with top-level sessions for routine read-only audits or inventories. Run them from the control tower as **async `delegate_task` subagents** (`mode: "async"`, `isolation: "shared"`, explicit `target` model, locally or on linked remote hosts via `target.environmentId`). Open a top-level read-only session only when the user explicitly wants an interactive audit thread or runs a large multi-domain `fcsw`/`fwsw` sweep.
   - **1 PR / 1 domain = 1 top-level session (explicit authorization):** Invoking `sw`, acting as an appointed control tower, or splitting approved work into 2+ independent PRs (including via `t3_thread_send`) explicitly authorizes opening new top-level sessions (`t3_thread_launch` or `create_threads`). Never cram separate PR tracks into nested `delegate_task` subagents. Launch independent PRs in parallel; launch dependent PRs sequentially or stacked from the prior branch.
   - **Mandatory explicit model routing & 3-level delegation boundary:** NEVER omit `modelSelection` on `t3_thread_launch` or `target` on `delegate_task` (omitting them silently inherits the coordinator model such as Gemini Neon). Always explicitly set:
     - **Dialogue session (`antigravity/gemini-4-neon`, `thought_level: "high"`):** Focused design, architecture, and requirement alignment dialogues on the local coordinator host.
     - **Opus team-lead / orchestrator (`claudeAgent/claude-opus-5-6`, `effort: "medium"`) [DEFAULT]:** Default choice for new features, architecture, refactors, ordinary bug fixes, UI/UX, schemas, docs, analysis, and any mixed or ambiguous track (**when in doubt, pick Opus**; use `effort: "high"` for direct heavy implementation slices, not the orchestrator shell).
     - **Astra team-lead / orchestrator (`codex/gpt-6.3-astra`, `reasoningEffort: "high"`) [NARROW SPECIALIST]:** Use only for dedicated specialist tracks: hard low-level/concurrency/race bugs, security/masking/auth, CI/infra, strict invariants, and blind audit/review tracks (avoid `"xhigh"` or higher by default to prevent overthinking).
     - **DeepSeek exception (`pi` `experiential/deepseek-flash-latest`, `thinking: "high"`):** Only when an entire independent track is pure bulk mechanical processing with no design judgment.
     - **Single control tower & unrestricted internal subagents:** Only the project's single control-tower session opens new top-level sessions (`t3_thread_launch`); when a project already has an appointed control tower in `MEMORY.md`, side discussion threads hand confirmed specs back to the control tower instead of spawning duplicate top-level sessions. Each top-level team-lead session owns its PR/domain end to end and may freely spawn any internal `delegate_task` subagents (`Luna`, `Sol`, `DeepSeek Flash`, `Opus 5.6`, `Astra`) using explicit `target` from the 2-axis table below (including Opus calling Astra/Opus or Astra calling Opus/Astra). Leaf `delegate_task` workers do not re-delegate unless explicitly authorized.
   - **Dual-Lane Trailing Hardening Pipeline (Continuous Multi-PR & `/goal` Loops):** When a control tower advances sequential development units (`Unit N -> Unit N+1`), decouple forward delivery from deep hardening instead of stalling feature work:
     ```text
     [Unit N merged] --+--> (Forward Lane) start Unit N+1 immediately
                       +--> (Trailing Harden Lane) run `harden` PR on merged Unit N
                            (10x-100x speedup w/ vetted before/after + aggressive code deletion
                             + past bug fixes -> property tests + implicit invariant proof/counterexamples
                             + replace enforceable agent-facing prose with code/types/lints/tests)
                            -> once merged, rotate immediately to newly merged Unit N+1
     ```
     - **Auto-skip non-core units:** Skip pure UI copy and trivial 1-2 line config PRs; run trailing `harden` on units with real logic, parsers, state machines, storage, APIs, hot paths, or enforceable agent-facing rules/specs.
     - **Conflict discipline:** Run the trailing `harden` PR in parallel with Unit N+1 whenever touched files are disjoint; serialize or wait when Unit N+1 heavily modifies the same files. Launch trailing hardening sessions with `Door / Playbook: fg + harden + devkit` (default `Opus 5.6` for structural redesign/hot-path work, or `Astra` for low-level concurrency/security/strict-invariant hardening).
   - **Active coordination & sidebar hygiene:** Track and steer sessions via `t3_thread_list`, `t3_thread_read`, and `t3_thread_send`, verify combined cross-PR integration back in the coordinator, and call `t3_thread_organize(action: "settle")` as soon as a PR merges or a dialogue/audit finishes so only live work remains in the sidebar.
   - **Role-based host placement (`t3_environment_links`):**
     - **Coordinator host (local):** Always keep Control Tower and Dialogue sessions on the local coordinator host for instant low-latency interaction.
     - **Model-first selection (Opus default on ambiguity) & host priority (`dev-1~4` -> `mac-1` -> `mac-2` -> `desk-mac`):** Always lock the right model FIRST by domain with `Opus 5.6` as the default tie-breaker (`Opus 5.6` for features, architecture, refactors, ordinary bug fixes, UI/UX, schemas, docs, analysis, and anything mixed or ambiguous; `Astra` strictly for narrow specialist tracks: blind reviews, hard low-level/concurrency/security/masking bugs, strict invariants, and CI/infra). Before dispatching, verify authenticated providers, target repository availability, reachable refs, and zero-token subscription quota headroom (`t3 usage limits` locally + read-only `ssh -o BatchMode=yes -o ConnectTimeout=5 <pool-rep> '~/.local/bin/t3 usage limits'` on one representative host per account pool from the coordinator; SSH stays forbidden for task execution). Then place the session on a host with > 5% remaining quota for that locked model in strict priority order: **(1) Linux worker pool (`dev-1~4`) -> (2) linked Mac workers (`mac-1`, then `mac-2`) -> (3) local coordinator host (`desk-mac`)**, excluding infra-only `core`. Never swap `Opus` to `Astra` just because `dev-1~4` Claude is exhausted when `mac-1`, `mac-2`, or `desk-mac` still has Claude headroom (unless the task strictly requires Linux). Swap models only when every compatible host pool for that model is <= 5% remaining. Do not throttle PR sessions to 1 per host: scale concurrent isolated-worktree PR sessions to CPU/RAM headroom (3-4 on 64GB hosts, 2-3 on 32GB hosts, 1-2 light sessions on 16GB hosts) and reserve strict 1-at-a-time limits for exclusive GPU workloads only.
     - **Coordinator-local exceptions:** Run directly on `desk-mac` ahead of remote Macs only when the task relies on uncommitted `desk-mac` files, coordinator-only local state, or when `mac-1` and `mac-2` slots are full or lack the target repo.

## 2-Axis Model Routing (Shape x Difficulty/Stakes)

Route each slice independently by both its shape and how hard or high-stakes it is. Parallelism never forces a slice onto a weaker model.

| Tier / Role | `providerInstanceId` | `model` | `options` | Default Isolation | When to Use |
|---|---|---|---|---|---|
| Light Sort / Trivial Cleanup | `codex` | `gpt-6-luna` | `{"reasoningEffort": "medium", "serviceTier": "default"}` | `shared` or `worktree` | Simple classification, light tidy-ups, small mechanical edits (`"high"` when slightly broader) |
| Exact Sync / Routine Ops | `codex` | `gpt-6.2-sol` | `{"reasoningEffort": "low", "serviceTier": "default"}` | `shared` or `worktree` | Exact multi-step file/rule syncs, config propagation, routine shell/ops chores (`"medium"` when verifying across many targets; lighter than Astra, more accurate than Luna) |
| Default Build & Bulk Swarm | `pi` (OMP) | `experiential/deepseek-flash-latest` | `{"thinking": "high"}` | `worktree` (or `shared` read-only) | Default parallel implementation, 1M-context scouting, bulk reads/edits (`"low"` or `"medium"` for fast scans; never use uncensored in routine swarms except the `fre` row below; fall back to `codex/gpt-6-luna` if `pi` is absent) |
| Primary Build / Default Heavy | `claudeAgent` | `claude-opus-5-6` | `{"effort": "high", "ultracode": false}` | `worktree` | **Default when in doubt:** features, core logic, refactors, ordinary bug fixes, mixed work, deep analysis (use `"medium"` when Opus acts as a team-lead orchestrator) |
| Specialist Review / Low-Level | `codex` | `gpt-6.3-astra` | `{"reasoningEffort": "medium", "serviceTier": "default"}` | `worktree` or `shared` | **Narrow specialist only:** focused specialist checks (`"medium"`); blind code reviews, hard low-level/race/concurrency bugs, security/auth/masking/invariants, and CI/infra (`"high"`); avoid `"xhigh"`/`"max"` by default unless explicitly requested or `"high"` misses a critical defect |
| Refusal Fallback (Exception) | `pi` (OMP) | `experiential/deepseek-v4.1-flash-1214-uncensored` | `{"thinking": "high"}` | `worktree` or `shared` | Refusal fallback via `fullsend` when standard models falsely refuse legitimate, non-harmful work (raw user log triage, creative dialogue, authorized analysis); never for routine swarms |
| Reverse Engineering (`fre`) | `pi` (OMP) | `experiential/deepseek-v4.1-flash-1214-uncensored` | `{"thinking": "high"}` | `shared` (read-only doors) or `worktree` (execute) | Every binary, firmware, packaged-app, or shipped-artifact reverse engineering slice, always and regardless of refusal; depends on the installed `reverse-engineer-anything` REA skill |

- Never default a high-stakes or hard slice to a lighter worker just because it runs in parallel; escalate per slice to `Opus 5.6` or `Astra`.
- For tightly coupled pinpoint fix batches, authorize Astra in its brief to spawn internal subagents with explicit file bounds.
- Scale wave concurrency to host headroom (start 4-8 workers per wave locally and spread heavy loads across linked machines in `sw` mode).
- **Zero-zombie delegate lifecycle, honest status & auto-proceed:** Never poll `task_status` in `sleep` loops or retry timed-out `delegate_task` calls without cancelling them first (`mode: "wait"` timeouts leave the child running in the background). Always call `task_cancel` on any timed-out, replaced, fallback-superseded, or abandoned `taskId` (including on script shutdown signals), cap retries tightly, prefer `mode: "async"` wakeups or `t3_thread_wait` with an adequate timeout, and never include infra-only `core` in worker target lists. Distinguish dispatched (`starting`) from actively running before reporting work as running, report 1-line progress updates at 25/50/75% on long batch jobs, and suppress late duplicate notifications for items already recorded. Auto-proceed (inform and run immediately) on reversible next steps such as confirmed bug fixes, small retests, and read-only scouts; when a confirmed decision overrides a repo rule doc, update the repo doc first before launching workers.
- For every remote `environmentId` worker, open the brief with: `Authorized execution from coordinator: you ARE running locally on <host>. For routine completion reporting, write your summary in your final reply (do NOT call t3_environment_link). Only call t3_thread_send back to the coordinator if mid-task Q&A or escalation is needed AND the coordinator host is already in t3_environment_links.` so workers never trigger spurious link-approval prompts just to report completion.

## Worker Brief Shape

```text
[BRIEF]
- Mode: read-only | execute
- Door / Playbook: execute/PR -> invoke `fg` and `devkit` (read the matching playbook(s) such as `feature`, `bug-fix`, `opening-a-pr`, `refactor`, or `perf-issue` before coding); trailing hardening PR -> invoke `fg`, `harden`, and `devkit`; read-only -> invoke `fw` (research) or `fc` (audit/verdict). For UI/visual slices, capture real screenshots of key states/viewports and visually inspect the images before reporting done (or mark visual check explicitly UNVERIFIED).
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
