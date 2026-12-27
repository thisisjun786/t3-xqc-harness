---
name: why
description: "Use when someone asks why a design or decision was made, needs rationale for a regression or postmortem, or asks about a data-backed threshold."
---
Explain decisions from the historical record, with citations and clearly marked inferences.

## Goal

Answer why a system or decision took its current shape by reading the record that introduced it and the later changes. Distinguish what authors documented from what the evidence only suggests.

## Workflow

1. Identify the decision, behavior, regression, or threshold in question and locate the changes that introduced it.
2. Read the relevant commits and, when available, pull request discussions and linked design records. Use `t3_thread_read` for relevant T3 thread history. Follow later changes that may have revised the original rationale.
3. If the history is thin, consult other primary sources such as issue discussions, documentation, or measured data. State when a source is unavailable.
4. Cite the record for claims about what authors intended or observed. Mark conclusions not stated in the record as inferences.
5. Explain the tradeoffs the evidence supports and state what the record does not answer.

## Rules

- Answer from historical evidence, not from current code alone. Code can establish behavior but not author intent.
- Do not invent rationale or turn an inference into a documented fact.
- Keep runtime behavior questions separate; inspect implementation behavior directly when needed, then label it as behavior rather than rationale.
- Prefer direct, relevant citations and preserve uncertainty from the record.

## Verification

Before replying, confirm every rationale claim has a supporting source or is marked as an inference, later changes were considered, and unanswered questions are explicit.
