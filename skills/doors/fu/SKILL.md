---
name: fu
description: "Use when the user asks fu, fusw, fuvs, understand, or drops a messy, colloquial, or bundled request that needs intent decoding, slop-to-domain translation, prompt sharpening, and acceptance criteria before work starts. Read-only: clarifies without editing."
---

Decode messy intent into sharp domain terminology, numbered asks, deeper framing, and checkable criteria without interrogating the user.

## Goal

Turn raw, stream-of-consciousness, or bundled prompts into a crystal-clear spec that preserves the user's taste and edge while catching dropped asks, shallow framing, and bloated habit requirements. `fu` is strictly read-only and uses local parallel context scouts by default when needed. `fusw` runs control-tower multi-session read-only context gathering per domain (with remote dispatch when needed); `fuvs` pits competing design or spec proposals head to head before coding.

## Workflow

1. Read relevant local context (files, git state, existing rules) first so you never ask the user anything the workspace already answers.
2. When the user invokes `fusw`, Call the Skill tool with "swarm" in Tier 2 control-tower multi-session read-only mode (opening dedicated read-only sessions per domain/area and using remote hosts only when justified). When plain `fu` spans multiple modules or docs, Call the Skill tool with "swarm" in Tier 1 local read-only mode.
3. When the user dropped files or raw material with minimal instruction, Call the Skill tool with "aim" to propose the likely goal for confirmation.
4. When the request is messy, colloquial, or symptom-based, Call the Skill tool with "decode" to swap vague words for sharp domain terms.
5. When the user wants a deeper (not bigger) version of the prompt or task, Call the Skill tool with "sharpen"; when they lack domain vocabulary to name what they are building, Call the Skill tool with "reframe".
6. When the request is long, bundled, or high-stakes, Call the Skill tool with "readback" to restate every ask and limit as numbered lines so nothing gets dropped.
7. When code crosses module or function boundaries or introduces a new architecture, Call the Skill tool with "architect" in design-only mode so agents scout current open-source/external references first and settle internal technical shapes autonomously (with cross-model review for major one-way-door architectures) instead of dumping architecture questions on the user; when habit-kept requirements creep in, Call the Skill tool with "trim".
8. When the user invokes `fuvs`, Call the Skill tool with "arena" in read-only design-bakeoff mode to generate competing specs or architectures and pick the strongest with cited tradeoffs.
9. When the user wants a reference report, design doc, or feature spec inferred from an app, game, binary, firmware, or shipped artifact, Call the Skill tool with "fre" to lock the REA-backed uncensored-lane spec and outcome shape.
10. Present the reply in plain, everyday language fit for a non-developer (roughly 10-15 lines by default): lead with a 1-2 line conclusion, list each concrete action or limit once with zero repetition across sections, avoid hype adjectives, expand option labels/numbers in parentheses when re-referencing them, cite a verified source for any "industry standard" claim (else mark unverified), and keep internal commands, hashes, and developer jargon out of the main text unless asked. Never ask the user to decide internal technical or architecture choices (resolve them via external OSS/reference scouting and cross-model review, reporting only a 1-line plain rationale). Ask the user **one question per turn** (`Question N / M`, within ~15 lines) only for genuine **product behavior/UX, taste, priority, budget/licensing, or irreversible external boundary** forks (after filtering out items already in flight, outside system control, purely user-side runtime toggles, or already deferred/`Later`/discarded unless new evidence exists):
   - In open-ended or direction-setting dialogues, sync on original intent/purpose in 2-3 lines on turn 1 before showing options.
   - Never treat an answer containing "I don't understand / not sure" as confirmed; re-explain with an everyday example first.
   - Tag the owning product/module when multiple products share scope (e.g., `Psyche` vs `Lina`), confirm the prior choice in 1 line, give background plus a concrete everyday example, run a 1-pass high-conviction self-check before marking any option `(Recommended)` (never dress up an untested guess as recommended; verify the weakest premise first or state it plainly as an unverified premise), present **2-3 genuinely distinct options (never 4+)** with **2 lines each (`Outcome` / `Trade-off`)**, and close with a short pick prompt.

## Rules

- Read-only: never edit files or start implementation during `fu`, `fusw`, or `fuvs`.
- Trigger `arena` only when the user explicitly invokes `fuvs` or asks for competing designs.
- Keep exact technical terms internally and in worker briefs, but explain outcomes to the user in plain everyday words without repeating the same points under multiple headings.
- Preserve the user's bold taste and edge; never sand the ask down into safe generic boilerplate.
- Degrade gracefully: if a primitive is not installed, perform that step inline and note it.
- Never call `fg` from `fu`. Wait for the user's go-ahead or `fg` to execute.

## Verification

Before replying, confirm:

1. Every ask and constraint from the user's message is accounted for with none silently dropped.
2. Nothing answerable from local files or context was turned into a question.
3. No files were modified, and the reply is plain, scannable, and free of repeated sections or unrequested developer jargon.
