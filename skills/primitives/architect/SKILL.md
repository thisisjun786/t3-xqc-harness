---
name: architect
description: "Use when a non-trivial change needs a design before code, or when repeated workarounds suggest the current structure should be reconsidered."
---
Trace affected systems, scout current open-source and real-world references first, compare concrete designs, and choose a clear-ownership shape autonomously without dumping internal architecture questions on the user.

## Goal

Reduce the risk of locking in the wrong design or reinventing the wheel by checking external open-source prior art first, verifying major one-way-door architectures across models, and reserving user questions strictly for product, UX, priority, cost/licensing, or irreversible external boundaries.

## Workflow

1. Trace the current behavior and every system the proposed change touches. Read source, tests, and interfaces that define their contracts.
2. **Scout external prior art and open-source first (no reinventing the wheel):** Before designing any non-trivial or new architecture from scratch, search current open-source libraries, proven reference projects, official docs, and real-world postmortems to see whether a battle-tested OSS component or modern pattern should be adopted, wrapped, or benchmarked instead of custom-built.
3. Sketch two distinct design shapes grounded in both local contracts and external references, including relevant types, signatures, and module boundaries.
4. Compare the designs by state ownership, task paths, caller knowledge, and fit with existing contracts. Choose the design where each piece of state has one owner, each task has one clear path, and callers need to know the least.
5. **Decide technical architecture autonomously by reversibility:**
   - Small, reversible (two-way-door) technical choices: decide directly after checking code and docs.
   - Major, costly-to-reverse (one-way-door) architectures: verify across distinct models (for example Opus and Astra via read-only `delegate_task`, plus a small spike/experiment when evidence can settle a doubt) and lock the best shape autonomously. Before locking any one-way-door decision, run a 1-pass high-conviction self-check ("do I have high conviction in this recommendation, and would I bet everything on it? what is the single weakest premise?"). Never hedge or punt to the user when conviction is low; immediately verify that weakest premise via code, external references, or a small experiment, or explicitly state it as an unverified assumption if it cannot be tested. Leave a 1-line plain-language note in the report naming the external reference checked, the chosen shape, and why.
   - Escalate to the user **only** when the decision changes product behavior/UX, taste, priority, budget/licensing, or irreversible external boundaries (deploys, data deletion, security/privacy policy), translated strictly into outcome/experience/cost tradeoffs without internal code jargon.
6. If the same workaround appears repeatedly, consider redesigning the affected boundary instead of adding another patch.
7. Only when the user explicitly requested a blind bakeoff (`fuvs` / `fgvs`), call the Skill tool with "arena" to compare competing designs on evidence.

## Rules

- Do not start implementation before the design is clear when this skill is active.
- Keep both options concrete enough to compare. Include costs and risks that change the decision.
- Follow existing project contracts unless the design explains why a contract should change.
- Never ask a non-developer user to choose between internal technical/architecture implementations; research external OSS/references and cross-verify across models to decide autonomously, escalating only product, UX, priority, cost/license, or irreversible external tradeoffs.
- Call `arena` only when the user explicitly requests `vs` or a blind design bakeoff; otherwise compare two concrete shapes directly.

## Verification

Confirm the affected systems, contracts, and relevant external OSS/references were inspected, two distinct shapes were compared (with cross-model verification for major one-way-door architectures), the selected shape assigns clear state ownership, and no internal technical choices were dumped on the user.
