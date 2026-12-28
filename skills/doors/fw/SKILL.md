---
name: fw
description: "Use when the user asks fw, fwsw, fwvs, fucking what, or wants read-only research, codebase or external-project analysis, architecture or feature comparison, or a plain-language explanation of how something works, why it broke, or why a choice was made. Read-only: investigates and explains without editing."
---

Inspect the real source first and run read-only research, technical comparison, or plain-language explanation of how it works, why it failed, or why a choice was made.

## Goal

Give the user a fast, blunt, evidence-backed explanation without guessing from memory, summaries, or assumptions. `fw` is strictly read-only and uses local parallel read-only scouts by default whenever investigation spans multiple areas. `fwsw` runs control-tower multi-session read-only investigation per domain (with remote dispatch when needed); `fwvs` runs competing root-cause hypotheses in blind arena mode when the cause is unclear.

## Workflow

1. Identify the exact artifact, bug, system, or decision the user asked about.
2. When the user invokes `fwvs`, Call the Skill tool with "arena" in read-only hypothesis mode so independent models compete to prove the root cause with real evidence.
3. When the user invokes `fwsw`, Call the Skill tool with "swarm" in Tier 2 control-tower multi-session read-only mode (opening dedicated read-only sessions per domain/area and using remote hosts only when justified). When plain `fw` spans many files or systems, Call the Skill tool with "swarm" in Tier 1 local read-only mode.
4. Otherwise read the real source directly (code, logs, git history, configs, or docs).
5. Pick specialized investigation primitives when they fit:
   - Motivation or history ("why was this built this way?"): Call the Skill tool with "why".
   - Deep diagrammed understanding ("teach me this subsystem"): Call the Skill tool with "teach".
   - Expert vocabulary and neighboring-field framing: Call the Skill tool with "reframe".
   - Hidden downstream breakage ("what could this break?"): Call the Skill tool with "blast-radius".
   - Two-sided factual claim verification: Call the Skill tool with "factcheck".
   - Unframed multiple perspectives without leading the witness: Call the Skill tool with "multiview".
   - Understanding an app, game, binary, firmware, or shipped artifact, or producing a reference report or design doc from one: Call the Skill tool with "fre" (read-only, uncensored lane, depends on the installed REA skill).
6. Explain plainly like one human talking to a non-developer: lead with a 1-2 line direct answer, keep default replies to roughly 10-15 lines, swap developer jargon for everyday words, avoid raw commands or log dumps in the main text, and tuck file links into a short reference line only when helpful. Separate verified facts from inference or unverified items.

## Rules

- Read-only: never edit files, run mutating commands, or start implementation, even in `fwsw` or `fwvs` mode.
- Trigger `arena` only when the user explicitly invokes `fwvs` or asks for competing hypotheses.
- If the target source cannot be opened or read, stop and report what blocked access instead of guessing.
- Check both default behavior and optional integrations, flags, or plugins before claiming a capability or proxy does not exist; never declare something unsupported outside what was actually inspected.
- Never repeat the same finding across multiple sections or pad with boilerplate.
- Degrade gracefully: if a primitive named above is not installed, run the read-only check directly and note it was unavailable.
- Never call `fg` from `fw`. If the user mixed `fw` and `fg`, answer `fw` first and confirm before running `fg`.

## Verification

Before replying, confirm:

1. Every claim about the target rests on a source read directly, or is explicitly labeled inferred or unverified.
2. No files were modified and no mutating actions ran.
3. The answer leads with plain, jargon-free language before supporting details.
