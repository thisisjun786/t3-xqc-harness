---
name: blast-radius
description: "Use when assessing what a change could break beyond the diff before it ships, or reviewing a small risky diff you do not trust. Traces past grep, climbs a 5-step certainty ladder, and proves the core safety fact by running real code."
---

Find what a change could break elsewhere before it ships, beyond what grep shows, and prove the core safety fact by running real code.

## Goal

Surface non-obvious downstream breakage before merge instead of writing a plausible-sounding essay. Unlike explaining what code does or why it is shaped that way, `blast-radius` isolates the one or two facts safety depends on and pushes them as far down the certainty ladder as cheaply possible by executing real code.

## Workflow

1. **Read the full change:** Inspect the diff, every symbol added, modified, or deleted, related commits or PR context, and implicit behavior changes that the diff does not spell out.
2. **Isolate the core safety fact:** Find the single invariant most risky cases depend on (for example, "this call only evicts dead cache entries and performs no other side effects"). Focus effort here rather than compiling speculative maybes.
3. **Trace where grep stops:**
   - Read the actual source of called libraries, pinned versions, and local patches.
   - Trace execution timing: microtasks, async ordering, unmount/teardown, and framework lifecycle semantics.
   - Follow non-symbol channels: API JSON payloads, database columns, wire formats, cross-language consumers of the same bytes, feature flags, and code three hops downstream.
4. **Score each risk honestly:** Assign realistic likelihood and real cost if triggered. Keep confirmed risks separate from items you checked and cleared. Cite real `file:line`; a search returning zero hits is valid evidence. Never invent callers or APIs.
5. **Climb the certainty ladder and prove the core fact:** Push each safety fact as far down this 5-step ladder as cheap, and state explicitly where it stopped:
   1. **You said so:** worthless on its own.
   2. **You pointed at the line:** real `file:line` or library source.
   3. **You showed the bad case cannot happen:** step-by-step walk proving the failure path does not reach.
   4. **You ran it:** a standalone script or test calling the real shipped code/library that fails loudly if wrong.
   5. **You reproduced it in the running app:** live end-to-end reproduction.
   Write and run a minimal live proof script (typically step 4, importing the exact shipped library and function) and paste the observed output. Mark the fact `unproven` if you cannot reach step 4 or 5.
6. **Scale wide changes across providers:** For large or high-risk diffs, call `orchestrator_capabilities` once per thread and fan out the same question in parallel via read-only `delegate_task` (`isolation: "shared"`) across 2 to 3 distinct providers (`gpt-6.3-astra`, `claude-opus-5-6`, `gemini-4-neon`), then keep only verified findings.
7. **Hand back five sections:**
   - **What it does:** actual behavior change, including implicit parts.
   - **The one fact it's safe because of:** statement, certainty step reached (1 to 5), and proof command plus output (or `unproven`).
   - **Risks:** failure mode, `file:line`, likelihood and cost, how to check, and proof output for high-impact risks.
   - **Cleared:** what was checked and why it is safe.
   - **Before you merge:** cheapest test or repro catching the real bug, including the proof script written.

## Rules

- Read-only analysis plus non-destructive proof scripts; do not silently ship production edits inside `blast-radius`.
- Never treat listing callers from grep as the job, and never hand back an unproven essay as reassurance.
- Never fabricate callers, APIs, library behavior, or line numbers; report empty searches honestly.
- Strip private data or secrets before sharing the writeup outside the local session.

## Verification

Before replying, confirm:

1. The core safety fact is stated explicitly with its certainty step (1 to 5) and real execution output, or explicitly marked `unproven`.
2. Every risk and cleared item cites a real `file:line`, library source, or empty-search result.
3. The cheapest merge-blocking check or proof script is named and actually ran against the real code.
