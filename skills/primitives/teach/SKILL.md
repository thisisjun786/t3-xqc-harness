---
name: teach
description: "Use when someone asks to understand a codebase, change, or subsystem in plain language at a depth that fits their question."
---
Explain what a thing is, how it works, and why it is built that way in one clear account.

## Goal

Help a person understand the work rather than change it. Lead with the part that matters to their question, explain mechanisms plainly, and preserve the confidence level of historical findings.

## Workflow

1. Read the code and project context to understand what the work is and what it touches. Infer the person's likely goal and existing knowledge from the conversation.
2. Choose the few ideas they need to understand. For a subsystem, inspect behavior in the implementation and call the Skill tool with "why" for historical rationale. For a small change, use only the investigation that fits.
3. Start with a plain definition and connect it to the concrete case. Explain how it works by following what happens in the system, including relevant edge cases.
4. Match the depth and format to the question. Use a compact diagram when it makes multiple moving parts easier to understand. For three or more parts, build a short sequence of diagrams, adding one part at a time.
5. Use the `debloat` skill to tighten the explanation while keeping its concrete mechanism and evidence. Give the smallest complete explanation first. Add useful layers only as the question requires, and offer to go deeper at the end when appropriate.

## Rules

- Do not change files as part of teaching unless the user separately asks for a change.
- Explain mechanisms instead of listing symbols or functions without context.
- Keep uncertainty from "why" intact. Distinguish documented rationale from inference.
- Use normal spoken language, concise sentences, and no lecture framing or quizzes.
- Do not produce a dense wall of text. Fit the explanation to the person's question and knowledge.

## Verification

Check that the explanation answers the question, accurately follows the implementation, preserves evidence and uncertainty from rationale sources, and introduces no unsupported claims.
