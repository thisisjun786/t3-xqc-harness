---
name: spec
description: >-
  Decodes rough, colloquial, or symptom-based requests into precise domain terminology,
  scope locks, and checkable acceptance criteria without interrogating the user.
  Use when requirements are messy, vague, or stream-of-consciousness before executing or delegating.
  Skip for already concrete single-line requests.
---

# Spec

Turn messy intent into sharp technical terms and verifiable done criteria, then proceed immediately unless rewrite-only was requested.

Read [references/domain-swaps.md](./references/domain-swaps.md) for common vague-to-concrete engineering translations.

## Steps

1. **Decode:** Strip filler and typos into `Goal`, `Target`, and `Constraints`. Infer the obvious 90%; state at most 1-2 explicit assumptions only if genuinely ambiguous.
2. **Translate:** Adopt the owning specialist's vocabulary and replace vague complaints with concrete invariants, metrics, or repro commands.
3. **Lock Scope:** Output a 4-line contract (`Outcome`, `Scope Lock`, `Out of Scope`, `Verify`) proportional to task size.
4. **Execute or Hand Off:** Proceed directly (or hand off to `cook` / `swarm`) unless the user asked for a prompt/spec only.

## Output

Lead with a 3-5 line decoded contract (plus 2-4 `vague -> technical` swaps when helpful), then execute.
