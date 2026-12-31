# Perf issue

**You own the measurement story. Plan, review, verify the numbers.** Tie every fix to a measurement. Don't read source instead of measuring.

1. Capture a baseline trace on the matching surface. Vet the baseline, and each later number, with the `benchmark-checklist` skill.
2. Trace the code to ground hypotheses and compute the physical and algorithmic ceiling first. Ask what a 10x to 100x structural redesign requires before settling for timid micro-tweaks, and never claim a perf ceiling without running it first. Try the performance mantras in order, cheapest first:
   1. Don't do it. Stop work whose result nothing uses rather than cheapening it.
   2. Do it, but don't do it again.
   3. Do it less.
   4. Do it later.
   5. Do it when they're not looking.
   6. Do it concurrently.
   7. Do it cheaper.

   When an earlier mantra meets the target, stop.
3. Plan the fix from the trace. If it crosses a function boundary, run `architect` first. Delegate implementation via `delegate_task` with `isolation: "worktree"`, giving the hot path, the baseline number, and the measurement command. Review the diff. Capture a post-fix trace under the same conditions as the baseline. Verify each attempt before trying the next (the devkit `sequence-verifiable-units` principle).
4. Parse and compare the artifacts (JSON to sqlite, diff) and seal the optimized hot path with invariant or differential property tests (`fast_impl(x) == simple_oracle(x)` via `proptest`, `fast-check`, `hypothesis`, or seeded fuzzing; the devkit `prove-invariants` principle) so speed never silently breaks edge cases. "Inconclusive" or wrong-surface is not a pass. Flag it.
5. Cite the measurement in the PR.
6. Run [opening-a-pr](./opening-a-pr.md).

Keep other heavy work off the machine while a measurement runs, parallel delegates included.

For sustained improvement against a metric rather than a one-off fix, use [hillclimb](./hillclimb.md).

**Reply:** baseline number, post-fix number, delta, artifact path.
