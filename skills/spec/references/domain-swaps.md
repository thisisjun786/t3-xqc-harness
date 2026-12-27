# Vague-to-Technical Domain Swaps

| Rough User Phrasing | Concrete Technical Framing | Checkable Criterion |
|---|---|---|
| "feels laggy / janky" | Main-thread blocking, layout thrash, frame-time spikes | Profile + p95 interaction/frame budget |
| "randomly breaks / flaky" | Race condition, non-deterministic ordering, shared mutable state | Deterministic repro test passing 20/20 runs |
| "code is a mess" | Tight coupling, mixed I/O and domain logic, duplicated invariants | Isolated module boundary + existing tests green |
| "make it safe" | Authz checks, parameterized queries, input validation, secret redaction | Negative unit/integration tests for unauthorized/malformed input |
| "looks flat / boring" | Weak visual hierarchy, low contrast, missing state transitions | Clear focal hierarchy + distinct hover/focus/active states |
| "don't overdo it" | Minimal surface area, zero speculative abstractions | Diff strictly inside Scope Lock, no unused helpers |
