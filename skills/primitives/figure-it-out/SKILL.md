---
name: figure-it-out
description: "Use when designing an auditable multi-phase playbook for work with no narrower recipe: a large migration, ambitious multi-part change, or unattended run a human reviews later. Scales rigor, runs a hypothesis loop, and logs decisions."
---

Design and run an auditable, hypothesis-driven playbook scaled to the task when no narrower recipe fits.

## Goal

Turn an ambiguous, large, or unattended task into an explicit workflow before writing code: quantify scope and risk, build verification before implementation, execute atomic units as testable experiments, and leave a decision trail a human can audit after stepping away.

## Workflow

1. **Frame before committing:** Ground in the real repository first. State three concrete items before starting execution:
   - **Falsifiable done predicate:** An objective condition that passes or fails on the real product.
   - **Quantified scope:** Approximate units, effort, and concrete blockers surfaced during grounding.
   - **Rigor level (biased high):** Heavy gates and artifacts for one-way doors or high blast radius; lighter steps for reversible low-stakes changes. Rigor means gates and artifacts, not "try harder".
   - Proceed directly on reversible work, but pause for one checkpoint to share the framing and tradeoffs before committing to a long or multi-hour run.
2. **Design the workflow:** Decompose the task into atomic, independently landable units ordered riskiest-unknown-first. Build scaffold and verification before features:
   - Build the verification harness first and capture the pre-change baseline so every check compares old value against new value.
   - For one-way-door design decisions, call `orchestrator_capabilities` once per thread and launch 2 to 3 blind competing design candidates via `delegate_task` across distinct providers (`gpt-6.3-astra`, `claude-opus-5-6`, `gemini-4-neon`), using `isolation: "shared"` for read-only designs or `isolation: "worktree"` for prototypes. Skip competition for mechanical work or already-settled designs.
   - Parallelize only across clean seams with one exclusive owner per file or `isolation: "worktree"` per worker. Do not over-fan. Match model tier and reasoning effort to the slice.
   - Write the ordered phase list down for human review, then execute each concrete unit under step 3 while logging each step as it lands under step 4 (do not save logging for the end).
3. **Run the loop:** Treat each unit as an experiment. State the hypothesis, make the smallest change, measure against the predicate on the real artifact, keep it if it advanced, and revert it if it did not. Verify each unit before starting the next instead of batching checks at the end.
   - Inspect the real artifact directly, never a worker's self-report. When something passes too easily, suspect the observation method before trusting the system.
   - Pair delegated work with an independent verifier or judge. If a worker games a gate, reset the work and harden the contract. If the gate itself is wrong, fix the gate in its own change instead of routing around it.
   - Label every unit verdict strictly as `VERIFIED`, `NOT VERIFIED`, or `INCONCLUSIVE`. `INCONCLUSIVE` is never a pass. Never hide a negative result.
4. **Log the decision trail:** Call the Skill tool with "show-me-your-work" to maintain the canonical append-only TSV decision log as each phase and unit lands. On ambitious runs, commit the trail alongside the change so reviewers can inspect trail plus diff.
5. **Verify and hand back:** Check the integrated result against the step 1 predicate on the real product, not only the harness. Encode any recurring correction as a structural gate, lint rule, check, or script so it cannot regress silently.

## Rules

- Do not start implementing before stating the falsifiable predicate, quantified scope, rigor level, and ordered phase list.
- Never silently drop a negative result or treat `INCONCLUSIVE` as passing.
- Never re-run design competition over an already settled architecture, and never parallelize workers across shared mutable files.
- Never bypass or weaken a failing gate to force green; fix the code or fix the gate in its own explicit change.
- End the reply with: the designed playbook, the rigor level and why, the decision-trail path, what is `VERIFIED` against the predicate, and what remains open, `NOT VERIFIED`, or `INCONCLUSIVE`.

## Verification

Before handing back, confirm:

1. The full integrated result was tested against the step 1 falsifiable predicate on the real product (old vs new baseline where applicable).
2. Every unit verdict is explicitly `VERIFIED`, `NOT VERIFIED`, or `INCONCLUSIVE` with real artifact evidence rather than self-reports.
3. The decision trail exists, covers each phase and fork as it happened, and passed the end-of-run trail audit and cross-provider review.
