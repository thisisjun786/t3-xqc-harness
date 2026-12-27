---
name: cook
description: >-
  Builds features and prototypes in small verifiable slices with bones before polish,
  git checkpoints before bold changes, clean reverts when worse, and immediate anti-overcooking trims.
  Use when prototyping, starting a new feature, refactoring fast, or cutting scope bloat.
  Skip for isolated one-line fixes.
---

# Cook

Ship the smallest working slice first, verify it runs, and cut every unrequested abstraction.

Read [references/anti-overcook.md](./references/anti-overcook.md) when trimming scope bloat or deciding whether to revert vs patch.

## Steps

1. **Core Loop:** Define the goal in one sentence, pick the smallest runnable first slice, and park secondary ideas on a `later` list.
2. **Bones First:** Implement working data flow, interfaces, and layout before polish, styling, or speculative abstractions.
3. **Checkpoint & Verify:** Create a clean git checkpoint before bold changes, run the actual build/test to prove the slice works, and revert cleanly if an attempt is worse.
4. **Trim:** Delete unused helpers, extra flags, and unasked refactors before finishing.

## Output

Report: one-sentence core loop, slice shipped, exact verification result (or untested gap), and parked `later` list.
