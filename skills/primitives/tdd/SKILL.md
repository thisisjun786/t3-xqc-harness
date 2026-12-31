---
name: tdd
description: "Use when the user asks for TDD or a regression test, or a bug has an obvious, inexpensive local test target."
---
Make a focused regression executable before fixing a bug when the test path is practical.

## Goal

For a bug with a clear, cheap test path, encode the intended behavior in a focused test, show that it fails before the fix, then show it passes afterward.

## Workflow

1. Understand the intended behavior, current behavior, affected path, and smallest observable reproduction.
2. Choose the narrowest executable check already used for that path, such as a unit, component, integration, or regression test. If the path is unclear or impractical, do not create a new test just to satisfy this workflow.
3. Write the smallest test that captures intended behavior without mirroring the current implementation. When the bug or core logic protects an implicit invariant (round-trip fidelity, idempotency, ordering, conservation, state transitions, or fast-path equivalence to a simple oracle), add or upgrade to a property-based test (`proptest`, `fast-check`, `hypothesis`, or deterministic seeded fuzzing) that hunts counterexamples and permanently seals the invariant.
4. Run it before changing production code. Confirm it fails for the expected reason. If it passes or fails for an unrelated reason, correct the reproduction first.
5. Make the smallest production fix that satisfies the intended behavior and preserves nearby contracts.
6. Rerun the regression test and report the observed result.
7. If a failing test is impractical, run the closest useful executable check, such as a targeted script, manual reproduction, browser automation, snapshot comparison, log assertion, or focused integration check.

## Rules

- Do not force a test when it requires broad harness setup, brittle mocks, slow end-to-end infrastructure, production-only state, vague reproduction steps, or unrelated fixture churn.
- Do not change tests to match a wrong implementation or weaken assertions without a clear behavior change.
- Keep regression coverage focused. Avoid unrelated coverage expansion, and reserve property-based test harnesses for core logic, state machines, parsers, math/storage, or performance optimizations where implicit invariants matter.
- If the bug is flaky, make the test deterministic where possible and document the signal it checks.

## Verification

Report the failing-before test or check and its failure, the passing-after run, and nearby validation. If failing-before evidence could not be shown, state why and identify the closest regression check used instead.
