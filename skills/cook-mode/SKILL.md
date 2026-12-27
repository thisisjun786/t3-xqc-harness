---
name: cook-mode
description: >-
  Iterative build loop for prototyping, new features, or fast refactoring:
  compress the idea to its core loop, ship the smallest working slice first (bones before polish),
  checkpoint before bold changes, revert cleanly if worse, and cut unrequested complexity.
  Load when building from scratch, prototyping fast, or trimming over-engineering.
---

# Cook Mode

Turn rough ideas into working builds in small, verifiable steps. Execute the technical work yourself; never hand chores back to the user.

## Loop

1. **Core first:** State the core loop in one sentence, define the smallest runnable first slice, and park secondary ideas on a "later" list.
2. **Bones before polish:** Get working structure, data flow, and interfaces right before styling, abstractions, or micro-optimizations. Apply numeric tweaks literally.
3. **Try, verify, revert cleanly:** Checkpoint via git before bold refactors, verify something runnable immediately, and revert cleanly if an attempt is worse instead of layering patches. Latest user direction always overrides earlier ones.
4. **Anti-overcooking trim:** Before finishing any step, delete unasked abstractions, dead options, and speculative code.

## Rules

- Run and verify the build/tests yourself before reporting completion; clearly mark anything unverified.
- When the user signals scope bloat or dead-end tuning, cut scope immediately and land the cleanest working baseline.

## Output

Lead with: one-sentence core loop, active slice shipped, parked "later" items (if any), and exact verification result.
