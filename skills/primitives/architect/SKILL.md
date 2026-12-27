---
name: architect
description: "Use when a non-trivial change needs a design before code, or when repeated workarounds suggest the current structure should be reconsidered."
---
Trace the systems a change touches, compare two concrete designs, and choose a shape with clear ownership.

## Goal

Reduce the risk of locking in the wrong design before implementation by mapping affected systems and choosing a structure with clear state ownership and simple callers.

## Workflow

1. Trace the current behavior and every system the proposed change touches. Read source, tests, and interfaces that define their contracts.
2. Sketch two distinct design shapes, including relevant types, signatures, and module boundaries.
3. Compare the designs by state ownership, task paths, caller knowledge, and fit with existing contracts.
4. Choose the design where each piece of state has one owner, each task has one clear path, and callers need to know the least.
5. If the same workaround appears repeatedly, consider redesigning the affected boundary instead of adding another patch.
6. Only when the user explicitly requested a blind bakeoff (`fuvs` / `fgvs`), call the Skill tool with "arena" to compare competing designs on evidence.

## Rules

- Do not start implementation before the design is clear when this skill is active.
- Keep both options concrete enough to compare. Include costs and risks that change the decision.
- Follow existing project contracts unless the design explains why a contract should change.
- Call `arena` only when the user explicitly requests `vs` or a blind design bakeoff; otherwise compare two concrete shapes directly.

## Verification

Confirm the affected systems and contracts were inspected, two distinct shapes were compared, and the selected shape assigns state ownership and caller responsibilities clearly.
