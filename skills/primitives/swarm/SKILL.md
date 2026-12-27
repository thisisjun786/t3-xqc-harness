---
name: swarm
description: "Use when splitting work into parallel T3 Code cross-provider agents for fwsw, fusw, fgsw, fcsw, or when the user says swarm it, swarm everything, hold, freeze, checkpoint, or tell the other guys. Supports read-only scouting and isolated worktree execution."
---

> "When I say swarm it, it means sub agents out the wazoo. Bang, bang, bang. Everybody's in line."

Split non-trivial work into independent slices, dispatch parallel T3 Code workers in one turn, steer mid-flight when needed, and merge verified results.

## Goal

Act as the single coordinator ("the main guy") so parallelizable investigation, coding, or audit slices run simultaneously across T3 Code providers instead of grinding sequentially in one thread. Support both strict `read-only` scouting/auditing (`fwsw`, `fusw`, `fcsw`) and `execute` build waves (`fgsw`).

Read [references/routing.md](./references/routing.md) for exact T3 `delegate_task` targets, worker brief contracts, and session control spells.

## Workflow

1. **Determine mode:** Use `read-only` mode (never edit files, `isolation: "shared"`) when called from `fwsw`, `fusw`, or `fcsw`, or `execute` mode (`isolation: "worktree"` for code edits) when called from `fgsw` or build tasks.
2. **Carve:** Split the job into independent slices (files, modules, components, or audit lenses). Assign one exclusive owner per writable file or isolate in git worktrees. Queue true dependencies in wave 2.
3. **Unleash:** Launch every worker in the wave in one turn via `delegate_task` with a standalone brief (goal, owned slice, boundaries, checkable done state, report format). Route by slice shape:
   - Fast scouting or research: `claudeAgent/claude-haiku-5-5`
   - Parallel independent build slices: `codex/gpt-6-luna` and `antigravity/gemini-helium` (`thought_level: "xhigh"`)
   - Large cross-layer features: `claudeAgent/claude-opus-5-6`
   - Surgical bugs, precision fixes, or strict code review: `codex/gpt-6.3-astra`
4. **Coordinate & Steer:** Never redo a running worker's slice. Inspect long-running workers with `t3_thread_read(view: "activity")`; relay user updates or course corrections via `t3_thread_send(mode: "steer")`, and handle session spells (`hold`, `freeze`, `checkpoint`, `tell the other guys`) per [references/routing.md](./references/routing.md).
5. **Merge & Prove:** In execute mode, verify combined worktrees build and pass tests as a whole. In read-only mode, synthesize all findings with zero raw worker dumps.

## Rules

- Call `orchestrator_capabilities` once per thread before the first `delegate_task`.
- Never let two workers write the same file under `isolation: "shared"`.
- In `read-only` mode, forbid every worker from modifying files or running mutating commands.
- Retry a blocked worker once with a sharper brief; report a second failure as an explicit gap.
- Keep output compact: one summary table (`slice | model | status | proof`), one-line issues or gaps, and next wave if any.

## Verification

Before reporting, confirm:

1. Every slice in the wave either landed with real proof or is explicitly marked `ISSUES` / `BLOCKED`.
2. In `read-only` mode, no files were modified.
3. In `execute` mode, the merged result was verified as a whole rather than trusting isolated worker claims.
