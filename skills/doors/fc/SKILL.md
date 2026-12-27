---
name: fc
description: "Use when the user asks fc, check, reviews outputs, compares variants, narrates playtest bugs, or wants brutal Good Cop / Bad Cop verdicts, Astra blind review, and live artifact verification. Read-only: audits and judges without silently editing."
---

Open the real output, audit it cold with zero self-deception, and return blunt evidence-backed verdicts without silently mutating code.

## Goal

Separate real working quality from plausible-looking AI slop and self-reported "done" claims. `fc` combines live progress/artifact verification, xQc Good Cop / Bad Cop verdicts, aura checks, narrated playtest triage, hostile plan attacks, fake/mock detection, and multi-model evidence adjudication in one read-only critique door.

## Workflow

1. Open the actual artifacts, diffs, logs, or running outputs directly; never trust an earlier summary or "it compiles" claim.
2. For progress checks, compare real state against open asks and list what is verified done, what is still open, and any mismatched report.
3. When judging diffs, numbered variants, or blunt user feedback (`absolute cinema`, `garbage`, `you fell off`), Call the Skill tool with "xqc-verdict".
4. When technically working output still feels flat, generic, or lifeless, Call the Skill tool with "xqc-aura".
5. When the user is live-testing and streaming issues, Call the Skill tool with "xqc-narrate" to turn commentary into a clean numbered ticket table.
6. When auditing a plan or architecture before committing effort, Call the Skill tool with "xqc-hate" to surface the single load-bearing objection and cheapest falsifying experiment.
7. When checking whether outputs stand on their own or hide fake passes, Call the Skill tool twice, for "xqc-fresh-eyes" and "xqc-demock", and Call the Skill tool with "xqc-mandela" when metrics or evals are involved.
8. When weighing multiple independent model reviews (such as Astra + Opus + Neon), Call the Skill tool with "xqc-multithink" to adjudicate strictly by cited evidence, never by vote count.

## Rules

- Read-only: inspect, run read-only checks, and render verdicts; never silently edit or fix failures during `fc`.
- Zero groveling, excuses, or debate; every finding cites exact files, lines, commands, or observable behavior.
- Degrade gracefully: skip any `xqc-*` skill that does not apply or is not installed, stating only meaningful skips.
- Never call `fg` from `fc`; hand concrete next actions back to the user so they decide whether to fire `fg`.

## Verification

Before replying, confirm:

1. Real artifacts or diffs were inspected directly rather than relying on memory or prior claims.
2. Every verdict or finding cites checkable evidence and distinguishes verified facts from unverified items.
3. No project files were edited during the check.
