---
name: arena
description: "Use when the user explicitly asks for fwvs, fuvs, fgvs, fcvs, go to war, or a blind head-to-head bakeoff on an unclear design, UI, performance problem, or competing root-cause hypotheses where independent models compete and evidence picks the winner."
---

> "Go to war. I'll be the judge."

Pit independent models head to head on the same brief under neutral labels, judge strictly on observable evidence, and promote only the winner.

## Goal

Break tunnel vision and speed up high-ambiguity choices (UI feel, architecture tradeoffs, algorithm/perf speedups, unclear root causes) by running 2 to 3 independent candidates without cross-contamination, then selecting one winner on evidence rather than guesswork.

## Workflow

1. **Check eligibility:** Run `arena` only on explicit `vs` / bakeoff requests. Reject `fgvs` on tasks with shared external side effects (live DB writes, deploys, paid external calls) and downgrade those to read-only `fuvs` design bakeoffs.
2. **Launch blind candidates:** Give 2 to 3 distinct models (for example `claude-opus-5-6`, `gpt-6.3-astra`, `gemini-4-neon`) the exact same brief via `delegate_task` in one turn:
   - `fgvs` (implementation bakeoff): `isolation: "worktree"` per candidate, zero shared mutable state.
   - `fuvs` / `fwvs` (design or root-cause bakeoff): read-only `isolation: "shared"`.
   - `fcvs` (existing variant judging): skip generation and proceed to blind evaluation of the existing candidates.
3. **Strip labels:** Present outputs, diffs, benchmarks, or previews side by side under neutral labels (`Candidate A`, `Candidate B`, `Candidate C`) with model identities hidden until judged.
4. **Judge on evidence:** Call the Skill tool with "adjudicate" when weighing competing technical claims or reviews so cited proof, tests, or measurements decide rather than vote counts. For subjective UI/feel bakeoffs, present concrete artifacts/previews for the user to judge.
5. **Promote winner:** In `fgvs`, merge only the winning worktree after verification, keep losing diffs archived or discarded cleanly, and reveal the label key after the verdict.

## Rules

- Opt-in only: never trigger duplicate `arena` builds on routine, well-specified implementation tasks.
- Never leak one candidate's draft or reasoning into another candidate's prompt.
- Hide model names under neutral labels during evaluation to prevent brand bias.
- In read-only modes (`fwvs`, `fuvs`, `fcvs`), modify zero project files.

## Verification

Before finishing, confirm:

1. All candidates received the identical brief independently with no cross-leakage.
2. Evaluation compared observable evidence (tests, measurements, diffs, or live artifacts) under neutral labels.
3. In `fgvs`, only one winning candidate was landed and verified; in read-only modes, no files changed.
