# Review Rubric & Astra Dispatch

## Blind Review Delegate (`delegate_task`)

```json
{
  "role": "review",
  "mode": "async",
  "isolation": "shared",
  "target": {
    "providerInstanceId": "codex",
    "model": "gpt-6.3-astra",
    "options": { "reasoningEffort": "max", "serviceTier": "default" }
  }
}
```

## Severity Filter (Report Only)
1. **Must-Fix Defects:** Logic bugs, race conditions, security/authz gaps, broken invariants, missing edge cases that break `Outcome`.
2. **Over-Engineering Cuts:** Unrequested abstractions, dead code, speculative files outside scope lock.
3. **Skip:** Cosmetic nitpicks, style bikeshedding, speculative future-proofing.

## Verdict Rules
- **Latest verdict wins**, even if it reverses an earlier choice.
- **Keep:** Lock winning code/variants untouched; reuse winning patterns.
- **Redo:** Discard the broken angle and rebuild cleanly instead of layering patches.
- **Generalize:** If a critique applies to a class of files/components, sweep all matching instances in one pass.
