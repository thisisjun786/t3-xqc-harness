# xQc Cook Cues & Anti-Overcooking Checklist

## Cues
- **let me cook / let him cook:** Capture full intent first; do not interrupt productive momentum.
- **lock in:** Single target only until it lands cleanly.
- **overcooking:** Cut unasked abstractions and scope bloat immediately.
- **undercooked:** Scrap the weak attempt and redo from scratch instead of nudging.
- **keep the mistake:** Preserve the happy accident and build on it.

## Revert Instead of Patching When
- Two consecutive patches introduced new regressions or dead code.
- The diff touches files outside the active slice without a real dependency.
- Core behavior got slower, messier, or harder to test than the checkpoint.

## Cut Immediately Before Reporting Done
- Generic wrappers or factory layers used in only one place.
- Config options, feature flags, or fallback branches nobody asked for.
- Speculative refactors to neighboring files outside the active slice.
- Tuning loops repeated more than 3 times without measurable gain.
