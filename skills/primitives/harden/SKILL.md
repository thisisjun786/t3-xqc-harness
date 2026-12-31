---
name: harden
description: "Use when hardening a merged unit, PR, or core subsystem with 10x to 100x speedup, aggressive code deletion without breaking behavior, turning past bug fixes into property tests, proving or breaking implicit invariants, and replacing agent-facing prose with executable code, types, lints, and tests."
---

Push a core unit to its structural performance and simplicity ceiling, seal every past bug and implicit invariant in property tests, and turn enforceable prose into code.

## Goal

Combine four compounding engineering passes on a core unit or merged PR (standalone or as the trailing hardening lane in a dual-lane control-tower pipeline): (1) 10x to 100x structural speedup under vetted measurements, (2) deleting dead abstractions and redundant code without breaking behavior, (3) mining past bug fixes into general property-based tests, and (4) surfacing every implicit invariant to formally prove it or hunt counterexamples. When the scope includes unstructured agent-facing text (`AGENTS.md`, skills, cursor rules, or spec markdown), also replace enforceable prose with executable code, types, lints, and tests, and prove empirically what remaining text earns its context window.

## Workflow

1. **Check applicability (skip non-core units):** Inspect the target unit, PR diff, or subsystem. If the target has no meaningful logic, state, data contract, parser, API, hot path, or enforceable agent-facing rules (for example pure UI copy or 1-2 line config edits), report `SKIPPED (non-core)` and stop instead of inventing busywork.
2. **Pillar 1 - 10x to 100x hot-path speedup:** Profile the real hot path and Call the Skill tool with "benchmark-checklist" to vet the baseline, identify the true limiter, and compute the physical and algorithmic ceiling. Ask what a 10x to 100x structural redesign requires (eliminating work, dropping asymptotic complexity, changing data layout, zero-copy, batching, indexing, or concurrency) before settling for small micro-tweaks. If no real hot path exists or the limiter already sits near the physical ceiling, state that honestly from evidence.
3. **Pillar 2 - Delete half the codebase without breaking anything:** Audit the target subsystem for dead abstractions, pass-through wrappers, duplicate logic, unused branches, over-engineered indirection, and redundant state. Delete aggressively in small verifiable steps under the test lock so the hardened code is both faster and substantially smaller with zero observable regressions.
4. **Pillar 3 - Turn past bug fixes into Property Tests:** Inspect `git log` (for example `fix` commits and regression history touching the target module) and generalize previously fixed one-off bugs into executable property-based tests so the entire bug class can never recur, not just the single past input.
5. **Pillar 4 - Find all implicit invariants, prove or break, and seal in Property Tests:** List every unspoken contract (round-trip fidelity, idempotency, ordering, conservation, monotonicity, legal state-machine transitions, boundary/UTF-8/time/concurrency safety, and exact equivalence between any new fast path and the simple reference model `fast(x) == naive_oracle(x)`). For each invariant, either write a tight, checkable mathematical or structural proof (only when genuinely closed and small enough to verify line by line) or actively hunt counterexamples with randomized and adversarial inputs, shrinking and fixing every failure at its root. Seal every surviving invariant and differential oracle check into repeatable property tests (`proptest` in Rust, `fast-check` in TypeScript/JavaScript, `hypothesis` in Python, or deterministic seeded fuzzing when a new dependency is unjustified).
6. **Optional Pillar 5 - Replace agent-facing prose with executable checks (when docs/rules/skills are in scope):** Audit unstructured agent-facing text (`AGENTS.md`, skills, cursor rules, architecture/spec markdown) in scope, replace every mechanically enforceable rule with executable code, types, lints, or tests, delete the now-redundant prose, and prove empirically (via A-vs-B task probes or `eval`) which remaining text actually earns its context window.
7. **Re-verify and report compact proof:** Re-run the full test suite (including property tests with case counts/seeds) and capture vetted post-change measurements under exact baseline conditions via "benchmark-checklist". Keep only changes that preserve every invariant and clear measurement noise; report before/after speedup (with limiter and run count), net lines/code deleted, past bugs promoted to property tests, invariants proved/counterexamples fixed, any prose replaced by executable checks, and any explicit unverified gaps.

## Rules

- Never fake or inflate speedup claims: every performance claim must pass "benchmark-checklist" (same workload, alternating repeat runs, error count, proof of executed work, named limiter). Report physical ceilings honestly.
- Never delete behavior, public contracts, or trust-boundary checks when cutting code; every deletion must remain green under existing and new property tests.
- Never claim "mathematically proven" from vague intuition; default to executable counterexample hunting and property-based tests.
- Never keep agent-facing prose that is already enforced by types, lints, or tests, and never claim remaining prose earns its context window without empirical evidence (mark unmeasured context ROI as unverified).
- Respect the calling door's write boundary: if invoked from a read-only audit (`fc` or `fw`), report bottlenecks, deletion targets, past bug classes, implicit invariants, and replaceable prose without editing repository files.
- Keep diffs clean and scoped to the target unit so trailing hardening PRs merge cleanly without colliding with forward feature lanes.

## Verification

Before reporting done, confirm:

1. Either a vetted before/after measurement proves the hot-path speedup (passing "benchmark-checklist"), or measured evidence explains why no hot-path optimization applied.
2. Code deletions, promoted past-bug property tests, and implicit-invariant property tests all ran green with observed output.
3. If agent-facing text was audited, every replaced rule has a passing executable check and any unmeasured context-window claim is marked unverified.
