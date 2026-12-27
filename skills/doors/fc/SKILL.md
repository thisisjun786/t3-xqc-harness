---
name: fc
description: "Use when the user asks fc, fcsw, fcvs, check, reviews outputs, compares variants, narrates playtest bugs, or wants brutal Good Cop / Bad Cop verdicts, Astra blind review, and live artifact verification. Read-only: audits without editing."
---

Open the real output, audit it cold with zero self-deception, and return blunt evidence-backed verdicts without silently mutating code.

## Goal

Separate real working quality from plausible-looking AI slop and self-reported "done" claims. `fc` combines live progress/artifact verification, xQc Good Cop / Bad Cop verdicts, aura checks, narrated playtest triage, hostile plan attacks, fake/mock detection, and multi-model evidence adjudication in one read-only door. `fcsw` fans out audit lenses in parallel; `fcvs` runs blind A-vs-B comparison judging on existing candidates.

## Workflow

1. Open the actual artifacts, diffs, logs, or running outputs directly; never trust an earlier summary or "it compiles" claim.
2. When the user invokes `fcvs` to judge competing existing variants or proposals side by side, Call the Skill tool with "arena" in read-only judging mode under neutral labels.
3. When the user invokes `fcsw` or multiple independent checks apply (defects, mocks, eval leakage, cold read, aura), Call the Skill tool with "swarm" in strict read-only mode to fan out audit lenses in parallel.
4. For progress checks, compare real state against open asks and list what is verified done, what is still open, and any mismatched report.
5. When judging diffs, numbered variants, or blunt user feedback (`absolute cinema`, `garbage`, `you fell off`), Call the Skill tool with "verdict".
6. When technically working output still feels flat, generic, or lifeless, Call the Skill tool with "aura".
7. When the user is live-testing and streaming issues, Call the Skill tool with "narrate" to turn commentary into a clean numbered ticket table.
8. When auditing a plan or architecture before committing effort, Call the Skill tool with "redteam" to surface the single load-bearing objection and cheapest falsifying experiment.
9. When checking whether outputs stand on their own, hide fake passes, or grade themselves, Call the Skill tool twice, for "coldread" and "demock", and Call the Skill tool with "evalcheck" when metrics or evals are involved.
10. When weighing multiple independent model reviews (such as Astra + Opus + Neon), Call the Skill tool with "adjudicate" to classify findings strictly by cited evidence, never by vote count.

## Rules

- Read-only: inspect, run read-only checks, and render verdicts; never silently edit or fix failures during `fc`, `fcsw`, or `fcvs`.
- For bug or code review, union findings via `fcsw` and `adjudicate`; never use `fcvs` to discard valid defects found by a losing reviewer.
- Zero groveling, excuses, or debate; every finding cites exact files, lines, commands, or observable behavior.
- Degrade gracefully: skip any primitive that does not apply or is not installed, stating only meaningful skips.
- Never call `fg` from `fc`; hand concrete next actions back to the user so they decide whether to fire `fg`.

## Verification

Before replying, confirm:

1. Real artifacts or diffs were inspected directly rather than relying on memory or prior claims.
2. Every verdict or finding cites checkable evidence and distinguishes verified facts from unverified items.
3. No project files were edited during the check.
