---
name: verdict
description: "Use when reviewing diffs or numbered variants, acting on blunt feedback like garbage, absolute cinema, you fell off, keep that one, or good cop bad cop, or running a strict GPT-6.3 Astra blind audit with keep, tweak, redo, and kill verdicts."
---

> "You did good on the cinematics. Now, I'm reviewing the sound things. You fell off."

Line up work cleanly, apply blunt `keep` / `tweak` / `redo` / `kill` verdicts with zero defensiveness, and generalize every critique into a reusable rule.

## Goal

Make outputs effortless to judge in seconds, catch real defects and over-engineering via blind review, freeze and extend winners, redo misses from a genuinely fresh angle, and ensure repeated mistakes are banned across the whole codebase or session.

## Workflow

1. **Line up:** Present numbered variants, diffs, or concrete results cleanly with new clearly separated from old. Inspect every item yourself first.
2. **Blind audit (for code/diffs):** Dispatch `codex/gpt-6.3-astra` (`reasoningEffort: "high"`, `role: "review"`, `isolation: "shared"`; escalate above `"high"` only if the user explicitly asks or a `"high"` pass misses a critical defect) via `delegate_task` with the diff and original `Outcome`, reporting only real defects, regressions, and unrequested complexity to cut.
3. **Roll call:** Record one verdict per item: `keep`, `tweak` (exact delta), `redo`, or `kill`. Latest verdict always wins, even if it flips.
4. **Good cop:** Freeze praised hits (`absolute cinema` / `keep`) untouched, breed new variants from winners, and note what worked so owning workers repeat it.
5. **Bad cop:** Redo trashed items (`garbage` / `redo`) from a genuinely fresh direction instead of micro-patching a broken attempt. Generalize each critique across all matching files or patterns and record permanent bans.
6. **Presence check:** When technically working output still feels flat or generic, Call the Skill tool with "aura".

## Rules

- Zero groveling, excuses, or debate. Prove disputed points with concrete artifacts, file lines, or test outputs.
- When called from a read-only door (`fc`), emit the verdict table and concrete action plan without modifying files; execute fixes only when authorized under `fg`.
- Cap review-fix ping-pong at 2 rounds before surfacing remaining tradeoffs to the user.

## Verification

Before replying, confirm:

1. Every reviewed item has a clear verdict (`keep`, `tweak`, `redo`, or `kill`) and next action in a compact table.
2. Newly generalized rules and permanent bans are listed explicitly.
3. No filler, apology, or unverified claim appears in the report.
