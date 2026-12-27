---
name: fg
description: "Use when the user asks fg, fgsw, fgvs, fucking go, let me cook, or wants an agreed goal executed end to end using xQc cooking, pstack devkit principles and playbooks, T3 Code local or multi-machine swarms, and verified delivery."
---

Execute the agreed goal to its stated stopping point at full strength using xQc cooking, pstack engineering rigor, default local swarms, and `fgsw` multi-session linked-machine orchestration.

## Goal

Drive a task from intent to verified artifact without forcing the user to micromanage models or steps. Plain `fg` already runs local cross-provider parallel subagent orchestration by default for multi-slice work (`DeepSeek` standard default build swarm, `Luna` light sorting/cleanup, `Opus` hard/high-stakes builds, `Astra` pinpoint fixes, and `fullsend` uncensored fallback only when a standard model falsely refuses valid work). `fgsw` escalates to multi-session and linked-machine orchestration across remote environments; `fgvs` runs opt-in isolated `worktree` bakeoffs.

## Workflow

1. Lock the target, stopping point, and observable verification check (respect explicit stops like "design only" or "verify only"). For trivial 1-2 line edits, finish directly without delegation.
2. When the request is bundled or ambiguous before coding, Call the Skill tool with "readback" to confirm every ask and limit.
3. For non-trivial engineering work, Call the Skill tool with "devkit" to open only the matching principles and T3 playbook (when no playbook fits a large or cross-cutting job, Call the Skill tool with "figure-it-out"; for long or unattended runs, Call the Skill tool with "show-me-your-work").
4. Before writing code across function or module boundaries, Call the Skill tool with "architect"; for cheap, clear bug repro paths, Call the Skill tool with "tdd".
5. When the user invokes `fgvs` or asks for a blind implementation bakeoff on an isolated, reversible problem, Call the Skill tool with "arena" in isolated worktree mode to run competing candidates, judge on evidence, and land only the winner.
6. When building a feature, prototype, or fast iteration, Call the Skill tool with "cook" to lock the one-sentence core loop, build bones first, and cut overcooking.
7. When the user invokes `fgsw`, Call the Skill tool with "swarm" in Tier 2 multi-session and linked-machine execute mode. When plain `fg` splits into independent slices or benefits from specialized models, Call the Skill tool with "swarm" in Tier 1 local execute mode.
8. When risk-adjacent work is about to be hedged, softened, or watered down unnecessarily, Call the Skill tool with "fullsend" to keep valid work at full strength.
9. After landing substantial edits or messy patches, Call the Skill tool twice, for "clean-v0" and "debloat", so the result reads as a clean v0 with zero dead scaffolding.
10. When a user correction revealed a recurring pattern worth encoding, Call the Skill tool with "backprop" to carry the lesson back into durable rules or docs.
11. Verify the final real artifact directly (run tests, inspect actual output/diff) before reporting in plain, concise everyday language what changed, what passed, and any unverified gaps (roughly 10-15 lines by default, hiding raw commands or jargon unless asked).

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
