---
name: review
description: >-
  xQc-style Good Cop / Bad Cop review loop backed by GPT-6.3 Astra blind audits: line up findings
  or numbered variants, act on blunt keep/tweak/redo/kill verdicts with zero groveling, and generalize
  every critique into a lasting rule. Use when auditing diffs, comparing variants, catching over-engineering,
  or when the user says 'garbage', 'absolute cinema', 'you fell off', or 'keep that one'.
---

# Review

> "You did good on the cinematics. Now, I'm reviewing the sound things. You fell off."

Expose real defects and over-engineering via blind review, act on every blunt verdict with zero excuses, and converge within 2 rounds.

Read [references/rubric.md](./references/rubric.md) for Astra dispatch options, severity filter, and Good Cop / Bad Cop rules.

## Steps

1. **Blind Audit:** Send the diff and original `Outcome` to `codex / gpt-6.3-astra` (`reasoningEffort: "max"`, `role: "review"`). Flag only real bugs, regressions, and over-engineering cuts.
2. **Line Up:** Present numbered findings or variants cleanly with exact file/line proof so the user can judge in seconds.
3. **Roll Call:** Record `keep` (freeze winners untouched & breed from them), `tweak` (exact delta), `redo` (scrap & attack from a fresh angle), or `kill` (delete). Zero defensiveness or debate.
4. **Converge & Generalize:** Apply pinpoint fixes via Astra (or directly); relay structural issues to the builder via `t3_thread_send` (max 2 rounds). Generalize every critique and ban across all matching code.

## Output

Return a compact verdict table (`item | verdict/severity | action`), newly generalized rules or bans, and final verification status.
