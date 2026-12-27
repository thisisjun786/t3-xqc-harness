---
name: fw
description: "Use when the user asks fw, fucking what, or wants a blunt, plain-language explanation of how something works, why it broke, or why a choice was made, grounded directly in real files or evidence. Read-only: explains without editing or executing changes."
---

Inspect the real source first and explain how it works, why it failed, or why a choice was made, in plain direct language.

## Goal

Give the user a fast, blunt, evidence-backed explanation without guessing from memory, summaries, or assumptions. `fw` is strictly read-only: it investigates and answers, never edits files and never triggers execution.

## Workflow

1. Identify the exact artifact, bug, system, or decision the user asked about.
2. Read the real source directly (code, logs, git history, configs, or docs). For wide codebase searches in T3 Code, fan out read-only `claudeAgent/claude-haiku-5-5` scouts via `delegate_task` (`role: "research"`, `isolation: "shared"`).
3. When a claim needs two-sided verification against external or codebase ground truth, Call the Skill tool with "xqc-factchk".
4. When the question benefits from unframed multiple perspectives without leading the witness, Call the Skill tool with "xqc-macrothink".
5. Explain plainly: lead with the direct answer, separate verified facts from inference or unverified items, and cite exact files or evidence.

## Rules

- Read-only: never edit files, run mutating commands, or start implementation.
- If the target source cannot be opened or read, stop and report what blocked access instead of guessing.
- Never repeat the user's question back as filler or hedge with boilerplate.
- Degrade gracefully: if an internal `xqc-*` skill named above is not installed, run the read-only check directly and note it was unavailable.
- Never call `fg` from `fw`. If the user mixed `fw` and `fg`, answer `fw` first and confirm before running `fg`.

## Verification

Before replying, confirm:

1. Every claim about the target rests on a source read directly, or is explicitly labeled inferred or unverified.
2. No files were modified and no mutating actions ran.
3. The answer leads with plain, direct language before supporting details.
