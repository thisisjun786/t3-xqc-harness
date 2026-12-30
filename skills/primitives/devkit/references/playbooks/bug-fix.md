# Bug fix

**You own this task. Plan, review, verify.** Delegate investigation and the fix with `delegate_task`, and stay in the lead.

Be scientific. Every shipped line traces to runtime evidence. Belt-and-suspenders that "might help" is a hypothesis, not a fix, and it does not ship. When evidence refutes a hypothesis, revert what it motivated. Ship the smallest change the evidence justifies, nothing more (the devkit `fix-root-causes` principle).

1. **Reproduce it yourself** on the matching surface, even when a debug protocol says to ask the user to reproduce. Ask the user only with a stated, specific reason the surface cannot reach the target, and only after driving it as far as it goes. If it won't reproduce directly, synthesize the trigger, tighten conditions, or instrument until it fires.
2. **Binary-search the cause.** Form the candidate hypotheses, then rule them out until one survives. Seed them with a trace of the affected subsystem and the `why` skill for regression history. Each pass, take the split that cuts the most remaining problem space, get runtime evidence, and eliminate. When program state is unclear, add instrumentation and read it as the code runs. Don't guess. For a long or stubborn hunt, borrow the wake mechanism from [autonomous-run](./autonomous-run.md). Confirm the surviving *mechanism* with runtime evidence before step 3's `architect` or an `interrogate` fan-out.
3. **Plan the fix.** If it crosses a function boundary, run `architect` first. Delegate implementation via `delegate_task` with `isolation: "worktree"` and a specific scope: file paths, the proven mechanism, the repro command, and the done state.
4. **Verify on the same surface.** The original repro now passes. "Inconclusive" or wrong-surface is not a pass. Flag it. Unit tests show branch behavior, not bug absence. For any UI, layout, or visual bug, capture and visually inspect before/after (or fixed-state) screenshots directly rather than trusting build or DOM-only assertions.
5. **Stage the commits** so the failing repro lands before the fix in git history. Use the `tdd` skill for the failing-test-first cadence when the bug has a cheap local test path. Skip it when the test would be expensive, integration-heavy, or unclear. This is the canonical case of the devkit `sequence-verifiable-units` principle: the failing test first, the fix on top.
6. Run [opening-a-pr](./opening-a-pr.md).

**Reply:** what was broken, root cause, fix, how you verified. Paste failing-then-passing repro output verbatim.
