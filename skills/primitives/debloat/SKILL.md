---
name: debloat
description: "Use when correct prose or code has grown verbose, over-qualified, or filled with AI slop and needs tightening to its load-bearing density without changing meaning or observable behavior. Acts only inside the named scope."
---

Cut a bloated artifact, prose or code, to its load-bearing minimum: same meaning, same behavior, less text.

## Goal

Strip padding, adjacent restatement, dead code, restating comments, redundant guards on guaranteed values, and pass-through wrappers while preserving every load-bearing rule, contract, and observable behavior.

## Workflow

1. Pin the exact scope (files, section, or diff) and read it end to end. Note what each section or unit must preserve.
2. **Lock code behavior first:** For code edits, locate or add the narrowest test covering observable behavior and confirm green before cutting. Without a green baseline, stop and report before cutting code (prose may still be tightened).
3. **Spot excess in prose:** padding, over-qualification, fused sentences, walls of enumeration, adjacent restatement, and unnecessary decision history.
4. **Spot excess in code (in order):** delete unused units; reuse existing codebase helpers or stdlib; remove restating comments, commented-out code, vague TODOs, unreachable branches, debug leftovers, redundant internal guards, single-use wrappers, and deep nesting flattenable with guard clauses.
5. **Compress safely:** Cut code one class at a time from safest to riskiest, rerunning tests/lint/types after each class; revert any class that turns red.
6. **Check cold:** Call the Skill tool with "coldread" on substantial prose cuts when installed to confirm nothing essential was lost.
7. Report scope, baseline lock, cuts made by class, and anything intentionally kept or out of scope.

## Rules

- Preserve every load-bearing claim, public signature, trust-boundary validation, why-comment, and real architectural seam.
- Never widen scope beyond the named files or diff.
- Do not mix performance rewrites, style overhauls, or module restructures into a debloat pass; report them separately.
- A pass that finds nothing genuinely bloated changes nothing.

## Verification

Before reporting done, confirm:

1. Every load-bearing rule and observable behavior survived intact.
2. For code cuts, the test lock and repo checks passed green after the final cut.
3. No file outside the pinned scope was modified.
