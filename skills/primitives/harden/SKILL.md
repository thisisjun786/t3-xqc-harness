---
name: harden
description: "Use when hardening a merged unit, PR, or core hot path with 10x to 100x structural speedup (vetted before/after measurements), implicit invariant proof or counterexample hunting, and permanent property-based tests (proptest, fast-check, hypothesis, differential oracle)."
---

Push a core unit toward its structural performance ceiling and permanently seal its implicit invariants with mathematical proofs, counterexample hunts, and property-based tests.

## Goal

Pair aggressive order-of-magnitude optimization (10x to 100x where the workload and physical ceiling allow) with rock-solid correctness guarantees so fast paths never silently break edge cases. Works both on direct invocation and as the trailing hardening lane after a feature PR merges in a dual-lane control-tower pipeline.

## Workflow

1. **Check applicability (skip non-core units):** Inspect the target unit, PR diff, or subsystem. If the target has no meaningful logic, state, data contract, parser, API, or hot path (for example docs, pure UI copy, or 1-2 line config edits), report `SKIPPED (non-core)` and stop instead of inventing busywork.
2. **Find the 10x to 100x ceiling and measure baseline:** Profile the real hot path and Call the Skill tool with "benchmark-checklist" to vet the baseline, identify the true limiter, and compute the physical and algorithmic ceiling. Ask what a 10x to 100x structural redesign requires (eliminating unnecessary work, dropping asymptotic complexity, changing data layout, zero-copy, batching, indexing, or concurrency) before settling for small micro-tweaks. If the unit has no real hot path or already sits near the physical ceiling, state that honestly from evidence and focus on invariants.
3. **Surface implicit invariants:** List every unspoken contract the unit relies on: round-trip fidelity, idempotency, ordering, conservation, monotonicity, legal state-machine transitions, boundary/UTF-8/time/concurrency safety, and exact equivalence between any new fast path and the simple reference implementation (`fast(x) == naive_oracle(x)`).
4. **Prove or hunt counterexamples:** For each invariant, either write a tight, checkable mathematical or structural proof (only when the logic is genuinely closed and small enough to verify line by line) or actively hunt for counterexamples with randomized, boundary, and adversarial inputs. Shrink every counterexample to a minimal failing case and fix the root cause before continuing. Never treat hand-wavy prose as a proof.
5. **Seal permanently with Property Tests:** Encode every surviving invariant, fixed counterexample, and fast-path-vs-oracle differential check into repeatable property-based tests using the repository's native stack (`proptest` in Rust, `fast-check` in TypeScript/JavaScript, `hypothesis` in Python, or deterministic seeded fuzzing when adding a new dependency is unjustified).
6. **Re-measure and verify the whole unit:** Re-run the full test suite (including the new property tests with explicit case counts/seeds) and capture vetted post-change measurements under the exact baseline conditions via "benchmark-checklist". Keep only changes that hold every invariant and move the real metric past noise; revert anything that breaks correctness or fails to clear noise.
7. **Report compact proof:** Summarize baseline vs after numbers (with limiter and run count), invariants proved or sealed, counterexamples found and fixed, property tests added, and any explicit unverified gaps.

## Rules

- Never fake or inflate speedup claims: every performance claim must pass "benchmark-checklist" (same workload, alternating repeat runs, error count, proof of executed work, named limiter). If 10x to 100x is blocked by a measured physical ceiling, report the real ceiling and achieved speedup honestly.
- Never claim "mathematically proven" from vague intuition; default to executable counterexample hunting and property-based tests.
- Never let a speedup weaken correctness, silently drop errors, or bypass safety/validation invariants; differential property tests against the simple reference behavior are mandatory whenever an algorithm or data layout changes.
- Respect the calling door's write boundary: if invoked from a read-only audit (`fc` or `fw`), identify bottlenecks, implicit invariants, and candidate counterexamples without editing repository files.
- Keep diffs clean and scoped to the target unit so trailing hardening PRs merge cleanly without colliding with forward feature lanes.

## Verification

Before reporting done, confirm:

1. Either a vetted before/after measurement proves the hot-path speedup (passing "benchmark-checklist"), or measured evidence explains why no hot-path optimization applied.
2. Implicit invariants are listed, every counterexample found is fixed, and repeatable property-based tests ran green with observed output.
3. No existing tests regressed and no unverified proof or benchmark claim was reported as verified.
