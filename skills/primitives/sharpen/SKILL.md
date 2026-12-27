---
name: sharpen
description: "Use when a task needs a more expert, deeper prompt without expanding its scope, especially when experiments can settle implementation choices."
---
Turn a rough request into a focused prompt grounded in professional practice and observable evidence.

## Goal

Make the work more rigorous without making it bigger. Identify the strongest professional approach, the raw material, the methods, and an independent signal that would show whether the result is right, then rewrite the request to ask for that work.

## Workflow

1. Read the user's request and available project material. Preserve its intended outcome and boundaries.
2. Say what a top practitioner in this field would do that the request does not yet ask for.
3. Name the rawest useful material to start from, such as source data, code, logs, or primary documents, instead of summaries already prepared for the agent.
4. Name the specific methods and tools that fit the task.
5. Name what evidence, independent of the agent and user, could establish that the result is right.
6. Rewrite the prompt to request exactly this focused work. Ask the agent to prototype choices an experiment can settle and recommend an option from observed results. When independent prototypes would help, assign them with T3 Code `delegate_task` and isolated worktrees. Leave product or preference choices that experiments cannot settle for the user.

## Rules

- Deepen the approach without adding unrelated deliverables or scope.
- Use source material that is available; identify any missing input instead of inventing it.
- Separate experimentally answerable choices from product or preference decisions.
- Keep the rewritten prompt actionable, bounded, and testable.

## Verification

Before returning the rewrite, confirm it preserves the user's goal, identifies raw inputs and concrete methods, names an independent success signal, and asks for experiments only where they can resolve a choice.
