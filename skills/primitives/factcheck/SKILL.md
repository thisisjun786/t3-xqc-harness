---
name: factcheck
description: "Use whenever an artifact, design rationale, or draft sentence asserts a reality-grounded claim as plausible, obvious, absurd, novel, or impossible from intuition rather than a checked source. Verifies claims in both directions against external or codebase sources."
---

Verify reality-grounded claims in both directions against real sources before trusting or shipping them.

## Goal

Catch intuition failures in both directions: rejecting something real because it sounds absurd, and normalizing something false because it sounds obvious. Check factual premises against external or codebase sources, fix clear mechanical errors with citations, and surface contested claims as judgment calls.

## Workflow

1. Scan for reality-grounded assertions calling something plausible, obvious, absurd, novel, or impossible based on a factual premise (including claims you are about to write). Collect worth judgments (`overrated`, `best`) separately.
2. Verify each claim against primary external sources (web search, official docs) or codebase ground truth in both directions: could the "absurd" claim actually be real? Could the "obvious" or "novel" claim be false or already established?
3. If a source cannot be reached, flag the claim explicitly as unverified; never assert from intuition.
4. For mechanically clear errors (wrong dates, wrong counts, misattributed quotes, falsified specs), report the exact correction with its source (and fix only when authorized to edit; under `fw`/`fc` stay strictly read-only). Surface interpretive or worth claims as judgment calls.
5. Report each claim, verdict, cited source, and which direction any failed claim failed.

## Rules

- Check only reality-grounded claims; leave deliberate fiction or declared design choices alone (if ambiguous, flag rather than alter).
- Checking only the "unrealistic" direction misses half the errors.
- Claims about a person, library, or API must come from primary records or docs, never vague recall.
- Metacognitive doubt is the trigger: if you cannot actually know a checkable fact, verify it.
- A pass that finds no errors changes nothing.

## Verification

Before replying, confirm:

1. Every verdict cites a real, checkable source or is explicitly marked unverified.
2. Fixes are cleanly separated from judgment flags.
3. No claim was certified from intuition alone.
