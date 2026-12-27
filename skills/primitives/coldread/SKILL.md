---
name: coldread
description: "Use when a long session has worn away your fresh eyes, or before a handoff, publish, or merge. Spawns a zero-context T3 delegate to blind-read the focused artifact without prior history and diagnose where a first-time reader stalls."
---

Hand the artifact alone to a fresh, zero-context T3 subagent and diagnose whether it stands on its own.

## Goal

Eliminate session-accumulated blindness where the author mentally fills in missing context. A context-free reader reads only the artifact contents and reports what it understood, what is ambiguous, and what it had to guess. Diagnoses gaps only; the caller decides fixes.

## Workflow

1. Pin the artifact or diff in focus. Privately note its real purpose and target audience in one line for step 4; never share that note with the reviewer.
2. Spawn a fresh read-only T3 `delegate_task` subagent (`role: "review"`, `isolation: "shared"`). Pass the artifact's actual **contents** inline (not a repo path with neighbor docs), forbid reading READMEs or adjacent files, and omit all intent, reasoning, and prior conversation.
3. Ask the blind reader to report from the artifact alone:
   - what it thinks the artifact is, does, and expects;
   - what is unclear, ambiguous, or assumed without being stated;
   - what it would need to act confidently, and every place it had to guess.
4. Compare the blind reading against your private intent note. Treat every mismatch or forced guess as an artifact defect, never reader error.
5. Report the verdict (`stands on its own` / `minor gaps` / `needs work`) and list concrete defects ordered by how severely they block a newcomer.

## Rules

- Always use a fresh, context-free subagent; never substitute self-review in the author session.
- Pass only artifact contents, never your intent or session history.
- Every forced "I had to assume..." is a real finding.
- Read-only: diagnose and return fixes to the caller without editing files.

## Verification

Before replying, confirm:

1. The cold read ran in a separate zero-context T3 delegate blind to session intent.
2. Every mismatch between blind read and true intent is surfaced as a concrete artifact defect.
3. No files were modified.
