# Prove Invariants

Example tests check five cases you already thought of. Implicit invariants are the unspoken contracts that break in production: round-trip fidelity, idempotency, conservation, ordering, monotonicity, state-machine legality, boundary/UTF-8/time/concurrency preservation, and equivalence between a fast path and a simple reference model.

When writing or optimizing core logic (parsers, state machines, storage, ledgers, math, schedulers, concurrency, or hot-path speedups):

1. **Name the implicit invariants** before declaring done. Write down what must always hold regardless of input shape or call order.
2. **Prove or break each one.** Either give a tight, checkable mathematical or structural proof for genuinely closed logic, or actively hunt for a counterexample with randomized and adversarial inputs. Never pass off hand-wavy prose as a proof.
3. **Seal them in executable Property Tests.** Encode every invariant, every fixed counterexample, every past bug class found in `git log` for that module, and any differential check (`fast_impl(x) == simple_oracle(x)`) using the repo's property-testing library (`proptest` in Rust, `fast-check` in TypeScript/JavaScript, `hypothesis` in Python, or deterministic seeded fuzzing when a new dependency is unwarranted).

Skip heavy property harnesses for trivial UI copy, documentation, or 1-2 line configuration edits. Reserve this rigor for logic where silent edge-case breakage costs real correctness or makes an aggressive speedup unsafe.
