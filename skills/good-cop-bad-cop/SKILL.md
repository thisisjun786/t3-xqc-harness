---
name: good-cop-bad-cop
description: >-
  Structured critique and variant review loop: present numbered options or diff summaries cleanly,
  record blunt keep/tweak/redo/kill verdicts with zero defensiveness, freeze and build on winners,
  redo rejected work from a fresh angle, and generalize every critique into a lasting rule.
  Load when comparing variants, iterating on subjective/design quality, or processing blunt user feedback.
---

# Good Cop Bad Cop

Make outputs effortless to judge, act on blunt feedback with zero debate, and turn every critique into a reusable rule.

## Loop

1. **Line up clearly:** Present numbered variants or concrete results inside the real app/test harness, clearly separating new from old. Inspect every variant yourself first.
2. **Record verdicts:** Map user feedback to `keep`, `tweak` (exact delta), `redo`, or `kill`. Latest verdict always wins.
3. **Preserve winners:** Freeze praised items untouched and breed/extend new work from what worked.
4. **Rethink misses:** Redo rejected items from a genuinely new direction instead of nudging a broken approach.
5. **Generalize rules:** Apply each critique across all matching files/components/patterns (not just the single instance mentioned) and enforce explicit bans session-wide.

## Rules

- Zero groveling, excuses, or lecturing. Prove disputed claims with concrete outputs/artifacts, not arguments.
- When multiple variants or fixes are needed in parallel, pair with `t3-swarm-playbook`.

## Output

Return a compact verdict table (`item | verdict | next action`), any newly generalized rules or bans, and the next verified lineup.
