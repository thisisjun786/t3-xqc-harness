---
name: trim
description: "Use when a plan, backlog, rule set, or tooling proposal carries habit-kept bloat, when requirements compete for time, or when one approach has failed twice after tuning its values. Applies Musk's 5-step order to propose deletions and lighter forms."
---

Question every requirement or running commitment in Musk's fixed five-step order and bring back a crisp approval list before cutting anything.

## Goal

Stop optimizing things that should not exist. Question each item in a fixed order: make requirements less dumb, delete the part or process, simplify or optimize, accelerate cycle time, and automate last in the lightest form that holds. Propose cleanly and let the user approve item by item; never touch externally mandated constraints.

## Workflow

1. **Pin the set and goal:** List each requirement, step, or commitment (a route that failed twice after tweaking its parameters becomes a set of one questioning the requirement behind that route). State the goal the set serves and who set it.
2. **Order by idiot index:** Question high-cost, low-value items first (`cost high, value low`). Check any removal request against the closed mandated list (law, contract, external safety, external compatibility) before proceeding.
3. **Step 1 (question requirements):** Record for each item: what it serves, its named source (a person or external mandate, never "we always did it"), whether that source still holds, what it buys, what depends on it, and its re-add cost.
4. **Step 2 (delete or defer):** Propose `remove` when the source is settled and the benefit no longer serves the goal, especially when re-add cost is low. Ignore sunk cost and "just in case" arguments. For `defer`, specify a dated `resume` condition (`YYYY-MM-DD`) and a `stop` condition. Unknown source or benefit becomes `ask`.
5. **Steps 3 and 4 (simplify, accelerate):** Simplify surviving steps (fewer handoffs, plainer form) and shorten feedback loops.
6. **Step 5 (automate lightest):** Climb only as high as needed: `existing` (already built in) -> `sentence` -> `table` -> `check` -> `script` -> `skill` -> `plugin`. State why each lower rung failed or was skipped.
7. **Validate table & stop for approval:** Write the Markdown decision table (`Item`, `Serves`, `Source`, `Holds`, `Bought`, `Orphans`, `Re-add`, `Verdict`, `Reason`) and verify it with `node <skill-dir>/scripts/table.mjs <file>` (exit 0 passes). End at `Approval stop` with one line per proposal and mark claimed gains unverified until measured.
8. **Carry out approved only:** After approval, apply only approved items and record approved removals, add-backs, and rungs in `trim-ledger.jsonl`, checked with `node <skill-dir>/scripts/ledger.mjs <ledger>`.

## Rules

- Propose only; never delete, defer, or rewrite items before explicit user approval.
- Keep the five-step order strict: never simplify, speed up, or automate an item before questioning whether it should exist.
- Never propose removing a closed mandated constraint (law, contract, external safety, external compatibility).
- Never invent a source or benefit; mark unknown and ask the owner.
- A run that finds every item earning its place proposes nothing and succeeds.

## Verification

Before the approval stop, confirm:

1. Every item in scope has a row and `scripts/table.mjs` exited 0 (or note why the script could not run).
2. No mandated constraint was proposed for removal and no removal rests on an unknown source.
3. Nothing changed on disk before approval, and every proposal stands on its own line under `Approval stop`.
