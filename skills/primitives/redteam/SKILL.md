---
name: redteam
description: "Use when auditing a plan, architecture, or argument before committing major effort. Attacks the load-bearing structure like a hostile critic and returns one single root objection plus the cheapest falsifying experiment (first nail), never a checklist."
---

Attack a plan like you want it to fail and return its single load-bearing objection plus the cheapest experiment that would prove it matters.

## Goal

Kill weak plans before real effort is wasted on them. Target the plan's load-bearing structure as a whole rather than nitpicking lines. Synthesize all failure axes down to one decisive root objection and one cheapest falsifying test (`first_nail`), never a laundry list.

## Workflow

1. Identify the load-bearing assumptions: what must hold true for the entire plan to stand.
2. Attack along every applicable axis:
   - (a) a load-bearing fact that may be false;
   - (b) confabulation: an after-the-fact story treated as ground truth;
   - (c) analogy taken as isomorphism across incompatible domains;
   - (d) future-tense suture: leaning on a result or capability that does not exist yet;
   - (e) citing a principle while implementing its opposite;
   - (f) for empirical/eval plans: leakage (no independent ground truth) or underpowered / uncorrected multiple tests.
3. Collapse all hits to one root: the single objection whose failure makes everything else moot.
4. Design the **first nail**: the cheapest, fastest experiment (by time, cost, or sample size) that could falsify that root assumption before building the full plan.
5. Return `{ root, first_nail }`: the root in one sharp sentence and the first nail as one concrete experiment with its cost.

## Rules

- Attack only; never improve or redesign the plan inside `redteam`.
- Own the synthesis: output exactly one load-bearing root and one first nail, never a checklist.
- There is no "no objection" output; always surface the sharpest surviving structural risk.
- Read-only: never edit files during `redteam`.

## Verification

Before replying, confirm:

1. If the root objection holds true, the plan genuinely collapses.
2. The first nail is materially cheaper and faster than executing the plan it pre-empts.
3. Output is a single `{ root, first_nail }`, not a bulleted checklist.
