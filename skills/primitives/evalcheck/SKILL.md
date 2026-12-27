---
name: evalcheck
description: "Use when auditing an eval, benchmark, metric, A/B test, or test suite for leakage or self-grading before trusting its numbers, or when a result feels suspiciously clean. Walks an 8-pattern leakage taxonomy and returns independence fixes. Read-only."
---

Audit whether a test, metric, or eval receives genuinely independent external ground truth.

## Goal

Catch circular, leaky validations where the designer, model, and scorer merely confirm each other. Walk the 8-pattern leakage taxonomy, report only the patterns that actually fire, and specify the concrete independent-ground-truth fix for each.

## Workflow

1. **Name the validation and components:** Identify the eval, metric, benchmark, or test suite and list its model/system, scorer, designer, and dataset/cases.
2. **Ask the core question:** Does independent external ground truth enter the verdict, or can the system grade itself?
3. **Check all 8 leakage patterns (report only hits by name):**
   1. **Recall, not reason:** memorized examples or criteria rehearsed before evaluation; require fresh held-out cases.
   2. **Wrong null hypothesis:** ablation strips a surface label while leaving the exploited shortcut intact, or compares confounded changes together.
   3. **Shared hallucination:** two components validating each other with circularity reported as a score.
   4. **Tautology:** scorer grading buckets or invariants it defined itself.
   5. **Verifier = designer:** private, unreproducible check masquerading as an independent holdout.
   6. **Shared-pool bias:** train/tuning cases and test cases drawn from the same biased pool or judge provenance.
   7. **Frame injection:** prompt or harness hands the evaluated subject the expected answer or hypothesis.
   8. **Demand characteristics:** evaluated subjects or scripts detect test mode and behave differently.
4. **Propose independence fixes:** Give the concrete external-ground-truth fix for each hit. For high-stakes evals, optionally dispatch one fresh blind T3 `delegate_task` auditor (`N=1`) given only the eval design.

## Rules

- Blinding output values still fails if the collection or prompt recipe leaks.
- Read-only: diagnose leakage and name the independence fix; never rewrite the eval inline.
- Report only patterns that actually fire; never pad with irrelevant checklist items.

## Verification

Turn `evalcheck` on this audit itself:

1. Check patterns #3 through #5 against your own audit (did you merely grade buckets you drew or echo the design's own claims?).
2. Confirm a cold reader could reproduce your verdict from the cited evidence alone.
3. Confirm no files were modified.
