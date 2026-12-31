---
name: backprop
description: "Use after a user correction, repeated critique, or failed cycle when the lesson must be carried back into the durable docs, rules, skills, or code that caused it rather than sitting in chat history."
---

Propagate a lesson from a correction or failed output back into the durable source that produced it, then leave that source clean.

## Goal

Ensure corrections actually change future runs. Extract the concrete failure class and its single owning source, question whether any habit requirement caused it, update that single owner cleanly, and tighten the result so rules stay sharp instead of turning into a patchwork.

## Workflow

1. **Pin the scope:** Identify the specific correction or failed output and the exact durable source(s) implicated (rules, skill, doc, or code). If unclear, propose the last correction and affected files and confirm before editing.
2. **Extract the lesson:** Name the failure class, the evidence from the run, and the single canonical owner where the rule belongs. If no durable lesson exists, say so and stop.
3. **Question requirements:** When the lesson touches rules or requirements, Call the Skill tool with "trim" on those rules before adding new lines, stopping for approval on any proposed removals.
4. **Encode structurally first, then land in one owner:** Before adding prose to `AGENTS.md`, skills, cursor rules, or spec markdown, check whether the lesson can be enforced by executable code, types, lints, or tests instead (the devkit `encode-lessons-in-structure` principle). If so, implement the structural check and delete the redundant prose rule. Only write unstructured text for genuine judgment calls that cannot be encoded, land it in the single canonical owner (removing contradicting duplicates), and verify empirically (or mark unverified) that the kept text earns its context window.
5. **Refresh and tighten:** Call the Skill tool twice, for "clean-v0" and "debloat", on changed owners so the new rule reads as though it always belonged there with zero padding.
6. **Report:** List each lesson extracted, the owner file updated, and each pass run or skipped with its reason.

## Rules

- Keep the order: extract lesson -> question requirements -> encode structurally if possible (else single owner) -> `clean-v0` -> `debloat`.
- Prefer executable code, types, lints, and tests over unstructured agent-facing prose; delete prose once structurally enforced.
- Never append a second copy of a rule when an owning file already exists.
- Run each pass only when its condition applies and state every skip explicitly.
- Stop at the edited files; never commit or push unless explicitly requested.

## Verification

Before reporting done, confirm:

1. Every extracted lesson landed in one canonical owner (or is reported with why not).
2. No duplicate contradicting rule was introduced inside scope.
3. Changed owners read cleanly as v0 without bolted-on patch phrasing.
