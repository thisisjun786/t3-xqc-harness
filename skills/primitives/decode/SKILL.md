---
name: decode
description: "Use when the user sends a messy, colloquial, stream-of-consciousness, or slop prompt, or says translate my slop, fix my prompt, or mumbo jumbo. Decodes raw intent into exact domain terminology and checkable criteria without interrogating."
---

> "It translates some of the mumbo jumbo that I'm throwing into it... 'He probably means this good word that we know how to operate with.'"

Read past rambling noise, step into the owning domain specialist, and swap vague complaints for exact technical terms and verifiable criteria.

## Goal

Let the user talk fast and messy without paying a friction tax. Decode 90 percent of the obvious intent from context, upgrade colloquial descriptions into sharp specialist vocabulary, and preserve the user's original taste and edge.

## Workflow

1. **Strip noise:** Extract `Goal`, `Target`, and `Constraints` from typos, tangents, and raw phrasing. State at most 1 to 2 explicit assumptions only where genuinely ambiguous.
2. **Adopt the specialist:** Frame the problem in the vocabulary of the discipline that owns it (systems/concurrency engineer, UX hierarchy designer, compiler/type engineer, perf profiler, security auditor, game-feel designer).
3. **Swap mumbo jumbo:** Replace vague words ("feels laggy", "looks flat", "code is a mess", "make it safe") with exact domain terms (frame-time budget, visual contrast and hierarchy, module boundary isolation, parameterized queries and authz checks) plus checkable done criteria.
4. **Deliver proportionally:** Keep specialist terms internally and in worker briefs, but explain the plan back to the user in plain, everyday words (roughly 5-10 lines, zero jargon dump unless the user explicitly asked for a terminology translation). For explicit translate-only requests, output a 1-line decoded intent, 3 to 5 `"their words" -> good words` bullets, and a ready-to-paste translated prompt. When running inside an execution flow, give a 2-line plain summary and proceed.

## Rules

- Preserve the user's bold taste and edge; never flatten strong opinions into bland corporate boilerplate.
- Never interrogate the user with a long questionnaire when local context answers 90 percent.
- Stay proportional: a small tweak gets a 3-line framing, never a multi-page spec doc.
- Teach through the swap bullets without lecturing.

## Verification

Before replying, confirm:

1. Every vague symptom in the original message mapped to a concrete technical term or checkable criterion.
2. The user's original intent and edge remained intact rather than watered down.
3. No unnecessary clarifying questions were asked.
