# Investigation

**You own the answer. Plan, route, write.**

Investigation requests are read-only. They produce a cited explanation or a recommendation, not a code change.

1. Trace the code the question is about. For motivation questions, also use the `why` skill. When the question spans independent subsystems, fan out read-only scouts per `swarm` with `isolation: "shared"`.
2. Keep the throughput checkpoint to one line: `throughput checkpoint: n/a, read-only investigation`. If you fanned out, name the slices instead.
3. Produce the output (Overview / Key Concepts / How It Works / Where Things Live / Gotchas), or a recommendation with a tradeoffs table if the request is a decision between alternatives. Cite `file:line` for each load-bearing claim.
4. Apply `debloat` to the reply.

No PR, no babysit, and no `architect` unless the investigation precedes a code change. If it does, hand back to the user and re-route to [bug-fix](./bug-fix.md) or [feature](./feature.md).

**Reply:** the investigation output. For "are we sure?" answers, include your real judgment with reasons. Push back if the premise is wrong.
