---
name: fu
description: "Use when the user asks fu, understand, or drops a messy, colloquial, or bundled request that needs intent decoding, slop-to-domain translation, and sharp acceptance criteria before work starts. Read-only: clarifies and locks the spec without editing."
---

Decode messy intent into sharp domain terminology, numbered asks, and checkable criteria without interrogating the user.

## Goal

Turn raw, stream-of-consciousness, or bundled prompts into a crystal-clear spec that preserves the user's taste and edge while catching dropped asks and bloated habit requirements. `fu` is strictly read-only: it sharpens intent and stops before implementation.

## Workflow

1. Read relevant local context (files, git state, existing rules) first so you never ask the user anything the workspace already answers.
2. When the user dropped files or raw material with minimal instruction, Call the Skill tool with "xqc-aim" to infer the likely goal.
3. When the request is messy, colloquial, or symptom-based, Call the Skill tool with "xqc-slop-decode" to swap vague words for sharp domain terms.
4. When the request is long, bundled, or high-stakes, Call the Skill tool with "xqc-readback" to restate every ask and limit as numbered lines so nothing gets dropped.
5. When habit-kept or bloated requirements creep in, Call the Skill tool with "xqc-cut-scope" to propose dropping or deferring dead weight.
6. Present the decoded contract (one-sentence core goal, numbered asks, scope lock, verification criteria). Ask at most one concrete question only if a genuine fork survives, paired with your recommendation and reason.

## Rules

- Read-only: never edit files or start implementation during `fu`.
- Infer the obvious 90 percent from context; never spam a questionnaire.
- Preserve the user's bold taste and edge; never sand the ask down into safe generic boilerplate.
- Degrade gracefully: if an internal `xqc-*` skill is not installed, perform that step inline and note it.
- Never call `fg` from `fu`. Wait for the user's go-ahead or `fg` to execute.

## Verification

Before replying, confirm:

1. Every ask and constraint from the user's message is accounted for with none silently dropped.
2. Nothing answerable from local files or context was turned into a question.
3. No files were modified.
