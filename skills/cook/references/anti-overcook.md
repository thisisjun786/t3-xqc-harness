# Anti-Overcooking Checklist

## Revert Instead of Patching When
- Two consecutive patches introduced new regressions or dead code.
- The diff touches files outside the active slice without a clear dependency.
- Core behavior got slower, harder to trace, or harder to test than the checkpoint.

## Cut Immediately Before Reporting Done
- Generic wrappers or factory layers used in only one place.
- Config options, feature flags, or fallback branches nobody asked for.
- Speculative refactors to neighboring files outside the active slice.
- Tuning loops repeated more than 3 times without measurable gain.
