---
name: interrogate
description: "Use when running an adversarial multi-model review to break a change, diff, or design, stress-test assumptions, or find blind spots. Dispatches isolated cross-provider adversaries and keeps only findings proven by an actual command run."
---

Pit isolated cross-provider adversaries against a change or design and keep only findings proven by real command execution.

## Goal

Find genuine bugs and design failures that survive adversarial execution rather than speculative review checklists. Report verified findings only; do not apply fixes.

## Workflow

1. **Frame scope and intent:** Use the scope the user names; otherwise use the branch diff from its merge base with the base branch through the working tree. Restate the intent plainly in your own words from the user message, commits, and PR description (if any). Ask the user only when intent is genuinely unclear.
2. **Prepare isolated adversary workspaces:** Call `orchestrator_capabilities` once per thread. Select 2 to 3 adversaries from distinct model providers (for example `gpt-6.3-astra`, `claude-opus-5-6`, `gemini-4-neon`). If a target slug is unavailable, use the nearest valid slug from the same family and note the substitution; keep at least two adversaries when possible. Launch each with `isolation: "worktree"` so repros stay isolated. Because worktrees branch from the parent commit without uncommitted changes, include the full local `git diff --binary` against the merge base (plus any new untracked files) in each adversary brief whenever uncommitted edits are in scope, instructing each adversary to apply that patch inside its own worktree first.
3. **Fan out blind in one turn:** Launch all adversaries in parallel via `delegate_task` with zero cross-leakage between them. Give each only the scope, the restated intent, and this brief:
   - "Break this change. Actively hunt counterexamples to its implicit invariants (ordering, idempotency, conservation, round-trip fidelity, concurrency, boundary cases, and fast-path vs reference divergence) as well as functional bugs. Prove each finding with a run against the real code, such as a failing test, property-test counterexample, repro script, or command output that shows the wrong behavior. For a design or plan, run a prototype or probe the current tree. Keep repros in your own worktree. Report each finding with a title, the exact command, the output it printed, and the output the intent requires. Leave out anything you did not run, including style, naming, structure, and risks that need a future change to matter. No findings is a valid result."
   - If an adversary fails or produces no output, continue with the remaining adversaries and report the dropout.
4. **Verify by re-running:** Do not pick one adversary's list over another, and skip holistic judging or grafting; adversaries uncover different failures. Re-run every reported finding's exact command yourself against the scoped code. Keep a finding only when the output reproduces the failure AND the failure violates the restated intent. Drop everything else and merge findings sharing a root cause (crediting all adversaries that found it).
5. **Report three sections:**
   - **Intent:** the restated intent.
   - **Findings:** for each verified finding, the exact command, its printed output, how it breaks the intent, and which adversaries found it (or `no verified findings` when none survive).
   - **Dropped:** per adversary, the count of dropped findings and why, plus any dropouts or model substitutions.

## Rules

- Report only; never edit project files or apply fixes inside `interrogate`.
- Zero unrun findings survive: drop style, naming, structure, and hypothetical future-change risks.
- Keep every adversary blind to every other adversary's output and isolated in its own worktree.
- Keep every verified finding regardless of how many adversaries reported it; never filter by vote count.

## Verification

Before replying, confirm:

1. Every reported finding was re-run by the coordinator and printed output that violates the restated intent.
2. Dropped counts per adversary (with reasons) and any dropouts or substitutions are recorded honestly.
3. No files in the parent workspace were modified.
