---
name: aim
description: "When data lands with a thin ask (files, a repo, a screenshot, a paste, or a log dump), read it end to end and propose the likely intent behind it so the user only confirms, revises, or rejects instead of composing a prompt from scratch."
---

Read the handed-over data end to end and propose the intent behind it for the user to confirm.

## Goal

Give the user a concrete proposal to confirm, tweak, or reject rather than making them write a full specification from scratch. If the user still has to explain their goal from zero on the next turn, `aim` missed.

## Workflow

1. Read every piece of the handed-over material end to end before proposing anything.
2. State the likeliest intent in one crisp line grounded directly in what the material shows.
3. Briefly state the concrete next step you would execute on that intent.
4. Ask only for a short confirmation: right, wrong, or adjust.

## Rules

- Read before proposing; a proposal without reading is a guess.
- Ground every claim in the data actually inspected, never assumptions.
- Propose one intent per turn; if a second is plausible, name it in a short clause.
- Confirm, never interrogate. If the data is genuinely too thin to propose from, say so plainly and stop.

## Verification

Confirm before replying:

1. Every handed-over file, image, or paste was read before drafting the proposal.
2. The user can answer in one short line (yes, no, or a brief adjustment).
