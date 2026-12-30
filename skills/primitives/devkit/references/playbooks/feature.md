# Feature

**You own the design. Plan, review, verify.** Delegate implementation and stay in the lead.

1. Trace the affected subsystem.
2. Run `architect` for the shape.
3. Write the throughput checkpoint as four todo items. A dimension that genuinely does not apply (single file, no fan-out) keeps its item with `n/a: <reason>` rather than being dropped:
   - **Blocking first steps.** Gates run before fan-out.
   - **Independent workstreams.** Disjoint files, services, or layers parallelize. Shared writes serialize.
   - **Shared mutable state.** Default to splitting the target (the devkit `separate-before-serializing-shared-state` principle). Serialize only for real invariants.
   - **Smallest safe decomposition.** If one worker is best, name why.
4. Delegate code-writing via `delegate_task` with `isolation: "worktree"`.
   - **Scope the brief.** Name the file paths, the success criteria, and the data shape with its organizing structure, chosen before the delegate writes logic (the devkit `model-the-domain` principle): a state machine over scattered booleans, a table or registry over branching, a typed model over repeated shape assumptions.
   - **Several valid shapes** (error handling, abstraction layer, test structure): use `arena` when the user opted into a bakeoff, so independent candidates surface the alternatives and evidence guards the pick. Otherwise settle the shape in `architect` and record the rejected alternatives.
   - **Delegation is mandatory here.** There is no skip-with-reason escape, and the devkit `laziness-protocol` principle does not override it. The gain is review separation, not lines saved. A delegate forbidden to spawn satisfies this by owning the diff directly with the same review separation. Never reply "standing by" while waiting on a nested agent.
   - **Edit surgically.** Re-ground against the source for upstream-derived files. Port shared-primitive improvements to all consumers and verify each. Commit liberally.
5. Verify on the matching surface. "Inconclusive" or wrong-surface is not a pass. Flag it. For any UI, layout, or visual change, render the real screen, capture screenshots of key states (and desktop/mobile viewports if responsive), and visually inspect the images directly; build, typecheck, unit tests, or DOM-only checks are not visual proof.
6. Rebase into small, ordered commits and stack follow-ups. Build, verify, and commit each small unit before the next (the devkit `sequence-verifiable-units` principle).
7. If the design is contested, run `interrogate` before shipping. If a small diff touches shared code, run `blast-radius`.
8. Run [opening-a-pr](./opening-a-pr.md).

Code-coupled work (one feature, one migration) goes to a single owner with the checkpoint inline. That owner fans out after the blocking phase only when its brief authorizes it. Parent-level fan-out through `swarm` is for slices that produce independent artifacts: audits, cross-subsystem investigations, competing experiments. Rewrite the checkpoint at phase boundaries. Start a fresh owner rather than chaining interrupts.

**Reply:** what you built, what you chose and why, the throughput checkpoint, open decisions. Tables for design alternatives.
