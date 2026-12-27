---
name: devkit
description: "Use when implementing, debugging, reviewing, or planning engineering work and a relevant pstack principle or T3 Code playbook can guide a concrete, verifiable result."
---

Open only the matching engineering principles and T3 Code playbooks for the active task so work stays rigorous without loading unused rules.

## Goal

Give `fg`, `fc`, and `fu` progressive access to 24 engineering principles and 19 T3-adapted playbooks without bloating baseline context. The indexes live in [principles.md](./references/principles.md) and [playbooks.md](./references/playbooks.md).

## Workflow

1. Identify the task type (bug fix, feature, refactor, investigation, perf, hillclimb, eval, PR, forensics, etc.) and the decisions or risks that matter.
2. Open [principles.md](./references/principles.md) and read only the leaf principle files whose `When:` condition applies.
3. Open [playbooks.md](./references/playbooks.md) and follow the matching playbook for the active workflow.
4. When invoked under execute mode (`fg`), make the smallest verifiable change justified by evidence, name any principle that materially changed a decision, and verify the real artifact. When invoked under a read-only door (`fc`, `fw`, `fu`), audit against the opened principles or playbook and report findings without editing files.

## Rules

- Load only the matching principle and playbook files; never dump the whole library into context.
- Respect the calling door's write boundary: never modify files when invoked from a read-only door (`fc`, `fw`, `fu`).
- Preserve existing project conventions and user changes.
- Separate measured facts from assumptions and unverified gaps.
- Do not claim completion without verifying the real artifact.

## Verification

Before reporting, confirm:

1. Only applicable principles and playbooks were loaded and followed.
2. Every cited principle file actually opened this session.
3. The real artifact was verified against the requested outcome.
