# Visual parity

**You own pixel-exact equivalence. The baseline is the spec. You do not touch it.** Equivalence is verified by image diff, not by eye.

1. Establish the baseline first, before any migration: a visual regression harness that screenshots the current component across its states, plus the target when matching two implementations. No baseline, no parity claim. This is a blocking prerequisite, not a follow-up. Commit the harness and baseline so every worktree starts from them, and pin viewport, scale, fonts, and animation state so an unchanged component diffs to zero.
2. State these anti-shortcut clauses, hold them, and copy them into every delegate brief: no harness modifications, no baseline tampering, no component restructuring to make a diff pass. If the baseline looks wrong, stop and ask, don't edit it.
3. Migrate one component at a time. Parallelize with one `delegate_task` per component in `isolation: "worktree"`, one owner each (the devkit `separate-before-serializing-shared-state` principle). Shared primitives migrate first as a blocking phase.
4. Verify each component against its baseline via image diff on the matching surface. A nonzero diff is a fail. Investigate the pixel delta, fix, and re-run the diff until it is zero. Re-run the diff yourself after merging a delegate's work, and check that the harness and baseline files are unchanged.
5. Run [opening-a-pr](./opening-a-pr.md) per component or per safe batch.

**Reply:** components migrated, the diff result for each, the baseline harness location, what's left.
