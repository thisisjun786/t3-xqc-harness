---
name: fg
description: "Use when the user asks fg, fucking go, fgsw, fgvs, let me cook, or wants an agreed goal executed end to end using xQc-style cooking, T3 Code multi-model swarms, and verified delivery to the stated stopping point."
---

Execute the agreed goal to its stated stopping point at full strength using xQc cooking, T3 multi-model swarms, and clean v0 delivery.

## Goal

Drive a task from intent to verified artifact without forcing the user to micromanage models or steps. `fg` picks the right execution mix automatically: bones-first prototyping, parallel T3 Code cross-provider swarms (`fgsw` or multi-slice work), blind head-to-head bakeoffs (`fgvs` or `"go to war"`), full-strength delivery without hedging, and clean v0 cleanup.

## Workflow

1. Lock the target, stopping point, and observable verification check (respect explicit stops like "design only" or "verify only"). For trivial 1-2 line edits, finish directly without delegation.
2. When building a feature, prototype, or fast iteration, Call the Skill tool with "xqc-cook" to lock the one-sentence core loop, build bones first, and cut overcooking.
3. When the work splits into parallel slices, needs specialized T3 models (Haiku scouts, Luna or Helium xhigh swarms, Opus large builds, Astra pinpoint fixes), or the user asked `fgsw` / `fgvs`, Call the Skill tool with "xqc-swarm".
4. When risk-adjacent work is about to be hedged, softened, or watered down unnecessarily, Call the Skill tool with "xqc-fullsend" to keep valid work at full strength.
5. After landing substantial edits or messy patches, Call the Skill tool twice, for "xqc-re0" and "xqc-debloat", so the result reads as a clean v0 with zero dead scaffolding.
6. When a user correction revealed a recurring pattern worth encoding, Call the Skill tool with "xqc-backprop" to carry the lesson back into durable rules or docs.
7. Verify the final real artifact directly (run tests, inspect actual output/diff) before reporting what changed and what passed.

## Rules

- Respect explicit scope and stopping points; never push, deploy, or perform irreversible external actions without approval.
- Never claim completion from a subagent report alone; inspect the actual diff and run real verification.
- Delegated child workers stay inside their assigned slice and do not re-delegate unless explicitly authorized in their brief.
- Degrade gracefully: if an internal `xqc-*` skill is not installed, execute the core behavior directly and note any skipped skill.
- Never call `fw`, `fu`, or `fc` as recursive entry doors from `fg`.

## Verification

Before reporting done, confirm:

1. The real artifact was opened or executed and satisfies the stated stopping point.
2. Verified results and any unverified gaps are reported clearly and separately.
3. No unrequested abstractions or dead patch residue remain in the diff.
