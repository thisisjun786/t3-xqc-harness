---
name: readback
description: "Use when a request is long, bundled, high-stakes, hard to undo, or has ambiguous scope or referents like this, that, it, or whichever is cleaner. Restates every ask and limit in numbered lines, checks against local context, and surfaces only genuine surviving forks."
---

Restate an instruction in your own words and check it against context before work starts on it.

## Goal

Catch a misread instruction before work starts on the wrong target. A bundled instruction read as fewer asks than it holds is misread too: work finishes the asks kept and reports done while dropping the rest. Check intended meaning against the current message, session history, project memory, files on disk, and conventions. Proceed without asking when context settles it; ask one concrete question only when two readings genuinely survive.

## Workflow

1. **Recognize the signal:** long or multi-part instruction, ambiguous scope or referents, deliberately flexible wording, or substantial work (multi-file, plan-driven, hard to undo). With no signal, stop.
2. **Restate in your own words:** Copy nothing verbatim. List bundled requests as numbered lines (`1.`, `2.`, ...), one per ask or limit, in the user's order. Asks made in passing, open options with conditions, and negative limits ("do not touch X", "keep Y intact") each take their own line.
3. **Cross-check against context:** Inspect the workspace, history, and referenced pointers (never act on a pointer title without reading its body). A choice left to you ("whichever is cleaner") is not a fork; make a cheap reversible choice and state it. A genuine fork is two or more readings that produce materially different work.
4. **Record the read:** For substantial work, lead with `understood as:` followed by the numbered lines. Mark unresolved forks `open:` with the single clarifying question; never guess across an open fork.
5. **Track across delegated units:** When handing a slice to a T3 `delegate_task` worker, include the exact words of every numbered line that slice serves or is bound by, since the worker does not share parent history.
6. **Resolve forks one at a time:** If a fork survives, put one plain-language question ahead of the record naming the choice and wait before modifying anything that fork affects. Unrelated confirmed lines may proceed.

## Rules

- Paraphrasing proves understanding; repeating verbatim proves nothing.
- Asking about something local files or context already answer is a defect; proceed without asking.
- Surface at most one fork at a time while the user can answer, highest stakes first, never a questionnaire.
- Never silently guess across an open fork, even in unattended runs (leave it `open:` in the report).
- Checking whether an empirical claim inside the request is true belongs to `factcheck`, not `readback`.

## Verification

Confirm before work starts and before reporting done:

1. Ticking the original request against the numbered lines leaves zero asks or limits unmatched.
2. Every referenced pointer was read before committing to it, or stays marked `open:`.
3. Every question asked genuinely lacked an answer in local context, and nothing the fork affects changed before its answer.
