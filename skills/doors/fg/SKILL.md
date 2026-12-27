---
name: fg
description: "Use when the user asks fg, fgsw, fgvs, fucking go, let me cook, or wants an agreed goal executed end to end using xQc cooking, T3 Code multi-model swarms, blind bakeoffs, and verified delivery to the stated stopping point."
---

Execute the agreed goal to its stated stopping point at full strength using xQc cooking, T3 multi-model swarms, and clean v0 delivery.

## Goal

Drive a task from intent to verified artifact without forcing the user to micromanage models or steps. `fg` picks the right execution mix automatically: bones-first prototyping, parallel T3 Code cross-provider swarms (`fgsw` or multi-slice work), opt-in isolated `worktree` bakeoffs (`fgvs` for unclear UI/perf/stuck problems), full-strength delivery without hedging, clean v0 polish, and rule backpropagation when corrections repeat.

## Workflow

1. Lock the target, stopping point, and observable verification check (respect explicit stops like "design only" or "verify only"). For trivial 1-2 line edits, finish directly without delegation.
2. When the request is bundled or ambiguous before coding, Call the Skill tool with "readback" to confirm every ask and limit.
3. When the user invokes `fgvs` or asks for a blind implementation bakeoff on an isolated, reversible problem, Call the Skill tool with "arena" in isolated worktree mode to run competing candidates, judge on evidence, and land only the winner.
4. When building a feature, prototype, or fast iteration, Call the Skill tool with "cook" to lock the one-sentence core loop, build bones first, and cut overcooking.
5. When the user invokes `fgsw`, the work splits into parallel slices, or specialized T3 models fit (Haiku scouts, Luna or Helium xhigh swarms, Opus large builds, Astra pinpoint fixes), Call the Skill tool with "swarm" in execute mode.
6. When risk-adjacent work is about to be hedged, softened, or watered down unnecessarily, Call the Skill tool with "fullsend" to keep valid work at full strength.
7. After landing substantial edits or messy patches, Call the Skill tool twice, for "clean-v0" and "debloat", so the result reads as a clean v0 with zero dead scaffolding.
8. When a user correction revealed a recurring pattern worth encoding, Call the Skill tool with "backprop" to carry the lesson back into durable rules or docs.
9. Verify the final real artifact directly (run tests, inspect actual output/diff) before reporting what changed and what passed.

## Rules

- Trigger `arena` only when the user explicitly invokes `fgvs` or asks for a bakeoff; never waste duplicate builds on routine work, and never run `fgvs` on shared external side effects (live DB writes, deploys, paid external calls).
- Respect explicit scope and stopping points; never push, deploy, or perform irreversible external actions without approval.
- Never claim completion from a subagent report alone; inspect the actual diff and run real verification.
- Delegated child workers stay inside their assigned slice and do not re-delegate unless explicitly authorized in their brief.
- Degrade gracefully: if a primitive is not installed, execute the core behavior directly and note any skipped skill.
- Never call `fw`, `fu`, or `fc` as recursive entry doors from `fg`.

## Verification

Before reporting done, confirm:

1. The real artifact was opened or executed and satisfies the stated stopping point.
2. Verified results and any unverified gaps are reported clearly and separately.
3. No unrequested abstractions or dead patch residue remain in the diff.
