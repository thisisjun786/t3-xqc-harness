---
name: harden
description: "Use when hardening a merged unit, PR, or core subsystem with 10x to 100x speedup, aggressive code deletion without breaking behavior, turning past bug fixes into property tests, proving or breaking implicit invariants, and replacing agent-facing prose with executable code, types, lints, and tests."
---

Push a core unit to its structural performance and simplicity ceiling, attack your own new fast paths for concurrency/TOCTOU flaws, seal past bugs and implicit invariants in property tests, and turn enforceable prose into code.

## Goal

Combine focused hardening passes on a single merged unit or core subsystem (standalone or as the trailing hardening lane in a dual-lane control-tower pipeline) without mixing in net-new product features: (1) real profiled hot-path speedup under vetted measurements, (2) cutting dead abstractions and redundant production code without breaking behavior, (3) mining past bug fixes into general property-based tests, (4) surfacing implicit invariants to prove or hunt counterexamples (plus attacking the newly written code for concurrency and read-to-write races), and (5) replacing enforceable agent-facing prose with executable checks when docs/rules are in scope.

## Workflow

1. **Check applicability and keep scope pure:** Inspect the target unit, PR diff, or subsystem. If the target has no meaningful logic, state, data contract, parser, API, hot path, or enforceable agent-facing rules (for example pure UI copy or 1-2 line config edits), report `SKIPPED (non-core)` and stop. Never bundle net-new product features into a `harden` PR; keep hardening isolated to the target unit so it stays reviewable and conflict-free.
2. **Pillar 1 - Profiled 10x to 100x hot-path speedup:** Profile the real hot path (do not guess the bottleneck from code structure alone) and Call the Skill tool with "benchmark-checklist" to vet the baseline, identify the true limiter, and compute the physical and algorithmic ceiling. Ask what a 10x to 100x structural redesign requires (eliminating work, dropping asymptotic complexity, changing data layout, zero-copy, batching, indexing, or concurrency) before settling for small micro-tweaks. Commit the reproducible benchmark command/harness in the repo (never leave it in `/tmp` only). If no real hot path exists or the limiter already sits near the physical ceiling, state that honestly from evidence.
3. **Pillar 2 - Delete redundant production code without breaking anything:** Audit the target subsystem for dead abstractions, pass-through wrappers, duplicate logic, unused branches, over-engineered indirection, and redundant state. Delete aggressively in small verifiable steps under the test lock. Track **net production-code LOC delta (excluding tests)** separately; if production code grew net-positive, report Pillar 2 honestly as `NOT MET` rather than claiming deletion credit.
4. **Pillar 3 - Turn past bug fixes into Property Tests:** Inspect `git log` (for example `fix` commits and regression history touching the target module) and generalize previously fixed one-off bugs into executable property-based tests so the entire bug class can never recur. Record a concrete `past fix commit -> new property test` mapping table, or mark Pillar 3 `SKIPPED (no eligible past fixes in scope)`.
5. **Pillar 4 - Find all implicit invariants, prove or break, and seal in Property Tests:** List every unspoken contract (round-trip fidelity, idempotency, ordering, conservation, monotonicity, legal state-machine transitions, boundary/UTF-8/time/concurrency safety, and exact equivalence between any new fast path and the simple reference model `fast(x) == naive_oracle(x)`). For each invariant, either write a tight, checkable mathematical or structural proof (only when genuinely closed and small enough to verify line by line) or actively hunt counterexamples with randomized and adversarial inputs, shrinking and fixing every failure at its root. Seal every surviving invariant and differential oracle check into repeatable property tests (`proptest` in Rust, `fast-check` in TypeScript/JavaScript, `hypothesis` in Python, or deterministic seeded fuzzing when a new dependency is unjustified).
6. **Self-attack your newly written code (concurrency and TOCTOU pass):** Before opening the PR, actively try to break every cache, index, batch path, or optimization you just wrote using concurrent writes, mid-flight revocation/erase, clock skew, partial failures, and read-to-write state mutations (TOCTOU). Fix any race or stale-read defect found and add a regression or property test covering it.
7. **Optional Pillar 5 - Replace agent-facing prose with executable checks (when docs/rules/skills are in scope):** Audit unstructured agent-facing text (`AGENTS.md`, skills, cursor rules, architecture/spec markdown) in scope, replace every mechanically enforceable rule with executable code, types, lints, or tests, delete the now-redundant prose, and prove empirically (via A-vs-B task probes or `eval`) which remaining text actually earns its context window. If no agent-facing docs/rules are in scope, explicitly report Pillar 5 `SKIPPED (not in scope)`.
8. **Re-measure on final head and report honest proof:** Re-run the full test suite (including property tests with case counts/seeds) and re-run the committed benchmark via "benchmark-checklist" on the final rebased/merged head. Put **realistic-scale end-to-end metrics and absolute times** in the PR title and headline summary (keep isolated in-memory or no-op multipliers in body details only, noting honestly if real DB/I/O overhead could offset them). Report each pillar (`MET`, `NOT MET`, or `SKIPPED`), production-only net LOC delta, `past fix -> test` table, invariants/counterexamples fixed, and any explicit unverified gaps.

## Rules

- Never fake, cherry-pick, or inflate speedup claims: every performance claim must pass "benchmark-checklist" on the final head with a committed reproducible benchmark, named profiled limiter, error count, and proof of executed work. Never put isolated in-memory micro-multipliers in PR titles as if they were full-system speedups.
- Never bundle new product features into a `harden` PR; split feature work into a forward PR.
- Never claim Pillar 2 success when production code (excluding tests) had a net positive LOC delta; report the exact production delta honestly.
- Never claim "mathematically proven" from vague intuition; default to executable counterexample hunting, property-based tests, and concurrency/TOCTOU self-attack on newly added optimizations.
- Never silently omit Pillar 3 or Pillar 5; always report concrete evidence or an explicit `SKIPPED` reason.
- Never keep agent-facing prose that is already enforced by types, lints, or tests, and mark any unmeasured context-window ROI claim as unverified.
- Respect the calling door's write boundary: if invoked from a read-only audit (`fc` or `fw`), report bottlenecks, deletion targets, past bug classes, implicit invariants, concurrency risks, and replaceable prose without editing repository files.

## Verification

Before reporting done, confirm:

1. Either a vetted, profiled, committed before/after benchmark on the final head proves the speedup (with realistic end-to-end absolute numbers in the headline), or measured evidence explains why no hot-path optimization applied.
2. Production-only net LOC delta, `past fix -> property test` mapping (or `SKIPPED`), implicit-invariant property tests, and concurrency/TOCTOU self-attack results are all recorded with observed green runs.
3. Pillar 5 has passing executable checks for every replaced prose rule or an explicit `SKIPPED` status, and no unverified proof, mutation-test, or benchmark claim was reported as verified.
