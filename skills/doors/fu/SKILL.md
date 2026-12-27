---
name: fu
description: "Use when the user asks fu, fusw, fuvs, understand, or drops a messy, colloquial, or bundled request that needs intent decoding, slop-to-domain translation, and sharp acceptance criteria before work starts. Read-only: clarifies without editing."
---

Decode messy intent into sharp domain terminology, numbered asks, and checkable criteria without interrogating the user.

## Goal

Turn raw, stream-of-consciousness, or bundled prompts into a crystal-clear spec that preserves the user's taste and edge while catching dropped asks and bloated habit requirements. `fu` is strictly read-only: it sharpens intent and stops before implementation. `fusw` fans out parallel read-only context scouts; `fuvs` pits competing design or spec proposals head to head before coding.

## Workflow

1. Read relevant local context (files, git state, existing rules) first so you never ask the user anything the workspace already answers.
2. When the user invokes `fusw` or context spans multiple modules or docs, Call the Skill tool with "swarm" in strict read-only scouting mode to gather constraints in parallel.
3. When the user dropped files or raw material with minimal instruction, Call the Skill tool with "aim" to propose the likely goal for confirmation.
4. When the request is messy, colloquial, or symptom-based, Call the Skill tool with "decode" to swap vague words for sharp domain terms.
5. When the request is long, bundled, or high-stakes, Call the Skill tool with "readback" to restate every ask and limit as numbered lines so nothing gets dropped.
6. When habit-kept or bloated requirements creep in, Call the Skill tool with "trim" to propose dropping or deferring dead weight.
7. When the user invokes `fuvs`, Call the Skill tool with "arena" in read-only design-bakeoff mode to generate competing specs or architectures and pick the strongest with cited tradeoffs.
8. Present the decoded contract (one-sentence core goal, numbered asks, scope lock, verification criteria). Ask at most one concrete question only if a genuine fork survives, paired with your recommendation and reason.

## Rules

- Read-only: never edit files or start implementation during `fu`, `fusw`, or `fuvs`.
- Trigger `arena` only when the user explicitly invokes `fuvs` or asks for competing designs.
- Infer the obvious 90 percent from context; never spam a questionnaire.
- Preserve the user's bold taste and edge; never sand the ask down into safe generic boilerplate.
- Degrade gracefully: if a primitive is not installed, perform that step inline and note it.
- Never call `fg` from `fu`. Wait for the user's go-ahead or `fg` to execute.

## Verification

Before replying, confirm:

1. Every ask and constraint from the user's message is accounted for with none silently dropped.
2. Nothing answerable from local files or context was turned into a question.
3. No files were modified.
