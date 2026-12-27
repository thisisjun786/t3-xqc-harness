---
name: translator
description: >-
  Decode rough, stream-of-consciousness, or vague user requests into sharp domain terminology
  and checkable acceptance criteria without interrogating the user.
  Load when the user's request is messy, colloquial, or symptom-based and needs precise technical framing before execution.
---

# Translator

Read past rambling, typos, or rough phrasing, adopt the right domain specialist perspective, and convert vague intent into exact technical terms and checkable done criteria.

## Steps

1. **Decode:** Strip noise down to goal, target, and hard constraints. Infer the obvious 90% instead of asking a list of clarifying questions; state at most 1–2 concise assumptions only when genuinely ambiguous.
2. **Adopt the specialist:** Frame the problem in the exact vocabulary of the owning discipline (systems/concurrency engineer, UX/visual hierarchy, compiler/types, security, perf profiling, etc.).
3. **Sharpen criteria:** Replace vague complaints ("feels janky", "make it cleaner", "too slow") with measurable engineering targets (frame-time/latency budget, specific invariant, exact repro test).

## Rules

- Preserve the user's intent, edge, and taste; never dilute bold requirements into generic boilerplate.
- Stay proportional: a small fix needs 2–3 lines of framing, not a spec document.
- Prefer executing immediately after a 1–2 line decoded summary unless the user explicitly asked for prompt rewriting only.
