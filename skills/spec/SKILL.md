---
name: spec
description: >-
  xQc-style slop prompt translator: decode messy, colloquial, or stream-of-consciousness requests
  into sharp domain terminology, scope locks, and checkable criteria without interrogating the user.
  Use when requirements are rough, vague, or ranty, or when the user says 'translate my slop' or
  'fix my prompt'. Skip for already concrete single-line requests.
---

# Spec

> "It translates some of the mumbo jumbo that I'm throwing into it... 'He probably means this good word that we know how to operate with.'"

Read past typos, tangents, and raw rant energy, step into the owning specialist, and swap vague complaints for exact domain terms and checkable criteria.

Read [references/domain-swaps.md](./references/domain-swaps.md) for common vague-to-concrete engineering translations.

## Steps

1. **Decode:** Strip filler down to `Goal`, `Target`, and `Constraints`. Infer the obvious 90% instead of asking a quiz; state at most 1-2 concise assumptions only if truly ambiguous.
2. **Swap Mumbo Jumbo:** Adopt the owning specialist's vocabulary and turn vague tastes into measurable invariants, budgets, or repro tests while preserving the user's raw taste and edge.
3. **Lock Scope:** Output a proportional 4-line contract (`Outcome`, `Scope Lock`, `Out of Scope`, `Verify`).
4. **Run or Hand Off:** Execute immediately (or hand off to `cook` / `swarm`) unless the user asked for a translated prompt only.

## Output

Lead with a 3-5 line decoded contract (plus 2-4 `"their words" -> good words` swaps when useful), then execute.
