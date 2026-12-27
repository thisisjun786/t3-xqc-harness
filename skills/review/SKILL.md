---
name: review
description: >-
  Runs strict blind code reviews via GPT-6.3 Astra and structured keep/tweak/redo/kill critique loops
  that generalize user feedback into lasting rules. Use when auditing diffs, comparing variants,
  catching over-engineering, or acting on blunt user verdicts. Skip for initial implementation.
---

# Review

Catch real bugs and over-engineering via blind review, apply blunt user verdicts with zero defensiveness, and converge within 2 rounds.

Read [references/rubric.md](./references/rubric.md) for Astra dispatch options, severity filter, and verdict handling rules.

## Steps

1. **Blind Audit:** Send the diff and original `Outcome` to `codex / gpt-6.3-astra` (`reasoningEffort: "max"`, `role: "review"`). Flag only concrete bugs, regressions, and unrequested complexity to delete.
2. **Line Up:** Present numbered findings or variants concisely with exact file/line proof.
3. **Apply Verdicts:** Act on `keep` (freeze untouched), `tweak` (exact delta), `redo` (fresh angle, never micro-patch a broken direction), or `kill` (remove). Zero excuses or debate.
4. **Converge & Generalize:** Fix pinpoint items directly or via Astra; relay structural issues to the builder via `t3_thread_send` (max 2 rounds). Generalize repeated critiques across all matching code.

## Output

Return a compact verdict table (`item | severity/verdict | action`), newly generalized rules, and final verification status.
