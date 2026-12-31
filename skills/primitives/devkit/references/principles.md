# Engineering principles

Use this index to choose only the principles relevant to the current task. Open the linked file when its condition applies.

## Core

- [Laziness Protocol](./principles/laziness-protocol.md). When refactoring, sizing a diff, or considering abstractions, layers, or signal threading.
- [Foundational Thinking](./principles/foundational-thinking.md). When choosing core types or data structures, sequencing scaffold and feature work, or evaluating shared state.
- [Redesign from First Principles](./principles/redesign-from-first-principles.md). When integrating a new requirement into an existing design.
- [Attack the Premise](./principles/attack-the-premise.md). When two or more fixes based on one premise fail the same gate.
- [Subtract Before You Add](./principles/subtract-before-you-add.md). When sequencing an addition, refactor, or rewrite.
- [Minimize Reader Load](./principles/minimize-reader-load.md). When code is hard to trace or carries hidden state.
- [Outcome-Oriented Execution](./principles/outcome-oriented-execution.md). When planning rewrites or migrations with explicit phases.
- [Experience First](./principles/experience-first.md). When making product, UX, or feature-scope tradeoffs.
- [Exhaust the Design Space](./principles/exhaust-the-design-space.md). When a novel interaction or architectural choice has no precedent.
- [Build the Lever](./principles/build-the-lever.md). When work is non-trivial and can be done or proved with a rerunnable tool.

## Architecture

- [Model the Domain](./principles/model-the-domain.md). When writing stateful logic, branching heavily, or repeating shape assumptions.
- [Boundary Discipline](./principles/boundary-discipline.md). When wiring validation, error handling, or framework adapters.
- [Type System Discipline](./principles/type-system-discipline.md). When designing types or signatures in a typed language.
- [Make Operations Idempotent](./principles/make-operations-idempotent.md). When designing commands or loops that can crash, restart, or retry.
- [Migrate Callers Then Delete Legacy APIs](./principles/migrate-callers-then-delete-legacy-apis.md). When replacing an internal API while old callers remain.
- [Separate Before Serializing Shared State](./principles/separate-before-serializing-shared-state.md). When concurrent actors might write the same target.

## Verification

- [Prove It Works](./principles/prove-it-works.md). After a task, before declaring it done.
- [Fix Root Causes](./principles/fix-root-causes.md). When debugging symptoms or considering a guard or retry.
- [Sequence Work into Verifiable Units](./principles/sequence-verifiable-units.md). When doing multi-step sweeps, migrations, or stacked delivery.
- [Test Behavior, Not Implementation](./principles/test-behavior-not-implementation.md). When writing, changing, or keeping a test.
- [Prove Invariants](./principles/prove-invariants.md). When writing or optimizing core logic, parsers, state machines, storage, math/settlement, or concurrency paths where silent edge cases can break.
- [Explain the Number](./principles/explain-the-number.md). Before measuring or trusting performance or evaluation numbers.

## Delegation

- [Guard the Context Window](./principles/guard-the-context-window.md). When outputs, files, repeated reads, or fan-out planning threaten context capacity.
- [Never Block on the Human](./principles/never-block-on-the-human.md). When tempted to ask about reversible work that can proceed with a reasonable choice.

## Meta

- [Encode Lessons in Structure](./principles/encode-lessons-in-structure.md). When an instruction repeats or a correction recurs.
