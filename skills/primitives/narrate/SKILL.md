---
name: narrate
description: "Use when the user is live-testing, walking through a build, streaming bugs and feel notes, or says spawn me in, I am going to narrate, play test, or send each chat its fix list. Turns live commentary into a numbered root-cause ticket table."
---

> "I'm going to narrate the problems that I see and you're going to distribute the problems and the tasks to the other agents."

Turn live playtest or QA commentary into a deduplicated numbered ticket list with root causes, ready for parallel dispatch and fresh-build verification.

## Goal

Eliminate friction during live testing so the user can just talk through every bug, feel gripe, or tweak in real time while the orchestrator logs cleanly, traces root causes, merges duplicates, and hands back a verified ticket plan (or dispatches fixes when invoked in execute mode).

## Workflow

1. **Verify build freshness:** Confirm the user is testing the latest build or branch; never collect playtest feedback against a stale version without flagging it immediately.
2. **Log quietly:** Strip banter and filler while the user narrates. Record every real item in a numbered table (`# | issue | type | owner`) using types `bug`, `balance`, `feel`, `request`, or `revert`.
3. **Trace root causes:** Inspect the real code to locate where each symptom breaks and merge tickets that share one underlying cause.
4. **Handoff or dispatch:** When called under a read-only door (`fc`), stop with the verified numbered ticket table grouped by owner and priority. When authorized to execute (`fg`), Call the Skill tool with "swarm" in execute mode to fan out fixes by owner, verify each ticket on a fresh build, and report `fixed` / `open` / `blocked` by ticket number.

## Rules

- Keep intake replies tight while the user is actively narrating; never spam walls of prose between observations.
- Bundle any approval questions once instead of nagging ticket by ticket.
- Never push to live/production servers unless explicitly told; default to local or isolated test builds.

## Verification

Before replying, confirm:

1. Every real issue mentioned by the user has a ticket number, type, root-cause note, and owner.
2. Duplicate symptoms sharing one root cause were merged cleanly.
3. In read-only mode, no files were edited; in execute mode, each fixed ticket cites its verification result.
